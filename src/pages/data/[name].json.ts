import { profile, cv, projects, pubs } from '../../lib/content';
const all: Record<string, unknown> = { profile, cv, projects, publications: pubs };
export function getStaticPaths() {
  return Object.keys(all).map((name) => ({ params: { name } }));
}
export const GET = ({ params }: { params: { name: string } }) =>
  new Response(JSON.stringify(all[params.name], null, 2), { headers: { 'Content-Type': 'application/json' } });
