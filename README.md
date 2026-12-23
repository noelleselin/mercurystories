# mercurystories.org

Website for *Mercury Stories: Understanding Sustainability through a Volatile Element*
(Henrik Selin and Noelle Eckley Selin, MIT Press 2020), migrated from Squarespace in November 2026.
Built with [Eleventy](https://www.11ty.dev/) and hosted on GitHub Pages.

**To edit content, see [CLAUDE.md](CLAUDE.md)** — it explains where every piece of content lives.

## One-time setup

1. **Install Node.js** (v20 or newer) from https://nodejs.org if you don't have it.
2. **Copy the images and downloadable files into the repository** (do this *before* cancelling
   Squarespace):
   ```bash
   npm install
   npm run fetch-assets
   ```
   This downloads ~59 images from Squarespace into `src/assets/images/` and the 11 attached files
   (sample chapters, HTE framework memo and templates, Mercury Game, case-study memos and teaching
   packages) from `web.mit.edu/selin/Public/` into `src/files/`. Check the summary at the end for
   failures or files that are too large (see *Large files* below).
3. **Preview locally:** `npm start`, then open http://localhost:8080.
4. **Move the deploy workflow into place** (it couldn't be written there directly):
   ```bash
   mkdir -p .github/workflows && mv setup/deploy.yml .github/workflows/deploy.yml && rmdir setup
   ```
5. **Create the GitHub repository** `noelleselin/mercurystories` and push:
   ```bash
   git init && git add . && git commit -m "Initial Mercury Stories site"
   git branch -M main
   git remote add origin https://github.com/noelleselin/mercurystories.git
   git push -u origin main
   ```
6. **Turn on GitHub Pages:** repo → Settings → Pages → *Source: GitHub Actions*.
   `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
7. **Custom domain:** Settings → Pages → Custom domain → `www.mercurystories.org`
   (`src/CNAME` already contains it). At the domain registrar (Squarespace Domains if registered there):
   - `CNAME` record: `www` → `noelleselin.github.io`
   - `A` records for `mercurystories.org`: `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - Once DNS resolves, tick **Enforce HTTPS**.
8. Cancel the Squarespace *website* plan only after the new site is live and the images and files
   are committed (keep or transfer the domain registration).

## Large files

GitHub refuses single files of 100 MB or more, and recommends keeping the whole site under 1 GB.
If `fetch-assets` flags a teaching package as too large, either (a) delete it from `src/files/`
and point that page's button back at its `web.mit.edu/selin/Public/...` address (listed in
`scripts/asset-sources.json`), or (b) split the zip into smaller parts.

## Old links

Squarespace URLs that changed (e.g. `/stories-blog/playlist`) redirect to the new pages; the list
is in `src/_data/redirects.yml`. Pages that kept their address: `/about-authors`, `/sample-chapters`,
`/stories`, `/resources`, `/news`, `/hte-framework`, `/the-mercury-game`, `/singleuse-plastics`,
`/ag-and-air-pollution-in-punjab`, `/irrigation-in-the-indus` and every `/events/...` page.
