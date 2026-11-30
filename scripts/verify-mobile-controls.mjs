import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const projectRoot = path.resolve(process.cwd(), process.argv[2] || ".");
const projectFile = (name) => path.join(projectRoot, name);

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const assertEqual = (actual, expected, message) => {
  if (actual !== expected) {
    throw new Error(`${message} Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}.`);
  }
};

const sorted = (values) => [...values].sort((left, right) => left.localeCompare(right));

const assertTokens = (actual, expected, message) => {
  const actualTokens = sorted(actual);
  const expectedTokens = sorted(expected);
  assertEqual(JSON.stringify(actualTokens), JSON.stringify(expectedTokens), message);
};

class FakeEventTarget {
  constructor() {
    this.listeners = new Map();
    this.parentEventTarget = null;
  }

  addEventListener(type, callback) {
    const callbacks = this.listeners.get(type) || [];
    callbacks.push(callback);
    this.listeners.set(type, callbacks);
  }

  removeEventListener(type, callback) {
    const callbacks = this.listeners.get(type) || [];
    this.listeners.set(
      type,
      callbacks.filter((candidate) => candidate !== callback),
    );
  }

  dispatchEvent(event) {
    if (!event || !event.type) throw new Error("Fake events need a type.");
    if (!event.target) event.target = this;
    event.currentTarget = this;
    event.defaultPrevented = Boolean(event.defaultPrevented);
    event.cancelBubble = Boolean(event.cancelBubble);
    event.preventDefault ||= function () {
      this.defaultPrevented = true;
    };
    event.stopPropagation ||= function () {
      this.cancelBubble = true;
    };
    event.composedPath ||= () => {
      const result = [];
      let current = event.target;
      while (current) {
        result.push(current);
        current = current.parentEventTarget;
      }
      return result;
    };

    for (const callback of [...(this.listeners.get(event.type) || [])]) {
      callback.call(this, event);
    }
    if (event.bubbles !== false && !event.cancelBubble && this.parentEventTarget) {
      this.parentEventTarget.dispatchEvent(event);
    }
    return !event.defaultPrevented;
  }
}

class FakeClassList {
  constructor(initial = []) {
    this.values = new Set(initial);
  }

  add(...tokens) {
    for (const token of tokens) this.values.add(token);
  }

  remove(...tokens) {
    for (const token of tokens) this.values.delete(token);
  }

  contains(token) {
    return this.values.has(token);
  }

  toggle(token, force) {
    const enabled = force === undefined ? !this.values.has(token) : Boolean(force);
    if (enabled) this.values.add(token);
    else this.values.delete(token);
    return enabled;
  }

  toString() {
    return [...this.values].join(" ");
  }
}

const selectorUsesMobileAction = (selector) =>
  typeof selector === "string" && selector.includes("data-mobile-action");

class FakeElement extends FakeEventTarget {
  constructor({ id = "", tagName = "div", classes = [], action = "" } = {}) {
    super();
    this.id = id;
    this.tagName = tagName.toUpperCase();
    this.classList = new FakeClassList(classes);
    this.dataset = {};
    if (action) this.dataset.mobileAction = action;
    this.attributes = new Map();
    this.children = [];
    this.parentElement = null;
    this.hidden = false;
    this.disabled = false;
    this.inert = false;
    this.style = {};
    this.pointerCaptures = new Set();
  }

  get className() {
    return this.classList.toString();
  }

  set className(value) {
    this.classList = new FakeClassList(String(value).split(/\s+/).filter(Boolean));
  }

  appendChild(child) {
    this.children.push(child);
    child.parentElement = this;
    child.parentEventTarget = this;
    return child;
  }

  contains(candidate) {
    if (candidate === this) return true;
    return this.children.some((child) => child.contains(candidate));
  }

  matches(selector) {
    if (selectorUsesMobileAction(selector)) return Boolean(this.dataset.mobileAction);
    if (selector.startsWith("#")) return this.id === selector.slice(1);
    if (selector.startsWith(".")) return this.classList.contains(selector.slice(1));
    return this.tagName.toLowerCase() === selector.toLowerCase();
  }

