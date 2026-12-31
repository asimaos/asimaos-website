# Asima OS website

The website of Asima OS: a static site made with [Astro](https://astro.build), published on
Cloudflare Pages (free plan) at `https://asimaos.pages.dev`. No server code, no cookies, no
third-party scripts.

- **Live site:** [asimaos.pages.dev](https://asimaos.pages.dev/)
- **Website source:** [asimaos/asimaos-website](https://github.com/asimaos/asimaos-website)
- **Guides source:** the Asima OS (KDE) repository's `docs/guides/` (imported into the site)

## Building

Everything runs in a rootless Podman container (`scripts/run.sh`); nothing is installed on the PC.

```bash
scripts/run.sh npm ci                 # the packages, exactly as in package-lock.json
scripts/run.sh npm run build          # the site in dist/, with the search index
scripts/run.sh npm run preview        # see it at http://localhost:4321
scripts/run.sh npm run dev            # live editing at http://localhost:4321
```

## Developing and publishing

Where everything lives, how guides and screenshots are imported, how the signed feed works,
Cloudflare Pages publishing and the release checklist are in [DEVELOPING.md](DEVELOPING.md).

[Contributing](CONTRIBUTING.md) · [Credits](CREDITS.md) · [Security](SECURITY.md) ·
[Code of conduct](CODE_OF_CONDUCT.md)

## License

GPL-3.0-or-later, like Asima OS.
