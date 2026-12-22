# MCP server

Read-only MCP server for the site. Five tools: get_profile, get_cv, list_projects, get_project, get_publications.
Built with `mcp-handler` (Vercel's adapter) and the MCP SDK v2. Endpoint: `/api/mcp` (also `/mcp`), Streamable HTTP.

- Data: reads https://muygur.github.io/data/*.json, with a 3 second timeout. Falls back to the copy in `mcp/data/`.
  Refresh the copy with `cp ../src/data/*.json data/` after content changes.
- Test locally: `cd mcp && npm install && npm test` (uses an MCP client, offline data).
- Rate limit: 30 requests per minute per IP, in memory. On serverless each warm instance counts alone and
  counters reset on cold start, so this stops simple floods only. It is not a global quota.
- Deploy (not done yet): import the repo in Vercel and set the root directory to `mcp`.