  closest(selector) {
    let candidate = this;
    while (candidate) {
      if (candidate.matches(selector)) return candidate;
      candidate = candidate.parentElement;
    }
    return null;
  }

  querySelectorAll(selector) {
    const result = [];
    const visit = (element) => {
      for (const child of element.children) {
        if (child.matches(selector)) result.push(child);
        visit(child);
      }
    };
    visit(this);
    return result;
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
    if (name === "hidden") this.hidden = true;
  }

  getAttribute(name) {
    if (name === "hidden" && this.hidden) return "";
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }

  hasAttribute(name) {
    if (name === "hidden") return this.hidden;
    return this.attributes.has(name);
  }

  removeAttribute(name) {
    this.attributes.delete(name);
    if (name === "hidden") this.hidden = false;
  }

  toggleAttribute(name, force) {
    const enabled = force === undefined ? !this.hasAttribute(name) : Boolean(force);
    if (enabled) this.setAttribute(name, "");
    else this.removeAttribute(name);
    return enabled;
  }

  setPointerCapture(pointerId) {
    this.pointerCaptures.add(pointerId);
  }

  hasPointerCapture(pointerId) {
    return this.pointerCaptures.has(pointerId);
  }

  releasePointerCapture(pointerId) {
    this.pointerCaptures.delete(pointerId);
  }
}

class FakeDocument extends FakeEventTarget {
  constructor(elements, buttons, canvas) {
    super();
    this.elements = elements;
    this.buttons = buttons;
    this.canvas = canvas;
    this.documentElement = new FakeElement({ id: "html", tagName: "html" });
    this.body = new FakeElement({ id: "body", tagName: "body" });
    this.hidden = false;
    this.visibilityState = "visible";
    this.documentElement.parentEventTarget = this;
    this.body.parentEventTarget = this;
    this.parentEventTarget = null;
  }

  getElementById(id) {
    return this.elements.get(id) || null;
  }

  querySelectorAll(selector) {
    if (selectorUsesMobileAction(selector) || selector.includes("mobile-control-button")) {
      return [...this.buttons];
    }
    return [];
  }

  querySelector(selector) {
    if (selector === "canvas" || selector.endsWith(" canvas")) return this.canvas;
    if (selector.startsWith("#")) return this.getElementById(selector.slice(1));
    return this.querySelectorAll(selector)[0] || null;
  }

  createElement(tagName) {
    return new FakeElement({ tagName });
  }
}

class FakeMediaQueryList extends FakeEventTarget {
  constructor(query, device) {
    super();
    this.media = query;
    this.device = device;
  }

  get matches() {
    const query = this.media.toLowerCase();
    const clauses = query.split(",");
    return clauses.some((clause) => {
      let matches = true;
      if (clause.includes("orientation: portrait")) {
        matches &&= this.device.height > this.device.width;
      }
      if (clause.includes("orientation: landscape")) {
        matches &&= this.device.width >= this.device.height;
      }
      if (clause.includes("pointer: coarse") || clause.includes("any-pointer: coarse")) {
        matches &&= this.device.coarse;
      }
      if (clause.includes("pointer: fine") || clause.includes("any-pointer: fine")) {
        matches &&= !this.device.coarse;
      }
      if (clause.includes("hover: none") || clause.includes("any-hover: none")) {
        matches &&= this.device.hoverNone;
      }
      if (clause.includes("hover: hover") || clause.includes("any-hover: hover")) {
        matches &&= !this.device.hoverNone;
      }
      return matches;
    });
  }

  addListener(callback) {
    this.addEventListener("change", callback);
  }

  removeListener(callback) {
    this.removeEventListener("change", callback);
  }
}

class FakeWindow extends FakeEventTarget {
  constructor(device) {
    super();
    this.device = device;
    this.visualViewport = new FakeEventTarget();
    this.screen = {
      orientation: new FakeEventTarget(),
    };
    Object.defineProperty(this.screen.orientation, "type", {
      get: () => device.screenOrientationType ??
        (device.width > device.height ? "landscape-primary" : "portrait-primary"),
    });
    this.mediaQueries = new Map();
  }

