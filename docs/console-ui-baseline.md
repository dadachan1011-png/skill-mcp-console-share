# Console UI Baseline (from Skill Console)

## Purpose
- This document defines the baseline design language for all console panels.
- MCP Console and future panels must visually align with Skill Console unless a deliberate ADR overrides it.

## Core Visual System
- Background: layered radial + linear gradient on neutral blue-gray base.
- Texture: optional subtle `grain` overlay (very low opacity).
- Surface style: glass-like white panel with blur and soft shadow.
- Border/radius: rounded corners (`18px` large cards, `10-12px` controls).
- Typography: `SF Pro Display/Text + PingFang SC + Segoe UI`.
- Density: high information density with clear grouping and compact controls.

## Required Tokens
- Keep these CSS variables as shared baseline:
  - `--bg`, `--bg-soft`, `--panel`, `--panel-strong`
  - `--line`, `--text`, `--muted`
  - `--blue`, `--blue-soft`, `--green`, `--green-soft`, `--amber`, `--amber-soft`, `--red`, `--red-soft`
  - `--radius-lg`, `--radius-md`, `--radius-sm`, `--shadow`
  - `--font-ui`, `--font-num`

## Layout Contract
1. Hero block
- top `console-switch`
- title + subtitle in one row
- metadata pills row

2. Main panel block
- sticky top strip
- search row + KPI stats + action buttons
- filters row (chips)
- large table area with sticky head behavior

3. Feedback layer
- toast for transient operation status
- button busy state for async operations

## Interaction Contract
- Buttons: slight lift on hover, clear primary style for key actions.
- Filters: capsule chips with active/inactive visual state, multi-select by default.
- Long operations: heartbeat toast and disabled button state.
- For async operations, all operation controls in the active panel should enter a greyed `ing` busy state and restore after completion.
- Cache behavior: session cache first, then refresh network when stale.

## Time Display Contract
- Snapshot/generated timestamps in console UI must be displayed in Beijing time (`Asia/Shanghai`, UTC+8).

## Data Table Contract
- Use explicit fixed-width columns for predictable density.
- Keep sticky headers and maintain horizontal scroll usability.
- Freeze the first column in governance tables so key identity stays visible while scrolling horizontally.
- Keep both top strip and table header floating/sticky (Skill Console pattern) for long-page usability.
- Preserve scanability with tags/badges and muted secondary text.

## Responsive Rules
- <=1180px: toolbar and stats fall back to left alignment.
- <=760px: title downscale; dense card sections stack vertically.

## Governance Rule
- New panel implementation should not introduce a new visual language.
- Any intentional divergence must be documented first (ADR or this doc update).
