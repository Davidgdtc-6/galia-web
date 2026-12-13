import { createServer } from "node:http";
import { promises as fs, createReadStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import zlib from "node:zlib";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "dist"
);
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const compressibleExtensions = new Set([
  ".html",
  ".js",
  ".mjs",
  ".css",
  ".json",
  ".webmanifest",
  ".svg",
  ".txt",
  ".xml",
]);

const gzip = promisify(zlib.gzip);
const brotli = promisify(zlib.brotliCompress);
const compressedCache = new Map();

function cacheControlFor(pathname) {
  if (pathname.startsWith("/assets/")) {
    return "public, max-age=31536000, immutable";
  }
  if (pathname.startsWith("/fonts/")) {
    return "public, max-age=2592000";
  }
  if (pathname.startsWith("/images/")) {
    return "public, max-age=604800";
  }
  return "no-cache";
}

async function getCompressed(filePath, stat, encoding) {
  const key = `${filePath}:${stat.mtimeMs}:${encoding}`;
  if (compressedCache.has(key)) return compressedCache.get(key);

  const buffer = await fs.readFile(filePath);
  const compressed =
    encoding === "br"
      ? await brotli(buffer, {
          params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
        })
      : await gzip(buffer, { level: 6 });

  compressedCache.set(key, compressed);
  return compressed;
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  try {
    const url = new URL(request.url || "/", "http://localhost");
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      response.writeHead(400);
      response.end("Bad request");
      return;
    }

    let filePath = path.resolve(root, `.${pathname}`);
    if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    let stat = null;
    try {
      stat = await fs.stat(filePath);
    } catch {
      stat = null;
    }

    if (!stat?.isFile()) {
      if (path.extname(pathname)) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Not found");
        return;
      }

      pathname = "/index.html";
      filePath = path.join(root, "index.html");
      stat = await fs.stat(filePath);
    }

    const extension = path.extname(filePath).toLowerCase();
    const etag = `W/"${stat.size}-${Math.floor(stat.mtimeMs)}"`;
    const headers = {
      "Cache-Control": cacheControlFor(pathname),
      "Content-Type": mimeTypes[extension] || "application/octet-stream",
      ETag: etag,
      "Last-Modified": stat.mtime.toUTCString(),
      Vary: "Accept-Encoding",
      "X-Content-Type-Options": "nosniff",
    };

    if (request.headers["if-none-match"] === etag) {
      response.writeHead(304, headers);
      response.end();
      return;
    }

    const accepted = String(request.headers["accept-encoding"] || "");
    const encoding = compressibleExtensions.has(extension)
      ? accepted.includes("br")
        ? "br"
        : accepted.includes("gzip")
          ? "gzip"
          : null
      : null;

    if (encoding && stat.size > 1024) {
      const compressed = await getCompressed(filePath, stat, encoding);
      headers["Content-Encoding"] = encoding;
      headers["Content-Length"] = compressed.length;
      response.writeHead(200, headers);
      response.end(request.method === "HEAD" ? undefined : compressed);
      return;
    }

    headers["Content-Length"] = stat.size;
    response.writeHead(200, headers);
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    createReadStream(filePath).pipe(response);
  } catch (error) {
    console.error(error);
    if (!response.headersSent) {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    }
    response.end("Internal server error");
  }
});

server.listen(port, host, () => {
  console.log(`GALIA preview with brotli/gzip → http://${host}:${port}`);
  console.log(`Serving ${root}`);
});
