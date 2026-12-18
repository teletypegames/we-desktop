# Changelog

Longer notes of the recent releases are in [RELEASE_NOTES.md](RELEASE_NOTES.md).

## 4.3.0 — 2026-12-12

- The catalog decides what the store lists (WECP api 12): no status is assumed; a store config can name its own `catalog.allow` / `catalog.deny` lists
- Tag badges show the tag's abbreviation, the full name in the tooltip
- Metadata: site, repo and category for the catalog

## 4.2.0 — 2026-12-12

- Named tags (WECP api 11): badges on the cards and list rows, and a drop-down filter per tag, all from the catalog's vocabulary

## 4.1.0 — 2026-12-07

- Reads the WECP api 9 service descriptor whole (feeds, capabilities, contract versions); api 8 servers still work
- The software descriptor is `we.metadata.json` (was `metadata.json`)
- Imports from the root: `@/` for `src`
- CI: `entry: tsc`, `typecheck: tsc`, `lint: eslint` in the marker

## 4.0.0 — 2026-11-27

- The cartridge kind is `package` (WECP api 6)

## 3.6.1 — 2026-11-25

- Source documentation in the catalog
- macOS release through the WarpEngine CLI; `make run`
- No linux_armhf or linux_x86 asset is preferred

## 3.6.0 — 2026-11-24

- Download-only titles
- Category: store

## 3.5.1 — 2026-11-22

- Published as we-desktop

## 3.5.0 — 2026-11-22

- Renamed to we-desktop (WarpEngine Desktop); this release bridges the old catalog name
- A forked title's card shows its parent
- Dev container: built with only Docker, the platform's VS Code extensions, the computer's Docker through its socket
- CLAUDE.md and the typescript/layered styleguide

## 3.4.1 — 2026-11-18

- The update check reads `software.name`

## 3.4.0 — 2026-11-18

- An electron platform project
- Branded builds read their own catalog's registry
- CI: build images pinned to digests

## 3.3.1 — 2026-10-27

- WarpEngine 1.6 and 1.7 are known versions

## 3.3.0 — 2026-10-26

- The catalog says which platforms there are

## 3.2.0 — 2026-10-25

- The catalog says which statuses are listed
- CI: Linux and Windows builds with the patched Node.js of October 2026

## 3.1.0 — 2026-09-25

- WarpEngine 1.0 is a version the client knows

## 3.0.0 — 2026-09-10

- The catalog arrives a page at a time
- A build can carry a brand

## 2.11.0 — 2026-09-10

- A search box
- The engine versions the client knows

## 2.10.0 — 2026-09-10

- A settings dialog behind a gear in the corner

## 2.9.0 — 2026-09-10

- Check for updates
- Reinstall on the card menu

## 2.8.0 — 2026-09-09

- The filter has axes, and the category comes from the catalog
- Internal restructuring: the renderer draws from the state alone, wiring in the composition roots, foreign data checked

## 2.7.0 — 2026-09-09

- The Commodore titles install, and platforms have names

## 2.6.1 — 2026-09-02

- Fix: the window was blank (an svg is not an HTMLElement)

## 2.6.0 — 2026-09-02

- The version is in the sidebar
- A list view of the catalog

## 2.5.1 — 2026-08-19

- The app has an icon

## 2.5.0 — 2026-08-19

- Stores can be removed, and added from an address you type
- The self-test checks instead of timing

## 2.4.0 — 2026-08-19

- A catalog can say a title is not yours

## 2.3.0 — 2026-08-19

- Upgrade from the card, behind a three-dot menu

## 2.2.0 — 2026-08-19

- A registry record is a name and a catalog

## 2.1.0 — 2026-08-19

- A store's config is read from the registry record

## 2.0.0 — 2026-08-18

- The store engine moves into the client, and Python goes with it

## 1.5.0 — 2026-08-18

- WarpEngine Client: the whole catalog, and a build that can point elsewhere

## 1.4.0 — 2026-08-18

- Registry-only stores, a quieter window
- CI builds and publishes the release

## 1.3.0 — 2026-08-18

- TypeScript, in layers, with a strict linter
- A failed upload is retried instead of losing the release

## 1.2.0 — 2026-08-18

- A side menu, categories and a store switcher

## 1.1.0 — 2026-08-18

- Asks a registry which store to install
- A Makefile over the npm scripts, one command that publishes
- The macOS bundle is signed

## 1.0.1 — 2026-08-18

- Rebuild of 1.0.0

## 1.0.0 — 2026-08-18

- First release: an Electron client for the desktop store