  get innerWidth() {
    return this.device.width;
  }

  get innerHeight() {
    return this.device.height;
  }

  matchMedia(query) {
    if (!this.mediaQueries.has(query)) {
      this.mediaQueries.set(query, new FakeMediaQueryList(query, this.device));
    }
    return this.mediaQueries.get(query);
  }
}

class RecordingInputManager {
  constructor() {
    this.held = new Set();
    this.pressed = [];
    this.released = [];
  }

  static token(keyCode, location = 0) {
    return `${Number(keyCode)}:${Number(location || 0)}`;
  }

  onKeyPressed(keyCode, location = 0) {
    const token = RecordingInputManager.token(keyCode, location);
    this.held.add(token);
    this.pressed.push(token);
  }

  onKeyReleased(keyCode, location = 0) {
    const token = RecordingInputManager.token(keyCode, location);
    this.held.delete(token);
    this.released.push(token);
  }

  resetHistory() {
    this.pressed.length = 0;
    this.released.length = 0;
  }
}

const ACTION_KEYS = Object.freeze({
  left: ["65:0", "37:0"],
  right: ["68:0", "39:0"],
  jump: ["32:0", "87:0", "38:0"],
  melee: ["74:0"],
  fireball: ["75:0"],
  dash: ["16:1", "79:0"],
  slam: ["17:1", "73:0"],
  interact: ["40:0", "83:0"],
  pause: ["27:0"],
});

const actionNames = Object.keys(ACTION_KEYS);
const elements = new Map();
const mobileUi = new FakeElement({ id: "mobile-game-ui", classes: ["mobile-game-ui"] });
const rotateGate = new FakeElement({ id: "rotate-device-gate", classes: ["rotate-device-gate"] });
const controls = new FakeElement({ id: "mobile-controls", classes: ["mobile-controls"] });
rotateGate.hidden = true;
controls.hidden = true;
mobileUi.appendChild(rotateGate);
mobileUi.appendChild(controls);
elements.set(mobileUi.id, mobileUi);
elements.set(rotateGate.id, rotateGate);
elements.set(controls.id, controls);

const buttons = actionNames.map((action) => {
  const button = new FakeElement({
    tagName: "button",
    action,
    classes: ["mobile-control-button"],
  });
  button.setAttribute("aria-label", action);
  button.setAttribute("aria-pressed", "false");
  controls.appendChild(button);
  return button;
});
const buttonsByAction = new Map(buttons.map((button) => [button.dataset.mobileAction, button]));

const canvas = new FakeElement({ id: "game-canvas", tagName: "canvas" });
const device = { width: 844, height: 390, coarse: true, hoverNone: true, touchPoints: 5 };
const fakeWindow = new FakeWindow(device);
const fakeDocument = new FakeDocument(elements, buttons, canvas);
fakeDocument.parentEventTarget = fakeWindow;
mobileUi.parentEventTarget = fakeDocument;
canvas.parentEventTarget = fakeDocument;

const navigatorObject = {
  get maxTouchPoints() {
    return device.touchPoints;
  },
  userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)",
  platform: "iPhone",
};

const sceneLoadedCallbacks = [];
const projectContext = {
  gdjs: {
    registerRuntimeSceneLoadedCallback(callback) {
      sceneLoadedCallbacks.push(callback);
    },
  },
  PIXI: {
    Graphics: class {
      beginFill() { return this; }
      drawRoundedRect() { return this; }
      endFill() { return this; }
      lineStyle() { return this; }
      moveTo() { return this; }
      lineTo() { return this; }
      drawPolygon() { return this; }
    },
  },
  window: fakeWindow,
  document: fakeDocument,
  navigator: navigatorObject,
  screen: fakeWindow.screen,
  setTimeout,
  clearTimeout,
  queueMicrotask,
  console,
};
fakeWindow.window = fakeWindow;
fakeWindow.document = fakeDocument;
fakeWindow.navigator = navigatorObject;
vm.createContext(projectContext);
vm.runInContext(fs.readFileSync(projectFile("data.js"), "utf8"), projectContext, {
  filename: projectFile("data.js"),
  timeout: 10_000,
});
vm.runInContext(
  fs.readFileSync(projectFile("custom-controls.js"), "utf8"),
  projectContext,
  { filename: projectFile("custom-controls.js"), timeout: 10_000 },
);

