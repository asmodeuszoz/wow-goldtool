# WoW Goldtool

A desktop app — **Rust + Tauri 2.0** — that downloads the item catalogue of **WoW
Forever** from the free [TheWoWDB](https://thewowdb.com/developers) JSON API and keeps
it in a local **SQLite** database, so browsing, filtering, searching and price-checking
items works offline.

Status: **v0.26.0 — the README front cleans up after itself (ADR 0041 — the user's
eighteenth ask named the target: "one short summary of change per each version number,
a total of 24"). The front of the GitHub page no longer rides an audit wall: the 76 440
B "Before it:" chain paragraph and the 41-row ladder table (whose recent cells grew to
10–14 KB each) became ONE short summary per release — the 24 lines below name every
release that changed behavior, v0.2.0 … v0.25.0.** NOTHING is deleted from the repo:
every word of history still rides word-for-word in [CHANGELOG.md](./CHANGELOG.md), the
dated narrative in [docs/DEVLOG.md](./docs/DEVLOG.md), the measurement ladder in
[docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) and the decision records in
[docs/DECISIONS](./docs/DECISIONS/); the scaffold `v0.1.0` and the 16 patch releases
(`v0.5.1`–`v0.5.3`, `v0.8.1`, `v0.9.1`–`v0.9.9`, `v0.10.1`, `v0.11.1`, `v0.12.1`) keep
their names in the CHANGELOG. **The app is CURRENT on the profit feature** (ADR 0040):
pick a job OR rank across the EIGHT with `--all` (every row names its OWN job), see the
crafted item's OWN icon bytes (`--icons` reads the DB's copies — never fetches at the
door), the AH's 5% fee beside the sell, the skill beside the name — and PIN what profits
through the DB's ONE pinned set (ADR 0035).
See the short milestone table below — one line per release — and the dated narrative in [docs/DEVLOG.md](./docs/DEVLOG.md).

```
cargo build          # works from RustRover straight away, no Tauri CLI needed
cargo run            # the app: opens a window (needs a display server)
cargo run -- status  # headless: DB location, coverage, sync state — no display needed
```

## Why this app exists

WoW (and the forever-style clients) keep a huge item catalogue with live auction-house
prices. Answering "what does this cost, and is it worth hunting?" in a browser means
waiting for a website. This app pulls the catalogue once, caches it, and answers from
SQLite — including the sort orders the upstream API cannot give you (cheapest first,
highest damage per second, most expensive vendor sell…).

## Feature roadmap

| Milestone | One short summary of what changed | State |
| --------- | ----------------------------------- | ----- |
| `v0.25.0` | the PROFIT feature ships its THREE deferred items: `--all` ranks across the EIGHT jobs (every row names its OWN job), `--icons` rides the DB's own icon bytes (ZERO GETs added), and the profit tab pins its shown rows through the ONE generalized pin machinery | done |
| `v0.24.0` | THE PROFIT math honors the AH's 5% selling CUT: fee is INTEGER copper, profit answers the NET you actually get, and the cut-killed rows ride their OWN named counter | done |
| `v0.23.0` | the PROFIT rows SHOW the recipe's OWN skill chip beside the name (a DISPLAY era — the door already answered the field) | done |
| `v0.22.0` | THE CRAFT-PROFIT door and tab are born: the door READS the live layer and RANKS by profit (live AH-min basis, per-row cost from the ONE `craft_cost` helper) | done |
| `v0.21.0` | the README's Status paragraph CATCHES UP with its own ladder (the front names the CURRENT release; the skipped eras enter the chain in ONE edit point) | done |
| `v0.20.0` | the PIN is born on the DB's OWN `meta` keys `pin_recipe_<spell_id>` (ZERO schema) and the Pinned tab becomes the CONDITIONAL eighth nameplate | done |
| `v0.19.0` | the LIVE LOOK tab DIES (button + card + `runLive` + handler in ONE commit — a dead tab is a LIE, ADR 0034) | done |
| `v0.18.0` | the RECIPES tab grows a LEARNED-FROM column: ONE `--learned` flag makes the ONE recipes door answer THREE states (ADR 0033) | done |
| `v0.17.0` | the SEARCH TAB owns its list surface AND the two recipe doors answer it (icons move BETWEEN id and name; ADR 0032) | done |
| `v0.16.0` | the SEARCH ROWS open their windows BY NAME: the name cell becomes the opener, the row keeps ONE card and ONE opener (ADR 0030) | done |
| `v0.15.0` | the CARD WINDOWS stop being TABS: a row click floats the card OVER the list (the tab-claim of a card becomes a float, ADR 0029) | done |
| `v0.14.0` | the RECIPES TAB shows the WHOLE set: its pager dies, the door never had one (the tab OWNS its surface, ADR 0028) | done |
| `v0.13.0` | the CARD WINDOW gets bigger: its type ~1.45×, its icons ×3 (24 → 72 px, ADR 0027) | done |
| `v0.12.0` | a recipe row OPENS ITS OWN CARD: one click reads ONE local door, and the recipe's OWN spell id rides (ADR 0025) | done |
| `v0.11.0` | the LIVE price rides INSIDE the recipe cell: the stored min keeps its cell and the live min answers beside it (ADR 0023) | done |
| `v0.10.0` | the RECIPE doors: every job with every recipe, fetched once, read locally (icons + money beside the counts, ADR 0021) | done |
| `v0.9.0` | the copied tooltips become READABLE and FINDABLE: every copy gets a derived text twin (`tooltip_text`, schema `5`, ADR 0012) | done |
| `v0.8.0` | every forever item's DESCRIPTION copy lands (FOURTH sync stage `--stage tooltip`) and the DB takes EDITS by hand (the manual layer's ONE rule, tombstones, schema `4`, ADR 0010) | done |
| `v0.7.0` | the LIVE-SEARCH door: one human ask, one request, a LOOK not a sync (the page never freezes for it) | done |
| `v0.6.0` | PRICE HISTORY + local ICON copies: the offline catalogue starts paying (a second table, `BLOB` icons + `data:` URI) | done |
| `v0.5.0` | DETAIL-SYNC targets (`--ids`, `--watch`) driven from the UI, the item card that reads the DB, price analytics | done |
| `v0.4.0` | the GUI is born: Tauri shell + webview UI (status card, local search — text/quality/sort/`priced only`) | done |
| `v0.3.0` | SYNC HARDENING: conditional GETs with stored ETags, resume, cancel (the crawl can be interrupted and picked up) | done |
| `v0.2.0` | the DATA layer + working sync: TheWoWDB client, JSON models, SQLite schema | done |

