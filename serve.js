/**
 * A tiny static server for the maths lab, on loopback only.
 *
 * Node's own http module - no dependencies, nothing to install. Serves this folder and
 * nothing outside it.
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8777);
const HOST = "127.0.0.1";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
};

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, `http://${HOST}`).pathname);
  } catch (e) {
    res.writeHead(400).end("bad request");
    return;
  }

  const file = path.join(ROOT, pathname === "/" ? "index.html" : pathname);

  // Browsers ask for this whether or not it exists; an empty 204 keeps the log clean.
  if (pathname === "/favicon.ico") {
    res.writeHead(204).end();
    return;
  }

  // Nothing outside this folder, however the path was written.
  if (!path.resolve(file).startsWith(path.resolve(ROOT) + path.sep)) {
    res.writeHead(403).end("forbidden");
    return;
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("not found: " + pathname);
      return;
    }
    res.writeHead(200, {
      "content-type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
      // The lab is edited as you go; never serve a stale copy.
      "cache-control": "no-store",
    });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Maths lab: http://${HOST}:${PORT}/`);
});