const { gdjs } = projectContext;
assert(typeof gdjs.applyCustomControlProjectData === "function", "Project-data controls hook is missing.");
gdjs.applyCustomControlProjectData(gdjs.projectData);
assertEqual(
  gdjs.projectData.firstLayout,
  "TemplateLevel1",
  "The game does not start directly in Level 1.",
);

const mobileLevel1 = gdjs.projectData.layouts.find(
  (layout) => layout.name === "TemplateLevel1",
);
assert(
  !mobileLevel1.objects.some((object) => object.name === "ControlInstructions") &&
    !mobileLevel1.instances.some((instance) => instance.name === "ControlInstructions"),
  "Desktop control-rune text was added to the mobile scene.",
);

const mobilePlaques = [];
for (const callback of sceneLoadedCallbacks) {
  callback({
    getName: () => "TemplateLevel1",
    getLayer: () => ({
      getRenderer: () => ({
        addRendererObject(rendererObject, zOrder) {
          mobilePlaques.push([rendererObject.name, zOrder]);
        },
      }),
    }),
  });
}
assertEqual(
  JSON.stringify(mobilePlaques),
  JSON.stringify([["NeoAztecStoryPlaque", 199]]),
  "The desktop control-rune plaque was rendered on mobile.",
);

let currentScene = "TitleScreen";
const inputManager = new RecordingInputManager();
const game = {
  getRenderer: () => ({ getCanvas: () => canvas }),
  getInputManager: () => inputManager,
  getSceneStack: () => ({
    getCurrentScene: () => ({ getName: () => currentScene }),
  }),
};

const controller = gdjs.installCustomControls(game);
assert(controller && typeof controller === "object", "installCustomControls must return a controller.");
assert(typeof controller.setScene === "function", "Mobile controller is missing setScene(name).");
assert(typeof controller.refresh === "function", "Mobile controller is missing refresh().");

const setScene = (name) => {
  currentScene = name;
  controller.setScene(name);
  controller.refresh();
};

const setViewport = ({ width, height, coarse = true, hoverNone = true, touchPoints = 5 }) => {
  Object.assign(device, { width, height, coarse, hoverNone, touchPoints });
  fakeWindow.dispatchEvent({ type: "resize" });
  fakeWindow.dispatchEvent({ type: "orientationchange" });
  fakeWindow.visualViewport.dispatchEvent({ type: "resize" });
  for (const mediaQuery of fakeWindow.mediaQueries.values()) {
    mediaQuery.dispatchEvent({ type: "change", matches: mediaQuery.matches, media: mediaQuery.media });
  }
  controller.refresh();
};

const pointerEvent = (type, pointerId, overrides = {}) => ({
  type,
  pointerId,
  pointerType: "touch",
  button: 0,
  buttons: type === "pointerdown" ? 1 : 0,
  bubbles: true,
  ...overrides,
});

const pointerDown = (action, pointerId) => {
  const event = pointerEvent("pointerdown", pointerId);
  buttonsByAction.get(action).dispatchEvent(event);
  assert(event.defaultPrevented, `${action} pointerdown did not prevent browser gestures.`);
};

const pointerRelease = (action, pointerId, type = "pointerup") => {
  buttonsByAction.get(action).dispatchEvent(pointerEvent(type, pointerId));
};

const assertButtonReleased = (action, message) => {
  const button = buttonsByAction.get(action);
  assert(!button.classList.contains("is-pressed"), `${message} Button still has is-pressed.`);
  assertEqual(button.getAttribute("aria-pressed"), "false", `${message} aria-pressed was not reset.`);
};

