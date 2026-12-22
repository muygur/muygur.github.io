import profile from '../data/profile.json';
import cv from '../data/cv.json';
import projects from '../data/projects.json';
import pubs from '../data/publications.json';

export { profile, cv, projects, pubs };

export function toMarkdown(): string {
  const l: string[] = [];
  l.push(`# ${profile.name}`, '', `${profile.headline}. ${profile.location}. ${profile.remote}.`, '');
  l.push(profile.about, '');
  for (const f of profile.facts) l.push(`- ${f}`);
  l.push('', `- CV: ${profile.links.cv}`, `- GitHub: ${profile.links.github}`, `- LinkedIn: ${profile.links.linkedin}`, `- Email: ${profile.email_obfuscated}`, '');
  l.push('## About', '');
  for (const t of profile.about_me) l.push(t, '');
  l.push('## Projects', '');
  for (const p of projects) l.push(`- ${p.name} (${p.status})${p.url ? ' ' + p.url : ''}: ${p.summary}`);
  l.push('', '## Publications', '');
  for (const p of pubs.publications) l.push(`- ${p.title}. ${p.venue}, ${p.date}, ${p.id}. ${p.doi}`);
  l.push('', '## Thesis', '', `${pubs.thesis.title} (${pubs.thesis.status}). ${pubs.thesis.summary}`, '');
  l.push('## Experience', '');
  for (const e of cv.experience) {
    l.push(`### ${e.role}, ${e.company}`, `${e.dates}, ${e.location}`, '');
    for (const b of e.bullets) l.push(`- ${b}`);
  }
  l.push('', '## Education', '');
  for (const e of cv.education) l.push(`- ${e.degree}, ${e.school} (${e.dates})`);
  l.push('', '## Skills', '');
  for (const [k, v] of Object.entries(cv.skills)) l.push(`- ${k}: ${(v as string[]).join(', ')}`);
  l.push('', '## Languages', '', cv.spoken_languages.join(', '), '');
  return l.join('\n');
}
