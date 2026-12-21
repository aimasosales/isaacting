// Usage: npm run new -- "Project title"
// Creates src/content/projects/<slug>/index.md and public/projects/<slug>/ for screenshots and recordings.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.error('Give a title: npm run new -- "Project title"'); process.exit(1); }
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const dir = `src/content/projects/${slug}`;
if (existsSync(dir)) { console.error(`${dir} already exists`); process.exit(1); }
mkdirSync(dir, { recursive: true });
mkdirSync(`public/projects/${slug}/inspiration`, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
writeFileSync(`${dir}/index.md`, `---
title: ${JSON.stringify(title)}
summary: ""
date: ${today}
status: live
draft: true
role: ""
# liveUrl: "https://..."
# cover: "/projects/SLUG/cover.png"
tools: []
process: []
inspiration: []
links: []
outcomes: []
---
Story goes here.
`);
console.log(`Created ${dir}/index.md (draft). Set draft: false when it is ready to go public.`);
