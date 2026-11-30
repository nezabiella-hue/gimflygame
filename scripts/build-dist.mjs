import { createHash } from "node:crypto";
import {
  mkdir,
  readFile,
  readdir,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import sharp from "sharp";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distRoot = resolve(projectRoot, "dist");
const reportPath = resolve(projectRoot, "reports", "protected-dist-audit.md");
const generatedMarker = ".generated-by-build-dist";
const derivativeRecipes = new Map(
  [
    "Screenshot 2024-11-16 103628.png",
    "Screenshot 2024-11-19 205903.png",
    "Screenshot 2024-11-21 212605.png",
  ].map((name) => [
    name,
    { sourceWidth: 1920, sourceHeight: 1080, width: 416, height: 256 },
  ])
);

if (relative(projectRoot, distRoot) !== "dist") {
  throw new Error(`Refusing to build into unexpected directory: ${distRoot}`);
}

const toPosix = (value) => value.split(sep).join("/");
const formatMiB = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MiB`;

const normalizePublicPath = (rawPath, label) => {
  const withoutQuery = String(rawPath).split(/[?#]/, 1)[0];
  const decoded = decodeURIComponent(withoutQuery).replaceAll("\\", "/");
  const segments = decoded.split("/").filter(Boolean);
  if (
    !decoded ||
    decoded.startsWith("/") ||
    isAbsolute(decoded) ||
    /^[a-zA-Z]:/.test(decoded) ||
    segments.includes("..")
  ) {
    throw new Error(`Unsafe ${label} path: ${rawPath}`);
  }
  return segments.join("/");
};

const listFiles = async (directory, base = directory) => {
  const output = [];
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));
  for (const entry of entries) {
    if (directory === projectRoot && [".git", "dist"].includes(entry.name)) continue;
    const absolutePath = join(directory, entry.name);
    if (entry.isDirectory()) output.push(...(await listFiles(absolutePath, base)));
    else if (entry.isFile()) output.push(toPosix(relative(base, absolutePath)));
  }
  return output;
};

const extractLocalDocumentReferences = (html) => {
  const references = new Set();
  const pattern = /\b(?:src|href)\s*=\s*(["'])(.*?)\1/gi;
  for (const match of html.matchAll(pattern)) {
    const value = match[2].trim();
    if (!value || /^(?:data:|https?:|\/\/|#)/i.test(value)) continue;
    references.add(normalizePublicPath(value, "document reference"));
  }
  return [...references].sort();
};

const collectUsedResourceNames = (projectData) => {
  const names = new Set();
  const visit = (value) => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      for (const item of value) visit(item);
      return;
    }
    if (Array.isArray(value.usedResources)) {
      for (const resource of value.usedResources) {
        if (resource && typeof resource.name === "string" && resource.name) {
          names.add(resource.name);
        }
      }
    }
    for (const [key, child] of Object.entries(value)) {
      if (key !== "resources" && key !== "usedResources") visit(child);
    }
  };
  visit(projectData);

  const loadingScreenResource =
    projectData.properties?.loadingScreen?.backgroundImageResourceName;
  if (loadingScreenResource) names.add(loadingScreenResource);
  return names;
};

const removePrivateMetadata = (value) => {
  if (Array.isArray(value)) return value.map(removePrivateMetadata);
  if (!value || typeof value !== "object") return value;
  const cleaned = {};
  for (const [key, child] of Object.entries(value)) {
    if (key === "localFilePath") continue;
    cleaned[key] = removePrivateMetadata(child);
  }
  return cleaned;
};

const sanitizeResource = (resource, publicFile) => {
  const sanitized = { ...resource, file: publicFile };
  delete sanitized.origin;
  if (sanitized.metadata) {
    try {
      sanitized.metadata = JSON.stringify(
        removePrivateMetadata(JSON.parse(sanitized.metadata))
      );
    } catch {
      // Preserve non-JSON metadata: the runtime may rely on an extension-specific value.
    }
  }
  return sanitized;
};

const copySourceFile = async (sourceRelativePath, destinationRelativePath = sourceRelativePath) => {
  const sourcePath = resolve(projectRoot, ...sourceRelativePath.split("/"));
  const destinationPath = resolve(distRoot, ...destinationRelativePath.split("/"));
  if (!destinationPath.startsWith(`${distRoot}${sep}`)) {
    throw new Error(`Refusing to write outside dist: ${destinationRelativePath}`);
  }
  await mkdir(dirname(destinationPath), { recursive: true });
  await writeFile(destinationPath, await readFile(sourcePath));
};

try {
  const existingDist = await stat(distRoot);
  if (existingDist.isDirectory()) {
    try {
      await stat(resolve(distRoot, generatedMarker));
    } catch {
      throw new Error(
        "Refusing to replace dist because it was not created by this build script. " +
          "Move it elsewhere, then run the build again."
      );
    }
  }
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

await rm(distRoot, { recursive: true, force: true });
await mkdir(distRoot, { recursive: true });

const sourceFileList = await listFiles(projectRoot);
const exactSourceFiles = new Set(sourceFileList);
const sourceFilesByLowercase = new Map(
  sourceFileList.map((file) => [file.toLowerCase(), file])
);
const requireExactSourceFile = (publicPath, label) => {
  if (exactSourceFiles.has(publicPath)) return publicPath;
  const caseInsensitiveMatch = sourceFilesByLowercase.get(publicPath.toLowerCase());
  if (caseInsensitiveMatch) {
    throw new Error(
      `${label} has incorrect filename casing: ${publicPath} (actual: ${caseInsensitiveMatch})`
    );
  }
  throw new Error(`${label} is missing: ${publicPath}`);
};

const sourceIndex = await readFile(resolve(projectRoot, "index.html"), "utf8");
const documentReferences = extractLocalDocumentReferences(sourceIndex);
for (const reference of documentReferences) {
  if (reference === "data.js") continue;
  requireExactSourceFile(reference, "HTML reference");
  await copySourceFile(reference);
}

const runtimeGameMarker = "var game = new gdjs.RuntimeGame(gdjs.projectData, {});";
if (!sourceIndex.includes(runtimeGameMarker)) {
  throw new Error("Could not locate RuntimeGame initialization in index.html.");
}
const protectedIndex = sourceIndex.replace(
  runtimeGameMarker,
  `${runtimeGameMarker}\n\n        // Public portfolio builds do not send GDevelop session analytics.\n        game.enableMetrics(false);`
);
await writeFile(resolve(distRoot, "index.html"), protectedIndex, "utf8");

