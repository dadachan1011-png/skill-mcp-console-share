# MCP Console Design

## Scope
- MCP Console is a personal MCP asset and callability console.
- The main goal is to answer: what MCP servers exist, what they do, whether the model can likely call them, and what to fix when they cannot be used.
- Governance is a side lane: source trust, whitelist state, and future enforcement policy must not be mixed with technical availability.

## Main Table
- `MCP`: server identity.
- `Purpose`: GPT-generated description of what this MCP server is for.
- `Transport`: connection type such as `stdio`, `http`, `sse`, or `streamable_http`.
- `Target`: URL or command target.
- `Source Trust`: source confidence such as `official-remote`, `official-bundled`, `catalog`, or `user-global`.
- `Availability`: combined technical state for connection, command resolution, endpoint probe, and auth-like failures.
- `Model Access`: whether the model can likely call this MCP from the current Codex environment.
- `Whitelist`: explicit user approval state only. Trust does not automatically equal whitelist.
- `Reason`: concise reason code and technical detail.
- `Suggestion`: GPT-generated next action.
- `Action`: explicit whitelist add/remove operations.
- `Path`: source file or registry location.

## Status Semantics
- `Availability` answers whether the server appears technically reachable or blocked by obvious config/auth/transport issues.
- `Model Access` answers whether the server is likely visible/callable by the model. If current-session tool exposure cannot be enumerated, use conservative `callable_likely`, `not_callable`, or `unknown`.
- `Whitelist` answers whether the user explicitly approved the server. It is not a proxy for trust, health, or callability.
- `Source Trust` answers where the MCP came from and how much the source can be trusted.

## API Reality
- Codex CLI currently provides MCP registry inspection through `codex mcp list` and `codex mcp get`.
- If no stable API exists to enumerate tools exposed to the current model session, `Model Access` must clearly represent a best-effort callability signal rather than a hard guarantee.

## Non-goals
- Do not present `Execution Gate` as real blocking unless a true invocation-path interceptor exists.
- Do not treat official or bundled sources as automatically whitelisted.
- Do not make probe/auth buttons prominent unless they directly guide a meaningful user action.
