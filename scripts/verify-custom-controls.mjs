import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const projectRoot = path.resolve(process.cwd(), process.argv[2] || ".");
const projectFile = (name) => path.join(projectRoot, name);

const sceneLoadedCallbacks = [];
const projectContext = {
  gdjs: {
    registerRuntimeSceneLoadedCallback(callback) {
      sceneLoadedCallbacks.push(callback);
    },
  },
  PIXI: {
    Graphics: class {
      constructor() {
        this.name = "";
      }
      beginFill() { return this; }
      drawRoundedRect() { return this; }
      endFill() { return this; }
      lineStyle() { return this; }
      moveTo() { return this; }
      lineTo() { return this; }
      drawPolygon() { return this; }
    },
  },
};
vm.createContext(projectContext);
vm.runInContext(fs.readFileSync(projectFile("data.js"), "utf8"), projectContext);

const listeners = {
  canvas: {},
  window: {},
  document: {},
};
const pressed = [];
const released = [];
const canvas = {
  addEventListener(type, callback) {
    listeners.canvas[type] = callback;
  },
};
projectContext.window = {
  addEventListener(type, callback) {
    listeners.window[type] = callback;
  },
};
projectContext.document = {
  querySelector: () => canvas,
  addEventListener(type, callback) {
    listeners.document[type] = callback;
  },
};
vm.runInContext(fs.readFileSync(projectFile("custom-controls.js"), "utf8"), projectContext);

const { gdjs } = projectContext;
gdjs.applyCustomControlProjectData(gdjs.projectData);

if (gdjs.projectData.firstLayout !== "TemplateLevel1") {
  throw new Error("The game does not start directly in Level 1.");
}

const namedChild = (variable, name) =>
  variable.children.find((child) => child.name === name);
const gameState = gdjs.projectData.variables.find((variable) => variable.name === "gameState");
const keyboard = namedChild(namedChild(namedChild(gameState, "Player"), "controllerScheme"), "Keyboard");
const valueOf = (name) => namedChild(keyboard, name).value;

if (valueOf("dashButton") !== "LShift") throw new Error("Left Shift dash mapping failed.");
if (valueOf("dashButton2") !== "RShift") throw new Error("Right Shift dash mapping failed.");
if (valueOf("groundSlamButton") !== "LControl") throw new Error("Ctrl ground-slam mapping failed.");

const expectedStory =
  "Its a story about a scavenger in a\n" +
  "post apocalyptic neo-aztec ruins,\n" +
  "scavenging for RAM";
const level1 = gdjs.projectData.layouts.find((layout) => layout.name === "TemplateLevel1");
const storyObject = level1.objects.find((object) => object.name === "Instructions1");
const storyInstance = level1.instances.find((instance) => instance.name === "Instructions1");
const controlsObject = level1.objects.find((object) => object.name === "ControlInstructions");
const controlsInstance = level1.instances.find(
  (instance) => instance.name === "ControlInstructions"
);
const expectedDesktopControls =
  "CONTROL RUNES\n" +
  "A / D       MOVE\n" +
  "SPACE       JUMP\n" +
  "LEFT CLICK  ATTACK\n" +
  "RIGHT CLICK FIRE\n" +
  "SHIFT       DASH\n" +
  "CTRL        SLAM\n" +
  "L           HEAL\n" +
  "ESC         PAUSE";
if (storyObject.string !== expectedStory || storyObject.content.text !== expectedStory) {
  throw new Error("The story plaque copy was not applied to TemplateLevel1.");
}
if (
  storyInstance.x !== -216 ||
  storyInstance.y !== 205 ||
  storyInstance.width !== 216 ||
  storyInstance.zOrder !== 200
) {
  throw new Error("The story copy is not positioned above the starting-area tree.");
}
if (
  !controlsObject ||
  controlsObject.string !== expectedDesktopControls ||
  controlsObject.content.text !== expectedDesktopControls ||
  controlsObject.characterSize !== 7 ||
  controlsObject.textAlignment !== "left"
) {
  throw new Error("The readable desktop control-rune legend was not added to Level 1.");
}
if (
  !controlsInstance ||
  controlsInstance.x !== -376 ||
  controlsInstance.y !== 142 ||
  controlsInstance.width !== 132 ||
  controlsInstance.height !== 92 ||
  controlsInstance.zOrder !== 202
) {
  throw new Error("The control-rune legend is not positioned at the upper-left start area.");
}
for (const sceneName of ["Template", "StarterLevel"]) {
  const layout = gdjs.projectData.layouts.find((candidate) => candidate.name === sceneName);
  const instructions = layout.objects.find((object) => object.name === "Instructions1");
  if (instructions.string !== "" || instructions.content.text !== "") {
    throw new Error(`The old controls text remains in ${sceneName}.`);
  }
}

