# Skill + MCP Control Console Share

This repository is a sanitized sharing edition of a personal AI infrastructure console.

It contains two console ideas:

- Skill Console: inventory, risk hints, update governance, scoring, and snapshot concepts for AI skills.
- MCP Console: MCP server inventory, availability signals, model-access reasoning, whitelist governance, and issue suggestions.

This share edition is intentionally read-only and mock-driven. It does not read a real `.codex` folder, does not enumerate local MCP servers, does not call private networks, and does not update, uninstall, roll back, whitelist, or invoke any local assets.

## Quick Start

```powershell
npm start
```

Open:

- Skill Console: http://127.0.0.1:8765/
- MCP Console: http://127.0.0.1:8765/mcp

## What Is Included

- `reports/skills_inventory_dashboard.html`: Skill Console UI.
- `reports/mcp_console_dashboard.html`: MCP Console UI.
- `scripts/serve_share_console.mjs`: read-only mock API server.
- `examples/share-data.json`: sanitized sample inventory data.
- `config/*`: example governance policy files.
- `docs/*`: design notes and safety boundary.

## What Is Not Included

- Real `.env` values.
- Real user home paths.
- Real `.codex` config, skills, plugins, automations, cache, or memory.
- Real MCP endpoints, commands, auth headers, or server config.
- Runtime logs, snapshots, screenshots, state history, or local audit records.

## Safety Model

The server only serves static UI and sample JSON. Mutating API calls return a dry-run success message so reviewers can understand the workflow without affecting any local environment.

Run a local safety scan before publishing:

```powershell
npm run scan:safety
```

