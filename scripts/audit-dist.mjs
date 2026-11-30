import { createHash } from "node:crypto";
import { readFile, readdir, stat } from "node:fs/promises";
import { extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import sharp from "sharp";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distRoot = resolve(projectRoot, "dist");
const errors = [];
const derivativeExpectations = new Map(
  [
    "Screenshot 2024-11-16 103628.png",
    "Screenshot 2024-11-19 205903.png",
    "Screenshot 2024-11-21 212605.png",
  ].map((name) => [name, { width: 416, height: 256 }])
);
const check = (condition, message) => {
  if (!condition) errors.push(message);
};
const toPosix = (value) => value.split(sep).join("/");
const formatMiB = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MiB`;

const normalizePublicPath = (rawPath, label) => {
  const withoutQuery = String(rawPath).split(/[?#]/, 1)[0];
  let decoded;
  try {
    decoded = decodeURIComponent(withoutQuery).replaceAll("\\", "/");
  } catch {
    errors.push(`${label} is not valid URL text: ${rawPath}`);
    return "";
  }
  const segments = decoded.split("/").filter((part) => part && part !== ".");
  if (
    !decoded ||
    decoded.startsWith("/") ||
    isAbsolute(decoded) ||
    /^[a-zA-Z]:/.test(decoded) ||
    segments.includes("..")
  ) {
    errors.push(`${label} is unsafe: ${rawPath}`);
    return "";
  }
  return segments.join("/");
};

const files = [];
const walk = async (directory, base = directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));
  for (const entry of entries) {
    const absolutePath = join(directory, entry.name);
    const publicPath = toPosix(relative(base, absolutePath));
    if (entry.isSymbolicLink()) {
      errors.push(`Symbolic links are not permitted in dist: ${publicPath}`);
    } else if (entry.isDirectory()) {
      await walk(absolutePath, base);
    } else if (entry.isFile()) {
      files.push(publicPath);
    }
  }
};

try {
  await walk(distRoot);
} catch (error) {
  throw new Error(`Could not read dist. Run npm run build:dist first. ${error.message}`);
}

const fileSet = new Set(files);
const lowercaseFiles = new Map();
for (const file of files) {
  const key = file.toLowerCase();
  if (lowercaseFiles.has(key)) {
    errors.push(`Case-insensitive filename collision: ${lowercaseFiles.get(key)} / ${file}`);
  } else {
    lowercaseFiles.set(key, file);
  }
}

const requireExactFile = (publicPath, label) => {
  if (!publicPath) return false;
  if (fileSet.has(publicPath)) return true;
  const caseMatch = lowercaseFiles.get(publicPath.toLowerCase());
  errors.push(
    caseMatch
      ? `${label} has incorrect casing: ${publicPath} (actual: ${caseMatch})`
      : `${label} is missing: ${publicPath}`
  );
  return false;
};

for (const requiredFile of [
  ".generated-by-build-dist",
  "_headers",
  "data.js",
  "index.html",
  "manifest.webmanifest",
]) {
  requireExactFile(requiredFile, "Required public file");
}

const forbiddenRoots = [".agents/", ".git/", "assets/", "backups/", "reports/", "scripts/"];
const forbiddenExtensions = new Set([
  ".ai",
  ".ase",
  ".aseprite",
  ".bat",
  ".blend",
  ".kra",
  ".lnk",
  ".map",
  ".psb",
  ".psd",
  ".xcf",
]);
for (const file of files) {
  check(
    !forbiddenRoots.some((root) => file.toLowerCase().startsWith(root)),
    `Private/source folder leaked into dist: ${file}`
  );
  check(!forbiddenExtensions.has(extname(file).toLowerCase()), `Source file leaked into dist: ${file}`);
}

const extractDocumentReferences = (html) => {
  const references = new Set();
  const pattern = /\b(?:src|href)\s*=\s*(["'])(.*?)\1/gi;
  for (const match of html.matchAll(pattern)) {
    const value = match[2].trim();
    if (!value || /^(?:data:|https?:|\/\/|#)/i.test(value)) continue;
    const normalized = normalizePublicPath(value, "HTML reference");
    if (normalized) references.add(normalized);
  }
  return references;
};

let indexSource = "";
let documentReferences = new Set();
if (fileSet.has("index.html")) {
  indexSource = await readFile(resolve(distRoot, "index.html"), "utf8");
  documentReferences = extractDocumentReferences(indexSource);
  for (const reference of documentReferences) requireExactFile(reference, "HTML reference");
  check(
    indexSource.includes("game.enableMetrics(false);"),
    "Public index does not disable GDevelop session analytics."
  );
}

if (fileSet.has("manifest.webmanifest")) {
  try {
    const manifest = JSON.parse(await readFile(resolve(distRoot, "manifest.webmanifest"), "utf8"));
    if (typeof manifest.start_url === "string" && manifest.start_url !== ".") {
      const startUrl = normalizePublicPath(manifest.start_url, "Manifest start_url");
      if (startUrl) requireExactFile(startUrl, "Manifest start_url");
    }
    for (const icon of Array.isArray(manifest.icons) ? manifest.icons : []) {
      const iconPath = normalizePublicPath(icon?.src, "Manifest icon");
      if (iconPath) requireExactFile(iconPath, "Manifest icon");
    }
  } catch (error) {
    errors.push(`Manifest is invalid JSON: ${error.message}`);
  }
}

const collectUsedResourceNames = (projectData) => {
  const names = new Set();
  const visit = (value) => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      for (const child of value) visit(child);
      return;
    }
    if (Array.isArray(value.usedResources)) {
      for (const resource of value.usedResources) {
        if (typeof resource?.name === "string" && resource.name) names.add(resource.name);
      }
    }
    for (const [key, child] of Object.entries(value)) {
      if (key !== "resources" && key !== "usedResources") visit(child);
    }
  };
  visit(projectData);
  const loadingScreenResource = projectData.properties?.loadingScreen?.backgroundImageResourceName;
  if (loadingScreenResource) names.add(loadingScreenResource);
  return names;
};

const mediaFiles = new Set(files.filter((file) => file.startsWith("media/")));
const referencedMedia = new Set();
const verifiedMedia = new Map();
let resourceCount = 0;
let projectData;
let publicResourcesByName = new Map();

if (fileSet.has("data.js")) {
  const publicDataSource = await readFile(resolve(distRoot, "data.js"), "utf8");
  check(!publicDataSource.includes("localFilePath"), "Public data still contains localFilePath metadata.");
  try {
    const context = { gdjs: {} };
    vm.createContext(context);
    vm.runInContext(publicDataSource, context, { filename: "dist/data.js", timeout: 5000 });
    projectData = context.gdjs.projectData;
  } catch (error) {
    errors.push(`Public data.js is not valid executable project data: ${error.message}`);
  }
}

if (projectData?.resources?.resources) {
  check(
    !projectData.properties?.latestCompilationDirectory,
    "Public data exposes latestCompilationDirectory."
  );
  const usedNames = collectUsedResourceNames(projectData);
  const resources = projectData.resources.resources;
  resourceCount = resources.length;
  const names = new Set();
  for (const resource of resources) {
    if (names.has(resource.name)) errors.push(`Duplicate public resource name: ${resource.name}`);
    names.add(resource.name);
    publicResourcesByName.set(resource.name, resource);
  }
  for (const name of usedNames) check(names.has(name), `Used resource is absent from public table: ${name}`);
  for (const name of names) check(usedNames.has(name), `Unused resource remains in public table: ${name}`);

  for (const resource of resources) {
    if (!resource.file) continue;
    const publicPath = normalizePublicPath(resource.file, `Resource ${resource.name}`);
    if (!publicPath || !requireExactFile(publicPath, `Resource ${resource.name}`)) continue;
    referencedMedia.add(publicPath);
    const match = publicPath.match(
      /^media\/([a-f0-9]{64})-(image-(?:smooth|nearest)|audio)(\.[a-z0-9.]+)$/
    );
    check(Boolean(match), `Resource is not stored under a full content hash: ${publicPath}`);
    if (!match) continue;

    const expectedProfile =
      resource.kind === "image"
        ? `image-${resource.smoothed ? "smooth" : "nearest"}`
        : resource.kind === "audio"
          ? "audio"
          : "unsupported";
    check(match[2] === expectedProfile, `Resource cache profile mismatch: ${resource.name}`);

    if (!verifiedMedia.has(publicPath)) {
      const bytes = await readFile(resolve(distRoot, ...publicPath.split("/")));
      const digest = createHash("sha256").update(bytes).digest("hex");
      check(digest === match[1], `Content hash mismatch: ${publicPath}`);
      const extension = match[3];
      if (extension === ".png") {
        check(
          bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
          `PNG signature mismatch: ${publicPath}`
        );
      } else if (extension === ".wav") {
        check(
          bytes.subarray(0, 4).toString("ascii") === "RIFF" &&
            bytes.subarray(8, 12).toString("ascii") === "WAVE",
          `WAV signature mismatch: ${publicPath}`
        );
      }
      const imageMetadata =
        extension === ".png" ? await sharp(bytes).metadata() : undefined;
      verifiedMedia.set(publicPath, {
        bytes: bytes.length,
        digest,
        width: imageMetadata?.width,
        height: imageMetadata?.height,
      });
    }
  }
} else {
  errors.push("Public project data has no resource table.");
}

for (const [name, expected] of derivativeExpectations) {
  const resource = publicResourcesByName.get(name);
  check(Boolean(resource), `Protected derivative resource is missing: ${name}`);
  if (!resource) continue;
  const info = verifiedMedia.get(resource.file);
  check(Boolean(info), `Protected derivative media was not verified: ${name}`);
  if (!info) continue;
  check(
    info.width === expected.width && info.height === expected.height,
    `Protected derivative has wrong dimensions: ${name} is ${info.width}x${info.height}`
  );
  const masterBytes = await readFile(resolve(projectRoot, name));
  const masterDigest = createHash("sha256").update(masterBytes).digest("hex");
  check(info.digest !== masterDigest, `Oversized master bytes leaked into dist: ${name}`);
  for (const [publicPath, mediaInfo] of verifiedMedia) {
    check(mediaInfo.digest !== masterDigest, `Master hash for ${name} appears at ${publicPath}`);
  }
}

for (const file of mediaFiles) check(referencedMedia.has(file), `Orphan media file in dist: ${file}`);
for (const file of referencedMedia) check(mediaFiles.has(file), `Referenced media is outside media inventory: ${file}`);

const allowedFiles = new Set([
  ".generated-by-build-dist",
  "_headers",
  "index.html",
  "data.js",
  "LICENSE.GDevelop.txt",
  ...documentReferences,
  ...referencedMedia,
]);
for (const file of files) check(allowedFiles.has(file), `Unexpected public file: ${file}`);

let totalBytes = 0;
for (const file of files) {
  const size = (await stat(resolve(distRoot, ...file.split("/")))).size;
  totalBytes += size;
  check(size < 25 * 1024 * 1024, `File exceeds the 25 MiB deployment limit: ${file}`);
}
check(totalBytes < 30 * 1024 * 1024, `Public package exceeds the 30 MiB budget: ${formatMiB(totalBytes)}`);

if (errors.length) {
  console.error(`Protected dist audit failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("Protected dist audit passed.");
  console.log(`Files: ${files.length}`);
  console.log(`Package: ${formatMiB(totalBytes)}`);
  console.log(`Resources: ${resourceCount} logical -> ${verifiedMedia.size} hashed media files`);
  console.log("Reference closure, casing, hashes, paths, derivatives, allowlist, and size budget verified.");
}
