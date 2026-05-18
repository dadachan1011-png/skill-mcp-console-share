# Share Architecture

## Original Runtime Concept

The original console combined two control surfaces:

1. Skill governance: skill inventory, risk summaries, update checks, Darwin/ASM scoring, snapshots, and rollback concepts.
2. MCP governance: MCP discovery, transport classification, source trust, availability, model access, whitelist state, and next-action suggestions.

## Sharing Edition

The sharing edition keeps the UI and the data contracts but replaces live providers with `examples/share-data.json`.

```mermaid
flowchart LR
  UI["HTML consoles"] --> API["Read-only mock API"]
  API --> DATA["examples/share-data.json"]
  API --> DRY["Dry-run action responses"]
```

## Provider Boundary

A production version should keep these providers separate:

- `SkillInventoryProvider`
- `SkillActionProvider`
- `McpInventoryProvider`
- `McpGovernanceProvider`
- `InsightProvider`

The share server implements only static inventory and dry-run action responses.

