# ADR 0045 — a GERMAN NAME rides the SEARCH the DB owns (schema hop v9 → v10 for the LOWERED twin, the migration chain POPULATES it and never re-asks), and the SHIPPED app carries the tree's ui — an app that painted english over a stamped DB was a PRE-ERA BUILD, not a broken law

Decided 2026-12-02 (v0.30.0, the 24th ask: "Neither is it showing item names in
german, nor can I search for german item names").

## Measured BEFORE the era lands

- The stamped DB half was ALIVE: the era's OWN names run on the user file (the app's
  own door, `sync --stage names`) answered `requests 387 · written 17 698 ·
  17 424 GERMAN copies · 274 English FALLBACKS · 1 560 checked-gone · complete true`
  in 591 s, and `lang get` then answered the PARTITION `de_copies 17 424 +
  fallback 274 + gone 1 560 + never 0 + unaskable 0`.
- The doors ALREADY echo the half: `search shortsword --limit 2` carries
  `"name_de":"Eingedelltes Kurzschwert der Defias"`, `"name_de_state":"copy"`.
- The UI law ALREADY paints it: `name_cell()` (ui/app.js:219) shows the German half
  ONLY for `lang === "de"`; the boot read (`lang get`, app.js:1990) states the
  setting at FIRST paint. A FUNCTIONAL headless witness (the era EXTRACTED
  `name_cell` VERBATIM and fed it the REAL door echo — DOM never touched):
  `painted cell: ESC(Eingedelltes Kurzschwert der Defias)` for BOTH rows.
- `search Abgenutztes` answered **`total 0`** — the SQL law was the defect:
  `text_clauses` matched `name_lc` ONLY (query.rs:179).
- The user's observation about DISPLAY could NOT be reproduced against the landed
  tree: the current binary's embedded assets (brotli-decompressed from
  `tauri-codegen-assets`) are BYTE-IDENTICAL to the tree's ui — html 34 474 B md5
  a9b9b551, js 123 097 B md5 db35a5e0, css 27 685 B md5 d2873222. So an app
  painting english over a stamped, `de`-stated DB was a build compiled BEFORE
  2026-12-01 16:07 (before `4c0f332`, the era that grew `name_cell` at all) — a
  USER-RUNTIME class, fixed by REBUILDING, not by code. Said so rather than
  laundering someone else's screen into a green claim.
- The era's FIRST census of the embedding was a TOOL slip: `grep` for UI markers
  in the binary answered 0 — the embedded assets are BROTLI-compressed, so binary
  grep is NOT a UI witness. The brotli-decode census replaced it (recorded, never
  laundered). The era's OWN `build.rs` "re-embedding" edit that this slip first
  suggested was REVERTED after measurement (the embed was already fresh; tauri-build
  re-embeds on any re-run) — a non-problem, recorded, ZERO shipped.

## DECIDED

1. **Schema hop v9 → v10, ONE additive column: `name_de_lc`** — the LOWERED twin of
   the stamped German copy, `name_lc`'s OWN Rust-law re-rid: SQLite's LIKE/LOWER
   fold case for ASCII ONLY, the search needle is Rust-lowered (`text.to_lowercase()`
   at query.rs), and German names ride `ü/ä/ß` — matching the RAW copy would blind-
   answer ZERO for umlaut words. Fresh CREATE grows the column + the index
   (`item__name_de_lc`); `SQL_MIGRATE_TO_V10` ALTERs; the migration chain (arms
   `1..9`) also **POPULATES in RUST** from the stamped half after the ALTER
   (`populate_name_de_lc`: SELECT first, UPDATE after — the frame's iterate-while-
   mutating hazard class): a stale-but-named catalogue keeps its copies, ZERO
   re-asks, ZERO lost rows. `write_name_de` writes the twin beside EVERY stamp
   (`SQL_SET_NAME_DE` grows to 5 values, `NAME_DE_VALUE_COUNT * 2 - 1` binds).
2. **The name scopes speak BOTH halves**: default `name` =
   `(name_lc LIKE OR name_de_lc LIKE)` (2 needles), `all` = 3, `description` stays
   1 — the needle counts and the clause bind TOGETHER (the era's mirror caught
   the first shape losing the `description` arm: 4 faces `rc 4`
   `Wrong number of parameters passed to query. Got 2, needed 1` — fixed FORWARD,
   recorded). A missing German twin NEVER hides the english half (`x OR NULL`
   keeps `x`'s truth; `sword` answers 223 on the stamped file BOTH ways = the
   plain english census).
3. **The stated overrides (`trans_de_<id>`, the USER's meta layer) are NOT
   searchable by this SQL** — meta JSON is not a column; said so as a NAMED
   FORWARD half, not a silent gap.
4. **UI/DISPLAY needs no code move**: the law was already right; the fix FORWARD
   for the user's screen is REBUILD + RELAUNCH (the app embeds the ui at COMPILE
   time — every era's UI ships only in builds made after it). The witness class for
   "which ui ships": brotli-decode the `tauri-codegen-assets` blobs and compare
   md5s with the tree — NOT binary grep.

## Witnesses (real numbers)

- Live faces on a FRESH COPY of the stamped user file (explicit `WGT_DB`; the v9
  file hops to **10** on the FIRST door open; `name_de_lc NOT NULL = 17 424`):
  `search Abgenutztes` → 5 (english census for the word = 0 — ALL FIVE arrive via
  the German half), `Kurzschwert` → 27, `fellgefütterte` → 2 AND `FELLGEFÜTTERTE`
  → 2 (umlaut folds BOTH directions), `sword` → 223 both ways.
- Mirror of the LANDED block (fresh port, fresh DB): **83 commands rc 0, ZERO
  NONZERO**, GETs **59** (detail 19 · icon-file 6 · tooltip 10 · live-search 3 ·
  recipe-file 17 · name-host 4) — the German steps are LOCAL: ZERO added asks.
- CI smoke grows **78 → 81 step-lines** and the plant line **ONE → TWO**: the new
  plant asserts the HOP where it ships (fixture meta `schema_version == "10"` and
  `name_de_lc LIKE "%abgenutztes%" ≥ 1`).
- Clippy across the era: **0 errors / 1050** (1030 → 1050, the era's ~90 grown
  Rust lines ride the set).
- Banner both ways: Cargo.toml line 7 `version = "0.30.0"`; the built binary's
  OWN string `0.30.0` ×2. Said so honestly: the STATUS door does NOT echo the
  app version — the C3 commit message claimed it; the string witness is the truth,
  the claim recorded as the era's OWN slip, tag history PUT.

## FORWARD words kept open (measured against this ADR before any land)

- The user's STATED override findable by search (the meta class — needs a law that
  reads meta JSON per row, today a named gap).
- `fish` RAW stack speaking the German family (`name_lc LIKE 'raw %'` is english
  words only — "Roher" rides in `name_de`).
- `lang unset` door (still owed since v0.29.0).
- Re-asking a checked-gone id when the corpus MOVES (the ONCE law PUT).
- `pull-all` folding in the names stage (still a named option).
- Locales beyond `en`/`de` (manifest names EIGHT, TWO authored).
- The pinned-fishing combination, icon SIZING on profit rows (standing).
