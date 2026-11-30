/**
 * Control overrides for the compiled GDevelop export.
 *
 * New mouse/keyboard controls are translated to the original internal action
 * keys so attack state, cooldowns, releases, sounds, animations, old save
 * slots, and gamepad logic keep using the generated event pipeline unchanged.
 */
(function () {
  "use strict";

  const INTERNAL_MELEE_KEY_CODE = 74; // J
  const INTERNAL_FIREBALL_KEY_CODE = 75; // K
  const INTERNAL_DASH_KEY_CODE = 79; // O
  const INTERNAL_GROUND_SLAM_KEY_CODE = 73; // I

  const STORY_SCENE = "TemplateLevel1";
  const STORY_TEXT =
    "Its a story about a scavenger in a\n" +
    "post apocalyptic neo-aztec ruins,\n" +
    "scavenging for RAM";
  const STORY_PLAQUE = {
    x: -228,
    y: 196,
    width: 240,
    height: 64,
    textX: -216,
    textY: 205,
    textWidth: 216,
    zOrder: 199,
    textZOrder: 200,
  };

  const findNamedChild = (variable, name) =>
    variable && Array.isArray(variable.children)
      ? variable.children.find((child) => child.name === name)
      : undefined;

  /** Apply mappings before RuntimeGame copies projectData into runtime state. */
  gdjs.applyCustomControlProjectData = function (projectData) {
    const gameState = Array.isArray(projectData.variables)
      ? projectData.variables.find((variable) => variable.name === "gameState")
      : undefined;
    const player = findNamedChild(gameState, "Player");
    const controllerScheme = findNamedChild(player, "controllerScheme");
    const keyboard = findNamedChild(controllerScheme, "Keyboard");

    const setKeyboardMapping = (name, value) => {
      const mapping = findNamedChild(keyboard, name);
      if (mapping) mapping.value = value;
    };

    // New games use these readable mappings directly. The input aliases below
    // also emit the original O/I actions so older save slots cannot restore
    // stale mappings and disable Shift/Ctrl.
    setKeyboardMapping("dashButton", "LShift");
    setKeyboardMapping("dashButton2", "RShift");
    setKeyboardMapping("groundSlamButton", "LControl");

    const instructionScenes = new Set(["Template", "StarterLevel", STORY_SCENE]);

    for (const layout of projectData.layouts || []) {
      if (!instructionScenes.has(layout.name)) continue;
      const instructions = (layout.objects || []).find(
        (object) => object.name === "Instructions1"
      );
      if (!instructions) continue;

      // Remove the original black control tutorial everywhere it was used.
      const text = layout.name === STORY_SCENE ? STORY_TEXT : "";
      instructions.string = text;
      if (instructions.content) instructions.content.text = text;

      if (layout.name !== STORY_SCENE) continue;

      // Restyle the existing world-space text so it remains part of the map.
      instructions.bold = true;
      instructions.characterSize = 10;
      instructions.textAlignment = "center";
      instructions.color = { r: 238, g: 226, b: 174 };

      if (instructions.content) {
        Object.assign(instructions.content, {
          bold: true,
          characterSize: 10,
          color: "238;226;174",
          isOutlineEnabled: true,
          isShadowEnabled: true,
          lineHeight: 14,
          outlineColor: "32;21;12",
          outlineThickness: 1,
          shadowAngle: 45,
          shadowBlurRadius: 0,
          shadowColor: "12;16;10",
          shadowDistance: 1,
          shadowOpacity: 180,
          text,
          textAlignment: "center",
          verticalTextAlignment: "top",
        });
      }

      const instance = (layout.instances || []).find(
        (item) => item.name === "Instructions1"
      );
      if (instance) {
        Object.assign(instance, {
          customSize: true,
          height: 46,
          width: STORY_PLAQUE.textWidth,
          x: STORY_PLAQUE.textX,
          y: STORY_PLAQUE.textY,
          zOrder: STORY_PLAQUE.textZOrder,
        });
      }
    }
  };

  /** Draw the story plaque behind Instructions1 on the base gameplay layer. */
  gdjs.registerRuntimeSceneLoadedCallback((runtimeScene) => {
    if (runtimeScene.getName() !== STORY_SCENE || typeof PIXI === "undefined") return;

    const { x, y, width, height, zOrder } = STORY_PLAQUE;
    const plaque = new PIXI.Graphics();
    plaque.name = "NeoAztecStoryPlaque";

    // Soft world-space shadow, then a dark moss/obsidian face.
    plaque.beginFill(0x10160f, 0.58);
    plaque.drawRoundedRect(x + 3, y + 4, width, height, 5);
    plaque.endFill();

    plaque.lineStyle(2, 0x4b301c, 1);
    plaque.beginFill(0x253629, 0.96);
    plaque.drawRoundedRect(x, y, width, height, 5);
    plaque.endFill();

    // A restrained carved-gold inner frame.
    plaque.lineStyle(1, 0xc6a44a, 0.95);
    plaque.drawRoundedRect(x + 4, y + 4, width - 8, height - 8, 3);

    // Stepped corner cuts echo the ruin and platform motifs.
    plaque.lineStyle(1, 0x7fa13c, 0.95);
    plaque.moveTo(x + 8, y + 15);
    plaque.lineTo(x + 8, y + 8);
    plaque.lineTo(x + 28, y + 8);
    plaque.moveTo(x + width - 8, y + 15);
    plaque.lineTo(x + width - 8, y + 8);
    plaque.lineTo(x + width - 28, y + 8);
    plaque.moveTo(x + 8, y + height - 15);
    plaque.lineTo(x + 8, y + height - 8);
    plaque.lineTo(x + 28, y + height - 8);
    plaque.moveTo(x + width - 8, y + height - 15);
    plaque.lineTo(x + width - 8, y + height - 8);
    plaque.lineTo(x + width - 28, y + height - 8);

    // Small RAM-green glyph at the crown of the plaque.
    const centerX = x + width / 2;
    plaque.lineStyle(1, 0x302412, 1);
    plaque.beginFill(0xa9c93c, 1);
    plaque.drawPolygon([
      centerX,
      y + 2,
      centerX + 4,
      y + 6,
      centerX,
      y + 10,
      centerX - 4,
      y + 6,
    ]);
    plaque.endFill();

    runtimeScene.getLayer("").getRenderer().addRendererObject(plaque, zOrder);
  });

  /** Install mouse-to-action and right-Ctrl aliases after standard events. */
  gdjs.installCustomControls = function (game) {
    const renderer = game.getRenderer();
    const canvas = renderer.getCanvas ? renderer.getCanvas() : document.querySelector("canvas");
    const inputManager = game.getInputManager();
    if (!canvas || !inputManager) return;

    const heldVirtualKeys = new Set();
    const mouseButtonToKeyCode = new Map([
      [0, INTERNAL_MELEE_KEY_CODE],
      [2, INTERNAL_FIREBALL_KEY_CODE],
    ]);

    const pressVirtualKey = (keyCode, location = 0) => {
      const token = `${keyCode}:${location}`;
      if (heldVirtualKeys.has(token)) return;
      heldVirtualKeys.add(token);
      inputManager.onKeyPressed(keyCode, location);
    };

    const releaseVirtualKey = (keyCode, location = 0) => {
      const token = `${keyCode}:${location}`;
      if (!heldVirtualKeys.has(token)) return;
      heldVirtualKeys.delete(token);
      inputManager.onKeyReleased(keyCode, location);
    };

    canvas.addEventListener("mousedown", (event) => {
      const keyCode = mouseButtonToKeyCode.get(event.button);
      if (keyCode === undefined) return;
      event.preventDefault();
      pressVirtualKey(keyCode);
    });

    // Listen on window so releasing outside the canvas cannot leave an attack
    // input stuck in the pressed state.
    window.addEventListener("mouseup", (event) => {
      const keyCode = mouseButtonToKeyCode.get(event.button);
      if (keyCode === undefined) return;
      event.preventDefault();
      releaseVirtualKey(keyCode);
    });

    document.addEventListener("keydown", (event) => {
      if (event.repeat) return;
      if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
        pressVirtualKey(INTERNAL_DASH_KEY_CODE);
      }
      if (event.code === "ControlLeft" || event.code === "ControlRight") {
        pressVirtualKey(INTERNAL_GROUND_SLAM_KEY_CODE);
      }
    });

    document.addEventListener("keyup", (event) => {
      if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
        releaseVirtualKey(INTERNAL_DASH_KEY_CODE);
      }
      if (event.code === "ControlLeft" || event.code === "ControlRight") {
        releaseVirtualKey(INTERNAL_GROUND_SLAM_KEY_CODE);
      }
    });

    window.addEventListener("blur", () => {
      for (const token of Array.from(heldVirtualKeys)) {
        const [keyCode, location] = token.split(":").map(Number);
        releaseVirtualKey(keyCode, location);
      }
    });
  };
})();
