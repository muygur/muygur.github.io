import { toMarkdown } from '../lib/content';
export const GET = () => new Response(toMarkdown(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