Full per-era detail — every measurement, commit anchor and decision — rides [CHANGELOG.md](./CHANGELOG.md), [docs/DEVLOG.md](./docs/DEVLOG.md), the [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) ladder and [docs/DECISIONS](./docs/DECISIONS/). `v0.1.0` (the scaffold) and the 16 patch releases keep their full record there.

## Design notes

* **One Cargo project at the repo root.** Tauri's `generate_context!` macro reads
  `tauri.conf.json` at compile time, so plain `cargo build` embeds config and UI assets.
  No `src-tauri/` directory and no Node/Tauri-CLI toolchain is required to build or run
  the app — see [ADR 0001](./docs/DECISIONS/0001-flat-cargo-layout-no-cli.md). What cargo
  *does* need is a `build.rs` calling `tauri_build::build()`: that is the write-half of the
  same compile-time embedding, and without it `window.__TAURI__` never exists. `tauri-build`
  drops JSON schemas into `/gen/`, which is gitignored.
* **One command across the IPC hop.** The webview sends the CLI's argv
  (`window.__TAURI__.core.invoke('cli_call', { argv })`) and gets the same JSON back, so a
  click and a `cargo run --` line cannot drift apart — see
  [ADR 0005](./docs/DECISIONS/0005-gui-ipc-commands.md), which also records that app commands
  are not ACL-checked by construction while no app ACL manifest ships.
* **Four crawl stages.** The API lists ~19 k items cheaply (name/quality/level) but prices and
  stats need one request per item, each answered record's own icon FILE needs one more, and — from
  v0.8.0 — its description copy lives behind a FOURTH door at all: the `forever/item` body carries
  no prose field whatsoever (measured key list), so `/api/v1/tooltip/forever/item/<id>` is where the
  text lives, and it costs the same order as the other stages (≈ 19 258 requests ≈ 2.7 h). Stage 1 is fast, stage 2 is staged, resumable and cancellable — see
  [ADR 0002](./docs/DECISIONS/0002-two-stage-sync.md) — and v0.6.0 adds a third, `sync --stage
  icons`, with the same budget, cancel and resume plumbing (
  [ADR 0008](./docs/DECISIONS/0008-icon-storage-third-stage.md)) and v0.8.0 adds the fourth,
  [ADR 0010](./docs/DECISIONS/0010-manual-layer-and-tooltip-copy.md) — `sync --stage tooltip`,
  same budget, same cancel, same resume. From v0.5.0
  stage 2 also takes **targets**: `--ids 25,40` and `--watch` fetch exactly what the user
  asked for, and the UI drives them in slices of 20 so Cancel stays meaningful between
  slices. Re-asking for an id that already has a record revalidates (`304`, nothing written).
* **The card answers offline — and answers for the rows the user MADE.** `item ID --cached` reads
  the stored `raw_json` and sends no request; the card prints when that record was fetched, draws
  the price **trend** from the `price_history` ledger, and shows the description copy as upstream's
  own markup printed as **escaped text** (rendering an upstream body would let upstream write the
  card). A row created by `add-item` lives in the reserved block (`900 000 000+`, measured max
  upstream id `288 340`) and answers its card from the DB's OWN columns on BOTH doors — upstream
  cannot know the id, so the live door short-circuits before building a client (ZERO requests).
* **The manual layer is one rule.** `manual_overrides` is one JSON array per row of `{field, value, at}`
  entries, and every write path — the list stage's upsert, the detail stage's, the tooltip stage's,
  and both card reads — applies it AFTER the payload binds, so a field the user stated survives the
  next crawl while the columns the crawl owns keep refreshing. DELETE is a mark (`deleted_at`), not
  an erase: the list stage UPSERTs every id upstream still lists, so a hard delete would be
  resurrected. `visible_clause()` is one clause pushed first, so search, its count and the card
  agree by construction — and no pending queue walks a tombstone or a manual row ([ADR 0010](./docs/DECISIONS/0010-manual-layer-and-tooltip-copy.md)).
  Item icons are deliberately *not* hotlinked: v0.6.0 copies each icon's bytes into the
  DB as a `BLOB` and the card shows that local copy as a `data:` URI — `icon_url` alone
  is a remote path, and the app's point is answering without the network.
* **Rate limits are respected by construction** (burst budget + 2 req/s pacing + `429`
  backoff + `ETag` reuse). See [docs/API.md](./docs/API.md).

## Data attribution

Data shown in the app is served by [TheWoWDB](https://thewowdb.com/) — the app renders a
visible link back to the source (and to each record's `links.html`) as their
[developer terms](https://thewowdb.com/developers/#terms) require. Game data and names
belong to Blizzard Entertainment; TheWoWDB is a fan site and is not affiliated with
Blizzard. This project does not resell the raw dataset.

## License

See [LICENSE](./LICENSE) (MIT, plus a note about data ownership). Community project, not
affiliated with Blizzard Entertainment or TheWoWDB.
