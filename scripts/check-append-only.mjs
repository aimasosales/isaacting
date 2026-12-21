// Fails if a commit range deletes any content file. Usage: node scripts/check-append-only.mjs <from> <to>
import { execSync } from 'node:child_process';
const [from, to = 'HEAD'] = process.argv.slice(2);
if (!from || /^0+$/.test(from)) process.exit(0);
const out = execSync(`git diff --name-status --diff-filter=D ${from} ${to} -- src/content public/projects imports`, { encoding: 'utf8' }).trim();
if (out) { console.error('Append-only check failed. These files were deleted:\n' + out); process.exit(1); }
console.log('Append-only check passed: nothing deleted.');