// Touch-first phones/tablets show controls only in landscape gameplay scenes.
setViewport({ width: 844, height: 390 });
setScene("TemplateLevel1");
assert(fakeDocument.documentElement.classList.contains("mobile-touch-device"), "Touch-first device class is missing.");
assertEqual(controls.hidden, false, "Landscape gameplay controls are hidden.");
assertEqual(rotateGate.hidden, true, "Rotate gate is visible in landscape.");

for (const menuScene of ["TitleScreen", "SaveSlotSelectMenu", "LevelSelect", "PauseMenu"] ) {
  setScene(menuScene);
  assertEqual(controls.hidden, true, `Controls are visible in menu scene ${menuScene}.`);
  assertEqual(rotateGate.hidden, true, `Rotate gate is visible in landscape menu ${menuScene}.`);
}
setScene("TemplateLevel1");

// Every touch action emits all compatibility aliases and releases them cleanly.
let nextPointerId = 10;
for (const [action, expectedKeys] of Object.entries(ACTION_KEYS)) {
  inputManager.resetHistory();
  const pointerId = nextPointerId++;
  pointerDown(action, pointerId);
  assertTokens(inputManager.held, expectedKeys, `${action} emitted the wrong held keys.`);
  assertTokens(inputManager.pressed, expectedKeys, `${action} emitted the wrong press aliases.`);
  assertEqual(buttonsByAction.get(action).getAttribute("aria-pressed"), "true", `${action} did not expose pressed state.`);
  assert(buttonsByAction.get(action).classList.contains("is-pressed"), `${action} did not receive is-pressed.`);

  pointerRelease(action, pointerId);
  assertTokens(inputManager.held, [], `${action} stayed held after pointerup.`);
  assertTokens(inputManager.released, expectedKeys, `${action} emitted the wrong release aliases.`);
  assertButtonReleased(action, `${action} pointerup:`);
}

// Two independent touches may be held and released independently.
inputManager.resetHistory();
pointerDown("left", 101);
pointerDown("jump", 102);
assertTokens(
  inputManager.held,
  [...ACTION_KEYS.left, ...ACTION_KEYS.jump],
  "Left + jump multi-touch did not keep both actions held.",
);
pointerRelease("jump", 102);
assertTokens(inputManager.held, ACTION_KEYS.left, "Releasing jump also released left.");
pointerRelease("left", 101);
assertTokens(inputManager.held, [], "Left remained held after final multi-touch release.");

// Multiple pointers owning one action are reference-counted.
inputManager.resetHistory();
pointerDown("right", 111);
pointerDown("right", 112);
assertTokens(inputManager.pressed, ACTION_KEYS.right, "A second right pointer duplicated key presses.");
pointerRelease("right", 111);
assertTokens(inputManager.held, ACTION_KEYS.right, "Right released before its final pointer owner.");
assertEqual(buttonsByAction.get("right").getAttribute("aria-pressed"), "true", "Right lost pressed state with one owner remaining.");
pointerRelease("right", 112);
assertTokens(inputManager.held, [], "Right remained held after both pointer owners released.");

// Keyboard aliases and touch input can share an internal action safely.
inputManager.resetHistory();
fakeDocument.dispatchEvent({ type: "keydown", code: "ShiftLeft", repeat: false });
fakeDocument.dispatchEvent({ type: "keydown", code: "ShiftRight", repeat: false });
assertTokens(inputManager.held, ["79:0"], "Shift aliases did not share the dash action.");
assertTokens(inputManager.pressed, ["79:0"], "Overlapping Shift aliases duplicated dash presses.");
fakeDocument.dispatchEvent({ type: "keyup", code: "ShiftLeft" });
assertTokens(inputManager.held, ["79:0"], "Dash released while Right Shift remained held.");
pointerDown("dash", 121);
fakeDocument.dispatchEvent({ type: "keyup", code: "ShiftRight" });
assert(inputManager.held.has("79:0"), "Touch dash lost its internal action after keyboard release.");
pointerRelease("dash", 121);
assertTokens(inputManager.held, [], "Dash aliases remained held after their final owner released.");

