import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(".");
const SKIP_DIRS = new Set([".git", "node_modules"]);
const LOCAL_USER_PATTERN = new RegExp(`\\b${["ch", "enm"].join("")}\\b`, "i");

const PATTERNS = [
  { name: "windows-user-path", re: /C:\\Users\\|C:\/Users\//i },
  { name: "local-username", re: LOCAL_USER_PATTERN },
  { name: "codex-private-home", re: /\\.codex\\|\/\.codex\//i },
  { name: "env-secret-file-reference", re: /(?:^|[^\w])\.env(?:$|[^\w])/i },
  { name: "token-like-key", re: /\b(?:api[_-]?key|secret|password|credential|access[_-]?token|refresh[_-]?token)\b/i },
  { name: "private-mcp-config", re: /\bmcpServers\b/ }
];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function isText(path) {
  try {
    const buf = readFileSync(path);
    if (buf.length > 2 * 1024 * 1024) return false;
    return !buf.includes(0);
  } catch {
    return false;
  }
}

const allowed = [
  ".gitignore",
  ".env.example",
  "SECURITY.md",
  "README.md",
  "examples\\mcp.config.example.json",
  "scripts\\safety_scan.mjs"
].map((x) => x.toLowerCase());

const findings = [];
for (const file of walk(ROOT)) {
  if (!isText(file)) continue;
  const rel = file.slice(ROOT.length + 1);
  const relLow = rel.toLowerCase();
  const text = readFileSync(file, "utf-8");
  for (const { name, re } of PATTERNS) {
    if (!re.test(text)) continue;
    if (allowed.includes(relLow) && ["env-secret-file-reference", "token-like-key", "private-mcp-config", "codex-private-home", "local-username"].includes(name)) continue;
    findings.push({ file: rel, pattern: name });
  }
}

if (findings.length) {
  console.error("Potential sensitive content found:");
  for (const f of findings) console.error(`- ${f.file}: ${f.pattern}`);
  process.exit(1);
}

console.log("Safety scan passed: no private paths, usernames, or unapproved secret markers found.");
