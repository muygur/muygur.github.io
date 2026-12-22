import { profile } from '../lib/content';
const body = `# ${profile.name}

> ${profile.headline}. ${profile.about}

## Pages
- [Home (Markdown)](${profile.site}/index.md): full profile as Markdown
- [Full text](${profile.site}/llms-full.txt): everything in one file

## Data
- [Profile JSON](${profile.site}/data/profile.json)
- [CV JSON](${profile.site}/data/cv.json)
- [Projects JSON](${profile.site}/data/projects.json)
- [Publications JSON](${profile.site}/data/publications.json)

## Links
- [CV (PDF)](${profile.links.cv})
- [GitHub](${profile.links.github})
- [LinkedIn](${profile.links.linkedin})
`;
export const GET = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
