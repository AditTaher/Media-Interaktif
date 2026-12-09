// ============================================================================
// OPSIONAL: SERVER PUSAT MANDIRI NODE.JS (Zero Dependencies)
// Cocok jika dijalankan di Laptop Guru (Wi-Fi Sekolah), VPS, Render, atau Railway.
// Jalankan: node server-node.js
// ============================================================================

const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "rekap-data.json");

function readDB() {
  try {
    if (fs.existsSync(DB_FILE)) return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch (e) {}
  return { roster: [], config: { announcement: "", locks: {} } };
}

function writeDB(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

function sendJSON(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  const parsed = url.parse(req.url, true);
  const action = parsed.query.action || "list";

  if (req.method === "GET") {
    const db = readDB();
    if (action === "ping") return sendJSON(res, 200, { ok: true, message: "Server Node.js aktif!" });
    if (action === "getConfig") return sendJSON(res, 200, { ok: true, config: db.config || {} });
    return sendJSON(res, 200, { ok: true, roster: db.roster || [] });
  }

  if (req.method === "POST") {
    let raw = "";
    req.on("data", chunk => { raw += chunk; });
    req.on("end", () => {
      try {
        const body = JSON.parse(raw || "{}");
        const db = readDB();
        const act = body.action || "upsert";

        if (act === "saveConfig") {
          db.config = body.config || {};
          writeDB(db);
          return sendJSON(res, 200, { ok: true });
        }
        if (act === "delete") {
          db.roster = (db.roster || []).filter(r => r.key !== body.key);
          writeDB(db);
          return sendJSON(res, 200, { ok: true });
        }
        if (act === "clear") {
          db.roster = [];
          writeDB(db);
          return sendJSON(res, 200, { ok: true });
        }

        const st = body.student || {};
        if (!st.key) return sendJSON(res, 400, { ok: false, error: "Key siswa kosong" });
        const idx = (db.roster || []).findIndex(r => r.key === st.key);
        if (idx >= 0) db.roster[idx] = st;
        else db.roster.push(st);
        writeDB(db);
        return sendJSON(res, 200, { ok: true });
      } catch (err) {
        return sendJSON(res, 400, { ok: false, error: String(err) });
      }
    });
    return;
  }

  sendJSON(res, 404, { ok: false, error: "Method tidak didukung" });
});

server.listen(PORT, () => {
  console.log(`Server Rekap Informatika Bab 8 berjalan di http://localhost:${PORT}`);
});