inputManager.resetHistory();
fakeDocument.dispatchEvent({ type: "keydown", code: "ControlLeft", repeat: false });
fakeDocument.dispatchEvent({ type: "keydown", code: "ControlRight", repeat: false });
assertTokens(inputManager.held, ["73:0"], "Control aliases did not share ground slam.");
fakeDocument.dispatchEvent({ type: "keyup", code: "ControlLeft" });
assertTokens(inputManager.held, ["73:0"], "Ground slam released while Right Control remained held.");
fakeDocument.dispatchEvent({ type: "keyup", code: "ControlRight" });
assertTokens(inputManager.held, [], "Ground slam remained held after both Control keys released.");

// Mouse and touch owners of melee are also reference-counted.
inputManager.resetHistory();
canvas.dispatchEvent({ type: "mousedown", button: 0, bubbles: false });
pointerDown("melee", 131);
pointerRelease("melee", 131);
assertTokens(inputManager.held, ACTION_KEYS.melee, "Touch release incorrectly cleared mouse-held melee.");
fakeWindow.dispatchEvent({ type: "mouseup", button: 0, bubbles: false });
assertTokens(inputManager.held, [], "Mouse-held melee remained after mouseup.");

// Pointer cancellation and lost capture cannot leave a key or visual state stuck.
pointerDown("fireball", 141);
pointerRelease("fireball", 141, "pointercancel");
assertTokens(inputManager.held, [], "pointercancel left fireball held.");
assertButtonReleased("fireball", "pointercancel:");

pointerDown("dash", 142);
pointerRelease("dash", 142, "lostpointercapture");
assertTokens(inputManager.held, [], "lostpointercapture left dash held.");
assertButtonReleased("dash", "lostpointercapture:");

// Window blur releases pointers and keyboard aliases together.
pointerDown("left", 151);
pointerDown("jump", 152);
fakeDocument.dispatchEvent({ type: "keydown", code: "ShiftLeft", repeat: false });
fakeWindow.dispatchEvent({ type: "blur", bubbles: false });
assertTokens(inputManager.held, [], "Window blur left virtual keys held.");
for (const action of ["left", "jump"]) assertButtonReleased(action, "Window blur:");

// Hiding the page releases every input and resets control visuals.
pointerDown("right", 161);
pointerDown("slam", 162);
fakeDocument.hidden = true;
fakeDocument.visibilityState = "hidden";
fakeDocument.dispatchEvent({ type: "visibilitychange", bubbles: false });
assertTokens(inputManager.held, [], "visibilitychange left virtual keys held.");
for (const action of ["right", "slam"]) assertButtonReleased(action, "visibilitychange:");
fakeDocument.hidden = false;
fakeDocument.visibilityState = "visible";
fakeDocument.dispatchEvent({ type: "visibilitychange", bubbles: false });

// Portrait touch devices show the blocking rotate command and release held input.
setScene("TemplateLevel1");
pointerDown("left", 171);
setViewport({ width: 390, height: 844 });
assertEqual(rotateGate.hidden, false, "Portrait rotate gate is hidden.");
assertEqual(controls.hidden, true, "Touch controls remain visible behind the portrait gate.");
assertTokens(inputManager.held, [], "Rotating to portrait left an action held.");
assertButtonReleased("left", "Portrait transition:");

let starts = 0;
controller.startWhenLandscape(() => { starts += 1; });
assertEqual(starts, 0, "Level 1 started behind the portrait gate.");

// A screen change can arrive before the layout and its media query update.
device.screenOrientationType = "landscape-secondary";
fakeWindow.screen.orientation.dispatchEvent({ type: "change" });
assertEqual(rotateGate.hidden, true, "Screen rotation did not dismiss the stale portrait gate.");
assertEqual(starts, 1, "Screen rotation did not start Level 1.");

device.screenOrientationType = "portrait-primary";
fakeWindow.screen.orientation.dispatchEvent({ type: "change" });
assertEqual(rotateGate.hidden, false, "Returning to portrait did not restore the gate.");

