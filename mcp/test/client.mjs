import { createServer } from 'node:http';
process.env.MCP_OFFLINE = '1';
const { POST, GET } = await import('../api/mcp.js');
const { allow } = await import('../lib/ratelimit.js');
const { Client, StreamableHTTPClientTransport } = await import('@modelcontextprotocol/client');

const srv = createServer(async (rq, rs) => {
  const chunks = []; for await (const c of rq) chunks.push(c);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const req = new Request(`http://localhost${rq.url}`, { method: rq.method, headers: rq.headers, body: ['GET', 'HEAD'].includes(rq.method) ? undefined : body });
  const res = await (rq.method === 'GET' ? GET : POST)(req);
  rs.writeHead(res.status, Object.fromEntries(res.headers));
  if (res.body) for await (const c of res.body) rs.write(c);
  rs.end();
}).listen(0);
const url = new URL(`http://localhost:${srv.address().port}/api/mcp`);

const client = new Client({ name: 'test', version: '0.0.0' });
await client.connect(new StreamableHTTPClientTransport(url));
const tools = (await client.listTools()).tools.map((t) => t.name);
console.log('tools:', tools.join(', '));
if (tools.length !== 5) throw new Error('expected 5 tools');
const calls = [['get_profile', {}], ['get_cv', {}], ['list_projects', {}], ['get_project', { id: 'wellwatch' }], ['get_publications', {}]];
for (const [name, args] of calls) {
  const r = await client.callTool({ name, arguments: args });
  const t = r.content[0].text;
  if (r.isError || t.length < 20) throw new Error(`${name} failed`);
  console.log('ok', name, t.length, 'chars');
}
const bad = await client.callTool({ name: 'get_project', arguments: { id: 'nope' } });
console.log('unknown id isError:', bad.isError === true);
let n = 0; for (let i = 0; i < 40; i++) if (allow('t')) n++;
console.log('rate limit allows', n, 'of 40');
await client.close(); srv.close();
