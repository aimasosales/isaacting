# Isaac's personal site

Static Astro site. Every push to `main` redeploys on Vercel.

## Add a finished project
1. `npm run new -- "Project title"` creates `src/content/projects/<slug>/index.md` (as a draft) and `public/projects/<slug>/`.
2. Fill in the front matter: summary, date, liveUrl, tools, process steps, inspiration, links (Substack, Google Docs, Miro).
3. Put screenshots in `public/projects/<slug>/` and reference them as `/projects/<slug>/file.png`.
   Recordings of reference sites go in `public/projects/<slug>/inspiration/` and stay hidden unless `showMediaPublicly: true`.
4. Set `draft: false`, commit, push. Vercel rebuilds; the sitemap updates itself.

Drafts show in `npm run dev` (or `SHOW_DRAFTS=1 npm run build`) and never in the public build.

## Append-only
Every project, library row and chat export is its own file. New work adds a file; old files are never deleted.
`scripts/check-append-only.mjs` (run by the GitHub Action on every push) fails if a content file is deleted.

## Chat exports
Drop the .json/.md from the browser export script into `imports/chats/` (never served).
`node scripts/chat-to-story.mjs imports/chats/<file>.json "Project title"` makes a draft project from it.

## Work library (/library)
One JSON per document in `src/content/library/`: title, type, created, words, characters, sizeKB, headings. Never contents.
Rows appear only with `"show": true`. `node scripts/doc-meta.mjs doc.json` turns a Google Docs API response into one row.
The page stays out of the nav and sitemap until at least one row is shown (set LIBRARY_PUBLIC=1 on Vercel then).

## Search (Google)
- Set `url` and `fullName` in `src/data/site.json` to the real domain and full name.
- After the first deploy: Google Search Console > Add property > verify the domain (DNS TXT record) or URL prefix (HTML tag), then submit `/sitemap-index.xml`.
- Link the site from Substack, LinkedIn, Instagram bio, and add those profiles to `links` in site.json (they become `sameAs` in the Person schema).

## Vercel
Framework preset: Astro. Build: `npm run build`. Output: `dist`.
