import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDirectory, "..");
const reportsDirectory = join(projectRoot, "reports");
const targetUrl = new URL(process.argv[2] || "http://127.0.0.1:8010/");
const requestedProfile = process.argv[3] || "desktop";
if (!["desktop", "mobile-landscape"].includes(requestedProfile)) {
  throw new Error(
    `Unknown browser smoke profile ${JSON.stringify(requestedProfile)}. ` +
      'Use "mobile-landscape" or omit the profile for the desktop smoke test.',
  );
}
const isMobileLandscape = requestedProfile === "mobile-landscape";
const viewport = isMobileLandscape
  ? { width: 844, height: 390 }
  : { width: 1920, height: 1080 };
const portraitViewport = { width: 390, height: 844 };
const artifactStem = isMobileLandscape
  ? "browser-smoke-dist-mobile-landscape"
  : "browser-smoke-dist";
const reportPath = join(reportsDirectory, `${artifactStem}.json`);
const titleScreenshotPath = join(
  reportsDirectory,
  `${artifactStem}-title.png`,
);
const levelScreenshotPath = join(
  reportsDirectory,
  `${artifactStem}-level1.png`,
);
const portraitScreenshotPath = isMobileLandscape
  ? join(reportsDirectory, `${artifactStem}-portrait-gate.png`)
  : null;

if (!/^https?:$/.test(targetUrl.protocol)) {
  throw new Error(`The preview URL must use HTTP or HTTPS: ${targetUrl.href}`);
}

if (typeof globalThis.WebSocket !== "function") {
  throw new Error(
    "This smoke test needs a Node release with the built-in WebSocket API (Node 22 or newer is recommended).",
  );
}

const delay = (milliseconds) =>
  new Promise((resolveDelay) => setTimeout(resolveDelay, milliseconds));

function findBrowserExecutable() {
  const localAppData = process.env.LOCALAPPDATA;
  const programFiles = process.env.ProgramFiles;
  const programFilesX86 = process.env["ProgramFiles(x86)"];
  const override = process.env.CODELAMP_BROWSER;
  const candidates = [
    override,
    localAppData && join(localAppData, "Google", "Chrome", "Application", "chrome.exe"),
    programFiles && join(programFiles, "Google", "Chrome", "Application", "chrome.exe"),
    programFilesX86 &&
      join(programFilesX86, "Google", "Chrome", "Application", "chrome.exe"),
    localAppData && join(localAppData, "Microsoft", "Edge", "Application", "msedge.exe"),
    programFiles && join(programFiles, "Microsoft", "Edge", "Application", "msedge.exe"),
    programFilesX86 &&
      join(programFilesX86, "Microsoft", "Edge", "Application", "msedge.exe"),
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }

  for (const command of ["chrome.exe", "msedge.exe"]) {
    const result = spawnSync("where.exe", [command], {
      encoding: "utf8",
      windowsHide: true,
    });
    const located = result.stdout
      ?.split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line && existsSync(line));
    if (located) return located;
  }

  throw new Error(
    "Could not find Chrome or Edge. Set CODELAMP_BROWSER to the browser executable path.",
  );
}

async function reservePort() {
  const server = createServer();
  await new Promise((resolveListen, rejectListen) => {
    server.once("error", rejectListen);
    server.listen(0, "127.0.0.1", resolveListen);
  });
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : null;
  await new Promise((resolveClose, rejectClose) =>
    server.close((error) => (error ? rejectClose(error) : resolveClose())),
  );
  if (!port) throw new Error("Could not reserve a local debugging port.");
  return port;
}

async function waitForHttp(url, timeoutMilliseconds = 20_000) {
  const deadline = Date.now() + timeoutMilliseconds;
  let lastError = null;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (response.ok) return response;
      lastError = new Error(`${response.status} ${response.statusText}`);
    } catch (error) {
      lastError = error;
    }
    await delay(150);
  }
  throw new Error(`Timed out waiting for ${url}: ${lastError?.message || "unknown error"}`);
}

async function findPageTarget(debuggingPort, timeoutMilliseconds = 20_000) {
  const endpoint = `http://127.0.0.1:${debuggingPort}/json/list`;
  const deadline = Date.now() + timeoutMilliseconds;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      if (response.ok) {
        const targets = await response.json();
        const page = targets.find(
          (target) => target.type === "page" && target.webSocketDebuggerUrl,
        );
        if (page) return page;
      }
    } catch {
      // Chrome can take a moment to publish the target list.
    }
    await delay(150);
  }
  throw new Error(`Timed out waiting for a browser page at ${endpoint}.`);
}

