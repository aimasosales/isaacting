// Turns a Google Docs API JSON (documents.get) into one metadata row for src/data/docs.json.
// Usage: node scripts/doc-meta.mjs path/to/doc.json "Google Doc"
// Only counts and headings leave this script, never the text itself.
import { readFileSync } from 'node:fs';
const doc = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const type = process.argv[3] || 'Google Doc';
let text = '';
const headings = [];
for (const el of doc.body?.content || []) {
  const p = el.paragraph; if (!p) continue;
  const t = (p.elements || []).map((e) => e.textRun?.content || '').join('');
  text += t;
  const style = p.paragraphStyle?.namedStyleType || '';
  if (/^HEADING_[12]$/.test(style) && t.trim()) headings.push(t.trim());
}
const words = (text.match(/\S+/g) || []).length;
console.log(JSON.stringify({ title: doc.title, type, created: '', words, characters: text.replace(/\n/g, '').length, sizeKB: 0, headings }, null, 2));
