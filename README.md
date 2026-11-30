# Gimfly Game

A browser-based pixel platformer exported from GDevelop, with custom controls, animated characters, enemies, audio, save slots, and multiple interface screens.

## Run locally

On Windows, double-click `Play Game.bat`.

Or use Node.js from a terminal:

```sh
npm install
npm run build
npm run preview:dist
```

Then open <http://127.0.0.1:8010>.

## Verify the game

```sh
npm run verify
```

This verifies the custom controls, builds the distributable game, audits the build, and verifies the built controls.

## Sprite showcase

The `sprite-gifs-4x` directory contains looping 4× GIF exports of every multi-frame sprite animation. Regenerate them with:

```sh
npm run export:sprite-gifs
```

The original sprite images remain unchanged.
