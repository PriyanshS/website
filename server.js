const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const dataDir = path.join(root, "data");
const submissionsFile = path.join(dataDir, "submissions.json");
const port = Number(process.env.PORT || 4173);

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml"
};

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(body);
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeSubmission(kind, payload) {
  const store = readJson(submissionsFile, { membership: [], contact: [] });
  if (!Array.isArray(store[kind])) store[kind] = [];
  store[kind].push({
    ...payload,
    id: `${kind}-${Date.now()}`,
    createdAt: new Date().toISOString()
  });
  fs.writeFileSync(submissionsFile, JSON.stringify(store, null, 2));
  return store[kind][store[kind].length - 1];
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  const filePath = path.normalize(path.join(root, pathname));
  if (!filePath.startsWith(root)) {
    send(res, 403, "Forbidden", "text/plain; charset=utf-8");
    return;
  }
  fs.readFile(filePath, (error, buffer) => {
    if (error) {
      send(res, 404, "Not found", "text/plain; charset=utf-8");
      return;
    }
    send(res, 200, buffer, mime[path.extname(filePath)] || "application/octet-stream");
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    send(res, 204, "");
    return;
  }

  if (req.url === "/api/content" && req.method === "GET") {
    const content = readJson(path.join(dataDir, "content.json"), {});
    send(res, 200, JSON.stringify(content, null, 2));
    return;
  }

  if (req.url === "/api/content" && req.method === "POST") {
    try {
      const payload = await parseBody(req);
      const current = readJson(path.join(dataDir, "content.json"), {});
      const updated = { ...current, ...payload };
      fs.writeFileSync(path.join(dataDir, "content.json"), JSON.stringify(updated, null, 2));
      send(res, 200, JSON.stringify({ ok: true }, null, 2));
    } catch (err) {
      send(res, 500, JSON.stringify({ error: err.message }, null, 2));
    }
    return;
  }

  if (req.url === "/api/submissions" && req.method === "GET") {
    send(res, 200, JSON.stringify(readJson(submissionsFile, { membership: [], contact: [] }), null, 2));
    return;
  }

  if ((req.url === "/api/membership" || req.url === "/api/contact") && req.method === "POST") {
    try {
      const payload = await parseBody(req);
      const kind = req.url.endsWith("membership") ? "membership" : "contact";
      const saved = writeSubmission(kind, payload);
      send(res, 201, JSON.stringify({ ok: true, saved }, null, 2));
    } catch (error) {
      send(res, 400, JSON.stringify({ ok: false, error: error.message }, null, 2));
    }
    return;
  }

  if (req.url === "/api/submissions/clear" && req.method === "POST") {
    try {
      const emptyStore = { membership: [], contact: [] };
      fs.writeFileSync(submissionsFile, JSON.stringify(emptyStore, null, 2));
      send(res, 200, JSON.stringify({ ok: true, message: "Submissions cleared" }, null, 2));
    } catch (error) {
      send(res, 500, JSON.stringify({ ok: false, error: error.message }, null, 2));
    }
    return;
  }

  serveStatic(req, res);
});

server.listen(port, () => {
  console.log(`ACM NMIMS site running at http://localhost:${port}`);
});
