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

## APPENDED AT THE FOLD (post-tag, on the PUSHED tree `801ce09`)

**FOLDED post-tag on the PUSHED tree at `801ce09`** (docs ONLY — FOUR files: CHANGELOG's fold block · DEVLOG's OWN FOLDED section · DEVELOPMENT's v0.30.0 line tail · ADR 0045's OWN appendix; **README UNMOVED at the fold** — the CLEAN app-voice front stays the front, fold numbers belong to the RECORD homes (ADR 0041's cleanup law re-rid at the fold, v0.26.0–v0.29.0's precedent kept); ZERO Rust, ZERO UI, ZERO `ci.yml`, ZERO schema, ZERO money line moved by the fold itself; `cargo build` rc 0 naming ZERO across the fold (the hard-link line is the FS-artifact class, NEVER a named warning); clippy **0 errors / 1050 PUT** across the fold = the era's OWN set):
- **The era's chain+tag run MEASURED — CI #81, `46968577625`, SUCCESS.** 2026-12-02 **20:54:49Z → 21:06:29Z** (**11 m 40 s**), head `c611acf` = the record = the tag's target (tag-obj `ed455c1…` PUT through the remote's OWN `^{}` line, NEVER edited; ONE run id watched queued→CLOSED, no silent sibling). **ALL FIVE jobs SUCCESS, NO cancelled sibling** (job records via `gh api` — the Actions page hides conclusions, said so): `build (x86_64-pc-windows-msvc, windows-2025)` SUCCESS with its OWN step census `Check out the tree`=success · `Build (dev)`=success · `Build (release)`=success (Ubuntu-libs `skipped` on the windows target — the frame's OWN historical shape), `build (x86_64-unknown-linux-gnu, ubuntu-24.04)` SUCCESS, `build (aarch64-apple-darwin, macos-latest)` SUCCESS, `quality` SUCCESS (`Lint`=success), and **`test` SUCCESS with `Unit + pipeline tests (fixture server, never the live API)`=success AND `CLI smoke test on a seeded fixture DB`=success — the GROWN 81-step block + TWO plants rode GREEN in CI on the very tree that carries the schema hop** (the ladder's arithmetic: FIFTH+ consecutive green closes #76–#81 after the three named halves #73/#74/#75; NEVER chased, NEVER re-pushed-to-force-a-run). The fix's OWN push (`801ce09`) starts run **#82 `46970845091` — MEASURED AT FOLD TIME: `failure` with its OWN job census `quality`=success · `test`=success (`Unit + pipeline tests`=success AND `CLI smoke test on a seeded fixture DB`=success — the fixed tree's block rides green) · `build (x86_64-unknown-linux-gnu, ubuntu-24.04)`=success · `build (x86_64-pc-windows-msvc, windows-2025)`=success (its OWN census `Check out the tree`/`Build (dev)`/`Build (release)`=success, Ubuntu-libs `skipped`) — and `build (aarch64-apple-darwin, macos-latest)` COMPLETED **CANCELLED with an EMPTY step list** (21:07:16Z→21:22:17Z): the SAME runner-cancel class the frame has NAMED since #73 (recorded, not laundered; the ladder keeps a SECOND macOS-cancelled half — said so, never quietly erased); NEVER chased, NEVER re-pushed-to-force-a-run. The fold's own push carries NEW content (docs ONLY) and starts #83, which the NEXT era measures.
- **Post-tag witnesses (FRESH ports 10311 mirror / 10312 map A + 10313 map B WITHOUT the names steps / 10314 pair vs the REBUILT worktree `wt-v0290` @ TAGGED `e29f690` = the v0.29.0 record = its OWN tag target, rebuilt for the window: `cargo build` rc 0 naming ZERO):** mirror of the LANDED block **83 commands rc 0, ZERO NONZERO** — the local mirror and CI's `test` job AGREE; access census **59 GETs** = detail 19 · icon-file 6 · tooltip 10 · live-search 3 · recipe-file 17 · **name-host 4**, map A answers the SAME 59 and the B crawl WITHOUT the names steps answers **55** → **59 − 55 = 4 = the names stage's WHOLE ask** (locality arithmetic PUT-re-rides); said so honestly, BOTH map windows print their OWN PLANT lines rc 1 (each opens the literal `fixture.sqlite` while the map window names its DBs `a.sqlite`/`b.sqlite` — the frame's driver-path artifact class, ZERO binary involved, the mirror window with the matching name rides rc 0, SAME for the era's NEW second plant line).
- **The era's OWN GERMAN faces, measured on both grounds.** Fixture-seeded A (LOCAL, ZERO requests): `search Abgenutztes` 1 · `search Kurzschwert` 1 · `search Deutsche` 1 · `search sword` 0 (the fixture's OWN english names) · `search damage --where description` 1 (the description arm's PUT at ONE needle — the fix rode) · A census: schema **10** · lowered twins **2** · `%abgenutztes%` **1** (the plant's asserts, mirror-window green). LIVE faces on a FRESH COPY of the user's stamped file: `Abgenutztes` **5** (the english census for the word = 0 — ALL FIVE arrive through the German half), `Kurzschwert` **27**, `fellgefütterte` AND `FELLGEFÜTTERTE` **2 BOTH directions** (Rust-lower on both sides — the frame's ASCII-folding class made a SQLite-side LOWER answer 0), `sword` **223 = the plain english census BOTH ways** (the new OR NEVER hides a half).
- **THE PAIR (10314): 18/20 EQUAL — the 2 DELTas ARE the German-half law's BEFORE witness, named as a class.** The v0.29.0 FRAME reads the user's v9 file fine and answers `total 0` for `search Abgenutztes`/`search Kurzschwert`; the era's binary HOPS the copy (9 → 10 on the FIRST door open) and answers **5/27** — the SAME class the previous eras named for their OWN born verbs/fields, riding DELTas-not-refusals because the frame opens the stale file without a schema fight (`translate list`, `lang get`, `fish --icons`, `status`, the CRAFT family, PIN and the recipe doors all ride BYTE-EQUAL at their OWN sizes). Said so honestly: the v0.29.0 pair's schema-refusal class does NOT ride this era's pair because the user's ORIGINAL is STILL at schema 9 (below: the interrupted-state lesson) — the era's schema-10 refusal class would ride ONLY against an already-hopped file.
- **THE INTERRUPTED-MIGRATION CLASS — the user's OWN app launch, measured by the era's OWN pair window, fixed FORWARD by `801ce09`:** their launch (a pre-fix v10 build) was CLOSED mid-migration: the original grew 44 023 808 → **44 822 525 B**, mtime moved, and it now carries the column PRESENT but only **3 356 of 17 424** lowered twins written with meta STILL 9 — the plain ALTER then answered `migration rejected: duplicate column name: name_de_lc` rc 4 (54 B) at EVERY door the NEW side tried (19 DELTas in the first pair pass). `801ce09` makes the hop IDEMPOTENT (`ensure_name_de_lc`: PREPARE-probe — rusqlite's own `no such column` compile class, a NON-that-half probe error PROPAGATED never laundered — ALTER+index ONLY where absent; `populate_name_de_lc` reads `name_de_lc IS NULL` so it FINISHES a partial write). SELF-HEAL witness on a COPY of the user's interrupted file: heal-open rc 0, 9 → **10**, twins 3 356 → **17 424**, faces 5/2. The user's ORIGINAL still rides that state — the era NEVER opened it (EVERY audit call carried an explicit `WGT_DB` over a COPY) — their NEXT open of the FIXED app self-heals, said so rather than hand-editing; re-read read-ONLY: 19 258 rows · 17 424 deDE copies · schema 9 · twins 3 356 · size/mtime UNCHANGED ACROSS this era's post-tag window (the growth happened EARLIER, at the user's own launch — recorded, never laundered back).
- **The SHIPPED-APP ui witness class, named once and for all:** the app embeds `ui/` at COMPILE time and the `tauri-codegen-assets` blobs are BROTLI-compressed — `grep` for UI markers in a binary answers 0 EVEN ON A FRESH build (the era's FIRST census hit this TOOL slip; the build.rs  edit it first suggested was REVERTED after measurement as a NON-problem — recorded, ZERO shipped). The law: brotli-DECODE and md5-compare — measured IDENTICAL to the tree (html 34 474 B a9b9b551 · js 123 097 B db35a5e0 · css 27 685 B d2873222). That is where the 24th ask's DISPLAY half resolves: NOT a code defect — an app painting english over a stamped DB was a build from BEFORE 2026-12-01 16:07 (`4c0f332`, which grew `name_cell` AT ALL): USER-RUNTIME, fixed by REBUILD; the era's FUNCTIONAL headless witness (`name_cell` EXTRACTED VERBATIM + the REAL door echo → `painted cell: Eingedelltes Kurzschwert der Defias` ×2) says the law is alive; DOM NEVER WITNESSED (the launch-audit rule).
- **The era's OWN slips, ALL recorded NOT laundered:** the needles arm (`text_needles` lost `description`: FOUR faces rc 4  — mirror-caught, fixed in `766580b`) · the ci insertion placed after the FIRST `fish --icons` and its plant asserting BEFORE the names stage ran (mirror rc 1 — re-placed at the block TAIL, same commit) · the banner commit's message claimed `status` echoes the app version (it does NOT — the binary string `0.30.0` ×2 is the truth) · the probe ARITY slip (`conn.execute` on a SELECT → rusqlite  — fixed to PREPARE inside `801ce09`) · the docs' fix-sha claim sedded to the WRONG sha (`a52f5a1`, the banner) — corrected to `766580b` WHERE IT SHIPS BEFORE the record's FIRST push: the amend+re-tag happened while NOTHING of the record was on the remote, NO history moved, said so. Banner measured BOTH ways (`Cargo.toml` line 7 + the built binary's OWN string ×2), said so against the v0.29.0 era's 2/2 lock shape (this era moved 1+1).
- **Verdict of the era:** the 24th ask's TWO halves became TWO honest closures — the SEARCH now speaks the German half BY LAW (`name_de_lc`, the lowered twin, schema hop v9 → v10 with an IDEMPOTENT probe + a Rust populate that finishes partial writes; German faces 5/27/2-and-2-both-directions, english half never hidden, 223 both ways; CI grows 78 → 81 + plant TWO asserting the hop), and the DISPLAY half was ALREADY right IN THE TREE (headless FUNCTIONAL witness + byte-identical embedded ui) — what painted english was a PRE-ERA BUILD, a user-runtime class fixed by REBUILD, recorded as measured rather than laundered into a green claim. ZERO new code defect stays open beyond the measured slips the era fixed FORWARD inside its OWN chain. **FORWARD words kept open (measured against 0045 before any land):** the stated `trans_de_` overrides findable by search (meta class) · the fish RAW stack speaking the German family ( rides in `name_de`) · `lang unset` (owed since v0.29.0) · re-ask when the corpus moves · `pull-all` folding the names stage · locales beyond `en`/`de` · pinned-fishing · icon sizing. The fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder — NEVER chased here); the audit worktree `wt-v0290` was pruned after the post-tag pair pass re-used it.