class CdpClient {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();

    socket.addEventListener("message", (event) => this.#onMessage(event));
    socket.addEventListener("close", () => {
      const error = new Error("The browser debugging connection closed.");
      for (const request of this.pending.values()) request.reject(error);
      this.pending.clear();
    });
  }

  static async connect(url, timeoutMilliseconds = 10_000) {
    const socket = new WebSocket(url);
    await new Promise((resolveOpen, rejectOpen) => {
      const timeout = setTimeout(() => {
        socket.close();
        rejectOpen(new Error(`Timed out connecting to ${url}.`));
      }, timeoutMilliseconds);
      socket.addEventListener(
        "open",
        () => {
          clearTimeout(timeout);
          resolveOpen();
        },
        { once: true },
      );
      socket.addEventListener(
        "error",
        () => {
          clearTimeout(timeout);
          rejectOpen(new Error(`Could not connect to ${url}.`));
        },
        { once: true },
      );
    });
    return new CdpClient(socket);
  }

  #onMessage(event) {
    let message;
    try {
      message = JSON.parse(String(event.data));
    } catch {
      return;
    }

    if (message.id) {
      const request = this.pending.get(message.id);
      if (!request) return;
      this.pending.delete(message.id);
      if (message.error) {
        request.reject(
          new Error(`${request.method}: ${message.error.message || "CDP error"}`),
        );
      } else {
        request.resolve(message.result || {});
      }
      return;
    }

    if (!message.method) return;
    const handlers = this.listeners.get(message.method) || [];
    for (const handler of handlers) handler(message.params || {});
  }

  on(method, handler) {
    const handlers = this.listeners.get(method) || [];
    handlers.push(handler);
    this.listeners.set(method, handlers);
  }

  send(method, params = {}, timeoutMilliseconds = 15_000) {
    if (this.socket.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error(`Cannot call ${method}: CDP is not connected.`));
    }
    const id = this.nextId++;
    return new Promise((resolveRequest, rejectRequest) => {
      const timeout = setTimeout(() => {
        this.pending.delete(id);
        rejectRequest(new Error(`${method} timed out.`));
      }, timeoutMilliseconds);
      this.pending.set(id, {
        method,
        resolve: (value) => {
          clearTimeout(timeout);
          resolveRequest(value);
        },
        reject: (error) => {
          clearTimeout(timeout);
          rejectRequest(error);
        },
      });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.socket.readyState === WebSocket.OPEN) this.socket.close();
  }
}

async function evaluate(client, expression) {
  const evaluation = await client.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (evaluation.exceptionDetails) {
    const description =
      evaluation.exceptionDetails.exception?.description ||
      evaluation.exceptionDetails.text ||
      "Runtime evaluation failed.";
    throw new Error(description);
  }
  return evaluation.result?.value;
}

async function waitForValue(callback, predicate, timeoutMilliseconds, label) {
  const deadline = Date.now() + timeoutMilliseconds;
  let latest;
  while (Date.now() < deadline) {
    latest = await callback();
    if (predicate(latest)) return latest;
    await delay(200);
  }
  throw new Error(`Timed out waiting for ${label}. Last value: ${JSON.stringify(latest)}`);
}

async function getPageSummary(client) {
  return evaluate(
    client,
    `(() => {
      const canvas = document.querySelector("canvas");
      let snapshotLength = 0;
      try {
        snapshotLength = canvas ? canvas.toDataURL("image/png").length : 0;
      } catch {}
      return {
        readyState: document.readyState,
        documentTitle: document.title,
        canvasCount: document.querySelectorAll("canvas").length,
        canvasWidth: canvas ? canvas.width : 0,
        canvasHeight: canvas ? canvas.height : 0,
        canvasClientWidth: canvas ? canvas.clientWidth : 0,
        canvasClientHeight: canvas ? canvas.clientHeight : 0,
        canvasSnapshotLength: snapshotLength,
      };
    })()`,
  );
}

