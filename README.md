# Asima OS website

The website of Asima OS: a static site made with [Astro](https://astro.build), published on
Cloudflare Pages (free plan) at `https://asimaos.pages.dev`. No server code, no cookies, no
third-party scripts.

## Where things are

| What | Where |
| --- | --- |
| **Every name and address** | `site.config.mjs`: the only place to change them |
| **Every release fact** (versions, dates, sizes, download links, the base's versions, the release keys) | `feed/releases.json`, read by `src/lib/releases.mjs`; written by the uploaders, never by hand |
| Pages | `src/pages/` (start page, features, editions, apps, download, about, credits, community, security, privacy, search, 404) |
| Documentation | `src/content/guides/`, **imported** from the OS's `asimaos-main/docs/guides` (their one home, with their sections and order in its `README.md`): `scripts/import-guides.py`; shown under Docs (`/guides/`) |
| Credits | `src/credits/credits.md`, **imported** from the `CREDITS.md` of the OS, of Asima Hub and of this website (each its own list's home): `scripts/import-credits.py` |
| News | `src/content/news/` (Markdown; the RSS feed and Asima Hub's news are made from it) |
| Asima Hub's feed | `public/feed/feed.json` and its signature, made by `scripts/make-feed` from the news and `feed/` (releases, app groups, links) |
| App screenshots | `src/assets/screens/`, **imported** from the renders of the OS and of Asima Hub: `scripts/import-screenshots.sh` |
| Look | `src/styles/global.css`: the apps' Asima UI colours, light and dark |
| Security headers | `src/lib/headers.mjs` writes `dist/_headers` (Content-Security-Policy and the rest) |
| Preview picture and PNG icons | `public/og.png`, `public/*.png`, made by `scripts/make-images.mjs` |
| A notice over every page | `notice` in `site.config.mjs` (`null` for none): shown once, until the visitor closes it; a new `id` shows it again |

In Markdown, write names as tokens: `%os%` (Asima OS), `%oslinux%` (Asima OS Linux), `%cosmiclts%`
(Asima OS Cosmic LTS), `%osmanager%`, `%setup%`, `%appcenter%`, `%updater%`, `%gaming%`, `%rescue%`,
`%hub%`, `%shield%` (and the apps before December 2026's re-cut, for old news: `%maintenance%`,
`%manager%`, `%dev%`). They are filled in from `site.config.mjs` when the site is built; tokens are
lower case only.

## Building

Everything runs in a rootless Podman container (`scripts/run.sh`); nothing is installed on the PC.

```bash
scripts/run.sh npm ci                 # the packages, exactly as in package-lock.json
scripts/run.sh npm run build          # the site in dist/, with the search index
scripts/run.sh npm run preview        # see it at http://localhost:4321
scripts/run.sh npm run dev            # live editing at http://localhost:4321
```

Packages are pinned exactly, and were installed with `npm install --before=<date two weeks back>`,
so nothing brand-new (and possibly compromised) gets in. Update them the same way.

After the guides or the apps change in the OS (the OS's folder, `../asimaos` by default, or the path
given):

```bash
scripts/import-guides.py [OS]         # docs/guides → src/content/guides
scripts/import-screenshots.sh [OS [HUB]]   # asimaos/asimaos-main/apps/screenshots, asimaos-hub/screenshots → src/assets/screens
scripts/import-credits.py [OS [HUB]]       # the three CREDITS.md → src/credits/credits.md
```

## The website, the feed and download links

Asima Hub reads one signed feed from this site (`https://asimaos.pages.dev/feed/feed.json`). After a
news post or a release, run `scripts/make-feed`: it writes `public/feed/feed.json` from the news
posts and `feed/` (a published version is in `feed/releases.json`: version, channel, date, release
name, notes, productId (`asimaos` or `asimaos-lts`; absent means Main), and the update file and the
ISO, each with its https address, size and SHA-256), signs it with the feed key and checks the
signature. Set `FEED_KEY` to the key's base path (without `.key` or `.pub`) when it is outside the
standard project checkout. Commit the feed and its signature. The feed key never goes into a
repository; its public half is built into Asima Hub.

The website's Download page prefers the Internet Archive copy for the ISO and links the Hub's four
formats to the latest GitHub release. The feed keeps SourceForge as the primary address and the
Internet Archive as its mirror; Asima Hub accepts either, so releases work while the SourceForge
mirror is pending. When SourceForge's File Release System returns, upload the release files with the
release uploader; the feed's SourceForge addresses and the website need no edits.

## Publishing on Cloudflare Pages

1. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repository
   (`asimaos/asimaos-website`).
2. Build command `npm run build`, output folder `dist`. Node.js 24 comes from `.node-version`, as
   in `scripts/run.sh`.
3. Each push to `main` publishes the site; other branches get preview addresses, which search
   engines are told not to index.

Optional, all free: Cloudflare Web Analytics (no cookies; then set `analytics: true` in
`site.config.mjs`), and a name of our own such as `asimaos.eu.org` (then change `site.url`, and
redirect `asimaos.pages.dev` to it). Register the site in Google Search Console and Bing Webmaster
Tools; the sitemap is `/sitemap-index.xml`.

## A new release

No page is edited for a release. The pages take every release fact from `feed/releases.json`
(through `src/lib/releases.mjs`): for each edition the newest stable release, and a beta while it is
newer; an edition with neither shows as "In testing". The release's files have fixed names and
fixed places: SourceForge has `main/stable/latest`, `main/beta/latest`, `lts/stable/latest` and
`lts/beta/latest`, and the Internet Archive has one item for each edition and channel. Each upload
replaces the files there; the Internet Archive keeps their earlier versions in its file history.

1. The project's release tools upload the chosen edition and channel to SourceForge and the
   Internet Archive. Each writes the release into `feed/releases.json`, in place of the edition's
   previous one in that channel: the version, sizes and checksums, the base's versions (from the
   build's package list) and the release key's fingerprint. The addresses do not change.
2. Its release `name` is its public version (`YYYY.MM.N`, e.g. `2027.01.02`, the same number on every app, D81); write its `notes` (a short line each).
   The signed feed carries both.
3. A news post, if the release deserves one; `scripts/make-feed`; commit; publish the website.

## License

GPL-3.0-or-later, like Asima OS.