const projectContext = { gdjs: {} };
vm.createContext(projectContext);
vm.runInContext(
  await readFile(resolve(projectRoot, "data.js"), "utf8"),
  projectContext,
  { filename: "data.js" }
);
const projectData = projectContext.gdjs.projectData;
if (!projectData?.resources?.resources) {
  throw new Error("data.js did not expose a valid GDevelop project resource table.");
}

const usedResourceNames = collectUsedResourceNames(projectData);
const sourceResources = projectData.resources.resources;
const resourcesByName = new Map();
for (const resource of sourceResources) {
  if (resourcesByName.has(resource.name)) {
    throw new Error(`Duplicate GDevelop resource name: ${resource.name}`);
  }
  resourcesByName.set(resource.name, resource);
}
for (const name of usedResourceNames) {
  if (!resourcesByName.has(name)) {
    throw new Error(`Used GDevelop resource is not declared: ${name}`);
  }
}

const publicResources = [];
const writtenMedia = new Set();
let logicalPayloadBytes = 0;
let uniquePayloadBytes = 0;
let derivativeSavingsBytes = 0;
const derivativeResults = [];

for (const resource of sourceResources) {
  if (!usedResourceNames.has(resource.name)) continue;
  if (!resource.file) {
    publicResources.push({ ...resource });
    continue;
  }

  const sourceRelativePath = normalizePublicPath(resource.file, "resource");
  requireExactSourceFile(sourceRelativePath, `Resource ${resource.name}`);
  const sourceBytes = await readFile(
    resolve(projectRoot, ...sourceRelativePath.split("/"))
  );
  let publicBytes = sourceBytes;
  const derivativeRecipe = derivativeRecipes.get(resource.name);
  if (derivativeRecipe) {
    if (resource.kind !== "image" || sourceRelativePath !== resource.name) {
      throw new Error(`Protected derivative recipe no longer matches ${resource.name}.`);
    }
    const sourceMetadata = await sharp(sourceBytes).metadata();
    if (
      sourceMetadata.width !== derivativeRecipe.sourceWidth ||
      sourceMetadata.height !== derivativeRecipe.sourceHeight
    ) {
      throw new Error(
        `Protected derivative source changed for ${resource.name}: expected ` +
          `${derivativeRecipe.sourceWidth}x${derivativeRecipe.sourceHeight}, got ` +
          `${sourceMetadata.width}x${sourceMetadata.height}. Review the recipe before publishing.`
      );
    }
    publicBytes = await sharp(sourceBytes)
      .resize(derivativeRecipe.width, derivativeRecipe.height, {
        fit: "fill",
        kernel: sharp.kernel.lanczos3,
      })
      .png({ compressionLevel: 9 })
      .toBuffer();
    derivativeSavingsBytes += sourceBytes.length - publicBytes.length;
    derivativeResults.push({
      name: resource.name,
      sourceBytes: sourceBytes.length,
      publicBytes: publicBytes.length,
      width: derivativeRecipe.width,
      height: derivativeRecipe.height,
    });
  }

  const digest = createHash("sha256").update(publicBytes).digest("hex");
  const extension = extname(sourceRelativePath).toLowerCase() || ".bin";
  if (!["image", "audio"].includes(resource.kind)) {
    throw new Error(`Unsupported resource kind for ${resource.name}: ${resource.kind}`);
  }
  const cacheProfile =
    resource.kind === "image"
      ? `image-${resource.smoothed ? "smooth" : "nearest"}`
      : "audio";
  const publicFile = `media/${digest}-${cacheProfile}${extension}`;

  logicalPayloadBytes += publicBytes.length;
  if (!writtenMedia.has(publicFile)) {
    writtenMedia.add(publicFile);
    uniquePayloadBytes += publicBytes.length;
    await mkdir(resolve(distRoot, "media"), { recursive: true });
    await writeFile(resolve(distRoot, ...publicFile.split("/")), publicBytes);
  }

  publicResources.push(sanitizeResource(resource, publicFile));
}

