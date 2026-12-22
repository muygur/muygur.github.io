import { createMcpHandler } from 'mcp-handler';
import { registerTools } from '../lib/server.js';
import { allow } from '../lib/ratelimit.js';

const mcp = createMcpHandler((server) => registerTools(server));

async function handler(req) {
  const ip = (req.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim();
  if (!allow(ip)) {
    return new Response('Rate limit: 30 requests per minute.', { status: 429, headers: { 'Retry-After': '60' } });
  }
  return mcp(req);
}

export { handler as GET, handler as POST };
