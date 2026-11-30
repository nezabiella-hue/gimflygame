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

  const GAMEPLAY_SCENES = new Set([
    "Template",
    "StarterLevel",
    "TemplateLevel1",
    "TemplateLevel2",
    "TemplateLevel3",
  ]);

  const MOBILE_ACTION_KEYS = Object.freeze({
    left: [{ keyCode: 65 }, { keyCode: 37 }], // A + Left
    right: [{ keyCode: 68 }, { keyCode: 39 }], // D + Right
    jump: [{ keyCode: 32 }, { keyCode: 87 }, { keyCode: 38 }], // Space + W + Up
    melee: [{ keyCode: INTERNAL_MELEE_KEY_CODE }],
    fireball: [{ keyCode: INTERNAL_FIREBALL_KEY_CODE }],
    // Emit both the readable modifier mapping and the original action key so
    // current and older save slots respond to the same touch control.
    dash: [
      { keyCode: 16, location: 1 }, // Left Shift
      { keyCode: INTERNAL_DASH_KEY_CODE },
    ],
    slam: [
      { keyCode: 17, location: 1 }, // Left Control
      { keyCode: INTERNAL_GROUND_SLAM_KEY_CODE },
    ],
    interact: [{ keyCode: 40 }, { keyCode: 83 }], // Down + S
    pause: [{ keyCode: 27 }], // Escape
  });

  const STORY_SCENE = "TemplateLevel1";
  const LEVEL_THEME = "Template Level Theme Loopable2.mp3";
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
  const CONTROLS_SIGN = {
    name: "ControlInstructions",
    x: -386,
    y: 132,
    width: 152,
    height: 112,
    textX: -376,
    textY: 142,
    textWidth: 132,
    textHeight: 92,
    zOrder: 201,
    textZOrder: 202,
  };

  const DESKTOP_CONTROL_SIGN_TEXT =
    "CONTROL RUNES\n" +
    "A / D       MOVE\n" +
    "SPACE       JUMP\n" +
    "LEFT CLICK  ATTACK\n" +
    "RIGHT CLICK FIRE\n" +
    "SHIFT       DASH\n" +
    "CTRL        SLAM\n" +
    "L           HEAL\n" +
    "ESC         PAUSE";

  let mobileControlsController = null;

  const isTouchFirstDevice = () => {
    if (typeof window === "undefined" || typeof navigator === "undefined") return false;
    const touchPoints = Number(navigator.maxTouchPoints || 0);
    const hasTouchEvent = "ontouchstart" in window;
    if (touchPoints < 1 && !hasTouchEvent) return false;
    // An iPad can report a fine primary pointer when a trackpad is connected.
    if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && touchPoints > 1)) return true;
    if (typeof window.matchMedia !== "function") return touchPoints > 0;
    return (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(hover: none)").matches
    );
  };

  // GDevelop's generated fullscreen call intentionally ignores the returned
  // promise. Browsers reject it when a scene requests fullscreen without a
  // fresh user gesture, so attach a quiet rejection handler while preserving
  // successful fullscreen requests made from actual taps/clicks.
  const rootElement =
    typeof document !== "undefined" ? document.documentElement : null;
  if (
    rootElement &&
    typeof rootElement.requestFullscreen === "function" &&
    !rootElement.__codelampFullscreenGuard
  ) {
    const requestFullscreen = rootElement.requestFullscreen;
    rootElement.requestFullscreen = function (...args) {
      const request = requestFullscreen.apply(this, args);
      if (request && typeof request.catch === "function") request.catch(() => {});
      return request;
    };
    rootElement.__codelampFullscreenGuard = true;
  }

  const findNamedChild = (variable, name) =>
    variable && Array.isArray(variable.children)
      ? variable.children.find((child) => child.name === name)
      : undefined;

  /** Apply mappings before RuntimeGame copies projectData into runtime state. */
  gdjs.applyCustomControlProjectData = function (projectData) {
    // Open directly in Level 1. The original title, save-slot, and level-select
    // scenes remain available to generated events, but are no longer shown at
    // startup.
    projectData.firstLayout = STORY_SCENE;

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

      // Touch devices already have labeled controls over the game. Keep this
      // world-space legend desktop-only so the mobile opening stays clear.
      if (isTouchFirstDevice()) continue;

      // Add a second, event-free GDevelop text object at the upper-left of the
      // opening area. The vertical key/value layout is quicker to scan while
      // keeping the sign clear of the story plaque and HUD.
      if (!(layout.objects || []).some((object) => object.name === CONTROLS_SIGN.name)) {
        const signText = DESKTOP_CONTROL_SIGN_TEXT;
        const controlObject = JSON.parse(JSON.stringify(instructions));
        Object.assign(controlObject, {
          name: CONTROLS_SIGN.name,
          persistentUuid: "8d15db19-15a4-4d41-8e3d-15ac73f3c520",
          bold: true,
          characterSize: 7,
          string: signText,
          textAlignment: "left",
          color: { r: 238, g: 226, b: 174 },
        });
        Object.assign(controlObject.content, {
          bold: true,
          characterSize: 7,
          color: "238;226;174",
          isOutlineEnabled: true,
          isShadowEnabled: true,
          lineHeight: 10,
          outlineColor: "32;21;12",
          outlineThickness: 1,
          shadowAngle: 45,
          shadowBlurRadius: 0,
          shadowColor: "12;16;10",
          shadowDistance: 1,
          shadowOpacity: 180,
          text: signText,
          textAlignment: "left",
          verticalTextAlignment: "top",
        });
        layout.objects.push(controlObject);

        const controlInstance = {
          angle: 0,
          customSize: true,
          height: CONTROLS_SIGN.textHeight,
          layer: "",
          name: CONTROLS_SIGN.name,
          persistentUuid: "f421cdac-7276-48d0-bb50-48576df0c1aa",
          width: CONTROLS_SIGN.textWidth,
          x: CONTROLS_SIGN.textX,
          y: CONTROLS_SIGN.textY,
          zOrder: CONTROLS_SIGN.textZOrder,
          numberProperties: [],
          stringProperties: [],
          initialVariables: [],
        };
        layout.instances.push(controlInstance);
      }
    }
  };

  const createNeoAztecPlaque = (config, name) => {
    const { x, y, width, height } = config;
    const plaque = new PIXI.Graphics();
    plaque.name = name;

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

    return plaque;
  };

  /** Draw native world-space plaques at the opening of Level 1. */
  gdjs.registerRuntimeSceneLoadedCallback((runtimeScene) => {
    if (runtimeScene.getName() !== STORY_SCENE || typeof PIXI === "undefined") return;

    const renderer = runtimeScene.getLayer("").getRenderer();
    const storyPlaque = createNeoAztecPlaque(STORY_PLAQUE, "NeoAztecStoryPlaque");
    renderer.addRendererObject(storyPlaque, STORY_PLAQUE.zOrder);

    if (!isTouchFirstDevice()) {
      const controlsPlaque = createNeoAztecPlaque(
        CONTROLS_SIGN,
        "NeoAztecControlInstructionsPlaque"
      );
      renderer.addRendererObject(controlsPlaque, CONTROLS_SIGN.zOrder);
    }
  });

  /** Install desktop aliases and a source-aware mobile input bridge. */
  gdjs.installCustomControls = function (game) {
    const renderer = game.getRenderer();
    const canvas = renderer.getCanvas ? renderer.getCanvas() : document.querySelector("canvas");
    const inputManager = game.getInputManager();
    if (!canvas || !inputManager) return null;

    const soundManager = game.getSoundManager?.();
    if (soundManager && globalThis.Howler?.usingWebAudio) {
      // GDevelop still owns the music channel, volume, and level transitions.
      // Use Howler's Web Audio backend for the theme so playback can queue on
      // its shared context while the browser is waiting for a player gesture.
      const createSound = soundManager.createHowlerSound.bind(soundManager);
      soundManager.createHowlerSound = (resource, music, ...settings) =>
        createSound(resource, music && resource !== LEVEL_THEME, ...settings);
    }

    // Each virtual key can be owned by several sources at once (for example,
    // two fingers on Jump or both Shift keys). The runtime sees one press on
    // the first owner and one release after the final owner lets go.
    const virtualKeys = new Map();
    const tokenFor = (keyCode, location = 0) => `${keyCode}:${location}`;

    const pressVirtualKey = (keyCode, location = 0, source = "unknown") => {
      const token = tokenFor(keyCode, location);
      let virtualKey = virtualKeys.get(token);
      if (!virtualKey) {
        virtualKey = { keyCode, location, sources: new Set() };
        virtualKeys.set(token, virtualKey);
      }
      if (virtualKey.sources.has(source)) return;
      const wasReleased = virtualKey.sources.size === 0;
      virtualKey.sources.add(source);
      if (wasReleased) inputManager.onKeyPressed(keyCode, location);
    };

    const releaseVirtualKey = (keyCode, location = 0, source = "unknown") => {
      const token = tokenFor(keyCode, location);
      const virtualKey = virtualKeys.get(token);
      if (!virtualKey || !virtualKey.sources.delete(source)) return;
      if (virtualKey.sources.size > 0) return;
      virtualKeys.delete(token);
      inputManager.onKeyReleased(keyCode, location);
    };

    const releaseSource = (source) => {
      for (const virtualKey of Array.from(virtualKeys.values())) {
        releaseVirtualKey(virtualKey.keyCode, virtualKey.location, source);
      }
    };

    const releaseAllVirtualKeys = () => {
      for (const virtualKey of Array.from(virtualKeys.values())) {
        virtualKeys.delete(tokenFor(virtualKey.keyCode, virtualKey.location));
        inputManager.onKeyReleased(virtualKey.keyCode, virtualKey.location);
      }
    };

    const mouseButtonToKeyCode = new Map([
      [0, INTERNAL_MELEE_KEY_CODE],
      [2, INTERNAL_FIREBALL_KEY_CODE],
    ]);

    canvas.addEventListener("mousedown", (event) => {
      const keyCode = mouseButtonToKeyCode.get(event.button);
      if (keyCode === undefined) return;
      event.preventDefault();
      pressVirtualKey(keyCode, 0, `mouse:${event.button}`);
    });

    // Listen on window so releasing outside the canvas cannot leave an attack
    // input stuck in the pressed state.
    window.addEventListener("mouseup", (event) => {
      const keyCode = mouseButtonToKeyCode.get(event.button);
      if (keyCode === undefined) return;
      event.preventDefault();
      releaseVirtualKey(keyCode, 0, `mouse:${event.button}`);
    });

    document.addEventListener("keydown", (event) => {
      if (event.repeat) return;
      if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
        pressVirtualKey(INTERNAL_DASH_KEY_CODE, 0, `keyboard:${event.code}`);
      }
      if (event.code === "ControlLeft" || event.code === "ControlRight") {
        pressVirtualKey(
          INTERNAL_GROUND_SLAM_KEY_CODE,
          0,
          `keyboard:${event.code}`
        );
      }
    });

    document.addEventListener("keyup", (event) => {
      if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
        releaseVirtualKey(INTERNAL_DASH_KEY_CODE, 0, `keyboard:${event.code}`);
      }
      if (event.code === "ControlLeft" || event.code === "ControlRight") {
        releaseVirtualKey(
          INTERNAL_GROUND_SLAM_KEY_CODE,
          0,
          `keyboard:${event.code}`
        );
      }
    });

    const createMobileController = () => {
      const noMobileController = {
        isEnabled: false,
        setScene() {},
        startWhenLandscape(start) { start(); },
        refresh() {},
        releaseAll: releaseAllVirtualKeys,
      };
      if (!isTouchFirstDevice()) return noMobileController;

      const htmlRoot = document.documentElement;
      const controls = document.getElementById("mobile-controls");
      const rotateGate = document.getElementById("rotate-device-gate");
      const buttons = Array.from(
        document.querySelectorAll("[data-mobile-action]")
      );
      if (!htmlRoot || !controls || !rotateGate || buttons.length === 0) {
        return noMobileController;
      }

      htmlRoot.classList.add("mobile-touch-device");

      let currentScene = "";
      let pendingStart = null;
      let rotationTimer;
      const activePointers = new Map();
      const pointersByAction = new Map();
      const screenOrientation = window.screen?.orientation;
      const viewport = window.visualViewport;
      const orientationQuery =
        typeof window.matchMedia === "function"
          ? window.matchMedia("(orientation: portrait)")
          : null;

      const setButtonPressed = (button, pressed) => {
        button.classList.toggle("is-pressed", pressed);
        button.setAttribute("aria-pressed", String(pressed));
      };

      const updateActionPressedState = (action) => {
        const pressed = (pointersByAction.get(action) || new Set()).size > 0;
        for (const button of buttons) {
          if (button.dataset.mobileAction === action) {
            setButtonPressed(button, pressed);
          }
        }
      };

      const releasePointer = (pointerId) => {
        const pointer = activePointers.get(pointerId);
        if (!pointer) return;
        activePointers.delete(pointerId);
        releaseSource(pointer.source);

        const actionPointers = pointersByAction.get(pointer.action);
        if (actionPointers) {
          actionPointers.delete(pointerId);
          if (actionPointers.size === 0) pointersByAction.delete(pointer.action);
        }
        updateActionPressedState(pointer.action);
      };

      const releaseAll = () => {
        for (const pointerId of Array.from(activePointers.keys())) {
          releasePointer(pointerId);
        }
        for (const button of buttons) setButtonPressed(button, false);
        pointersByAction.clear();
        releaseAllVirtualKeys();
      };

      const isPortrait = () => {
        // On rotation, the layout media query can still report the old
        // viewport while the screen or visual viewport has already changed.
        if (window.innerWidth > window.innerHeight || viewport?.width > viewport?.height) {
          return false;
        }
        if (screenOrientation?.type?.startsWith("landscape") || Math.abs(window.orientation) === 90) {
          return false;
        }
        return orientationQuery?.matches ?? window.innerHeight >= window.innerWidth;
      };

      const refresh = () => {
        const portrait = isPortrait();
        const showControls = !portrait && GAMEPLAY_SCENES.has(currentScene);

        rotateGate.hidden = !portrait;
        rotateGate.setAttribute("aria-hidden", String(!portrait));
        controls.hidden = !showControls;
        controls.setAttribute("aria-hidden", String(!showControls));

        if (!showControls) releaseAll();
        if (!portrait && pendingStart) {
          const start = pendingStart;
          pendingStart = null;
          start();
        }
      };

      const refreshAfterRotation = () => {
        refresh();
        // Some mobile browsers publish the final dimensions after the event.
        clearTimeout(rotationTimer);
        rotationTimer = setTimeout(() => {
          renderer.updateRendererSize?.();
          refresh();
        }, 250);
      };

      for (const button of buttons) {
        const action = button.dataset.mobileAction;
        const keys = MOBILE_ACTION_KEYS[action];
        if (!keys) continue;
        setButtonPressed(button, false);

        button.addEventListener("pointerdown", (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (activePointers.has(event.pointerId)) return;

          const source = `touch:${event.pointerId}`;
          activePointers.set(event.pointerId, { action, source });
          if (!pointersByAction.has(action)) pointersByAction.set(action, new Set());
          pointersByAction.get(action).add(event.pointerId);
          updateActionPressedState(action);

          if (button.setPointerCapture) {
            try {
              button.setPointerCapture(event.pointerId);
            } catch (_error) {
              // Some older WebViews expose the API without supporting capture.
            }
          }
          for (const key of keys) {
            pressVirtualKey(key.keyCode, key.location || 0, source);
          }
        });

        const finishPointer = (event) => {
          event.preventDefault();
          event.stopPropagation();
          releasePointer(event.pointerId);
        };
        button.addEventListener("pointerup", finishPointer);
        button.addEventListener("pointercancel", finishPointer);
        button.addEventListener("lostpointercapture", finishPointer);
        button.addEventListener("contextmenu", (event) => event.preventDefault());
        button.addEventListener("dragstart", (event) => event.preventDefault());
      }

      // Pointer capture is widely supported, but the window listeners make
      // releases reliable in older Android WebViews as well.
      window.addEventListener("pointerup", (event) => releasePointer(event.pointerId));
      window.addEventListener("pointercancel", (event) => releasePointer(event.pointerId));

      window.addEventListener("resize", refresh);
      window.addEventListener("orientationchange", refreshAfterRotation);
      window.addEventListener("pageshow", refreshAfterRotation);
      screenOrientation?.addEventListener?.("change", refreshAfterRotation);
      viewport?.addEventListener?.("resize", refresh);
      if (orientationQuery && orientationQuery.addEventListener) {
        orientationQuery.addEventListener("change", refresh);
      } else if (orientationQuery && orientationQuery.addListener) {
        orientationQuery.addListener(refresh);
      }

      refresh();
      return {
        isEnabled: true,
        setScene(sceneName) {
          currentScene = sceneName || "";
          refresh();
        },
        startWhenLandscape(start) {
          pendingStart = start;
          refresh();
        },
        refresh,
        releaseAll,
      };
    };

    const controller = createMobileController();
    mobileControlsController = controller;

    const releaseEverything = () => controller.releaseAll();
    window.addEventListener("blur", releaseEverything);
    window.addEventListener("pagehide", releaseEverything);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") releaseEverything();
    });

    return controller;
  };

  const setMobileControlsScene = (runtimeScene) => {
    if (mobileControlsController) {
      mobileControlsController.setScene(runtimeScene ? runtimeScene.getName() : "");
    }
  };

  // Scene-stack callbacks keep the HUD out of menus and release held inputs
  // before a pause or scene transition. Resume restores it to gameplay.
  gdjs.registerRuntimeSceneLoadedCallback(setMobileControlsScene);
  if (gdjs.registerRuntimeScenePausedCallback) {
    gdjs.registerRuntimeScenePausedCallback(() => setMobileControlsScene(null));
  }
  if (gdjs.registerRuntimeSceneResumedCallback) {
    gdjs.registerRuntimeSceneResumedCallback(setMobileControlsScene);
  }
  if (gdjs.registerRuntimeSceneUnloadingCallback) {
    gdjs.registerRuntimeSceneUnloadingCallback(() => setMobileControlsScene(null));
  }
})();
