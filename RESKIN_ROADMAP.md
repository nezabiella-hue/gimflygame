# Codelamp Platformer Reskin Roadmap

## Purpose

This file is the persistent working plan for reskinning the compiled Codelamp Platformer build. It records what has been audited, what has been organized, the game's structural constraints, and the correct production sequence.

The goal is to replace the visual identity without changing gameplay, collision behavior, animation timing, save data, or level design unless a later task explicitly authorizes those changes.

## Source-of-truth rules

- The files in the project root are the live files used by the exported game.
- `assets/` is an organizational copy library for reviewing and producing the reskin.
- Moving or renaming files inside `assets/` does not update the game.
- Do not move, rename, overwrite, or delete live root assets until a replacement has been approved and backed up.
- Preserve source image dimensions, transparency, frame order, collision assumptions, and filenames during the first replacement pass.
- This is a compiled GDevelop export. The original editable GDevelop project is not present.

## Completed work

- [x] Audited the web export, scene structure, controls, resources, and generated JavaScript.
- [x] Confirmed all directly loaded HTML dependencies exist.
- [x] Validated the top-level JavaScript files for syntax errors.
- [x] Mapped all 12 scenes and the reachable menu/level flow.
- [x] Identified two dormant development scenes: `Template` and `StarterLevel`.
- [x] Measured the three playable level footprints.
- [x] Copied and categorized all 172 PNG assets under `assets/`.
- [x] Verified every categorized copy against its live original by hash.
- [x] Grouped mage frames by action and separated both enemy types.
- [x] Corrected foreground, midground, background, and repeating-texture classifications using the actual GDevelop layer assignments.
- [x] Created an eagle-eye visual-development board from the real assets and scene instances.
- [x] Created the Step 1 planning PDF.
- [x] Created the Step 2 art-direction workbook PDF.

## Existing deliverables

- `reports/game-build-optimization-plan.pdf`
- `reports/reskin-visual-development-board.png`
- `reports/reskin-visual-development-board.html`
- `reports/reskin-first-step-plan.pdf`
- `reports/reskin-first-step-plan.html`
- `reports/reskin-step-2-art-direction.pdf`
- `reports/reskin-step-2-art-direction.html`

## Game measurements

The gameplay camera renders at **640 × 360 px**.

| Level | Coordinate footprint | Approximate camera spans | Notable content |
|---|---:|---:|---|
| Level 1 | 5,768 × 1,888 px | 9.0 wide × 5.2 tall | 77 coins, 4 checkpoints |
| Level 2 | 3,576 × 1,632 px | 5.6 × 4.5 | 88 coins, 31 enemies |
| Level 3 | 2,264 × 1,232 px | 3.5 × 3.4 | 76 coins, 27 enemies |

These are coordinate bounds rather than solid rectangular rooms. The playable routes climb, turn, and use isolated platforms.

## Actual render stack

Listed from nearest to farthest:

1. `UI` — health, timer, coins, FPS
2. `Foreground2` — repeating grass strip
3. `Foreground1` — repeating rock and hill strips
4. Base gameplay layer — mage, enemies, terrain, platforms, props, hazards, coins
5. `Background1` — front mountain
6. `Background2` — middle mountain and front clouds
7. `Background3` — back mountain and back clouds
8. `Background4` — sky gradient

## Key replacement dimensions

| Asset role | Current dimensions |
|---|---:|
| Sky | 640 × 360 |
| Back clouds | 624 × 148 |
| Back mountain | 640 × 232 |
| Front clouds | 608 × 108 |
| Middle mountain | 640 × 236 |
| Front mountain | 638 × 141 |
| Foreground texture strips | 640 × 12 each |
| Modular terrain tiles | 16 × 16 each |
| Mage animation frames | 64 × 64 each |
| BumbleBaddy frames | 16 × 16 each |
| Splooshy frames | 32 × 32 each |

## Asset-library structure

```text
assets/
├── attacks and effects/
├── back ground/
├── characters/
│   ├── mage/
│   │   ├── damaged/
│   │   ├── dash/
│   │   ├── death/
│   │   ├── ground slam/
│   │   ├── idle/
│   │   ├── jump/
│   │   ├── melee attack/
│   │   ├── run/
│   │   └── wall slide/
│   └── enemies/
│       ├── bumble baddy/
│       └── splooshy/
├── environment props/
├── foreground texture/
├── gameplay objects/
├── hud/
├── loading/
├── menus/
├── mid ground/
├── platforms/
│   └── pixel textures/
└── technical/
```

## Production roadmap

### Step 1 — Discovery and visual inventory

**Status:** Complete.

Outputs:

- Reference audit
- Organized asset library
- Render-layer map
- Level measurements
- Eagle-eye level plots
- Combined visual-development board
- First-step PDF

### Step 2 — Art-direction definition

**Status:** Workbook complete; creative decisions still need to be filled and approved.

Use `reports/reskin-step-2-art-direction.pdf` to decide:

- World premise and player fantasy
- Target audience and emotional tone
- Three to five art-direction adjectives
- Reference images and explicit exclusions
- Shape, material, texture, and lighting language
- Palette roles and grayscale/value hierarchy
- Treatment for every render layer
- One selected concept lane for the key visual

Approval output:

- One-sentence creative brief
- Approved reference collection
- Approved palette
- Approved layer-by-layer direction
- Selected key-visual concept

### Step 3 — Produce one 640 × 360 key visual

**Status:** Not started.

The key visual must use the real eight-layer stack and include:

- Sky and all three background depths
- One representative terrain route
- Foreground texture framing
- Mage silhouette
- One enemy
- One collectible
- One hazard or moving platform
- One objective marker
- Representative HUD contrast

Do not produce the full reskin until this frame passes the readability checklist at native resolution.

### Step 4 — Build a prototype asset kit

**Status:** Not started.

Replace one representative item per system:

- Sky
- Back, middle, and front background layers
- Three foreground strips
- Nine-piece 16 × 16 terrain tileset
- Moving or jump-through platform
- One environment prop
- Mage idle/run/jump/attack sample
- One enemy
- Coin, checkpoint, hazard, and finish marker
- One VFX sample
- HUD sample

Integrate this kit into a backup build and test Level 1 before producing every asset.

### Step 5 — Full environment production

**Status:** Not started.

Recommended order:

1. Sky and parallax backgrounds
2. Terrain tiles and traversal platforms
3. Foreground textures
4. Environment props
5. Objectives, collectibles, healing, and hazards

### Step 6 — Character, enemy, and VFX production

**Status:** Not started.

Preserve frame counts and frame dimensions unless gameplay code is deliberately updated and retested.

### Step 7 — HUD, menus, loading, and credits

**Status:** Not started.

Treat menus as the same visual identity, but keep their large backgrounds separate from gameplay parallax art.

### Step 8 — Integration and verification

**Status:** Not started.

Test all menus, save slots, three levels, abilities, enemies, checkpoints, audio, level completion, and browser-console errors after replacement.

## Visual approval principles

- The mage must read immediately against every background depth.
- Solid terrain, jump-through platforms, moving platforms, and hazards must have distinct visual languages.
- Coins and finish objectives need reserved accent colors or unmistakable silhouettes.
- Foreground textures must frame the scene without hiding gameplay.
- Parallax layers should decrease in contrast and detail with distance.
- Repeating images must tile without visible seams.
- All decisions must be tested at 640 × 360, not only at enlarged concept-art size.

## Immediate next action

Fill the Step 2 art-direction workbook and select one concept lane. Once the direction, references, and palette are approved, create the Step 3 640 × 360 key visual before replacing any live game files.