async function getRuntimeScenes(client) {
  const prototype = await client.send("Runtime.evaluate", {
    expression:
      "globalThis.gdjs && gdjs.RuntimeGame ? gdjs.RuntimeGame.prototype : null",
    returnByValue: false,
  });
  const prototypeId = prototype.result?.objectId;
  if (!prototypeId || prototype.result?.subtype === "null") return [];

  const objects = await client.send("Runtime.queryObjects", {
    prototypeObjectId: prototypeId,
    objectGroup: "codelamp-smoke",
  });
  if (!objects.objects?.objectId) return [];

  const scenes = await client.send("Runtime.callFunctionOn", {
    objectId: objects.objects.objectId,
    functionDeclaration: `function () {
      return Array.from(this)
        .filter((game) => game && typeof game.getSceneStack === "function")
        .map((game) => ({
          scenes: game.getSceneStack().getAllSceneNames(),
          current: game.getSceneStack().getCurrentScene()?.getName() || null,
          paused: typeof game.isPaused === "function" ? game.isPaused() : null,
        }));
    }`,
    returnByValue: true,
  });
  return scenes.result?.value || [];
}

async function currentSceneName(client) {
  const games = await getRuntimeScenes(client);
  return games.find((game) => game.current)?.current || null;
}

async function waitForScene(client, predicate, timeoutMilliseconds, label) {
  return waitForValue(
    () => currentSceneName(client),
    predicate,
    timeoutMilliseconds,
    label,
  );
}

async function captureScreenshot(client, path) {
  const screenshot = await client.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: false,
  });
  await writeFile(path, screenshot.data, "base64");
}

async function pressKey(client, key, code, virtualKeyCode, holdMilliseconds = 140) {
  await client.send("Input.dispatchKeyEvent", {
    type: "rawKeyDown",
    key,
    code,
    windowsVirtualKeyCode: virtualKeyCode,
    nativeVirtualKeyCode: virtualKeyCode,
  });
  await delay(holdMilliseconds);
  await client.send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key,
    code,
    windowsVirtualKeyCode: virtualKeyCode,
    nativeVirtualKeyCode: virtualKeyCode,
  });
}

async function clickMouse(client, x, y, button = "left") {
  const buttons = button === "right" ? 2 : 1;
  await client.send("Input.dispatchMouseEvent", {
    type: "mouseMoved",
    x,
    y,
  });
  await client.send("Input.dispatchMouseEvent", {
    type: "mousePressed",
    x,
    y,
    button,
    buttons,
    clickCount: 1,
  });
  await delay(140);
  await client.send("Input.dispatchMouseEvent", {
    type: "mouseReleased",
    x,
    y,
    button,
    buttons: 0,
    clickCount: 1,
  });
}

async function gameCoordinateToViewport(client, gameX, gameY) {
  return evaluate(
    client,
    `(() => {
      const canvas = document.querySelector("canvas");
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      return {
        x: rect.left + (${Number(gameX)} / 640) * rect.width,
        y: rect.top + (${Number(gameY)} / 360) * rect.height,
      };
    })()`,
  );
}

async function clickGameCoordinate(client, gameX, gameY, button = "left") {
  const point = await gameCoordinateToViewport(client, gameX, gameY);
  if (!point) throw new Error("Could not translate game coordinates without a canvas.");
  await clickMouse(client, point.x, point.y, button);
  return point;
}

async function getMobileUiSummary(client) {
  return evaluate(
    client,
    `(() => {
      const controls = document.getElementById("mobile-controls");
      const gate = document.getElementById("rotate-device-gate");
      const buttonState = (action) => {
        const button = document.querySelector('[data-mobile-action="' + action + '"]');
        if (!button) return null;
        const rect = button.getBoundingClientRect();
        return {
          pressed: button.getAttribute("aria-pressed") === "true",
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      };
      return {
        touchClass: document.documentElement.classList.contains("mobile-touch-device"),
        controlsHidden: controls ? controls.hidden : null,
        gateHidden: gate ? gate.hidden : null,
        left: buttonState("left"),
        jump: buttonState("jump"),
      };
    })()`,
  );
}

async function exerciseMobileMultitouch(client) {
  const before = await getMobileUiSummary(client);
  if (!before?.left || !before?.jump) {
    throw new Error("Mobile Left/Jump buttons were not found.");
  }

  const leftTouch = { x: before.left.x, y: before.left.y, id: 1 };
  const jumpTouch = { x: before.jump.x, y: before.jump.y, id: 2 };
  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [leftTouch],
  });
  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [leftTouch, jumpTouch],
  });
  await delay(160);

  const held = await getMobileUiSummary(client);
  if (!held.left?.pressed || !held.jump?.pressed) {
    throw new Error("Left and Jump did not register together as multi-touch input.");
  }

  await client.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await delay(120);
  const released = await getMobileUiSummary(client);
  if (released.left?.pressed || released.jump?.pressed) {
    throw new Error("Mobile controls stayed pressed after touchEnd.");
  }
}

