import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { readdirSync, readFileSync, writeFileSync, cpSync, rmSync, statSync, existsSync } from 'node:fs';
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

// The site is also served under a sub-path (aimaso.com/isaac through a proxy).
// Files stay at the root of dist; every root-relative link, image and CSS url in
// the built pages is prefixed, and a copy of the whole build is placed under
// dist/isaac/ so both / and /isaac/ serve the same pages.
const BASE_PREFIX = process.env.BASE_PREFIX ?? '/isaac';
const prefixLinks = {
  name: 'prefix-links',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (!BASE_PREFIX) return;
      const root = fileURLToPath(dir);
      const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
      for (const f of walk(root)) {
        if (!f.endsWith('.html') && !f.endsWith('.css')) continue;
        const s = readFileSync(f, 'utf8');
        const out = s
          .replace(new RegExp(`\\b(href|src|poster)=(["'])\\/(?!\\/|${BASE_PREFIX.replace(/^\/+/, '')}\\/)`, 'g'), (_, a, q) => `${a}=${q}${BASE_PREFIX}/`)
          .replace(/url\((["']?)\/(?!\/)/g, (_, q) => `url(${q}${BASE_PREFIX}/`);
        if (out !== s) writeFileSync(f, out);
      }
      const sub = join(root, BASE_PREFIX.replace(/^\/+/, ''));
      rmSync(sub, { recursive: true, force: true });
      const tmp = root.replace(/\/+$/, '') + '-sub';
      rmSync(tmp, { recursive: true, force: true });
      cpSync(root, tmp, { recursive: true });
      cpSync(tmp, sub, { recursive: true });
      rmSync(tmp, { recursive: true, force: true });
    },
  },
};

export default defineConfig({
  site: site.url,
  trailingSlash: 'ignore',
  integrations: [react(), 
    sitemap({ filter: (page) => !page.endsWith('/library/') || process.env.LIBRARY_PUBLIC === '1' }),
    stripPrivateMedia,
    prefixLinks,
  ],
});
