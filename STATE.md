# Build state

| # | Task | Status |
|---|---|---|
| 1 | Scaffold + Pages workflow | done (build passes) |
| 2 | Content from cv.md | done (TODO(mehmet-text) in src/pages/index.astro) |
| 3 | Agent layer | done (llms.txt, llms-full.txt, index.md, /data/*.json, JSON-LD) |
| 4 | Public CV | done (career-ops commit 2d59bb03, PDF in public/) |
| 5 | MCP server | done (npm test in mcp/: 5 tools answer) |
| 6 | Profile README draft | done (../muygur-profile, awaits approval) |
| 7 | Critic pass | done, 0 leaks |

## Handoff
- Local only. Nothing pushed. Theme: Astro portfolio starter (MIT), replaced by minimal B/W layout.
- Edit content in src/data/*.json. Preview: npm run dev.

## v1.1 design pass (local, not pushed)
- New layout: hero with fact chips, project/publication/thesis cards, WellWatch inline SVG flow, experience timeline with 3 sub-headings (grouping by bullet index in src/pages/index.astro), "For AI agents" section (MCP "coming soon", no URL).
- Light/dark: prefers-color-scheme plus toggle (localStorage "theme"). Navy #1f3a68 (light), #8db4f0 (dark). Font: Inter Tight Variable via @fontsource-variable/inter-tight (self-hosted).
- About text: "about" in src/data/profile.json (TODO(mehmet-text) comment in src/pages/index.astro).
- No data/*.json wording changed. Checks: build, grep dist, mcp npm test pass.
