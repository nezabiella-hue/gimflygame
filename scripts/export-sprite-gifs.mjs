import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const SCALE = 4;
const OUTPUT_DIRECTORY_NAME = "sprite-gifs-4x";
const PROJECT_DATA_MARKER = "gdjs.projectData = ";
const PROJECT_DATA_END_MARKER = ";\ngdjs.runtimeGameOptions";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const outputDirectory = path.join(projectDirectory, OUTPUT_DIRECTORY_NAME);

const slugify = (value) =>
  value
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

const normalizeObjectName = (name) => (name === "Player2" ? "Player" : name);

const loadProjectData = async () => {
  const source = await fs.readFile(path.join(projectDirectory, "data.js"), "utf8");
  const jsonStart = source.indexOf(PROJECT_DATA_MARKER);
  const jsonEnd = source.indexOf(PROJECT_DATA_END_MARKER, jsonStart);

  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error("Could not locate the GDevelop project data in data.js.");
  }

  return JSON.parse(source.slice(jsonStart + PROJECT_DATA_MARKER.length, jsonEnd));
};

const createResourceMap = (projectData) => {
  const resources = new Map();

  for (const resource of projectData.resources?.resources ?? []) {
    if (resource.kind !== "image") continue;

    const aliases = new Set([
      resource.name,
      resource.name.replaceAll("\\", "/"),
      resource.name.replaceAll("/", "\\"),
      resource.file,
      resource.file.replaceAll("\\", "/"),
      resource.file.replaceAll("/", "\\"),
    ]);

    for (const alias of aliases) resources.set(alias, resource.file);
  }

  return resources;
};

const collectAnimationCandidates = (projectData) => {
  const candidates = [];

  const visit = (value) => {
    if (!value || typeof value !== "object") return;

    if (value.type === "Sprite" && Array.isArray(value.animations)) {
      value.animations.forEach((animation, animationIndex) => {
        (animation.directions ?? []).forEach((direction, directionIndex) => {
          const sprites = direction.sprites ?? [];
          if (sprites.length < 2) return;

          candidates.push({
            object: normalizeObjectName(value.name),
            animation: animation.name || `animation-${animationIndex}`,
            direction: directionIndex,
            frameResources: sprites.map((sprite) => sprite.image),
            sourceDelayMs: Math.round(direction.timeBetweenFrames * 1000),
            sourceLooping: Boolean(direction.looping),
          });
        });
      });
    }

    if (Array.isArray(value)) {
      for (const child of value) visit(child);
      return;
    }

    for (const child of Object.values(value)) visit(child);
  };

  visit(projectData);
  return candidates;
};

const resolveFramePath = (resourceName, resourceMap) => {
  const aliases = [
    resourceName,
    resourceName.replaceAll("\\", "/"),
    resourceName.replaceAll("/", "\\"),
  ];
  const resourceFile = aliases.map((alias) => resourceMap.get(alias)).find(Boolean);

  if (!resourceFile) {
    throw new Error(`No image file is registered for animation frame "${resourceName}".`);
  }

  const resolvedPath = path.resolve(projectDirectory, resourceFile);
  const relativePath = path.relative(projectDirectory, resolvedPath);
  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    throw new Error(`Animation frame resolves outside the project: "${resourceName}".`);
  }

  return { absolutePath: resolvedPath, relativePath: resourceFile.replaceAll("\\", "/") };
};

const prepareAnimations = (candidates, resourceMap) => {
  const uniqueAnimations = new Map();

  for (const candidate of candidates) {
    const frames = candidate.frameResources.map((resourceName) =>
      resolveFramePath(resourceName, resourceMap),
    );
    const signature = JSON.stringify([
      candidate.object,
      candidate.animation,
      candidate.direction,
      frames.map((frame) => frame.absolutePath.toLowerCase()),
      candidate.sourceDelayMs,
    ]);

    if (!uniqueAnimations.has(signature)) {
      uniqueAnimations.set(signature, { ...candidate, frames });
    }
  }

  const animations = [...uniqueAnimations.values()];
  const baseNameCounts = new Map();

  for (const animation of animations) {
    const baseName = `${slugify(animation.object)}--${slugify(animation.animation)}`;
    baseNameCounts.set(baseName, (baseNameCounts.get(baseName) ?? 0) + 1);
  }

  const usedNames = new Set();
  for (const animation of animations) {
    const baseName = `${slugify(animation.object)}--${slugify(animation.animation)}`;
    let outputName = baseName;

    if (baseNameCounts.get(baseName) > 1) {
      outputName = `${baseName}--${animation.frames.length}-frames`;
    }

    let suffix = 2;
    const unsuffixedName = outputName;
    while (usedNames.has(outputName)) outputName = `${unsuffixedName}-${suffix++}`;

    usedNames.add(outputName);
    animation.outputFile = `${outputName}.gif`;
  }

  return animations.sort((left, right) => left.outputFile.localeCompare(right.outputFile));
};