const plaqueRenderObjects = [];
for (const callback of sceneLoadedCallbacks) {
  callback({
    getName: () => "TemplateLevel1",
    getLayer: () => ({
      getRenderer: () => ({
        addRendererObject(rendererObject, zOrder) {
          plaqueRenderObjects.push([rendererObject, zOrder]);
        },
      }),
    }),
  });
}
if (
  plaqueRenderObjects.length !== 2 ||
  plaqueRenderObjects[0][0].name !== "NeoAztecStoryPlaque" ||
  plaqueRenderObjects[0][1] !== 199 ||
  plaqueRenderObjects[1][0].name !== "NeoAztecControlInstructionsPlaque" ||
  plaqueRenderObjects[1][1] !== 201
) {
  throw new Error("The native-styled story and control plaques were not added correctly.");
}

const inputManager = {
  onKeyPressed(keyCode, location) {
    pressed.push([keyCode, location]);
  },
  onKeyReleased(keyCode, location) {
    released.push([keyCode, location]);
  },
};
const game = {
  getRenderer: () => ({ getCanvas: () => canvas }),
  getInputManager: () => inputManager,
};
gdjs.installCustomControls(game);

const mouseEvent = (button) => ({ button, preventDefault() {} });
listeners.canvas.mousedown(mouseEvent(0));
listeners.window.mouseup(mouseEvent(0));
listeners.canvas.mousedown(mouseEvent(2));
listeners.window.mouseup(mouseEvent(2));
listeners.document.keydown({ code: "ShiftLeft", repeat: false });
listeners.document.keyup({ code: "ShiftLeft" });
listeners.document.keydown({ code: "ShiftRight", repeat: false });
listeners.document.keyup({ code: "ShiftRight" });
listeners.document.keydown({ code: "ControlLeft", repeat: false });
listeners.document.keyup({ code: "ControlLeft" });
listeners.document.keydown({ code: "ControlRight", repeat: false });
listeners.document.keyup({ code: "ControlRight" });
listeners.canvas.mousedown(mouseEvent(0));
listeners.window.blur();

const hasEvent = (events, keyCode, location) =>
  events.some(([actualKeyCode, actualLocation]) =>
    actualKeyCode === keyCode && actualLocation === location
  );

if (!hasEvent(pressed, 74, 0) || !hasEvent(released, 74, 0)) {
  throw new Error("Left-click melee press/release bridge failed.");
}
if (!hasEvent(pressed, 75, 0) || !hasEvent(released, 75, 0)) {
  throw new Error("Right-click fireball press/release bridge failed.");
}
if (!hasEvent(pressed, 79, 0) || !hasEvent(released, 79, 0)) {
  throw new Error("Shift-to-dash alias press/release failed.");
}
if (!hasEvent(pressed, 73, 0) || !hasEvent(released, 73, 0)) {
  throw new Error("Ctrl-to-ground-slam alias press/release failed.");
}

const html = fs.readFileSync(projectFile("index.html"), "utf8");
if (!html.includes('<script src="custom-controls.js"')) {
  throw new Error("index.html does not load custom-controls.js.");
}
if (html.indexOf('src="custom-controls.js"') < html.indexOf('src="data.js"')) {
  throw new Error("custom-controls.js must load after data.js.");
}
if (html.indexOf("applyCustomControlProjectData") > html.indexOf("new gdjs.RuntimeGame")) {
  throw new Error("Project-data control overrides must run before RuntimeGame construction.");
}

console.log("Custom-control verification passed.");
console.log("Mappings: Shift = dash, Ctrl = ground slam.");
console.log("Mouse bridges: left = melee, right = fireball.");
console.log("Story/control plaques, removed old text, and index integration verified.");