function serializeRemoteValue(argument) {
  if (Object.hasOwn(argument, "value")) return argument.value;
  if (argument.unserializableValue) return argument.unserializableValue;
  return argument.description || argument.type || "unknown";
}

async function removeTemporaryProfile(path) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      await rm(path, { recursive: true, force: true });
      return;
    } catch {
      await delay(250 * (attempt + 1));
    }
  }
}

await mkdir(reportsDirectory, { recursive: true });

const report = {
  generatedAt: new Date().toISOString(),
  targetUrl: targetUrl.href,
  profile: requestedProfile,
  viewport,
  browser: null,
  checks: {},
  scenes: {},
  actions: [],
  consoleMessages: [],
  runtimeExceptions: [],
  browserLogErrors: [],
  networkFailures: [],
  httpErrors: [],
  browserStderr: [],
  screenshots: {
    title: titleScreenshotPath,
    level1: levelScreenshotPath,
    portraitGate: portraitScreenshotPath,
  },
  failures: [],
  passed: false,
};

let browserProcess = null;
let client = null;
let temporaryProfile = null;

try {
  const previewResponse = await waitForHttp(targetUrl.href, 10_000);
  report.checks.previewServer = {
    passed: previewResponse.ok,
    status: previewResponse.status,
  };

  const browserExecutable = findBrowserExecutable();
  report.browser = {
    executable: browserExecutable,
    name: basename(browserExecutable),
  };

  const debuggingPort = await reservePort();
  temporaryProfile = await mkdtemp(join(tmpdir(), "codelamp-browser-smoke-"));
  const browserArguments = [
    "--headless=new",
    "--disable-background-networking",
    "--disable-background-mode",
    "--disable-component-update",
    "--disable-default-apps",
    "--disable-extensions",
    "--disable-features=Translate",
    "--disable-gpu",
    "--disable-sync",
    "--force-device-scale-factor=1",
    "--hide-scrollbars",
    "--mute-audio",
    "--no-default-browser-check",
    "--no-first-run",
    "--autoplay-policy=no-user-gesture-required",
    `--remote-debugging-port=${debuggingPort}`,
    `--user-data-dir=${temporaryProfile}`,
    `--window-size=${viewport.width},${viewport.height}`,
    "about:blank",
  ];

  browserProcess = spawn(browserExecutable, browserArguments, {
    stdio: ["ignore", "ignore", "pipe"],
    windowsHide: true,
  });
  browserProcess.stderr.setEncoding("utf8");
  browserProcess.stderr.on("data", (chunk) => {
    const lines = chunk
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    report.browserStderr.push(...lines);
    report.browserStderr = report.browserStderr.slice(-100);
  });

  const pageTarget = await findPageTarget(debuggingPort);
  client = await CdpClient.connect(pageTarget.webSocketDebuggerUrl);
  const requestUrls = new Map();

  client.on("Runtime.consoleAPICalled", (event) => {
    report.consoleMessages.push({
      type: event.type,
      timestamp: event.timestamp,
      values: (event.args || []).map(serializeRemoteValue),
    });
  });
  client.on("Runtime.exceptionThrown", (event) => {
    report.runtimeExceptions.push({
      text: event.exceptionDetails?.text || "Uncaught runtime exception",
      description: event.exceptionDetails?.exception?.description || null,
      url: event.exceptionDetails?.url || null,
      lineNumber: event.exceptionDetails?.lineNumber ?? null,
      columnNumber: event.exceptionDetails?.columnNumber ?? null,
    });
  });
  client.on("Log.entryAdded", ({ entry }) => {
    if (entry?.level === "error") {
      report.browserLogErrors.push({
        source: entry.source,
        text: entry.text,
        url: entry.url || null,
      });
    }
  });
  client.on("Network.requestWillBeSent", (event) => {
    requestUrls.set(event.requestId, event.request?.url || null);
  });
  client.on("Network.loadingFailed", (event) => {
    if (!event.canceled) {
      report.networkFailures.push({
        requestId: event.requestId,
        url: requestUrls.get(event.requestId) || null,
        errorText: event.errorText,
        blockedReason: event.blockedReason || null,
      });
    }
  });
  client.on("Network.responseReceived", (event) => {
    if (event.response?.status >= 400) {
      report.httpErrors.push({
        status: event.response.status,
        statusText: event.response.statusText,
        url: event.response.url,
        type: event.type,
      });
    }
  });
  client.on("Page.javascriptDialogOpening", () => {
    void client.send("Page.handleJavaScriptDialog", { accept: true });
  });

  await Promise.all([
    client.send("Page.enable"),
    client.send("Runtime.enable"),
    client.send("Network.enable"),
    client.send("Log.enable"),
  ]);
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: 1,
    mobile: isMobileLandscape,
    screenWidth: viewport.width,
    screenHeight: viewport.height,
    ...(isMobileLandscape
      ? { screenOrientation: { type: "landscapePrimary", angle: 90 } }
      : {}),
  });
  if (isMobileLandscape) {
    await client.send("Emulation.setTouchEmulationEnabled", {
      enabled: true,
      maxTouchPoints: 5,
    });
  }
  await client.send("Page.navigate", { url: targetUrl.href });

  const initialSummary = await waitForValue(
    () => getPageSummary(client),
    (summary) =>
      summary?.readyState === "complete" &&
      summary.canvasCount > 0 &&
      summary.canvasWidth > 0 &&
      summary.canvasHeight > 0,
    30_000,
    "a rendered game canvas",
  );
  report.checks.canvas = {
    passed: true,
    ...initialSummary,
  };

  const initialScene = await waitForScene(
    client,
    (scene) => Boolean(scene),
    30_000,
    "the initial GDevelop scene",
  );
  report.scenes.initial = initialScene;
  report.checks.titleScreen = {
    passed: /title/i.test(initialScene),
    scene: initialScene,
  };
  if (isMobileLandscape) {
    const titleMobileUi = await getMobileUiSummary(client);
    if (
      !titleMobileUi.touchClass ||
      !titleMobileUi.controlsHidden ||
      !titleMobileUi.gateHidden
    ) {
      throw new Error(
        `Mobile UI was not hidden correctly on the title screen: ${JSON.stringify(titleMobileUi)}`,
      );
    }
    report.checks.mobileTitleUi = { passed: true, ...titleMobileUi };
  }
  await captureScreenshot(client, titleScreenshotPath);

  await pressKey(client, " ", "Space", 32);
  report.actions.push("Pressed Space on the title screen");
  const slotScene = await waitForScene(
    client,
    (scene) => Boolean(scene && scene !== initialScene),
    12_000,
    "the save-slot scene after Space",
  );
  report.scenes.afterSpace = slotScene;

  const saveSlotPoint = await clickGameCoordinate(client, 928 / 3, 350 / 3, "left");
  report.actions.push(
    `Clicked save slot at ${Math.round(saveSlotPoint.x)},${Math.round(saveSlotPoint.y)}`,
  );
  const levelSelectScene = await waitForScene(
    client,
    (scene) => Boolean(scene && scene !== slotScene),
    12_000,
    "the level-select scene after choosing a slot",
  );
  report.scenes.afterSlotClick = levelSelectScene;

  const levelOnePoint = await clickGameCoordinate(client, 320, 416 / 3, "left");
  report.actions.push(
    `Clicked Level 1 at ${Math.round(levelOnePoint.x)},${Math.round(levelOnePoint.y)}`,
  );
  const levelScene = await waitForScene(
    client,
    (scene) => scene === "TemplateLevel1",
    30_000,
    "TemplateLevel1",
  );
  report.scenes.afterLevelClick = levelScene;
  report.checks.templateLevel1 = {
    passed: levelScene === "TemplateLevel1",
    scene: levelScene,
  };

  await delay(1_000);
  if (isMobileLandscape) {
    const landscapeUi = await getMobileUiSummary(client);
    if (
      !landscapeUi.touchClass ||
      landscapeUi.controlsHidden ||
      !landscapeUi.gateHidden
    ) {
      throw new Error(
        `Touch controls were not visible in landscape gameplay: ${JSON.stringify(landscapeUi)}`,
      );
    }
    await exerciseMobileMultitouch(client);
    report.actions.push("Exercised simultaneous Left + Jump touch controls");
    report.checks.mobileLandscapeUi = { passed: true, ...landscapeUi };
    report.checks.inputsExercised = {
      passed: true,
      controls: ["multi-touch Left", "multi-touch Jump"],
    };
    await captureScreenshot(client, levelScreenshotPath);

    await client.send("Emulation.setDeviceMetricsOverride", {
      width: portraitViewport.width,
      height: portraitViewport.height,
      deviceScaleFactor: 1,
      mobile: true,
      screenWidth: portraitViewport.width,
      screenHeight: portraitViewport.height,
      screenOrientation: { type: "portraitPrimary", angle: 0 },
    });
    const portraitUi = await waitForValue(
      () => getMobileUiSummary(client),
      (summary) => summary && !summary.gateHidden && summary.controlsHidden,
      5_000,
      "the portrait rotation gate",
    );
    report.actions.push("Rotated emulated phone to portrait");
    report.checks.mobilePortraitGate = { passed: true, ...portraitUi };
    if (portraitScreenshotPath) await captureScreenshot(client, portraitScreenshotPath);

    await client.send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: true,
      screenWidth: viewport.width,
      screenHeight: viewport.height,
      screenOrientation: { type: "landscapePrimary", angle: 90 },
    });
    const restoredUi = await waitForValue(
      () => getMobileUiSummary(client),
      (summary) => summary && summary.gateHidden && !summary.controlsHidden,
      5_000,
      "landscape touch controls after rotation",
    );
    report.actions.push("Rotated emulated phone back to landscape");
    report.checks.mobileLandscapeRestored = { passed: true, ...restoredUi };
  } else {
    await clickGameCoordinate(client, 400, 700 / 3, "left");
    report.actions.push("Exercised melee with left mouse click");
    await clickGameCoordinate(client, 400, 700 / 3, "right");
    report.actions.push("Exercised fireball with right mouse click");
    await pressKey(client, "Shift", "ShiftLeft", 16, 180);
    report.actions.push("Exercised dash with left Shift");
    await pressKey(client, "Control", "ControlLeft", 17, 180);
    report.actions.push("Exercised ground slam with left Ctrl");
    await delay(1_000);
    await captureScreenshot(client, levelScreenshotPath);
    report.checks.inputsExercised = {
      passed: true,
      controls: ["left mouse", "right mouse", "ShiftLeft", "ControlLeft"],
    };
  }

  const errorConsoleMessages = report.consoleMessages.filter(
    (message) => message.type === "error" || message.type === "assert",
  );
  if (!report.checks.titleScreen.passed) {
    report.failures.push(`Expected a title scene, found ${initialScene}.`);
  }
  if (report.runtimeExceptions.length) {
    report.failures.push(`${report.runtimeExceptions.length} runtime exception(s).`);
  }
  if (report.browserLogErrors.length) {
    report.failures.push(`${report.browserLogErrors.length} browser log error(s).`);
  }
  if (report.networkFailures.length) {
    report.failures.push(`${report.networkFailures.length} network load failure(s).`);
  }
  if (report.httpErrors.length) {
    report.failures.push(`${report.httpErrors.length} HTTP error response(s).`);
  }
  if (errorConsoleMessages.length) {
    report.failures.push(`${errorConsoleMessages.length} console error(s).`);
  }

  report.passed = report.failures.length === 0;
} catch (error) {
  report.failures.push(error instanceof Error ? error.message : String(error));
  report.passed = false;
} finally {
  if (client) {
    try {
      await client.send("Runtime.releaseObjectGroup", {
        objectGroup: "codelamp-smoke",
      });
    } catch {
      // The browser may already be closing after a failed smoke test.
    }
    try {
      await client.send("Browser.close", {}, 3_000);
    } catch {
      client.close();
    }
  }
  if (browserProcess && browserProcess.exitCode === null) {
    await Promise.race([
      new Promise((resolveExit) => browserProcess.once("exit", resolveExit)),
      delay(2_000),
    ]);
    if (browserProcess.exitCode === null) browserProcess.kill();
  }
  if (temporaryProfile) await removeTemporaryProfile(temporaryProfile);
  await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
}

if (!report.passed) {
  console.error(`Browser smoke test failed. Report: ${reportPath}`);
  for (const failure of report.failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Browser smoke test passed. Report: ${reportPath}`);
  console.log(`Title screenshot: ${titleScreenshotPath}`);
  console.log(`Level screenshot: ${levelScreenshotPath}`);
  if (portraitScreenshotPath) {
    console.log(`Portrait-gate screenshot: ${portraitScreenshotPath}`);
  }
}