projectData.resources.resources = publicResources;
if (projectData.properties) {
  projectData.properties.latestCompilationDirectory = "";
}

const runtimeGameOptions = projectContext.gdjs.runtimeGameOptions || {};
const publicDataSource =
  `gdjs.projectData = ${JSON.stringify(projectData)};\n` +
  `gdjs.runtimeGameOptions = ${JSON.stringify(runtimeGameOptions)};\n`;
await writeFile(resolve(distRoot, "data.js"), publicDataSource, "utf8");

const headers = `# Hashed media can be cached forever; changed files receive a new URL.
/media/*
  Cache-Control: public, max-age=31536000, immutable
  X-Content-Type-Options: nosniff

# Stable entry files must always check for the newest portfolio build.
/index.html
  Cache-Control: public, max-age=0, must-revalidate

/data.js
  Cache-Control: public, max-age=0, must-revalidate

/custom-controls.js
  Cache-Control: public, max-age=0, must-revalidate

/mobile-controls.css
  Cache-Control: public, max-age=0, must-revalidate

/manifest.webmanifest
  Cache-Control: public, max-age=0, must-revalidate

/*
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
`;
await writeFile(resolve(distRoot, "_headers"), headers, "utf8");

if (exactSourceFiles.has("LICENSE.GDevelop.txt")) {
  await copySourceFile("LICENSE.GDevelop.txt");
}

await writeFile(
  resolve(distRoot, generatedMarker),
  "Generated by scripts/build-dist.mjs. Do not edit this directory by hand.\n",
  "utf8"
);

const omittedResources = sourceResources
  .filter((resource) => !usedResourceNames.has(resource.name))
  .map((resource) => {
    const file = resource.file
      ? normalizePublicPath(resource.file, "omitted resource")
      : "";
    return {
      name: resource.name,
      reason: file && exactSourceFiles.has(file) ? "unused" : "missing and unused",
    };
  });

const distFiles = await listFiles(distRoot);
let distBytes = 0;
for (const file of distFiles) {
  distBytes += (await stat(resolve(distRoot, ...file.split("/")))).size;
}

const report = `# Protected dist audit

Generated: ${new Date().toISOString()}

## Result

- Public files: ${distFiles.length}
- Public package size: ${formatMiB(distBytes)}
- Declared source resources: ${sourceResources.length}
- Required public resource entries: ${publicResources.length}
- Unique hashed media files: ${writtenMedia.size}
- Logical resource payload before deduplication: ${formatMiB(logicalPayloadBytes)}
- Hashed media payload after deduplication: ${formatMiB(uniquePayloadBytes)}
- Exact duplicate payload removed: ${formatMiB(logicalPayloadBytes - uniquePayloadBytes)}
- Oversized-master payload removed by approved derivatives: ${formatMiB(derivativeSavingsBytes)}
- GDevelop session analytics: disabled in public index
- Source compilation path: removed from public data

## Omitted resource declarations

${
  omittedResources.length
    ? omittedResources
        .map((resource) => `- \`${resource.name}\` — ${resource.reason}`)
        .join("\n")
    : "- None"
}

## Protected web derivatives

${
  derivativeResults.length
    ? derivativeResults
        .map(
          (result) =>
            `- \`${result.name}\`: 1920×1080 master (${result.sourceBytes.toLocaleString()} bytes) ` +
            `→ ${result.width}×${result.height} public thumbnail (${result.publicBytes.toLocaleString()} bytes)`
        )
        .join("\n")
    : "- None"
}

## Protection boundary

The public package contains content-hashed runtime media only. It does not include
the project backups, reports, scripts, local shortcuts, Git metadata, or organized
source-art folders. Browser-delivered media remains technically recoverable; master
artwork must remain in the private source project.
`;
await mkdir(dirname(reportPath), { recursive: true });
await writeFile(reportPath, report, "utf8");

console.log("Protected dist generated successfully.");
console.log(`Files: ${distFiles.length}`);
console.log(`Package: ${formatMiB(distBytes)}`);
console.log(
  `Media: ${publicResources.length} logical resources -> ${writtenMedia.size} hashed files`
);
console.log(`Duplicate payload removed: ${formatMiB(logicalPayloadBytes - uniquePayloadBytes)}`);
console.log(`Oversized-master payload removed: ${formatMiB(derivativeSavingsBytes)}`);
console.log(`Private audit: ${toPosix(relative(projectRoot, reportPath))}`);
