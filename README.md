# The Cushion

Return to the ground.

A local-first, offline-capable Buddhist practice companion with a Karma Kagyu-inspired devotional orientation. It runs entirely in a browser. No account, app backend, subscriptions or AI dependency.

**Status: public edition 1.0 — initial release candidate.** This directory is a clean public starting point, not a mirror of any private practice manual or user data.

## Features

- Guided morning and evening practice, including a condensed morning session
- Optional prayers, 13 traditional mantra/supplication references, meditation timer and digital mala
- Seven historical public-domain books, local PDF/EPUB/text imports and reading bookmarks
- Nine historical artworks with museum links, zoom and local image imports
- 41-term searchable Buddhist glossary
- User-configurable sacred dates, manually entered lunar observances and calendar export
- Local journal, reading and practice resume, local backups and adjustable appearance
- Installable PWA assets, manifest and service worker

The devotional guide is an optional framework, not a lineage-authorized liturgy or a substitute for qualified teachers. It does not instruct deity self-generation or restricted tantric practices.

## Run locally

Use Python 3:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765 in your browser. Use the browser's installation menu where supported. Once service-worker caching is active, the app is designed to function offline. Use the same origin consistently to retain data. Installation and browser behavior must be checked on the target platform.

## Data privacy

No account, analytics or third-party scripts are included. The public edition starts with an empty journal, calendar and personal shelf. Entries, preferences and bookmarks are stored in localStorage; imported files are stored in IndexedDB. Backups are exported locally. These data are not encrypted. Browser data may be cleared, and durable storage is not guaranteed. On shared origins (including project sites under the same host), other same-origin code can access browser storage. Separate storage keys avoid accidental name collisions, not same-origin security risks. Prefer a dedicated origin or localhost for sensitive personal reflections. Links to external reference sites intentionally leave the app.

Import only files you are authorized to use. EPUB reading is a simplified XHTML chapter reader, not a full reader or DRM tool; malformed chapters may require a dedicated reader. PDF viewing uses the system/browser viewer.

## Source layout

- `index.html`: generated self-contained app; required for static hosting
- `app.js`, `style.css`, `manual.md`, `mantras.json`: app source and public practice guide
- `books/`, `assets/`: bundled offline content
- `icon.svg`, `icon-*.png`, `manifest.webmanifest`, `sw.js`: PWA
- `build.py`: reproducible build (Python 3 and Inkscape)
- `test-smoke.cjs`: JavaScript structural tests (Node.js)

Rebuild with `python3 build.py`. Run `node test-smoke.cjs` from this directory. Automated tests cover rendered route output, practice and reading structure, data validation, and public storage namespacing. Device/browser end-to-end tests remain required before release. The generated HTML is intentionally committed in a future public repository so static hosting does not require a build service.

## Third-party content

See CONTENT-NOTICES.md. Historic public-domain editions retain their source notices. Third-party content is not relicensed under an app software license.

## Contributing

Report reproducible problems, accessibility issues, or constructive suggestions. Keep the app small, local-first and usable. Never include private journal entries, personal backups or identifying information in issue reports.

## License

The original software, original public practice guide, documentation, and original icon are dedicated to the public domain under [The Unlicense](LICENSE), to the extent the authors hold the relevant rights.

Bundled third-party books, artwork, and other materials retain their existing public-domain status, notices, or applicable terms. This license does not dedicate anyone’s private data or extend to the private edition. See [CONTENT-NOTICES.md](CONTENT-NOTICES.md).

Contributions of original material are welcome under the same terms. Submit only material you have the right to contribute, with any required third-party notices.