// Older Safari can report the turn via window.orientation first.
fakeWindow.orientation = -90;
fakeWindow.dispatchEvent({ type: "orientationchange" });
assertEqual(rotateGate.hidden, true, "The legacy landscape angle left the gate visible.");
delete fakeWindow.orientation;
delete device.screenOrientationType;

setViewport({ width: 1024, height: 768 });
assertEqual(rotateGate.hidden, true, "Rotate gate stayed visible after returning to landscape.");
assertEqual(controls.hidden, false, "Tablet landscape controls did not return.");
assertEqual(starts, 1, "Rotating again restarted Level 1.");

// Source structure: mobile affordances remain accessible and safe-area aware.
const html = fs.readFileSync(projectFile("index.html"), "utf8");
const css = fs.readFileSync(projectFile("mobile-controls.css"), "utf8");
const manifest = JSON.parse(fs.readFileSync(projectFile("manifest.webmanifest"), "utf8"));
const controlSource = fs.readFileSync(projectFile("custom-controls.js"), "utf8");

// Device capability is intentionally decided once during installation. This
// structural assertion covers the desktop exclusion without unrealistically
// changing a running phone into a desktop inside the same controller.
assert(/navigator\.maxTouchPoints/.test(controlSource), "Mobile controls are not gated on touch capability.");
assert(/pointer:\s*coarse/.test(controlSource), "Mobile controls are not gated on a coarse pointer.");
assert(/hover:\s*none/.test(controlSource), "Mobile controls are not gated on a touch-first hover profile.");
assert(/if\s*\(\s*!isTouchFirstDevice\(\)\s*\)\s*return\s+noMobileController/.test(controlSource),
  "Desktop installs do not exit through the disabled mobile controller.");

assert(/name=["']viewport["'][^>]*viewport-fit=cover/i.test(html), "Viewport metadata is missing viewport-fit=cover.");
assert(/href=["']mobile-controls\.css["']/i.test(html), "index.html does not load mobile-controls.css.");
assert(/id=["']rotate-device-gate["']/i.test(html), "Rotate-device gate markup is missing.");
assert(/aria-live=["'](?:assertive|polite)["']/i.test(html), "Rotate-device gate is missing an aria-live announcement.");

const htmlActions = [...html.matchAll(/data-mobile-action=["']([^"']+)["']/gi)].map((match) => match[1]);
assertTokens(htmlActions, actionNames, "Touch-control markup has missing or duplicate actions.");
assert(!htmlActions.includes("heal"), "The removed Heal touch control is still present.");
for (const action of actionNames) {
  const buttonPattern = new RegExp(
    `<button\\b[^>]*data-mobile-action=["']${action}["'][^>]*aria-label=["'][^"']+["']|` +
      `<button\\b[^>]*aria-label=["'][^"']+["'][^>]*data-mobile-action=["']${action}["']`,
    "i",
  );
  assert(buttonPattern.test(html), `The ${action} touch control needs an aria-label.`);
}

assert(/touch-action\s*:\s*none/i.test(css), "Touch controls do not suppress browser touch gestures.");
for (const edge of ["top", "right", "bottom", "left"]) {
  assert(
    css.includes(`env(safe-area-inset-${edge}`),
    `Mobile CSS does not account for the ${edge} safe area.`,
  );
}
assert(/\.mobile-control-button[^}]*min-(?:width|height)\s*:\s*(?:4[4-9]|[5-9]\d)px/is.test(css) ||
  /--mobile-control-size\s*:\s*clamp\(\s*(?:4[4-9]|[5-9]\d)px/i.test(css),
"Touch targets do not declare a minimum size of at least 44px.");
assert(!/url\(\s*["']?(?!data:)/i.test(css), "Mobile CSS references an external url() asset that build-dist will not copy.");

assertEqual(manifest.orientation, "landscape", "The installable game does not prefer landscape orientation.");

console.log("Mobile-control verification passed.");
console.log("Visibility: touch landscape gameplay, portrait gate, menu/desktop hiding.");
console.log("Inputs: all actions, aliases, multi-touch ownership, and fail-safe releases.");
console.log("Structure: viewport, accessible controls, safe areas, CSS, and manifest.");
