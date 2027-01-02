# Gravewright website

[English](README.md) · [Português (Brasil)](README.pt-BR.md)

The public download and technical reference target **Gravewright 0.6.2 Alpha**,
commit **1e01c47d105aa45f4e5f504899daab85f37228a7**. [All changes](wiki/en/release-0-6-2.html) ·
[Download and checksums](https://github.com/Gravewright/gravewright/releases/tag/v0.6.2).

The site is bilingual English/Brazilian Portuguese. It publishes generated files
through GitHub Pages at `gravewright.com`. Its package version mirrors the public
VTT download version; it is not an independent application release.

## Floors integrated with maps

Floors use ordinary maps in the Scenes directory, with independent artwork,
grids, objects, tokens, fog and permissions. Reuse an existing map or create one
through an empty map, upload, Map Builder or Universal VTT. Openings permit
server-authorized token views and clipped lower-map artwork, and take tokens to the
floor below. Openings and stairs are drawn on the map. Stairs transfer
tokens atomically and can follow their controlling players. Related floors keep
one encounter and its history. Legacy content converts only after confirmation.

Read the [floor guide](wiki/en/floors.html) for setup and limits. Placed images,
drawings and effects from neighboring maps are not composed; very narrow
openings may stay hidden, and native light/audio remain local. The project is in
feature freeze while preparing its first stable release. **The API is not frozen,
and this release remains Alpha.**

[Translator 0.2.2](https://github.com/Gravewright/translator/releases/tag/v0.2.2)
covers the floor controls in English, Brazilian Portuguese and Spanish. Authored
campaign content remains unchanged. Optional game systems and other modules
keep their own releases and declared host/API requirements; this site update
does not publish or validate new system packages.

## Current browser API and earlier examples

Start with the [browser module API](docs/en/module-api.html),
[packages](docs/en/modules.html) and [migration guide](docs/en/module-upgrade.html).
The current SDK is **1.0.1**. A package exports `setup(api)` and uses the browser
contract. Python/Django packages are no longer an extension interface. New RPG
systems keep sheets, items, rules, translations and assets in one package.

Earlier tutorial/example URLs remain available as migration pages. Their sources
and ZIPs remain in the repository, with their original version declarations;
they have not been ported or validated for VTT 0.6.2. The old
`content/extension-contracts.json` is their historical 0.5.2/SDK 1.4.0 fixture.
The current committed browser contract is `content/module-contracts.json`.
Independent example tests check the retained examples, not current-host support.

## Demo and media versions

**Demo** opens the original **0.6.2** tabletop at `/play/`, with a private
Moonfall campaign stored in the visitor's browser. Its source pin is in
`scripts/browser-lock.json`. Campaigns saved by earlier demos are kept.
See [browser architecture](docs/en/browser-instance.md).

Captures retain the versions and licenses recorded in `content/media.json`,
`content/wiki-media.json`, [media provenance](assets/demo/README.md) and
[third-party notices](THIRD_PARTY_NOTICES.md). The original dragon remains the
social-sharing image. Historical captures are not relabeled as current UI.

## Sources and reproducible builds

`content/site.mjs` owns both product-page locales, download identity and links.
`content/wiki.mjs`, `content/floors.mjs` and `content/release-*.mjs` own product
procedures and release articles. `scripts/build-knowledge.mjs` generates pages,
search and the sitemap; it keeps historical URLs useful through migration pages.

The reference is copied byte-for-byte from committed public host guides.
`content/reference/catalog.json` and `content/module-contracts.json` must name
the same host version and commit. Select that checkout explicitly, then run from
the site root:

```sh
node scripts/sync-project-docs.mjs --source /path/to/gravewright
node scripts/sync-module-contracts.mjs --source /path/to/gravewright
npm test
npm run check:media
```

The scripts read committed bytes, never pending host edits, private installation
data or neighboring repositories discovered implicitly. No remote build is
required. The current reference includes the complete module API and upgrade
guide; internal service documentation does not make Python an extension API.

The home page keeps four sections: introduction, Map Builder, table and download.
Its single Alpha notice and graphical installation flow remain. Downloads are
complete Windows, Linux and macOS platform ZIPs; `-django.zip` is internal to the
updater. Data and managed tools stay in the extracted installation.

Run `scripts/test-site.py --browser /path/to/chromium` after building and starting
the local server. It checks both languages, responsive layouts, downloads,
current/migration guides, search, clipboard and no-JavaScript navigation. Results
stay under ignored `test-results/`. The demo has separate browser tests;
site checks do not validate the native VTT.

## Checks

```sh
node --test scripts/*.test.mjs  # source, behavior and Markdown tests; no site build
npm run build                  # regenerate all published outputs
npm run check                  # check the existing generated files
npm test                       # node:test, build and normal check in that order
npm run check:media            # also require all planned media files
git diff --check
```

`npm test` is defined by this site's `package.json`. `npm run check` and `npm run check:media` do not rebuild: run the build first when validating changed sources. Preview both languages at desktop and mobile widths; check navigation, search, downloads, images, video seeking/captions and code-copy controls. These checks do not establish native VTT integration or a successful public deployment.

The strict check requires every capture listed in `content/media.json`, in each language it declares. Each capture keeps the VTT version it was taken in.

Link sharing uses the original dragon artwork with its historical lettering; keep it in future releases. The Moonfall Abbey map and the Seraphina Vale portrait were generated for the original demonstration and are reused in the demo. Older images and videos stay in `assets/` without appearing on the product page. See [demo sources, prompts and hashes](assets/demo/README.md) and [media credits](THIRD_PARTY_NOTICES.md). Review captures, alternative text and mobile readability in a browser after changing media.

Licensing and template attribution are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Publish with GitHub Pages

This repository publishes the generated files committed to `main` at the repository root. There is no site-authored deployment workflow or remote npm build; the GitHub-managed **pages build and deployment** run deploys those checked-in files. Keep `CNAME` set to `gravewright.com` and retain its matching custom-domain configuration in [Settings → Pages](https://github.com/Gravewright/site/settings/pages).

Before publishing, verify that the VTT release and its ZIP are public, synchronize the reference/contracts to the reviewed release, and run `npm test`, `npm run check:media` and the local browser review. Inspect `git status --short` and the complete diff, then stage only reviewed sources and their generated outputs. Keep local host checkouts, environment files, caches, keys, test output and unpublished media outside the public commit. Commit the result to `main` and publish it with:

```sh
git push origin main
git rev-parse HEAD
```

Use that SHA to verify the **pages build and deployment** run in [Actions](https://github.com/Gravewright/site/actions) and the `github-pages` environment in [Deployments](https://github.com/Gravewright/site/deployments). Wait for a successful deployment of the same commit; a successful push alone does not establish publication. Then open [the English home page](https://gravewright.com/), [Portuguese home page](https://gravewright.com/pt-br.html), wiki and developer guides, and confirm the public version, release download, navigation, search and media. Check HTTPS responses and rendered content after any CDN/browser cache has refreshed.

A domain change also needs coordinated DNS, Pages custom-domain/HTTPS settings, `CNAME`, canonical/social origins in `scripts/seo.mjs`, and source links/checks that contain the old domain. Review occurrences with `rg -n "gravewright.com" content scripts CNAME robots.txt`, rebuild and validate sitemap/robots/canonical links together. Editing `CNAME` alone does not configure DNS or certificates.

## SEO

SEO metadata is generated by `scripts/seo.mjs` and `scripts/build-knowledge.mjs`: localized titles and descriptions, canonical URLs, language alternates, Open Graph, large-image social cards and structured data for the product, articles and collections. Sharing uses `assets/images/gravewright-share-dragon.jpg` (1200 × 676, 257,815 bytes), a byte-identical copy of the original `gravewright-social-v3.jpg` dragon artwork with its historical “Gravewright / The Dragon’s Legacy / Alpha” lettering. This is promotional artwork, not a screenshot of the current interface. The former `assets/images/gravewright-social-032.jpg` URL also serves the dragon for compatibility; the real 0.3.2 tabletop JPEG is preserved as `assets/images/tabletop-preview-032.jpg`, alongside the gallery’s interface captures. The social image’s path and dimensions are in `scripts/seo.mjs`; video posters are recorded separately in `content/media.json`. The checks enforce JPEG format and a 300 KB size budget. Keep the dragon for sharing when updating future releases, and place new screenshots in the gallery. `sitemap.xml` lists all public pages and `robots.txt` points crawlers to it.

Reference: [Open Graph protocol](https://ogp.me/) and [Google software application structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app).