const inspectFrames = async (animation) => {
  const dimensions = await Promise.all(
    animation.frames.map(async (frame) => {
      const metadata = await sharp(frame.absolutePath).metadata();
      if (!metadata.width || !metadata.height) {
        throw new Error(`Could not read dimensions for ${frame.relativePath}.`);
      }
      return { width: metadata.width, height: metadata.height };
    }),
  );

  const [first] = dimensions;
  if (dimensions.some(({ width, height }) => width !== first.width || height !== first.height)) {
    throw new Error(
      `${animation.object}/${animation.animation} has frames with inconsistent dimensions.`,
    );
  }

  return first;
};

const exportAnimation = async (animation) => {
  const sourceSize = await inspectFrames(animation);
  const gifDelayMs = Math.max(10, Math.round(animation.sourceDelayMs / 10) * 10);
  const outputPath = path.join(outputDirectory, animation.outputFile);

  await sharp(
    animation.frames.map((frame) => frame.absolutePath),
    { animated: true, join: { animated: true } },
  )
    .resize({
      width: sourceSize.width * SCALE,
      kernel: sharp.kernel.nearest,
    })
    .gif({
      colours: 256,
      delay: animation.frames.map(() => gifDelayMs),
      dither: 0,
      effort: 10,
      interFrameMaxError: 0,
      interPaletteMaxError: 0,
      keepDuplicateFrames: true,
      loop: 0,
    })
    .toFile(outputPath);

  const outputMetadata = await sharp(outputPath, { animated: true }).metadata();
  if (
    outputMetadata.width !== sourceSize.width * SCALE ||
    outputMetadata.pageHeight !== sourceSize.height * SCALE ||
    outputMetadata.pages !== animation.frames.length
  ) {
    throw new Error(`Unexpected output dimensions for ${animation.outputFile}.`);
  }

  return {
    file: animation.outputFile,
    object: animation.object,
    animation: animation.animation,
    direction: animation.direction,
    frameCount: animation.frames.length,
    sourceFrames: animation.frames.map((frame) => frame.relativePath),
    sourceSize,
    outputSize: {
      width: outputMetadata.width,
      height: outputMetadata.pageHeight,
    },
    sourceDelayMs: animation.sourceDelayMs,
    gifDelayMs,
    sourceLooping: animation.sourceLooping,
    showcaseLooping: true,
  };
};

const projectData = await loadProjectData();
const resourceMap = createResourceMap(projectData);
const candidates = collectAnimationCandidates(projectData);
const animations = prepareAnimations(candidates, resourceMap);

await fs.mkdir(outputDirectory, { recursive: true });

const exportedAnimations = [];
for (const animation of animations) {
  const exported = await exportAnimation(animation);
  exportedAnimations.push(exported);
  console.log(
    `Exported ${exported.file} (${exported.frameCount} frames, ${exported.outputSize.width}x${exported.outputSize.height})`,
  );
}

const manifest = {
  generatedAt: new Date().toISOString(),
  source: "data.js",
  scale: SCALE,
  animationCount: exportedAnimations.length,
  notes: [
    "Repeated object definitions across GDevelop scenes are deduplicated.",
    "Player and Player2 share the same animation art and are exported once as Player.",
    "All showcase GIFs loop continuously, including attacks that play once in the game.",
    "GIF frame delays use 10 ms precision, so source delays are rounded to the nearest 10 ms.",
  ],
  animations: exportedAnimations,
};

await fs.writeFile(
  path.join(outputDirectory, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
  "utf8",
);

console.log(`Exported ${exportedAnimations.length} animations to ${OUTPUT_DIRECTORY_NAME}.`);
