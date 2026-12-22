import { z } from 'zod';
import { loadData } from './data.js';

const text = (obj) => ({ content: [{ type: 'text', text: JSON.stringify(obj, null, 2) }] });
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

export function registerTools(server) {
  server.registerTool('get_profile', {
    title: 'Get profile',
    description: 'Short profile of Mehmet Uygur: headline, location, links and key facts.',
    inputSchema: z.object({}),
    annotations: readOnly,
  }, async () => text(await loadData('profile')));

  server.registerTool('get_cv', {
    title: 'Get CV',
    description: 'Experience, education, skills and spoken languages.',
    inputSchema: z.object({}),
    annotations: readOnly,
  }, async () => text(await loadData('cv')));

  server.registerTool('list_projects', {
    title: 'List projects',
    description: 'All projects with id, name, status and a one-line summary.',
    inputSchema: z.object({}),
    annotations: readOnly,
  }, async () => text(await loadData('projects')));

  server.registerTool('get_project', {
    title: 'Get project',
    description: 'One project by id, for example "wellwatch". Use list_projects to see the ids.',
    inputSchema: z.object({ id: z.string().min(1).max(64) }),
    annotations: readOnly,
  }, async ({ id }) => {
    const p = (await loadData('projects')).find((x) => x.id === id);
    return p ? text(p) : { isError: true, content: [{ type: 'text', text: `No project with id "${id}".` }] };
  });

  server.registerTool('get_publications', {
    title: 'Get publications',
    description: 'Peer-reviewed papers and the thesis topic.',
    inputSchema: z.object({}),
    annotations: readOnly,
  }, async () => text(await loadData('publications')));
}
