import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, rmSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from './src/data/site.json' with { type: 'json' };

// Reference snapshots of other companies' sites stay private: any file in an
// `inspiration/` folder that no built page links to is removed from the deploy.
const stripPrivateMedia = {
  name: 'strip-private-media',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
      const html = walk(root).filter((f) => f.endsWith('.html')).map((f) => readFileSync(f, 'utf8')).join('\n');
      const projects = join(root, 'projects');
      if (!existsSync(projects)) return;
      for (const f of walk(projects)) {
        if (!f.includes('/inspiration/')) continue;
        const url = '/' + f.slice(root.length).replace(/^\/+/, '');
        if (!html.includes(url)) rmSync(f);
      }
    },
  },
};

export default defineConfig({
  site: site.url,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({ filter: (page) => !page.endsWith('/library/') || process.env.LIBRARY_PUBLIC === '1' }),
    stripPrivateMedia,
  ],
});
