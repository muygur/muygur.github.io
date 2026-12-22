import { toMarkdown } from '../lib/content';
export const GET = () => new Response(toMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
