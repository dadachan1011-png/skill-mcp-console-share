import http from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PORT = Number(process.env.SKILL_CONSOLE_PORT || 8765);
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(SCRIPT_DIR, "..");
const ROOT_HTML = join(PROJECT_ROOT, "reports", "skills_inventory_dashboard.html");
const MCP_HTML = join(PROJECT_ROOT, "reports", "mcp_console_dashboard.html");
const DATA_FILE = join(PROJECT_ROOT, "examples", "share-data.json");

function readJson(path, fallback) {
  try {
    return JSON.parse(readFileSync(path, "utf-8"));
  } catch {
    return fallback;
  }
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function sendText(res, status, text, contentType = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  });
  res.end(text);
}

function parseBody(req) {
  return new Promise((resolveBody, rejectBody) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk.toString("utf-8");
      if (raw.length > 1024 * 1024) rejectBody(new Error("body too large"));
    });
    req.on("end", () => {
      if (!raw.trim()) return resolveBody({});
      try {
        resolveBody(JSON.parse(raw));
      } catch (err) {
        rejectBody(err);
      }
    });
    req.on("error", rejectBody);
  });
}

function loadShareData() {
  const data = readJson(DATA_FILE, { skills: {}, mcp: {} });
  const generatedAt = new Date().toISOString();
  return {
    skills: {
      generated_at: generatedAt,
      ...data.skills,
      token_connected: false,
      llm_token_connected: false
    },
    mcp: {
      generated_at: generatedAt,
      ...data.mcp
    }
  };
}

function toCsv(rows) {
  const cols = [
    "name",
    "purpose",
    "transport",
    "source_trust",
    "availability_status",
    "model_access",
    "whitelist_status",
    "reason_code"
  ];
  const esc = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
    const path = reqUrl.pathname;
    const data = loadShareData();

    if (req.method === "GET" && (path === "/" || path.startsWith("/index"))) {
      if (!existsSync(ROOT_HTML)) return sendText(res, 404, "Skill console HTML not found");
      return sendText(res, 200, readFileSync(ROOT_HTML, "utf-8"), "text/html; charset=utf-8");
    }

    if (req.method === "GET" && path.startsWith("/mcp")) {
      if (!existsSync(MCP_HTML)) return sendText(res, 404, "MCP console HTML not found");
      return sendText(res, 200, readFileSync(MCP_HTML, "utf-8"), "text/html; charset=utf-8");
    }

    if (req.method === "GET" && path === "/health") {
      return sendJson(res, 200, { ok: true, service: "skill-mcp-console-share", mode: "dry-run" });
    }

    if (req.method === "GET" && path === "/api/skills") {
      return sendJson(res, 200, data.skills);
    }

    if (req.method === "GET" && path === "/api/mcp/overview") {
      return sendJson(res, 200, data.mcp);
    }

    if (req.method === "GET" && path === "/api/mcp/export") {
      const format = String(reqUrl.searchParams.get("format") || "json").toLowerCase();
      if (format === "csv") {
        res.writeHead(200, {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": "attachment; filename=mcp-demo-export.csv",
          "Cache-Control": "no-store"
        });
        return res.end(toCsv(data.mcp.rows || []));
      }
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": "attachment; filename=mcp-demo-export.json",
        "Cache-Control": "no-store"
      });
      return res.end(JSON.stringify(data.mcp, null, 2));
    }

    if (req.method === "POST" && path === "/api/action") {
      const body = await parseBody(req);
      return sendJson(res, 200, {
        ok: true,
        message: `dry-run: ${String(body.type || "action")}`,
        output: "Share mode does not update, uninstall, rollback, optimize, or inspect local skills.",
        data: data.skills
      });
    }

    if (req.method === "POST" && path === "/api/mcp/action") {
      const body = await parseBody(req);
      return sendJson(res, 200, {
        ok: true,
        message: `dry-run: ${String(body.type || "mcp_action")}`,
        output: "Share mode does not mutate whitelists, probe endpoints, or call MCP servers.",
        overview: data.mcp
      });
    }

    return sendText(res, 404, "not found");
  } catch (err) {
    return sendJson(res, 500, { ok: false, error: String(err?.message || err) });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`share console: http://127.0.0.1:${PORT}`);
  console.log(`mcp console:   http://127.0.0.1:${PORT}/mcp`);
});

