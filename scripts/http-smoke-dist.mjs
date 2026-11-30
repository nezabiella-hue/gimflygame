import vm from "node:vm";
import { extname } from "node:path";

const DEFAULT_SITE_URL = "http://127.0.0.1:8010";
const DEFAULT_CONCURRENCY = 12;
const REQUEST_TIMEOUT_MS = 20_000;

function fail(message) {
  throw new Error(message);
}

function parseConcurrency(value) {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 64) {
    fail(`DIST_SMOKE_CONCURRENCY must be an integer from 1 to 64 (received ${JSON.stringify(value)}).`);
  }
  return parsed;
}

function getEntryUrl(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    fail(`Invalid site URL: ${rawUrl}`);
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    fail(`Site URL must use HTTP or HTTPS: ${url.href}`);
  }

  url.hash = "";
  if (/\.html?$/i.test(url.pathname)) return url;
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  return new URL("index.html", url);
}

function decodeHtmlAttribute(value) {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal)))
    .replace(/&#x([\da-f]+);/gi, (_, hexadecimal) => String.fromCodePoint(Number.parseInt(hexadecimal, 16)));
}

function getAttribute(tag, attributeName) {
  const expression = new RegExp(
    `\\b${attributeName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i"
  );
  const match = expression.exec(tag);
  const value = match?.[1] ?? match?.[2] ?? match?.[3];
  return value === undefined ? undefined : decodeHtmlAttribute(value);
}

function parseIndexReferences(html) {
  const scripts = [];
  const links = [];

  for (const match of html.matchAll(/<script\b[^>]*>/gi)) {
    const src = getAttribute(match[0], "src");
    if (src) scripts.push({ reference: src, tag: match[0] });
  }

  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    const href = getAttribute(match[0], "href");
    if (href) {
      links.push({
        reference: href,
        rel: (getAttribute(match[0], "rel") || "").toLowerCase().split(/\s+/).filter(Boolean),
        tag: match[0],
      });
    }
  }

  return { scripts, links };
}

function resolveLocalReference(rawReference, relativeTo, siteOrigin) {
  const reference = String(rawReference).trim();
  if (!reference || reference.startsWith("#")) return undefined;
  if (/^(?:data|blob|javascript|mailto|tel):/i.test(reference)) return undefined;

  let resolved;
  try {
    resolved = new URL(reference, relativeTo);
  } catch {
    fail(`Invalid URL reference ${JSON.stringify(reference)} in ${relativeTo.href}`);
  }

  if (!/^https?:$/.test(resolved.protocol) || resolved.origin !== siteOrigin) return undefined;
  resolved.hash = "";
  return resolved;
}

function addCandidate(candidates, url, role) {
  const key = url.href;
  let candidate = candidates.get(key);
  if (!candidate) {
    candidate = { url, roles: new Set() };
    candidates.set(key, candidate);
  }
  candidate.roles.add(role);
}

function stripMimeParameters(contentType) {
  return String(contentType || "").split(";", 1)[0].trim().toLowerCase();
}

function mimeExpectation(candidate) {
  const roles = candidate.roles;
  const extension = extname(candidate.url.pathname).toLowerCase();

  if (roles.has("entry-index") || roles.has("manifest-start") || extension === ".html" || extension === ".htm") {
    return { label: "HTML", test: (mime) => mime === "text/html" || mime === "application/xhtml+xml" };
  }
  if (roles.has("index-script") || extension === ".js" || extension === ".mjs") {
    return { label: "JavaScript", test: (mime) => /(?:javascript|ecmascript)$/.test(mime) };
  }
  if (roles.has("index-manifest") || extension === ".webmanifest") {
    return { label: "web manifest JSON", test: (mime) => mime === "application/manifest+json" || mime === "application/json" };
  }
  if (extension === ".json") {
    return { label: "JSON", test: (mime) => mime === "application/json" || mime.endsWith("+json") };
  }
  if (extension === ".css") {
    return { label: "CSS", test: (mime) => mime === "text/css" };
  }
  if (roles.has("manifest-icon") || roles.has("resource:image") || [".apng", ".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp"].includes(extension)) {
    return { label: "image", test: (mime) => mime.startsWith("image/") };
  }
  if (roles.has("resource:audio") || [".aac", ".flac", ".m4a", ".mp3", ".oga", ".ogg", ".opus", ".wav", ".weba"].includes(extension)) {
    return { label: "audio", test: (mime) => mime.startsWith("audio/") || mime === "application/ogg" };
  }
  if (roles.has("resource:video") || [".m4v", ".mp4", ".ogv", ".webm"].includes(extension)) {
    return { label: "video", test: (mime) => mime.startsWith("video/") };
  }
  if (roles.has("resource:font") || [".eot", ".otf", ".ttf", ".woff", ".woff2"].includes(extension)) {
    return {
      label: "font",
      test: (mime) => mime.startsWith("font/") || mime.startsWith("application/font-") || mime === "application/vnd.ms-fontobject" || mime === "application/octet-stream",
    };
  }
  if (extension === ".wasm") {
    return { label: "WebAssembly", test: (mime) => mime === "application/wasm" };
  }
  if (extension === ".txt") {
    return { label: "plain text", test: (mime) => mime === "text/plain" };
  }

  return {
    label: "a non-empty content type",
    test: (mime) => Boolean(mime),
  };
}

async function fetchBuffer(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      headers: { Accept: "*/*", "User-Agent": "codelamp-dist-smoke/1.0" },
      redirect: "follow",
      signal: controller.signal,
    });
    const body = Buffer.from(await response.arrayBuffer());
    return {
      body,
      contentType: stripMimeParameters(response.headers.get("content-type")),
      finalUrl: response.url,
      redirected: response.redirected,
      status: response.status,
    };
  } catch (error) {
    if (error?.name === "AbortError") fail(`Request timed out after ${REQUEST_TIMEOUT_MS} ms: ${url.href}`);
    fail(`Request failed for ${url.href}: ${error?.message || error}`);
  } finally {
    clearTimeout(timeout);
  }
}

function validateCandidate(candidate, response) {
  if (response.status !== 200) {
    fail(`${candidate.url.href} returned HTTP ${response.status}; expected 200.`);
  }
  if (response.body.length === 0) {
    fail(`${candidate.url.href} returned an empty body.`);
  }

  const expectation = mimeExpectation(candidate);
  if (!expectation.test(response.contentType)) {
    fail(
      `${candidate.url.href} returned Content-Type ${JSON.stringify(response.contentType || "(missing)")}; expected ${expectation.label}.`
    );
  }
}

async function mapWithConcurrency(items, concurrency, mapper) {
  const results = new Array(items.length);
  let cursor = 0;

  async function worker() {
    while (true) {
      const index = cursor++;
      if (index >= items.length) return;
      results[index] = await mapper(items[index], index);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => worker()));
  return results;
}

function parseJson(buffer, label) {
  const text = buffer.toString("utf8").replace(/^\uFEFF/, "");
  try {
    return JSON.parse(text);
  } catch (error) {
    fail(`Could not parse ${label} as JSON: ${error.message}`);
  }
}

function evaluateProjectData(buffer, sourceUrl) {
  const sandbox = { gdjs: {} };
  vm.createContext(sandbox);
  try {
    new vm.Script(buffer.toString("utf8").replace(/^\uFEFF/, ""), { filename: sourceUrl.href }).runInContext(sandbox, {
      timeout: 5_000,
    });
  } catch (error) {
    fail(`Could not evaluate ${sourceUrl.href}: ${error.message}`);
  }

  if (!sandbox.gdjs.projectData || typeof sandbox.gdjs.projectData !== "object") {
    fail(`${sourceUrl.href} did not assign gdjs.projectData.`);
  }
  return sandbox.gdjs.projectData;
}

async function main() {
  if (typeof fetch !== "function") fail("This audit requires Node.js 18 or newer (global fetch is unavailable).");

  const entryUrl = getEntryUrl(process.argv[2] || DEFAULT_SITE_URL);
  const baseUrl = new URL(".", entryUrl);
  const concurrency = parseConcurrency(process.env.DIST_SMOKE_CONCURRENCY || DEFAULT_CONCURRENCY);
  const candidates = new Map();
  const responseCache = new Map();
  const ignored = { index: 0, manifest: 0 };

  const getResponse = (url) => {
    const key = url.href;
    if (!responseCache.has(key)) responseCache.set(key, fetchBuffer(url));
    return responseCache.get(key);
  };

  addCandidate(candidates, entryUrl, "entry-index");
  const entryCandidate = candidates.get(entryUrl.href);
  const entryResponse = await getResponse(entryUrl);
  validateCandidate(entryCandidate, entryResponse);

  const html = entryResponse.body.toString("utf8");
  const indexReferences = parseIndexReferences(html);
  const localScripts = [];
  const localLinks = [];

  for (const script of indexReferences.scripts) {
    const url = resolveLocalReference(script.reference, baseUrl, entryUrl.origin);
    if (!url) {
      ignored.index += 1;
      continue;
    }
    localScripts.push(url);
    addCandidate(candidates, url, "index-script");
  }

  const manifestUrls = [];
  for (const link of indexReferences.links) {
    const url = resolveLocalReference(link.reference, baseUrl, entryUrl.origin);
    if (!url) {
      ignored.index += 1;
      continue;
    }
    localLinks.push(url);
    const isManifest = link.rel.includes("manifest");
    addCandidate(candidates, url, isManifest ? "index-manifest" : "index-link");
    if (isManifest) manifestUrls.push(url);
  }

  if (manifestUrls.length === 0) fail(`${entryUrl.href} does not contain a local manifest link.`);

  let manifestReferenceCount = 0;
  for (const manifestUrl of manifestUrls) {
    const manifestCandidate = candidates.get(manifestUrl.href);
    const response = await getResponse(manifestUrl);
    validateCandidate(manifestCandidate, response);
    const manifest = parseJson(response.body, manifestUrl.href);

    const references = [];
    if (typeof manifest.start_url === "string" && manifest.start_url.trim()) {
      references.push({ reference: manifest.start_url, role: "manifest-start" });
    }
    if (Array.isArray(manifest.icons)) {
      for (const icon of manifest.icons) {
        if (icon && typeof icon.src === "string" && icon.src.trim()) {
          references.push({ reference: icon.src, role: "manifest-icon" });
        }
      }
    }

    for (const item of references) {
      const url = resolveLocalReference(item.reference, manifestUrl, entryUrl.origin);
      if (!url) {
        ignored.manifest += 1;
        continue;
      }
      manifestReferenceCount += 1;
      addCandidate(candidates, url, item.role);
    }
  }

  const projectDataUrls = [...new Map(
    localScripts
      .filter((url) => /(?:^|\/)data\.js$/i.test(url.pathname))
      .map((url) => [url.href, url])
  ).values()];
  if (projectDataUrls.length !== 1) {
    fail(`Expected exactly one local data.js script reference, found ${projectDataUrls.length}.`);
  }

  const projectDataUrl = projectDataUrls[0];
  const projectDataCandidate = candidates.get(projectDataUrl.href);
  const projectDataResponse = await getResponse(projectDataUrl);
  validateCandidate(projectDataCandidate, projectDataResponse);
  const projectData = evaluateProjectData(projectDataResponse.body, projectDataUrl);
  const resources = projectData.resources?.resources;
  if (!Array.isArray(resources)) fail(`${projectDataUrl.href} has no resources.resources array.`);

  let resourceDeclarationCount = 0;
  const uniqueResourceUrls = new Set();
  for (const resource of resources) {
    if (!resource || typeof resource.file !== "string" || !resource.file.trim()) continue;
    resourceDeclarationCount += 1;
    const url = resolveLocalReference(resource.file, baseUrl, entryUrl.origin);
    if (!url) fail(`Runtime resource is not a local HTTP reference: ${JSON.stringify(resource.file)}`);
    uniqueResourceUrls.add(url.href);
    addCandidate(candidates, url, `resource:${String(resource.kind || "unknown").toLowerCase()}`);
  }

  if (resourceDeclarationCount === 0) fail(`${projectDataUrl.href} contains no runtime resource files.`);

  const sweep = await mapWithConcurrency([...candidates.values()], concurrency, async (candidate) => {
    try {
      const response = await getResponse(candidate.url);
      validateCandidate(candidate, response);
      return { candidate, response };
    } catch (error) {
      return { candidate, error };
    }
  });

  const failures = sweep.filter((result) => result.error);
  if (failures.length) {
    const details = failures
      .slice(0, 20)
      .map(({ candidate, error }) => `- ${candidate.url.href}: ${error.message}`)
      .join("\n");
    const remainder = failures.length > 20 ? `\n- ...and ${failures.length - 20} more failure(s).` : "";
    fail(`${failures.length} HTTP reference(s) failed:\n${details}${remainder}`);
  }

  const missingUrl = new URL(
    `.__codelamp_missing_${Date.now()}_${Math.random().toString(16).slice(2)}.txt`,
    baseUrl
  );
  const missingResponse = await fetchBuffer(missingUrl);
  if (missingResponse.status !== 404) {
    fail(`${missingUrl.href} returned HTTP ${missingResponse.status}; an unknown path must return 404.`);
  }

  const totalBytes = sweep.reduce((sum, result) => sum + result.response.body.length, 0);
  const mimeCounts = new Map();
  for (const { response } of sweep) {
    const mime = response.contentType || "(missing)";
    mimeCounts.set(mime, (mimeCounts.get(mime) || 0) + 1);
  }
  const mimeSummary = [...mimeCounts]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([mime, count]) => `${mime}=${count}`)
    .join(", ");

  console.log("HTTP dist smoke audit passed.");
  console.log(`Entry: ${entryUrl.href}`);
  console.log(`Index refs: ${localScripts.length} script(s), ${localLinks.length} link(s), ${ignored.index} external/inline ref(s) ignored`);
  console.log(`Manifest refs: ${manifestReferenceCount} local, ${ignored.manifest} external/inline ignored`);
  console.log(`Runtime resources: ${resourceDeclarationCount} declaration(s), ${uniqueResourceUrls.size} unique URL(s)`);
  console.log(`Unique HTTP references checked: ${candidates.size} (${(totalBytes / 1024 / 1024).toFixed(2)} MiB)`);
  console.log(`Content types: ${mimeSummary}`);
  console.log(`Unknown-path check: HTTP ${missingResponse.status}`);
  console.log(`Concurrency cap: ${concurrency}`);
}

main().catch((error) => {
  console.error(`[http-smoke-dist] ${error.message}`);
  process.exitCode = 1;
});
