import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const BASE = process.env.DATA_BASE ?? 'https://muygur.github.io/data';
const LOCAL = fileURLToPath(new URL('../data/', import.meta.url));

// Reads the site's public JSON. Falls back to the bundled copy in mcp/data.
export async function loadData(name) {
  if (!process.env.MCP_OFFLINE) {
    try {
      const res = await fetch(`${BASE}/${name}.json`, { signal: AbortSignal.timeout(3000) });
      if (res.ok) return await res.json();
    } catch {
      // fall through to the bundled copy
    }
  }
  return JSON.parse(await readFile(`${LOCAL}${name}.json`, 'utf8'));
}
