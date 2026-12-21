// Turns a chat export (from the browser export script) into a draft project entry.
// Usage: node scripts/chat-to-story.mjs imports/chats/<file>.json "Project title" [tool name]
// It only counts and dates the chat; the story itself is written by hand (or by Claude) afterwards.
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
const [file, title, tool = 'ChatGPT'] = process.argv.slice(2);
if (!file || !title) { console.error('Usage: node scripts/chat-to-story.mjs <export.json> "Project title" [tool]'); process.exit(1); }
const chat = JSON.parse(readFileSync(file, 'utf8'));
const msgs = chat.messages || [];
const mine = msgs.filter((m) => m.role === 'user').length;
const date = (chat.exported || new Date().toISOString()).slice(0, 10);
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const dir = `src/content/projects/${slug}`;
if (existsSync(dir)) { console.error(`${dir} already exists. Entries are append-only: pick a new title.`); process.exit(1); }
mkdirSync(dir, { recursive: true });
mkdirSync(`public/projects/${slug}/inspiration`, { recursive: true });
writeFileSync(`${dir}/index.md`, `---
title: ${JSON.stringify(title)}
summary: ""
date: ${date}
status: live
draft: true
tools: [${JSON.stringify(tool)}]
process:
  - step: ${JSON.stringify(`Worked it through in ${tool}`)}
    tool: ${JSON.stringify(tool)}
    note: ${JSON.stringify(`${msgs.length} messages, ${mine} of them mine.`)}
inspiration: []
links: []
outcomes: []
---
Story goes here. Source chat kept privately at ${file}.
`);
console.log(`Created ${dir}/index.md as a draft from ${msgs.length} messages.`);
