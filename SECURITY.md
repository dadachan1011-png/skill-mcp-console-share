# Security Boundary

This repository is a sharing artifact, not an operational control plane.

The share build follows these boundaries:

- No local Codex home access.
- No real MCP registry access.
- No real skill install, update, uninstall, rollback, or optimization.
- No real whitelist mutation.
- No credential loading except optional placeholder values in `.env.example`.
- No hard-coded user home directory or private machine path.

If you adapt this project into a live console, keep these guardrails:

- Require an explicit allowlist for all destructive actions.
- Keep network calls behind a separate provider interface.
- Never commit `.env`, `config.local.json`, auth files, local runtime state, or logs.
- Treat MCP command targets as executable code and review them before enabling.
- Keep dry-run mode as the default for demos.

