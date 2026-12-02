# Changelog

All notable changes to **WoW Goldtool** are documented here, following
[SemVer](https://semver.org/) and [Conventional Commits](https://www.conventionalcommits.org/).
`Added` / `Changed` / `Fixed` / `Removed` follow the [Keep a Changelog](https://keepachangelog.com/)
sections. The full narrative of *why* each change was made lives in
[docs/DEVLOG.md](./docs/DEVLOG.md); each entry below points at the matching log entry and git tag.

## v0.30.0 — the SEARCH speaks the German half (schema hop v9 → v10 grows the ONE additive LOWERED twin `name_de_lc`, the migration chain POPULATES it from the stamped copies and NEVER re-asks), and the SHIPPED app embeds its ui at COMPILE time — an app painting english over a stamped DB is a PRE-ERA BUILD, said so

- **The 24th ask came from the RUNNING app, not the audit: "Neither is it showing item names in german, nor can I search for german item names."** CENSUS FIRST split the ask: the DISPLAY half was ALIVE IN THE TREE (the era ran the app's OWN door over the user file: `sync --stage names` answered `requests 387 · written 17 698 · 17 424 GERMAN copies · 274 English FALLBACKS · 1 560 checked-gone · complete true` in 591 s; `lang get` answered the PARTITION `de_copies 17 424 + fallback 274 + gone 1 560 + never 0 + unaskable 0`; the doors echo the half — `search shortsword` carries `"name_de":"Eingedelltes Kurzschwert der Defias"` + `name_de_state copy`; and the era's FUNCTIONAL headless witness — `name_cell` EXTRACTED VERBATIM and fed the REAL door echo, DOM never touched — painted `Eingedelltes Kurzschwert der Defias` for `lang === "de"`). The shipped app embeds `ui/` at COMPILE time (tauri `tauri-codegen-assets`, BROTLI-compressed): brotli-decoded, the embedded bytes are md5-IDENTICAL to the tree (html 34 474 B a9b9b551 · js 123 097 B db35a5e0 · css 27 685 B d2873222) — so a screen painting english over a stamped, `de`-stated DB is a build from BEFORE `4c0f332` (2026-12-01 16:07, the commit that grew `name_cell` AT ALL): a USER-RUNTIME class fixed by REBUILD, recorded as measured, never laundered into a green claim. The SEARCH half was the CODE defect: `search Abgenutztes` answered `total 0` — `text_clauses` matched `name_lc` ONLY.
- **CHAIN: `2fac1cb` feat(db,query)** (SCHEMA_VERSION 10 · `SQL_MIGRATE_TO_V10` ALTER + index · chain arms 1..9 POPULATE in Rust after the ALTER (`populate_name_de_lc`: SELECT first, UPDATE after — the frame's hazard law) · `write_name_de` writes the twin beside EVERY stamp (5-value upsert) · name/all scopes speak `name_lc OR name_de_lc`, needles 1/3/2) · **`73bbc8f` chore(ci)** (block grows 78 → 81 step-lines, plant ONE → TWO) · **`a52f5a1` chore** (banner 0.29.0 → 0.30.0, FEATURE-era move: Cargo.toml 1 line + Cargo.lock's OWN line 1, said so against the v0.29.0 era's 2/2) · **766580b fix(query,ci)** (the era's OWN two measured slips, each its OWN half) · this record + **tag `v0.30.0`**.
- **LIVE faces on a FRESH COPY of the stamped user file** (explicit `WGT_DB`, the v9 file hopped to 10 on the FIRST door open): `name_de_lc NOT NULL = 17 424` (exactly the de_copies count), `search Abgenutztes` → **5** (the english census for the word = 0 — ALL FIVE arrive through the German half: the copy makes the row FINDABLE), `Kurzschwert` → 27, `fellgefütterte` → **2** AND `FELLGEFÜTTERTE` → **2** (the umlaut folds BOTH directions because BOTH sides are Rust-lowered — a SQLite-side LOWER would answer 0: the frame's ASCII-folding class), `sword` → 223 = the plain english census BOTH ways (the new OR NEVER hides a half).
- **Mirror of the LANDED block (fresh port 10271): 83 commands rc 0, ZERO NONZERO**, GETs 59 PUT (detail 19 · icon-file 6 · tooltip 10 · live-search 3 · recipe-file 17 · name-host 4) — the German steps are LOCAL, ZERO added asks. CI grows 78 → 81 step-lines + plant TWO (the plant asserts the HOP where it ships: fixture meta `schema_version == "10"` AND `name_de_lc LIKE "%abgenutztes%" >= 1`).
- **The era's OWN slips, recorded NOT laundered:** (1) the FIRST ui-binary witness was a TOOL slip — `grep` for UI markers in the binary answered 0 because the embedded assets are BROTLI-compressed: binary grep is NOT a ui witness, brotli-decode md5-compare IS (named in 0045); (2) the "re-embedding" build.rs edit that slip first suggested was REVERTED after measurement (the embed was already fresh; tauri-build re-embeds on any re-run) — a measured NON-problem, ZERO shipped; (3) the first `text_needles` shape LOST the `description` arm — the mirror caught FOUR faces answering rc 4 "Wrong number of parameters passed to query. Got 2, needed 1" — fixed FORWARD, its OWN commit; (4) the ci insertion first landed after the FIRST `fish --icons` MID-block, its plant asserting `name_de_lc` BEFORE the names stage ran — the mirror answered rc 1, the block was re-placed at the TAIL, same fix commit; (5) the banner commit's message claimed the `status` door echoes the app version — it does NOT (the era verified: the status answer carries no version part); the built binary's OWN string `0.30.0` ×2 is the truth — recorded, message history PUT.
- **FORWARD (0045):** the stated `trans_de_` overrides are NOT searchable (meta JSON is not a column — NAMED gap) · the `fish` RAW stack speaks english words only (`name_lc LIKE 'raw %'`; "Roher" rides in `name_de`) · `lang unset` still owed since v0.29.0 · re-ask when the corpus moves · `pull-all` folding the names stage · locales beyond `en`/`de` · pinned-fishing · icon SIZING on profit rows.


**FOLDED post-tag on the PUSHED tree at `801ce09`** (docs ONLY — FOUR files: CHANGELOG's fold block · DEVLOG's OWN FOLDED section · DEVELOPMENT's v0.30.0 line tail · ADR 0045's OWN appendix; **README UNMOVED at the fold** — the CLEAN app-voice front stays the front, fold numbers belong to the RECORD homes (ADR 0041's cleanup law re-rid at the fold, v0.26.0–v0.29.0's precedent kept); ZERO Rust, ZERO UI, ZERO `ci.yml`, ZERO schema, ZERO money line moved by the fold itself; `cargo build` rc 0 naming ZERO across the fold (the hard-link line is the FS-artifact class, NEVER a named warning); clippy **0 errors / 1050 PUT** across the fold = the era's OWN set):
- **The era's chain+tag run MEASURED — CI #81, `46968577625`, SUCCESS.** 2026-12-02 **20:54:49Z → 21:06:29Z** (**11 m 40 s**), head `c611acf` = the record = the tag's target (tag-obj `ed455c1…` PUT through the remote's OWN `^{}` line, NEVER edited; ONE run id watched queued→CLOSED, no silent sibling). **ALL FIVE jobs SUCCESS, NO cancelled sibling** (job records via `gh api` — the Actions page hides conclusions, said so): `build (x86_64-pc-windows-msvc, windows-2025)` SUCCESS with its OWN step census `Check out the tree`=success · `Build (dev)`=success · `Build (release)`=success (Ubuntu-libs `skipped` on the windows target — the frame's OWN historical shape), `build (x86_64-unknown-linux-gnu, ubuntu-24.04)` SUCCESS, `build (aarch64-apple-darwin, macos-latest)` SUCCESS, `quality` SUCCESS (`Lint`=success), and **`test` SUCCESS with `Unit + pipeline tests (fixture server, never the live API)`=success AND `CLI smoke test on a seeded fixture DB`=success — the GROWN 81-step block + TWO plants rode GREEN in CI on the very tree that carries the schema hop** (the ladder's arithmetic: FIFTH+ consecutive green closes #76–#81 after the three named halves #73/#74/#75; NEVER chased, NEVER re-pushed-to-force-a-run). The fix's OWN push (`801ce09`) starts run **#82 `46970845091` — MEASURED AT FOLD TIME: `failure` with its OWN job census `quality`=success · `test`=success (`Unit + pipeline tests`=success AND `CLI smoke test on a seeded fixture DB`=success — the fixed tree's block rides green) · `build (x86_64-unknown-linux-gnu, ubuntu-24.04)`=success · `build (x86_64-pc-windows-msvc, windows-2025)`=success (its OWN census `Check out the tree`/`Build (dev)`/`Build (release)`=success, Ubuntu-libs `skipped`) — and `build (aarch64-apple-darwin, macos-latest)` COMPLETED **CANCELLED with an EMPTY step list** (21:07:16Z→21:22:17Z): the SAME runner-cancel class the frame has NAMED since #73 (recorded, not laundered; the ladder keeps a SECOND macOS-cancelled half — said so, never quietly erased); NEVER chased, NEVER re-pushed-to-force-a-run. The fold's own push carries NEW content (docs ONLY) and starts #83, which the NEXT era measures.
- **Post-tag witnesses (FRESH ports 10311 mirror / 10312 map A + 10313 map B WITHOUT the names steps / 10314 pair vs the REBUILT worktree `wt-v0290` @ TAGGED `e29f690` = the v0.29.0 record = its OWN tag target, rebuilt for the window: `cargo build` rc 0 naming ZERO):** mirror of the LANDED block **83 commands rc 0, ZERO NONZERO** — the local mirror and CI's `test` job AGREE; access census **59 GETs** = detail 19 · icon-file 6 · tooltip 10 · live-search 3 · recipe-file 17 · **name-host 4**, map A answers the SAME 59 and the B crawl WITHOUT the names steps answers **55** → **59 − 55 = 4 = the names stage's WHOLE ask** (locality arithmetic PUT-re-rides); said so honestly, BOTH map windows print their OWN PLANT lines rc 1 (each opens the literal `fixture.sqlite` while the map window names its DBs `a.sqlite`/`b.sqlite` — the frame's driver-path artifact class, ZERO binary involved, the mirror window with the matching name rides rc 0, SAME for the era's NEW second plant line).
- **The era's OWN GERMAN faces, measured on both grounds.** Fixture-seeded A (LOCAL, ZERO requests): `search Abgenutztes` 1 · `search Kurzschwert` 1 · `search Deutsche` 1 · `search sword` 0 (the fixture's OWN english names) · `search damage --where description` 1 (the description arm's PUT at ONE needle — the fix rode) · A census: schema **10** · lowered twins **2** · `%abgenutztes%` **1** (the plant's asserts, mirror-window green). LIVE faces on a FRESH COPY of the user's stamped file: `Abgenutztes` **5** (the english census for the word = 0 — ALL FIVE arrive through the German half), `Kurzschwert` **27**, `fellgefütterte` AND `FELLGEFÜTTERTE` **2 BOTH directions** (Rust-lower on both sides — the frame's ASCII-folding class made a SQLite-side LOWER answer 0), `sword` **223 = the plain english census BOTH ways** (the new OR NEVER hides a half).
- **THE PAIR (10314): 18/20 EQUAL — the 2 DELTas ARE the German-half law's BEFORE witness, named as a class.** The v0.29.0 FRAME reads the user's v9 file fine and answers `total 0` for `search Abgenutztes`/`search Kurzschwert`; the era's binary HOPS the copy (9 → 10 on the FIRST door open) and answers **5/27** — the SAME class the previous eras named for their OWN born verbs/fields, riding DELTas-not-refusals because the frame opens the stale file without a schema fight (`translate list`, `lang get`, `fish --icons`, `status`, the CRAFT family, PIN and the recipe doors all ride BYTE-EQUAL at their OWN sizes). Said so honestly: the v0.29.0 pair's schema-refusal class does NOT ride this era's pair because the user's ORIGINAL is STILL at schema 9 (below: the interrupted-state lesson) — the era's schema-10 refusal class would ride ONLY against an already-hopped file.
- **THE INTERRUPTED-MIGRATION CLASS — the user's OWN app launch, measured by the era's OWN pair window, fixed FORWARD by `801ce09`:** their launch (a pre-fix v10 build) was CLOSED mid-migration: the original grew 44 023 808 → **44 822 525 B**, mtime moved, and it now carries the column PRESENT but only **3 356 of 17 424** lowered twins written with meta STILL 9 — the plain ALTER then answered `migration rejected: duplicate column name: name_de_lc` rc 4 (54 B) at EVERY door the NEW side tried (19 DELTas in the first pair pass). `801ce09` makes the hop IDEMPOTENT (`ensure_name_de_lc`: PREPARE-probe — rusqlite's own `no such column` compile class, a NON-that-half probe error PROPAGATED never laundered — ALTER+index ONLY where absent; `populate_name_de_lc` reads `name_de_lc IS NULL` so it FINISHES a partial write). SELF-HEAL witness on a COPY of the user's interrupted file: heal-open rc 0, 9 → **10**, twins 3 356 → **17 424**, faces 5/2. The user's ORIGINAL still rides that state — the era NEVER opened it (EVERY audit call carried an explicit `WGT_DB` over a COPY) — their NEXT open of the FIXED app self-heals, said so rather than hand-editing; re-read read-ONLY: 19 258 rows · 17 424 deDE copies · schema 9 · twins 3 356 · size/mtime UNCHANGED ACROSS this era's post-tag window (the growth happened EARLIER, at the user's own launch — recorded, never laundered back).
- **The SHIPPED-APP ui witness class, named once and for all:** the app embeds `ui/` at COMPILE time and the `tauri-codegen-assets` blobs are BROTLI-compressed — `grep` for UI markers in a binary answers 0 EVEN ON A FRESH build (the era's FIRST census hit this TOOL slip; the build.rs  edit it first suggested was REVERTED after measurement as a NON-problem — recorded, ZERO shipped). The law: brotli-DECODE and md5-compare — measured IDENTICAL to the tree (html 34 474 B a9b9b551 · js 123 097 B db35a5e0 · css 27 685 B d2873222). That is where the 24th ask's DISPLAY half resolves: NOT a code defect — an app painting english over a stamped DB was a build from BEFORE 2026-12-01 16:07 (`4c0f332`, which grew `name_cell` AT ALL): USER-RUNTIME, fixed by REBUILD; the era's FUNCTIONAL headless witness (`name_cell` EXTRACTED VERBATIM + the REAL door echo → `painted cell: Eingedelltes Kurzschwert der Defias` ×2) says the law is alive; DOM NEVER WITNESSED (the launch-audit rule).
- **The era's OWN slips, ALL recorded NOT laundered:** the needles arm (`text_needles` lost `description`: FOUR faces rc 4  — mirror-caught, fixed in `766580b`) · the ci insertion placed after the FIRST `fish --icons` and its plant asserting BEFORE the names stage ran (mirror rc 1 — re-placed at the block TAIL, same commit) · the banner commit's message claimed `status` echoes the app version (it does NOT — the binary string `0.30.0` ×2 is the truth) · the probe ARITY slip (`conn.execute` on a SELECT → rusqlite  — fixed to PREPARE inside `801ce09`) · the docs' fix-sha claim sedded to the WRONG sha (`a52f5a1`, the banner) — corrected to `766580b` WHERE IT SHIPS BEFORE the record's FIRST push: the amend+re-tag happened while NOTHING of the record was on the remote, NO history moved, said so. Banner measured BOTH ways (`Cargo.toml` line 7 + the built binary's OWN string ×2), said so against the v0.29.0 era's 2/2 lock shape (this era moved 1+1).
- **Verdict of the era:** the 24th ask's TWO halves became TWO honest closures — the SEARCH now speaks the German half BY LAW (`name_de_lc`, the lowered twin, schema hop v9 → v10 with an IDEMPOTENT probe + a Rust populate that finishes partial writes; German faces 5/27/2-and-2-both-directions, english half never hidden, 223 both ways; CI grows 78 → 81 + plant TWO asserting the hop), and the DISPLAY half was ALREADY right IN THE TREE (headless FUNCTIONAL witness + byte-identical embedded ui) — what painted english was a PRE-ERA BUILD, a user-runtime class fixed by REBUILD, recorded as measured rather than laundered into a green claim. ZERO new code defect stays open beyond the measured slips the era fixed FORWARD inside its OWN chain. **FORWARD words kept open (measured against 0045 before any land):** the stated `trans_de_` overrides findable by search (meta class) · the fish RAW stack speaking the German family ( rides in `name_de`) · `lang unset` (owed since v0.29.0) · re-ask when the corpus moves · `pull-all` folding the names stage · locales beyond `en`/`de` · pinned-fishing · icon sizing. The fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder — NEVER chased here); the audit worktree `wt-v0290` was pruned after the post-tag pair pass re-used it.

## v0.29.0 — a GERMAN item name becomes a STAMPED LOCAL COPY (the source answered ONCE and the copy rides FOREVER: ONE ask per 50-id batch, ONE ask per record EVER), the SETTINGS tab switches English ⇄ Deutsch over the app's OWN authored words, and an absent half keeps english BESIDE a state word naming WHY

The asks (the 22nd and the 23rd): "add a translation option. I want a settings tab that allows switching between German and English. This will translate the UI but also the Items with their original item names in the selected language." + "make sure once a german name is pulled it is also stored local so as to not overwhelm the API". **CENSUS FIRST, and it moved the ask's shape TWICE — and its FIRST census was INCOMPLETE (recorded as the era's OWN slip, the same class as its own gate-census slips, fixed FORWARD, never laundered):** the FIRST census measured that NO localized name exists ANYWHERE — `api/v1/de/item/25` 404 `unknown_version`, `api/v1/tooltip/de/item/25` 404 `Unknown version de`, `?locale=de`/`?lang=de` BYTE-IDENTICAL to the bare ask (the params IGNORED), `/de/wow-forever/item/…` 404, and 19 258 item names ALL pure ASCII (ZERO non-ASCII bytes), 4 602 tooltip copies ZERO umlaut, `raw_json` the 14-key set with NO locale key, the row's only name halves `name`/`name_lc`. So `4f6828d` shipped the German name as a LOCAL stated fact ONLY (`translate list | set ID WORDS | drop ID` on the frame's OWN meta-key class, its row guard's twin of `pin add`'s and `fish-zone set`'s measured at rc `4` 136 B, orphans counted by name) and the language as ONE meta key (`ui_language`: unset answers `language null` + `stated false` and english rides, said so; `lang set fr` REFUSES rc `2` 177 B naming the unauthored code — accepting a code the app has no words for would make the switch claim words it never wrote). The SECOND census found the host the FIRST one missed: `https://warcraftforever.com/api/data/v1/manifest` (758 B: `defaultChannel: live`, `datasets.items = gamedata-b20ef5233ec18307bab7` — a MOVING id, `limits.batch: 50`, EIGHT locales, `unavailable: quests/loot/npcs`) and `/api/data/v1/<dataset>/deDE/items?ids=` (AT MOST 50 ids) answers `nameLocale` PER record with REAL German names (id 25 → "Abgenutztes Kurzschwert", 13889 → "Roher Weißfschuppenlachs", 118 → "Schwacher Heiltrank" — the umlaut rides the wire), and a live batch of 48 REAL catalogue ids answered **31 records + 17 `missingIds`** — the corpus is PARTIAL, so the third state is a REAL state here, not a formality. The host sends **NO rate-limit headers at all** (measured: `content-type`, `cache-control: immutable`, ZERO `x-ratelimit-*`), so the pacing law for it is BY CONSTRUCTION — copying the first host's "two per second past the headroom" schedule onto it would claim a wire it never sent (ADR 0011).

**THE NAME LAYER (`f30a506`, the schema hop rides its OWN commit):** schema `8 → 9` via `SQL_MIGRATE_TO_V9` + the NEW `8 =>` migration arm — FOUR ADDITIVE columns (`name_de` / `name_de_locale` / `name_de_at` / `name_de_missing_at`), so the frame's OWN migration-chain law re-rides (a stale file MIGRATES, it is NEVER refused — measured refusal BEFORE the hop existed on a copy of the user's own file: `database on disk uses schema 8, this build wants 9; delete the file to rebuild it`, and the hop answers that refusal IN PLACE, ZERO rows lost, ZERO catalogue thrown away on the excuse of a schema bump). **The ask's own "do not overwhelm the API" half is answered BY CONSTRUCTION:** the queue (`SQL_PENDING_NAME`) is a LIVE, non-manual row that is NEITHER named NOR seen-missing, so BOTH stamps DRAIN it and each record is asked AT MOST ONCE EVER; the stage asks ONE manifest ask per run (the dataset id read FROM the source, NEVER baked in — a pinned id would freeze a dead path) then 50-id batches, so 19 258 rows are ~386 asks, not 19 258 asks; `missingIds` → the CHECKED-GONE third state (marked ONCE, never re-asked); a record the source answered with its OWN english locale gets a stamp with the english word and **NO German name** (state `fallback` — the app NEVER calls that half a translation, and the UI says WHY english rides beside it); a 404 on a DATASET path ERRS (rc `3`) — a whole-path refusal NEVER launders into per-record stamps. **The doors only READ** (ZERO fetch at a click): `name_half_of` is ONE reader every row door shares — the fetched copy with the USER's stated override riding OVER it (merge-last, ADR 0035's OWN law restated where the two layers meet) answering the value plus a STATE word `copy` / `stated` / `fallback` / `gone` / `never` — and the row echoes grew WITH their readers in the SAME commit (`Hit` + `name_de`/`name_de_state`, `Extreme`, `FishRow`, `ProfitRow.crafted_name_de/_state`, `RecipeRow.crafted_name_de/_state`, the card's FOUR `name_de*` parts at ALL FOUR assembly sites), the honest shape echo: BOTH keys ride on EVERY rc-0 answer even where nothing is stated (`null` + `never`). `lang get` answers the name census as a PARTITION (ADR 0039's counter class re-rid): `de_copies` + `fallback` + `gone` + `never` + `unaskable` — the FIFTH half named apart because a live row this DB MADE ITSELF can NEVER be asked (upstream has no such id, so calling it `never` would promise a copy that can never come).

**THE UI (`4c0f332` + `f01ffed`):** the SETTINGS nameplate is BORN and the frame's census MOVES honestly — nameplates 8 → 9 and `data-tab=` 17 → 19 (ONE nameplate AND ONE section, said so instead of laundered as a PUT claim). It owns TWO local facts: the `ui-language` select mapped onto the door's OWN argv (`lang get` / `lang set X` — ADR 0014, a click and a `cargo run -- lang set de` line are ONE code path) and the name census counted BY NAME. `boot()` READS the setting through its OWN door so the FIRST paint already carries it. The vocabulary `T` is the app's OWN word surface — NINE authored en↔de pairs (`Übersicht` / Suche / Beruf / Name / Icon / ID / Rezept / Skill / Quality), identity pairs PRUNED so the note counts the UN-authored labels as a NAMED gap: **the app AUTHORS its UI words in both languages and NEVER machine-translates**, and a German PROFESSION word would be a claim about the GAME, not an app label — refused, said so. `apply_words()` swaps over the static label surface (`h2, button, th, option`) BOTH ways, so en → de → en is the identity and the switch never accumulates or eats a word. `name_cell()`/`why_of()` are ONE helper every item-name painter shares (search hits, analytics extremes, the fish rows' catch + cooked cells, the profit rows' crafted cell, the recipes/pinned crafted cell): with `de` on, a row shows its German half ONLY where the DB HOLDS one, and an absent half keeps its english name BESIDE a state chip naming WHY (never a blank, never a guessed translation, ADR 0025's class re-rid at the NAME layer); the item card grows the German half as its OWN row BESIDE the english `name` (the DB's copy keeps its meaning, NEVER renamed by the switch). The Sync tab grows `btn-sync-names` riding the frame's OWN `runSync(stage)` chunk loop at the host's OWN 50-id batch ceiling — the ONLY reach in the app that ever asks the name host — and `pull-all` stays PUT: folding a SECOND host's ~386 asks into ONE click the ask never named is said so as a FORWARD option, not laundered into now.

Fixed (the era's OWN probes measured SIX lies in its first shape, each cleared as its OWN change FORWARD, recorded not laundered)

- **A 9-char key read with 8-char offsets** (`translate list` answered a SILENT `stated 0` for a fact `translate set` had just written): the era's first census censed the override class as `name_de_<id>`, which COLLIDED with the new column's name, so the override moved to `trans_de_<id>` (the era's first key word stays in history at `4f6828d`, never silently rewritten) and the reader's `substr` offsets had to move WITH it — a silent zero is exactly the class ADR 0039 refuses.
- **A re-targeted press paid the WHOLE ask again** (`requests 2` for rows already stamped): the pending queue drained, the targeted walk did not — the exact class the ask refuses. The targeted walk now drains on the SAME law (measured: an identical second press answers `requests 0 · written 0 · complete true`).
- **A targeted id the DB does not HOLD let the mark UPSERT INVENT name-less rows** (a scratch copy grew 19 258 → 19 260 rows with TWO `name IS NULL`): the row guard is `SQL_NAME_ROW_OF` (`deleted_at IS NULL AND manual_at IS NULL`), NOT `has_row_of_id` — "does a row exist" is the WRONG question at this layer, because CI's OWN `add-item` row exists and must still never be asked (upstream has no such id) and a tombstone is buried from every read (ADR 0010). Measured after: `--ids 999999` answers `requests 0` and the file keeps 19 258 rows with ZERO name-less ones.
- **A message that counted EVERY stamp as a German name** (`written` counts english fallbacks too): the stage's message and the CLI's progress line now SPLIT the counts by name (measured `2 rows stamped: 1 GERMAN copies, 1 English FALLBACKS, 1 checked-gone`).
- **A census that called an UNASKABLE row `never`** (the manual row the block's OWN `add-item` created): the FIFTH state `unaskable` was born, measured as a PARTITION (`2 + 1 + 1 + 2 + 1 = 7 live rows`).
- **A door that LOST its own block** (`lang get`'s `translations` census had been REPLACED by the name census, not grown beside it): restored — `{"translations": {stated, orphan}, "names": {five states}}`.

Added (the era's own reach)

- **The THIRD host's doors, in CI** (`964985c` chore(ci,tests)): `tests/fixture_api.py` now ALSO speaks the name host's measured shape (manifest + `deDE` items + `nameLocale`/`missingIds`, with the THREE fixture grounds naming each state: id 25 the measured German copy, id 40 the `enUS` fallback, id 12809 a `missingIds` checked-gone), and it is UNGATED on the frame's OWN rule because the host sent no rate headers at all. The smoke block grows **65 → 78 step-lines** (plant line stays one): the THREE names presses, `lang get|set de|get`, the FOUR `translate` presses and THREE zero-ask door reads. Measured on a fresh mirror: `requests 2 · pages 1 · items 3 · written 2 · missing 1 · complete true` then `requests 0` for the identical press then `requests 2 · complete false · 2 ids left pending` for a bounded whole-queue press — and the locality proof is VISIBLE in the census arithmetic (the B crawl WITHOUT the names steps answers 55 GETs, the A crawl answers 59, so **59 − 55 = 4 = the names stage's WHOLE ask**: ONE manifest ask + ONE batch ask per walking press, and the re-press asked NOTHING; a FETCHING door would move it MORE, said so).
- **The CARGO banner jumps `0.27.0` → `0.29.0`** (c3d60a7 chore, `Cargo.lock` 2/2 in the SAME commit): a FEATURE era moves its OWN banner; the JUMP class re-rid honestly — v0.28.0 was a FIX era and left it PUT (v0.26.0's and v0.21.0's precedent), so the bump rides HERE.

Measured (this era's own witnesses — **THE WITNESSES (audits on FRESH ports 10241 mirror / 10242 map A + a SEPARATE name-host fixture server 10246 for the names faces + 10243 B crawl WITHOUT the names steps / 10244 pair NEW vs a REBUILT worktree `wt-v0280` @ TAGGED `f6152fe` (the v0.28.0 fold = its OWN target, built rc 0 naming ZERO); fresh processes/DBs; the live host is reached ONLY by the era's OWN census probes (curl/python — said so: the era's binary cannot leave its box in this sandbox, `reqwest` rc 3 "error sending request" even to 127.0.0.1, so EVERY stage/door witness ran against the FIXTURE serving the measured shape, and the live-host facts come from the era's census probes, named where they ride):**
- **Mirror of the LANDED 78-step block:** **79 commands (78 step-lines + 1 plant) rc `0` — ZERO NONZERO** (the THREE names presses, the THREE `lang` presses, the FOUR `translate` presses and the THREE zero-ask door reads all ride green; the local mirror and CI's `test` job AGREE).
- **Access census MOVES by the names stage's OWN asks:** **59 GETs** = detail 19 · icon-file 6 · tooltip 10 · live-search 3 · recipe-file 17 · **name-host 4**, against the B crawl WITHOUT the names steps' **55** — so **59 − 55 = 4 = the stage's WHOLE ask** (ONE manifest ask + ONE batch ask per walking press; the IDENTICAL re-press asked NOTHING). The +4-IS-THE-WHOLE-MOVE is the locality proof (ADR 0017's law restated as arithmetic where the block says so: a FETCHING door would move it MORE).
- **The era's OWN 17 name/word faces over the seeded A DB (beside a FRESH name-host server):** rc totals **`0`×15 · `2`×1 · `4`×1** — `lang get` `{"language": null, "stated": false, "translations": {stated, orphan}, "names": {de_copies 2, fallback 1, gone 1, never 2, unaskable 1}}` (the FIVE states = 7 live rows, a PARTITION), `lang set de` → `{"language": "de", "stated": true}`, `lang set fr` **rc `2` 177 B** naming the unauthored code (the refusal measured, not argued), `translate list` `→ {stated 0, orphan 0, names []}` → `translate set` on an id the DB does NOT hold **rc `4` 136 B** → `translate set 25` → `list {stated 1, orphan 0, names [{item_id 25, name_de}]}` → `drop` `dropped 1` → `stated 0`; the names presses answer `requests 0` on an ALREADY-drained set (the targeted drain law VISIBLE), `requests 2 · pages 1 · written 1 · complete false` on a bounded whole-queue press, and `requests 0` for `--ids 999999` (the row guard: asking about a row that does not exist is refused BEFORE the wire). Said so honestly: the driver's OWN names-server tally read printed 0 GETs AFTER the server was terminated (a driver-LOG artifact — the stage's OWN report answers carry the counts, `requests 2`, and THOSE are the claim).
- **The CRAFT/PIN family over the era's OWN seeded DBs:** CRAFT-adjacent 19 faces rc totals **`0`×13 · `2`×5 · `4`×1** and PIN FOUR **`0`×4**; said so honestly, this is NOT the older era's PUT-comparison window: the era's B crawl drops the NAMES steps (its OWN locality arithmetic), NOT the recipes steps, so the recipe table is PRESENT and the "over EMPTY table" face answers rc `0` where the v0.28.0 window answered rc `4` — the family totals ride the era's OWN window, the older totals are quoted only as history. SIX through-rides BYTE-EQUAL at 4 514 / 188 / 1 821 / 1 129 / 2 127 / 862 B (identity + rc totals the claim, ADR 0035's ignored-flag law re-rid).
- **ZERO invented rows measured on the seeded A DB:** `SELECT COUNT(1) FROM item` = **7**, `WHERE name IS NULL` = **0**, `name_de_at IS NOT NULL OR name_de_missing_at IS NOT NULL` = **5** — the name stamps ride EXISTING rows only.
- **Pair vs the v0.28.0 FRAME over FRESH user COPIES (explicit `WGT_DB` on EVERY call): 1/18 EQUAL — and the DELTas are the schema hop's OWN BEFORE witness, said so as a class rather than laundered into an md5-pair claim.** The FRAME's binary REFUSES a schema-9 file at EVERY door that opens the DB: `database on disk uses schema 9, this build wants 8; delete the file to rebuild it`, rc `4` 82 B — measured at `status`/`search`/`stats`/`item`/`recipe`/`pin`/`craft-profit`/`fish`/`fish-zone` alike; the ONE EQUAL is a door that refuses BEFORE opening the DB (`craft-profit` bare usage rc `2` 101 B BOTH sides). The TWO name doors are BORN against the frame's OWN unknown-verb halves (`lang get` NEW rc `0` 165 B vs frame rc `2` 46 B `unknown verb lang` · `translate list` NEW rc `0` 40 B vs frame rc `2` 51 B `unknown verb translate`) — the BEFORE witness NAMED, exactly as v0.27.0's and v0.26.0's pairs did for their own born verbs. A frame that refuses the migrated file CANNOT answer the same bytes, so this era's pair is the schema-hop witness class, not the md5-pair class, and the record says WHICH face answers WHICH rc on WHICH side.
- **THE USER FILE, measured honestly (this era's own mtime lesson, recorded NOT laundered):** the user's file now answers **schema 9** — the era's FIRST new-binary probe opened it WITHOUT an explicit `WGT_DB` (the era's OWN slip against the frame's audit law, said so HERE, never carried forward silently), so the v8→v9 hop MIGRATED it IN PLACE: FOUR ADDITIVE columns + the `schema_version` stamp, and the re-measured read-only census shows NOTHING else moved — **19 258 rows, ZERO name states, ZERO `trans_de_` keys, NO `ui_language` key** (the language is unset → `language null` + `stated false`, english words ride), size UNCHANGED **44 023 808 B**. The frame's invariant for the user file does NOT hold this era in its mtime half: mtime-ns moved from the v0.28.0 era's measured `1 795 566 381 543 858 680` to `1 796 160 241 101 675 363` (measured twice inside this era's audits, UNCHANGED across them), and the era NEVER launders that into an "IDENTICAL since v0.20.0" claim — the migration law's effect (additive columns, ZERO rows lost, ZERO facts written) is what the record states, and the audit law "EXPLICIT `WGT_DB` on every binary call" is where the slip rides.
- **Gates:** `cargo build` rc `0` naming ZERO at EVERY commit of the era (the new readers landed WITH their readers; the fix commit `b950cb3` landed BEFORE the record so no later gate launders a named warning — and the era says so where its OWN chain order put `chore(ci,tests)` before the fix, the ordering slip recorded above); clippy **0 errors / 1030 — the SET moved 922 → 1030 and THAT IS the claim of an era whose Rust grew ~800 lines** (honest contrast: v0.28.0 moved by ONE because it moved ONE token); UI witnesses parse/grep ONLY (`node --check ui/app.js` PARSE-OK · DOM NEVER WITNESSED): index 422→480 / app.js 1 803→2 012 / app.css 533→546 · nameplates **9** · `data-tab=` **19** · `btn-sync-names` grepped in BOTH files · `.dechip` ONE new class · `running` rules 7 → 9; CI parse **78 step-lines + 1 plant** (78 raw `cargo run --` lines, ZERO of them inside a comment — said so); README measured ON THE LANDED tree: **137 lines / 27 ladder rows** · front names **v0.29.0** ONCE beside a ladder whose TOP row is `v0.29.0` (AGREE — ADR 0036's front half alive the EIGHTH time) · **ZERO "user" words file-wide** (the VOICE law measured WHERE it ships); banner measured BOTH ways (`Cargo.toml` line 7 `version = "0.29.0"` + the built binary's OWN string); remote at record time **90 ls-remote lines · 44 tags · ZERO moved** (`v0.28.0^{}` → `76e5722` PUT · `v0.27.0^{}` → `94e8993` PUT · older anchors PUT). LADDER ROW owed HERE and MEASURED: the v0.28.0 FOLD push's own run #77 `46725351614` rode **SUCCESS** on head `f6152fe` (all five jobs green — the windows-checkout class CLEARED the SECOND time); THIS era's chain+tag push starts the run v0.29.0 measures (#78) — the era records the answer EXACTLY as it lands, NEVER chased, NEVER re-pushed-to-force-a-run (ADR 0011's ladder).)

**FOLDED post-tag on the PUSHED tree at `e29f690`** (docs ONLY — FOUR files: CHANGELOG's fold block · DEVLOG's OWN FOLDED section · DEVELOPMENT's v0.29.0 line tail · ADR 0044's OWN appendix; **README UNMOVED at the fold — said so: the CLEAN app-voice front stays the front and fold numbers belong to the RECORD homes** (ADR 0041's cleanup law re-rid at the fold, v0.26.0's/v0.27.0's/v0.28.0's precedent kept); ZERO Rust, ZERO UI, ZERO `ci.yml`, ZERO schema, ZERO money line moved; `cargo build` rc `0` naming ZERO across the fold (incremental cache pruned; the hard-link line being the FS-artifact class, NEVER a named warning); clippy **0 errors / 1030 PUT** across the fold = the era's OWN set): **THE ERA'S OWN DOC-CENSUS SLIP, recorded NOT laundered (the same class its gate-census slips rode):** the record/fold first quoted a DRAFT census (index 447 · app.js 2 026 · app.css 545 · README 136 lines · 95 raw `cargo run --`); the LANDED and PUSHED tree answers **index 480 · app.js 2 012 · app.css 546** (the era's OWN moves from v0.28.0's base 422 · 1 803 · 533), **README 137 lines / 27 ladder rows**, and **78 step-lines + 1 plant = 78 raw `cargo run --` lines, ZERO of them inside a comment** (measured on the pushed tree: `grep -cE '^ +cargo run -- '` = 78, `grep -c 'cargo run -- '` = 78). The numbers above are the CORRECTED ones; the slip is named HERE rather than rewritten silently, the fold's commit rides FORWARD, and tag `v0.29.0` stays PUT (a DOC census NEVER moves a tag).
- **The era's OWN chain+tag run MEASURED — CI #78, `46761890186`, SUCCESS.** 2026-12-01 **22:38:39Z → 22:50:07Z** (**11 m 28 s**), head `e29f690` = this record = the tag's target (tag-obj `0f9bebd5…` **14 074 B** payload PUT through the remote's OWN `^{}` line, NEVER edited; ONE run id watched queued→CLOSED, no silent sibling). **ALL FIVE jobs SUCCESS with NO cancelled sibling** (read from the run's OWN job records via `gh api` — the Actions page hides job conclusions, said so): `build (x86_64-pc-windows-msvc, windows-2025)` SUCCESS with its OWN step census **`Check out the tree`=success · `Install the Rust toolchain`=success · `Build (dev)`=success · `Build (release)`=success** (the `Install the Ubuntu dev libraries` step `skipped` on the windows target — the frame's OWN historical shape there), `build (x86_64-unknown-linux-gnu, ubuntu-24.04)` SUCCESS, `build (aarch64-apple-darwin, macos-latest)` SUCCESS, `quality` SUCCESS (its OWN `Lint` step success), and **`test` SUCCESS with its OWN steps `Unit + pipeline tests (fixture server, never the live API)`=success · `CLI smoke test on a seeded fixture DB`=success — i.e. the GROWN 78-step smoke block, INCLUDING the THREE names presses and the language/override doors, rode GREEN in CI on the very tree that carries the schema hop** (the ladder's arithmetic is now a CLEARED class instead of a warned one: FOUR consecutive green closes #76 · #77 · #78 after the three named halves #73/#74/#75; NEVER chased, NEVER re-pushed-to-force-a-run — the era's OWN push carried the tree, the honest way a witness happens).
- **Post-tag witnesses on the PUSHED tree (FRESH ports 10261 mirror / 10262 map A + 10266 name-host server + 10263 map B WITHOUT the names steps / 10264 pair vs the REBUILT worktree `wt-v0280` @ TAGGED `f6152fe` = the v0.28.0 fold's OWN target, rebuilt for this pass: `cargo build` rc `0` naming ZERO — and said so honestly: the era's audit worktree had been pruned, so the frame was RE-BUILT for the post-tag window rather than re-using a stale binary):** mirror of the LANDED block **79 commands (78 step-lines + 1 plant) rc `0` · ZERO NONZERO** — the local mirror and CI's `test` job AGREE; access census **59 GETs** = detail 19 · icon-file 6 · tooltip 10 · live-search 3 · recipe-file 17 · **name-host 4**; map A answers the SAME 59 and the B crawl WITHOUT the names steps answers **55**, so **59 − 55 = 4 = the names stage's WHOLE ask** — the locality arithmetic RE-RODE on a fresh window (and an EARLIER post-tag pass on 10251/10252+10256/10253 measured the SAME tallies before that window was interrupted: the numbers agree across windows, said so); the era's OWN 15 name/word faces over seeded A answer rc totals **`0`×15 · `2`×1 · `4`×1** (`lang set fr` rc `2` 177 B naming the unauthored code · `translate set` on an id the DB lacks rc `4` 136 B), the drained targeted press answers **`requests 0`** and the bounded whole-queue press `requests 2 · pages 1 · items 1 · written 1 · complete false`, the door READS ride `item 25 --cached` (4 514 B, the FOUR `name_de*` parts) / `fish --icons` / `stats --icons`; the CRAFT-adjacent 19-face family answers **`0`×13 · `2`×5 · `4`×1** and PIN FOUR **`0`×4** — said so honestly: the era's B window drops the NAMES steps (its OWN locality arithmetic), NOT the recipes, so the "over EMPTY table" face answers rc `0` here where v0.28.0's recipes-less window answered rc `4`: the family totals ride the era's OWN window, the older totals are history, never a PUT claim; SIX `--pinned` through-rides BYTE-EQUAL at 4 509 / 188 / 1 811 / 1 126 / 2 122 / 860 B (identity + rc totals the claim); the seeded A census keeps **7 rows, ZERO `name IS NULL`, 5 with a name state** (the name stamps rode EXISTING rows only); said so honestly, the driver's OWN names-server tally read printed 0 GETs AFTER the server was terminated (a driver-LOG artifact — the stage's OWN report answers carry the counts, `requests 2`, and THOSE are the claim) and the map windows' PLANT line came back rc `1` there because that line opens the literal `fixture.sqlite` while the map window names its DBs `a.sqlite`/`b.sqlite` (a driver-path artifact, ZERO binary involved, the mirror window with the matching name rides rc `0`).
- **Pair on FRESH user COPIES (port window 10264, an EXPLICIT `WGT_DB` over a COPY on EVERY one of the 40 binary calls): 1/20 EQUAL — 19 DELTas, and the DELTas ARE the schema hop's own BEFORE witness, said so as a class rather than laundered into an md5-pair claim.** The v0.28.0 FRAME refuses the migrated file at EVERY door that opens the DB — `database on disk uses schema 9, this build wants 8; delete the file to rebuild it`, rc `4` 82 B — measured alike at `status`/`search`/`stats`/`item`/`recipe`/`pin`/`craft-profit`/`fish`/`fish-zone`, while the era's binary answers them (`status` 1 082 B · `search sword` 88 606 B · `search sword --where description` 31 184 B · `stats --limit 3` 2 638 B · `item 25 --cached` 3 036 B · `recipes --profession Cooking` 104 840 B · `fish --limit 3` 1 015 B · `fish --icons` 3 042 B · `search sword --where all` …); the ONE EQUAL is a door that refuses BEFORE the DB is opened (`craft-profit` bare usage rc `2` 101 B BOTH sides). The TWO name verbs are BORN against the frame's OWN unknown-verb halves (`lang get` NEW rc `0` 165 B vs frame rc `2` 46 B `unknown verb lang` · `translate list` NEW rc `0` 40 B vs frame rc `2` 51 B `unknown verb translate`) — the same class v0.27.0's and v0.26.0's pairs named for their own born verbs. A frame that refuses the migrated file CANNOT answer the same bytes, so this era's pair is the schema-hop witness class and the record names WHICH side answers WHICH rc — never a quiet 16/16 claim.
- **The user's OWN file, read-ONLY (never opened by a binary in the audit windows): 19 258 rows, schema `9`, ZERO name states, ZERO `trans_de_` keys, size UNCHANGED 44 023 808 B, mtime-ns `1 796 175 609 136 320 207` UNCHANGED ACROSS this era's post-tag pair window** (it moved earlier, at the era's own probe that pinned the ORIGINAL instead of a COPY — recorded at 0044, never laundered back to an "IDENTICAL since v0.20.0" claim); and it now carries **`ui_language = de`** — the language half STATED by an era probe. Said so honestly: the app has NO `lang unset` door, so an era probe cannot take its own stated fact back out of the user's file the way `translate drop` takes a name back out; the setting is the app's OWN visible fact (the settings tab shows it and the user can press it), so the era LEFT it and named the missing door as a FORWARD word instead of hand-editing a user file.
- **Pushed-tree greps PUT ON THE REMOTE (README read back OUT OF the pushed tree `e29f690` — verified WHERE it ships, not the draft): 12 851 B / 137 lines md5 `7450e49c` — front `Status: **v0.29.0` ONCE beside a ladder whose TOP row is `v0.29.0` (AGREE — ADR 0036's front half alive the NINTH time), 27 ladder rows, ZERO "user" words file-wide MEASURED ON THE REMOTE** (the VOICE law: the front names the language switch, the stamped German copy and the ZERO-ask doors in the app's OWN words, ZERO ask narrative, the audit trail behind ONE pointer paragraph to its FOUR homes); CI parse **78 step-lines + 1 plant** (78 raw `cargo run --` across the file, said so — the era grew 65 → 78 and the block's own comment carries the locality arithmetic); UI PARSE-OK · index 422→480 / app.js 1 803→2 012 / app.css 533→546 · **9 nameplates · 19 `data-tab=`** (the era's OWN census move, measured on the pushed tree) · DOM NEVER WITNESSED (the launch-audit rule); banner measured BOTH ways (`Cargo.toml` line 7 `version = "0.29.0"` + the built binary's OWN string) — the era's FEATURE-era banner JUMP, said so beside v0.28.0's PUT; **remote at fold time 92 ls-remote lines · 45 tags · ZERO moved** (`v0.29.0^{}` → `e29f690` PUT on the record · `v0.28.0^{}` → `76e5722` PUT · `v0.27.0^{}` → `94e8993` PUT · `v0.26.0^{}` → `6b2ccab` PUT — tags NEVER moved, payloads NEVER edited, an environment half NEVER launders a tag).
- **Verdict of the era:** the ask's TWO halves became ONE honest machine — the SETTINGS tab switches the app's OWN words English ⇄ Deutsch and the item doors answer their German half WHERE this DB STAMPS one; the German name is a COPY the source stated ONCE (schema hop v8→v9, FOUR additive columns, the migration law never a refusal), and the ask's own "do not overwhelm the API" half is answered BY CONSTRUCTION — ONE ask per 50-id batch, ONE ask per record EVER, both stamps draining the queue, the whole catalogue ~386 asks instead of 19 258, and the identical re-press paying `requests 0` visible in the census arithmetic (59 − 55 = 4); a name the source never stated keeps english BESIDE a state word naming WHY (`fallback` / `gone` / `never` / `unaskable`), and the app NEVER invents a word or a name. The era's OWN first census MISSED the host that answers — recorded as its OWN slip, fixed FORWARD, tag history PUT — and its OWN probes found SIX lies, each cleared as its OWN change. The schema hop's BEFORE witness rode at 19/20 pair doors (the frame refuses a v9 file), CI #78 closed GREEN on all FIVE jobs with the grown block, and ZERO new code defect stays open beyond the SIX the era measured. **FORWARD words kept open (measured against ADR 0044 before any lands):** a `lang unset` door (the missing half named above — an era probe cannot take its stated language back out of the user's file) · the German REAGENT cells (the recipe door echoes english halves ONLY) · locales beyond `en`/`de` (the manifest names EIGHT, the app authors TWO, `lang set fr` is the measured refusal class) · `pull-all` folding in the names stage (a SECOND host's ~386 asks behind ONE click the ask never named) · a re-ask door when the corpus MOVES (today the checked-gone stamp drains forever — the frame's ONCE law; a re-ask would be a NEW law, said so before landing) · the pinned-fishing combination (ADR 0035's namespace, its guard's words PUT). The fold's OWN push starts the run v0.30.0 measures (ADR 0011's ladder — NEVER chased here); the audit worktree `wt-v0280` was pruned after the post-tag pair pass re-used it.

## v0.28.0 — the FISHING ranking sheds the MATERIALS-COST column: a ranked table's SHAPE names its OWN family's columns (an absent column IS the truth — a WORD in a kept column was HALF of it), and the era fixes the THREE measured defects it found on the way

The ask (the twenty-first): "fix and go ahead, also remove the material cost column in the fishing ranking as it makes no sense there". Both halves landed as their OWN commits, and the CENSUS moved the ask's shape once more: the cost column is a **PAINT** decision, not a door change — measured against the struct, `FishRow` (src/db.rs:3438) carries item_id / name / zone / sell / fee / profit / live_at / the THREE icon fields and **NO cost field EVER** (the fishing door NEVER priced a cost, said so at ADR 0042): the column that made no sense was born in the UI, so its death moves ZERO Rust door fact, ZERO money rule, ZERO request, ZERO schema. **THE SHAPE (ADR 0043):** the profit SECTION now answers TWO family shapes — `profit-hits` keeps its SIX columns (job / recipe / crafted · live sell / AH cut / **materials · live cost** / profit) and the newborn `fish-hits` rides its OWN FIVE (**zone (stated local fact)** / catch (click = card) / sell · live AH min / AH cut (5%) / profit (live, after cut)) — the header words name what rides (v0.24.0's column law re-rid), the WORD placeholder cell and its `.no-cost` look DIED with the column (a reader still SCANNING a materials column for caught rows was HALF a truth; the absent column IS the truth), the tab's note states the truth where it rides, and the ANSWER paints into its family's OWN tbody with the OTHER family's tbody CLEARED both at the read and at the no-job guard (ADR 0010's clean-state law re-rid at the family splice: a stale FISH answer never launders under a CRAFT question and back). The opener MOVED with the rows, never doubled: the `pipbtn data-id` half LEFT `profit-hits`'s handler (its `openrecipe` line PUT word-for-word) and `fish-hits` rides a SIBLING delegated listener landing the SAME `runCard_from_row` (ONE item-card machinery, ADR 0014, FOURTH table, ZERO new closer, ADR 0020 kept). The looks JOINED for the FIFTH ranked table (ADR 0031's ONE-place law, FIFTH re-rid): `table.fish-hits` / `th.col-zone` / the row + hover rules / the ONE opener look all joined, ZERO new look, ZERO size rule moved.
**THE THREE fixes the era measured, each its OWN commit (and the era's OWN gate ordering made visible):** (1) `fix(docs) eeb644c` — the CI defect class the v0.27.0 era's ladder rows NAMED TWICE is a PATH, not code: #74 `46707187107` (17:47:11Z, 15 m 3 s, head `94e8993`) and #75 `46711972033` (18:12:11Z, **8 m 41 s**, head `23007d4`) BOTH died in the windows job AT `Check out the tree` with EVERY build step SKIPPED while linux/macos/test/quality rode SUCCESS on the SAME trees; the census measured the cause BEFORE one byte moved: the v0.27.0 record ADR's path `docs/DECISIONS/0042-the-profit-table-…-machinery.md` = **252 chars** — a windows-2025 checkout base crosses the NTFS 260 path cap, so the name CANNOT be written there (the NEXT-longest, 0040's at 194, rode green historically). The fix renames the FILE (`git mv`, blob byte-for-byte UNMOVED inside → path 62, name 46: `0042-the-fishing-family-on-the-profit-table.md`), the doc's OWN H1 keeps the full title sentence word-for-word, and the NINE references that pointed at the old name FOLLOW (CHANGELOG's v0.27.0 link + the EIGHT pointer appends in ADR 0035/0039/0017/0030/0015/0006/0036/0040); the FILENAME LAW stated FORWARD (ADR 0043 keeps it): record files ride their title IN THE NAME but CAP in the Windows-safe range (~≤ 150 for the name), the FULL sentence rides the H1. ZERO tag moved (the v0.27.0 payload's OWN mention of the long name rides IMMUTABLE history — payloads are NEVER edited, and a stale path inside a tag message is history: the tag names the record, not the tree). (2) `fix(db) 06178a7` — the era's OWN first gate named a warning THAT ERA had claimed ZERO of: `warning: variable does not need to be mutable` -> `src/db.rs:3478:9 let mut empty: Vec<Value> = [].to_vec();`, and the honest census proved the warning was ALIVE in the v0.27.0 tree — `src/db.rs`'s OWN blob is BYTE-IDENTICAL (`511c951b`) from `26d1cce` through the tagged `94e8993`, and the REBUILT v0.27.0 frame's own build log names the SAME warning; an older era's gate-census slip, recorded NOT laundered, fixed FORWARD at this era (the frame's rule: a measured defect rides the record that MEASURED it, the fix lands FORWARD, the old tag stays PUT). The fix is minimal and honest: the stack read takes NO bound and NO ids (the SQL const IS the whole query) so its param list is a BARE list — built, read ONCE by `params_from_iter(empty)`, NOTHING ever pushes into it: `let mut empty` → `let empty` (ONE `mut` token dies, the words beside it state the law so the next reader does not re-grow it), ZERO behavior moved (the door's answers ride BYTE-for-BYTE — the pair's ZERO-DELTas prove it at this era's audits, said so, never assumed). The era landed the CODE fix BEFORE the UI surgery and said so: with a named warning alive at HEAD, EVERY later gate of the era would carry it and launder the era's own green-gate claim — ordering the fix FIRST keeps each following commit's gate TRUE. (3) `fix(ui) 66dee41` — the ask's OWN surgery above. **A FIX era NEVER moves the banner: PUT `0.27.0`** (v0.26.0's and v0.21.0's precedent), and ZERO `ci.yml` step moved (the smoke block runs what is TRUE of the family — the door moved ZERO fact, the fish steps ride UNMOVED, step census PUT 65 step-lines + plant one, 68 raw).
**Docs per release:** ADR 0043 NEW (the family-shape law + the filename law, TEN rejects with measures) and POINTERS appended to ADR 0042 (GROWN — its "fish rows ride the SAME six columns" sentence is now this ADR's split: the LAW rode UNMOVED, the SHAPE moved; the cost-WORD-cell reject SUPERSEDED by the absent-column truth, said so at BOTH records, history never rewritten) / 0031 (FIFTH join, ZERO new look; icon SIZING stays OPEN) / 0034 (four-halves frame kept — nameplate/attr census PUT) / 0030/0029/0014 (the opener MOVED not doubled, ONE machinery, FOURTH table) / 0010 (clean-state at the splice) / 0015 (money ONLY real copper, ZERO laundered 0c) / 0039 (fee law UNMOVED across the split) / 0035 UNMOVED (fish STILL do not pin, the guard's words PUT) / 0036 (the front grew the SAME breath the ladder did — front **v0.28.0** ONCE beside a ladder whose TOP row is `v0.28.0`, 26 rows, AGREE, and the VOICE law measured file-wide ZERO "user" words WHERE IT SHIPS) / 0041 (its cleanup law re-rid INSIDE the tab: the look that styled the placeholder WORD died with the column); **DATABASE.md UNMOVED word-for-word — the DB stored NOTHING new and moved NOTHING: the fishing paragraph rides PUT, its UI-WORD sentence is the v0.27.0 record's OWN words about its OWN tree (history rides UNTOUCHED), the v0.28.0 paint truth lives at ADR 0043 + this section** — and API.md UNMOVED (ZERO upstream fact moved: the FOUR doors rode UNTOUCHED, the 404s are the record of ABSENCE). Chain: `eeb644c` fix(docs) (10 files — the rename + its 9 refs) · `06178a7` fix(db) (ONE `mut` token + ONE law comment, src/db.rs ONLY) · `66dee41` fix(ui) (THREE UI files 80/31, ZERO Rust in it — chain rule) · this record + tag `v0.28.0`.

Fixed

- **THE FISHING RANKING's materials-cost column** (`fix(ui) 66dee41`, THREE UI files 80/31): the `col-cost` td and its `.no-cost` span/look DIED for caught rows; the family rides its OWN FIVE-column table `fish-hits` inside the SAME section (ranked-table census MOVED honestly 4 → 5, said so), the craft table keeps its SIX columns word-for-word, the painter branches by family, the read paints-and-clears by family, the note states the absent-column truth, and the fish opener MOVED to a sibling delegated listener on the SAME machinery. Frame census PUT word-for-word: nameplates 8 · `data-tab=` 17 · `show_tab` 2/7/2; ZERO `no-cost` RULE remains (the ONE mention is the css death comment); `node --check` PARSE-OK · DOM NEVER WITNESSED (launch-audit rule); index 413→422 · app.js 1 775→1 803 · app.css 521→533.
- **THE WINDOWS checkout class the v0.27.0 era named TWICE** (`fix(docs) eeb644c`, 10 files): the 252-char ADR path → 62 (name 46), blob UNMOVED inside, 9 refs followed, H1 keeps the full title, ZERO tag moved, ZERO content byte moved.
- **THE `unused_mut` class the v0.27.0 era's gate census MISSED** (`fix(db) 06178a7`, src/db.rs ONLY): the era's own slip-class recorded honestly (the blob byte-identical `511c951b` `26d1cce`→`94e8993`, the rebuilt frame names the SAME warning — measured, not argued), ONE `mut` token + ONE law comment, ZERO behavior moved, clippy **0 errors / 922 — the SET moved 923 → 922 and THAT IS the claim of an era whose Rust moved ONE token** (honest contrast: v0.27.0 moved 882 → 923 with ~270 grown lines; the DIRECTION says a warning died).

Measured (this era's own witnesses — audits on FRESH ports 10221 mirror / 10222 map + recipes-less B crawl 10223 / 10224 pair vs a REBUILT worktree `wt-v0270` @ TAGGED `94e8993` (the v0.27.0 record = its tag's OWN target, frame build rc 0 — and said so HONESTLY: the frame's build log names the `unused_mut` warning the v0.27.0 record claimed ZERO of, the BEFORE witness for the fix), fresh processes/DBs, ZERO real-host by the audits; user file read read-ONLY via COPY with EXPLICIT `WGT_DB` on EVERY binary call — invocation lesson kept CLEAN, ZERO slips): mirror of the LANDED 65-step block **66 commands rc `0` ZERO NONZERO** (the FOUR fish steps green — the door moved NOTHING); access census **PUT 55 GETs** (detail 19 / icon-file 6 / tooltip 10 / live-search 3 / recipe-file 17 — the fixture row's sampled quartet, the fishing verbs NOTHING: a PAINT era CANNOT move the access census, the tally IS the proof); map: FISH FIVE faces rc totals **`0`×3 · `2`×2** (`fish`/`--limit 2` rc `0` 393 B `e0d350de` `matching 1 / listed 1 / shown 1` + `zones 0-of-1` · `--icons` rc `0` 2 993 B `95c81598` REAL icon bytes at a THIRD door face · refusals rc `2` 145/57 B) beside CRAFT TEN rc totals PUT word-for-word `0`×12 · `2`×5 · `4`×2 and PIN FOUR PUT (`0`×4) — family totals over the era's OWN 19-face map `0`×15 · `2`×7 · `4`×2; said so BOTH ways: the map-window md5s (`e0d350de`/`95c81598`) DIFFER from the v0.27.0 era's OWN window (`897120db`/`2ab4534e`) because the fixture's per-record prices ride the window's seed, so the RC totals + the ANSWER SHAPE are the cross-window claim, the raw md5 is NOT (the user-file READS below DO ride md5-stable, said so); through-rides BYTE-EQUAL at 4 397 / 188 / 1 533 / 1 126 / 2 124 / 763 B (identity + rc totals the claim, said so both ways); crawls A 66 steps 55 GETs / B 63 steps **38 GETs = 55 − 17 exactly** (the locality arithmetic re-rode); pinned pair on the user COPY **16/16 EQUAL — ZERO DELTas — the fix era's ZERO-delta proof at its OWN door family** (v0.26.0's docs-era class re-rid: a splice that touched a DOOR would MOVE an answer): the fish faces ride md5-STABLE on BOTH binaries — `fish --limit 3` rc `0` 898 B `04882541` NEW == OLD, `fish-zone list` rc `0` 27 B `0aa7d02c` `{stated 0, zones []}` NEW == OLD — and the WHOLE craft family PUT (`Blacksmithing --limit 3` 1 627 B `51379894` BOTH · `--all --icons --limit 1` 4 167 B `290ebae5` BOTH · bare rc `2` 101 B BOTH · `Nope` rc `4` 104 B BOTH), the PIN half PUT (`pin list` `[]` 3 B BOTH — pinned set STILL EMPTY · `pin add 132` rc `4` 109 B BOTH · `recipes --pinned` rc `4` 104 B BOTH) + six base doors md5-equal BOTH (said so honestly: the driver's OWN caption still prints the older era's "craft DELTAS expected" words — driver-LABEL artifact class, the TALLY answers 16/16 EQUAL); user ORIGINAL verified UNCHANGED **44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL since v0.20.0** (the user touched NOTHING); clippy **0 errors / 922 PUT across the record** (the ONE-token move happened at `06178a7`, the record moves ZERO code — said so); `cargo build` rc 0 naming ZERO at THIS commit and at EVERY commit of the era (the ordering claim above); README front measured ON THE LANDED tree: 129 lines / 26 ladder rows / front names **v0.28.0** ONCE beside a ladder whose TOP row is `v0.28.0` (paragraph and table AGREE — ADR 0036's front half alive), **ZERO "user" words file-wide** (the VOICE law measured WHERE it ships); CI parse 65 step-lines + plant one PUT (68 raw); UI PARSE-OK 422 / 1 803 / 533 · 8 nameplates · 17 attrs · ranked tables 5; banner PUT `0.27.0` (a FIX era — v0.26.0's and v0.21.0's precedent kept); **remote at record time 87 ls-remote lines · 43 tags · ZERO moved** (`v0.27.0^{}` → `94e8993` PUT, `v0.26.0^{}` → `6b2ccab` PUT, older anchors PUT; the era's rename touched NO tag). **Ladder row owed HERE and measured: the v0.27.0 FOLD push's own run (#75 `46711972033`, 2026-12-01 18:12:11Z, 8 m 41 s, head `23007d4`) reads FAILURE — windows job dead AT `Check out the tree`, EVERY build step SKIPPED, mac/linux/test/quality SUCCESS on the SAME tree: TWO consecutive runner halves (#74 then #75) — and THIS era's chain+tag push re-measures the windows target on a tree that CARRIES the rename; the era records the answer EXACTLY as it lands (windows SUCCESS = the fix's witness, FAILURE again = the class grows and the census is re-read), NEVER chased, NEVER re-pushed-to-force-a-run** (ADR 0011's ladder, the fold's OWN push starts the run v0.29.0 measures). ZERO new code defects beyond the THREE the era fixed (each named above, each its OWN commit, the v0.27.0 census slip recorded NOT laundered). · **FOLDED post-tag on the PUSHED tree at `76e5722`** (the era's OWN chain+tag run MEASURED and THE FIX'S WITNESS ANSWERED, the fold WAITED until it CLOSED before pushing — the ordering rule, never push while a run flies): **#76 `46721822534` — SUCCESS**, 2026-12-01 **19:02:58Z**, **10 m 16 s**, head `76e5722` = this record = the tag's target (tag-obj `ac306ca7…` 13 733 B payload PUT through the remote's OWN `^{}` line, NEVER edited; ONE run id watched INPROGRESS→CLOSED, no silent sibling). **The windows target the class named TWICE now answers GREEN where the rename ships — measured from the run's OWN job records (`gh api` — the Actions page hides job conclusions, said so):** `build (x86_64-pc-windows-msvc, windows-2025)` = **SUCCESS** with its OWN step census **`Check out the tree` = success · `Install the Rust toolchain` = success · `Build (dev)` = success · `Build (release)` = success** (the `Install the Ubuntu dev libraries` step `skipped` on the windows target — the frame's OWN historical shape there, said so), and ALL FIVE jobs rode SUCCESS with **NO cancelled sibling** (honest contrast kept, the ladder's own arithmetic: THREE consecutive runner halves before this close — #73 macOS-cancelled, #74 windows-checkout-death + macOS cascade, #75 windows-checkout-death — then #76 ALL-FIVE-GREEN: the fix's answer is the FIRST all-green close in that span, and the class NAMED at #74/#75 is CLEARED, not argued); `test` (the fixture server + the WHOLE grown 65-step smoke block INCLUDING the FOUR fish steps) SUCCESS, `quality` SUCCESS, linux + macOS builds SUCCESS — the era's own code answer AND its docs fix both rode CI GREEN on the SAME pushed tree. **Post-tag witnesses on the PUSHED tree (FRESH ports 10231 mirror / 10232 map + recipes-less B crawl 10233 / 10234 pair vs the REBUILT v0.27.0 frame @ TAGGED `94e8993` — the SAME frame as the pre-tag pass, fresh processes/DBs; ZERO real-host; user file read read-ONLY via COPY with EXPLICIT `WGT_DB` — lesson kept CLEAN, ZERO slips):** mirror of the LANDED 65-step block **66 commands rc `0` ZERO NONZERO** (the FOUR fish steps green — the local mirror and the CI `test` job AGREE); access census **PUT 55 GETs** (detail 19 / icon-file 6 / tooltip 10 / live-search 3 / recipe-file 17 — a PAINT era CANNOT move the census, the tally IS the proof); map: FISH faces rc `0` (`fish`/`fish --limit 2` rc `0` 389 B md5 `3e3aa52f` `matching 1 / listed 1 / shown 1` + `zones 0-of-1` · `fish --icons` rc `0` 2 989 B `8fc519ce` REAL icon bytes at a THIRD door face · refusals rc `2` 145/57 B) rc totals **`0`×3 · `2`×2** beside CRAFT TEN PUT word-for-word `0`×12 · `2`×5 · `4`×2 and PIN FOUR PUT `0`×4 (the era's OWN 19-face family answers `0`×15 · `2`×7 · `4`×2 — the driver's caption prints its OLDER family name, driver-LABEL artifact class said so, the TALLY answers 19); said so BOTH ways and thrice-windowed: the map-window md5s `3e3aa52f`/`8fc519ce` differ from the PRE-tag window's `e0d350de`/`95c81598` AND from v0.27.0's OWN window (`897120db`/`2ab4534e`) because the fixture's per-record prices ride the window's seed — the RC totals + the ANSWER SHAPE are the cross-window claim, the raw md5 is NOT (while the user-file READS below DO ride md5-stable, said so both ways); through-rides BYTE-EQUAL at 4 399 / 188 / 1 543 / 1 129 / 2 127 / 764 B (identity + rc totals the claim — and said so honestly: these differ from the pre-tag window's 4 397 / 188 / 1 533 / 1 126 / 2 124 / 763 B by the SAME seed law, not by a door); crawls A 66 steps 55 GETs / B 63 steps **38 GETs = 55 − 17 exactly** (the locality arithmetic re-rode a THIRD time); pinned pair on the user COPY **16/16 EQUAL — ZERO DELTas — the fix era's ZERO-delta proof RE-RODE on the PUSHED tree**: the fish faces ride NEW == OLD on BOTH audit windows (`fish --limit 3` rc `0` 898 B `04882541` at 10224 AND at 10234, `fish-zone list` rc `0` 27 B `0aa7d02c` `{stated 0, zones []}` BOTH windows — user-file READS do not ride a seed, said so) and the WHOLE craft family PUT (`Blacksmithing --limit 3` 1 627 B `51379894` BOTH · `--all --icons --limit 1` 4 167 B `290ebae5` BOTH · bare rc `2` 101 B BOTH · `Nope` rc `4` 104 B BOTH) + the PIN half PUT (`pin list` `[]` 3 B BOTH — pinned set STILL EMPTY · `pin add 132` rc `4` 109 B BOTH · `recipes --pinned` rc `4` 104 B BOTH) + six base doors md5-equal BOTH (the driver's OWN tally caption prints the older era's "craft DELTAS expected" words — driver-LABEL artifact class, the TALLY answers 16/16 EQUAL); user ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL since v0.20.0 — the user touched NOTHING); clippy **0 errors / 922 PUT across the fold** (the era's OWN set — the ONE-token move happened at `06178a7`, the fold moves ZERO code, said so); `cargo build` rc 0 naming ZERO across the fold (incremental cache pruned, the hard-link line being the FS-artifact class NEVER a named warning). **Pushed-tree greps PUT ON THE REMOTE:** README **11 697 B / 129 lines md5 `0b5515d6`** — front `**v0.28.0` ONCE beside a ladder whose TOP row is `v0.28.0` (paragraph and table AGREE — ADR 0036's front half alive the SEVENTH time), 26 rows / longest 354 B, **ZERO "user" words file-wide MEASURED ON THE REMOTE** (the VOICE law verified WHERE it ships: the front names the two family SHAPES in the app's own words); CI parse **65 step-lines + plant one** PUT (68 raw `cargo run --` — ZERO step moved by the era, the smoke block rides the door that moved ZERO fact); UI PARSE-OK · 422 / 1 803 / 533 · 8 nameplates · 17 `data-tab=` PUT · DOM NEVER WITNESSED (launch-audit rule); banner PUT `0.27.0` (measured: `Cargo.toml` line 7 `version = "0.27.0"` + `strings -a` of the era binary reads `wow-goldtool 0.27.0;` — a FIX era never moves it, said so both ways); **remote at fold time 89 ls-remote lines · 44 tags · ZERO moved** (`v0.28.0^{}` → `76e5722` PUT on the record · `v0.27.0^{}` → `94e8993` PUT · `v0.26.0^{}` → `6b2ccab` PUT — the era's rename touched NO tag and moved NO payload: a PATH never moves the tag that names the record, and an environment failure NEVER launders a tag). **The fold's diff is docs ONLY — FOUR files** (CHANGELOG's fold block · DEVLOG's OWN FOLDED section · DEVELOPMENT's v0.28.0 line tail · ADR 0043's OWN FOLDED appendix): **README UNMOVED at the fold — said so HONESTLY: the CLEAN app-voice front stays the front, fold numbers belong to the RECORD homes, a fold sentence back in the front would re-fatten what the VOICE law keeps clean** (ADR 0041's cleanup law re-rid at the fold, v0.26.0's/v0.27.0's precedent kept); ZERO Rust, ZERO UI, ZERO ci.yml, ZERO schema, ZERO money line. The annotated tag `v0.28.0` stays PUT on `76e5722`, payload never edited; **the fold's OWN push starts the run v0.29.0 measures** (ADR 0011's ladder — never chased here).

## v0.27.0 — the PROFIT table answers a SECOND family: FISHING rows rank the RAW stack by the NET you GET, and zones are LOCAL facts (the DB and upstream NEVER state one — measured four ways — the app NEVER invents one)

The ask (the nineteenth): fishing beside the craft-profit tab — "find all fishes, with zones where to catch and
sell prices with auction house cut". CENSUS FIRST, and it moved the SHAPE of the ask: the naive hope ("the tooltip copies
name the waters") is FALSE on the user's file — ZERO items hold `Fishing:` anywhere, and ALL 21 `Raw *` items have
FETCHED tooltip copies, NONE of which states a zone (the fetched catfish copy printed whole says so); the raw_json is
the measured 28-key set (v0.9.6's word re-rode — no zone/source key); one upstream item PAGE probe (138 KB) has no
where-to-catch half for fish (`Dropped by`/`Contained in` name creatures/objects, not waters); and the dev door surface
re-measured STILL FOUR (`forever/zones|zone|areas` 404×3). ADR 0042's answer, honest: **the RAW stack is the DB's OWN
naming law** (`name_lc LIKE 'raw %'` — 21 rows)** UNION every id a `fish-zone` fact NAMES** (so a prefix-less `Mudfish`
JOINS by stated fact — and the app NEVER CLAIMS any row is "a fish": naming-law membership is the DB's, fished-ness is
the USER's local fact — the ask's "find all fishes" half answered as a LAW + a WIDENING, said so); **zones ride ADR
0035's meta-key class** (`fish_zone_<item_id>`, `fish-zone set/list/drop` — SET guarded by `has_row_of_id`, the twin of
`pin add`'s row-guard, measured refusal rc `4` 116 B; an orphan key is COUNTED by name `zone_orphan`; `set-item` was
the first guess and is MEASURED-REFUSED — `fish_zone is not editable (name, quality, …)`): the ABSENCE rides as named
counters + chip words, NEVER an invented fact; **the profit law rides UNMOVED**: sell = the stamped live twin (ADR
0017, ZERO fetches at the door), fee = `sell * 5 / 100` INTEGER floor (ADR 0039 byte-for-byte — probes answer 398c →
19c), profit = the NET with COST ZERO (fish are CAUGHT, not crafted — the cost cell answers the WORD "nothing —
caught, not crafted", money beside EVERY copper UNMOVED, ADR 0015: a laundered 0c is the frame's money-law lie); the
rank re-rides the SAME key LAW (profit DESC / id ASC) over the DIFFERENT row shape, said so honestly (the LAW re-rode,
this is NOT one shared loop). THE TAB grew its TENTH option `fishing` (argv ["fish","--icons"] — click ≡ cargo, ADR
0014); fish rows ride the SAME six columns (ZERO new column): the job cell = the ZONE chip, the name cell = the frame's
OWN `pipbtn data-id` opener (the delegated profit handler grew the search list's SAME routing line, `runCard_from_row`
UNMOVED — ONE item-card machinery, THIRD table re-rid); `btn-profit-pin` GUARDS before the machinery on a fish answer:
fish carry item ids NOT spell ids, a pinned-fish set would be a SECOND namespace exactly what ADR 0035 refuses — the
guard SAYS SO (silent zero refused). **The era ALSO adopted a VOICE law FORWARD (the twentieth ask):** the README front
reads as the APP speaks — feature-state first, ZERO ask narratives, ZERO "user" words (measured file-wide ZERO after),
the audit trail riding ONE pointer paragraph to its FOUR homes; the internal records keep the era narrative.
The era caught ONE of ITS OWN defects and fixed it FORWARD inside the era (the frame's v0.22.0 class): the fixture's
new `Raw Test Minnow` row had DIED in the fixture — the generated DETAIL name (`Fixture Detail 41`) OVERWROTE the list
name (v0.9.x's re-naming law re-rode: the two doors cannot hide each other), so `fish` answered rc `4` on the fixture
window; fixed at `483b33a` (the row's OWN detail half) + `7e0150a` (the block comment's tally promise corrected from the
era's first +3 guess to the MEASURED +4/55 arithmetic — detail/icon +1 each, tooltip +2 (the row's copy fetch AND its
price-stage live ask — ADR 0017 HOLDING on the new row), live-search + recipe-file halves PUT). ADR 0042 keeps the
decision, the TEN rejects with measures (built-in zone table = provenance-free claims refused / page-scrape refused
(measured: the page names no waters) / `set-item` refused by measure / new column vs the meta-key precedent / fish
JOINING `--all` launders WHICH-table / claiming RAW=fish / pinning fish = ADR 0035's refusal / `0c` money-launder /
fishing-skill ranking on a fact that does not exist / cooking join already answered) and the pointers:
[ADR 0042](./DECISIONS/0042-the-fishing-family-on-the-profit-table.md).

Added

- **THE DOORS** (`feat(db,cli) 26d1cce`, TWO Rust files, 433/2): `fish [--limit] [--offset] [--icons]` (no words — the
  stack is the WHOLE answer; words rc `2`; empty stack rc `4`) answering the RAW law UNION stated facts with live sell /
  INTEGER fee / NET, icons via the frame's OWN readers (ZERO requests — the bytes are the icon stage's copies), counters
  `matching/listed/shown/skipped.no_live_sell+zone_orphan/zones.stated+missing` (every state NAMED); `fish-zone set ID
  WORDS | list | drop ID` riding ADR 0035's meta keys + the PIN's OWN delete SQL + `has_row_of_id` row-guard; FishRow
  grew its OWN shape (zone Option + item_id) — said so honestly at the pair: the CRAFT family answers BYTE-FOR-BYTE
  (FishRow is a SIBLING, the null-triple echo class did NOT recur here).
- **THE TAB GROWS** (`feat(ui) 5d9671e`, THREE UI files 62/6): tenth select option `fishing` → `["fish","--icons"]`;
  `profit_row` FISH branch on the SAME six columns (zone chip / honest word, `pipbtn` item opener, WORD cost cell
  `nothing — caught, not crafted`, `.no-cost` ONE joined css line 520→521); the note branches by family and counts
  EVERY state (listed / no_live_sell / zones stated+missing / zone_orphan) with the measured absence words; the pin
  guard says so; census PUT word-for-word 8 nameplates · 17 attrs · `show_tab` 2/7/2 — the tab grew WITHIN its section.
- **FOUR smoke steps for the family** (`chore(ci) 8f0e6fc` → 65 step-lines + plant, 68 raw; corrections `483b33a`
  fixture half + `7e0150a` comment truth): `fish-zone set 25 Ghostlands_Test_Water` (FICTIONAL water — no real fish
  ever CLAIMED by a test), `fish --limit 3`, `fish --icons`, `fish-zone drop 25`; the fixture grew its OWN `Raw Test
  Minnow` row (id 41, count 5→6 BOTH pages — list pages stay TWO, list GETs PUT) with its OWN detail + tooltip halves
  (the detail name law RE-RID: the row keeps its name on BOTH doors — the era's own defect, caught at the audit, fixed
  FORWARD before the tag).
- **Banner `0.25.0 → 0.27.0`** (`chore eb34fc5`, lock SAME commit 2/2 — FEATURE era; the JUMP class re-rid honest:
  `v0.26.0` left the banner PUT (docs era, v0.21.0's precedent), so the banner never read 0.26.0 — measured:
  `strings -a` of THIS tree reads `wow-goldtool 0.27.0; data source: thewowdb.com`).

Measured (this era's own witnesses — fresh ports 10191–10194 PRE-fix (the fixture half caught HERE: map `fish` rc
`4`, a.sqlite census named the re-named row `Fixture Detail 41`), re-run FRESH ports 10201–10204 POST-fix: mirror
**66 commands rc `0`, ZERO NONZERO**, census **51 → 55 GETs** with the +4-IS-THE-WHOLE-MOVE locality proof (detail
+1 / icon-file +1 / tooltip +2 = the fixture row's OWN sampled quartet — its copy fetch AND its price-stage live ask,
ADR 0017 HOLDING on it; live-search PUT 3 / **recipe-file PUT 17** — the new verbs touch NEITHER); map: CRAFT faces
PUT word-for-word + **FIVE fish faces BORN** (`fish`/`--limit 2` rc `0` 389 B `edf022bf` `matching 1 / listed 1` ·
`fish --icons` rc `0` 2 989 B REAL icon bytes at a THIRD door face · `fish Minnow` rc `2` 145 B · `fish-zone` rc `2`
57 B), PIN FOUR PUT, through-rides BYTE-EQUAL 4 399/188/1 543/1 129/2 127/764 B (identity + rc totals the claim,
said so both ways), crawls A 66/55 B 63/**38 = 55 − 17 exactly**; pinned pair vs the REBUILT worktree @ TAGGED
`6b2ccab` (v0.26.0 record; its binary answers `unknown verb fish` rc `2` 46 B — the BEFORE witness NAMED): **14/16
EQUAL — the TWO fish faces BORN** (`fish --limit 3` NEW rc `0` 898 B `04882541`; `fish-zone list` NEW rc `0` 27 B
`0aa7d02c`) with the WHOLE craft family + PIN half + six base doors EQUAL byte-for-byte (`51379894`/`290ebae5`/101
B/104 B both sides — the fishing era moved NO shared door); user-COPY probes with EXPLICIT `WGT_DB` (invocation lesson
kept CLEAN, ZERO slips): `fish` answers `matching 21 / listed 20 / shown 20 / no_live_sell 1 / zone_orphan 0 / zones
0-of-21` ranked NET desc `379>171>156>138>125>119` (top `Raw Whitescale Salmon` 398c · 19c · NET 3s 79c — fee law
re-rode SAME numbers); `fish-zone set 6289 "Stranglethorn Vale"` → zones 1-of-21 + the row `2c · 0c · NET 2c`;
drop restores; orphan guard rc `4` 116 B; user ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566
381 543 858 680`, IDENTICAL since v0.20.0); UI parse/grep ONLY (`node --check` PARSE-OK, DOM NEVER WITNESSED):
index 405→413 · app.js 1 728→1 775 · css 520→521; README front measured NEUTRAL: ZERO "user" words file-wide (the
VOICE law re-rode at the front it ships); clippy **0 errors / 923 — SET MOVED 882 → 923, THE CLAIM OF AN ERA WHOSE
RUST GREW ~270 LINES** (honest contrast: v0.26.0 left it PUT at 882 — that era grew ZERO); **ladder row OWED HERE
and MEASURED WITH THE DEFECT NAMED: the v0.26.0 FOLD push's run `46693057949` — CI #73 — reads FAILURE, head
`61476f7`: the macOS build job came back CANCELLED with ZERO steps (never started — first cancelled job in the
repo's history, measured via `gh api` job records because the Actions page hides job conclusions), while test/quality
/CI/windows/linux rode SUCCESS on the fold tree — an ENVIRONMENT half on a README-only fold whose own tree gates
measured green (cargo build rc 0 naming ZERO, clippy 0/882 PUT); recorded honestly, NOT chased, NOT re-pushed**;
the era's OWN chain+tag run lands POST-TAG in the fold (ADR 0011), the fold's OWN push starts the run v0.28.0
measures; remote tags at record time **85 ls-remote lines · 43 tags · ZERO moved** (`v0.26.0^{}` → `6b2ccab` PUT
— #73's cancelled macOS half moved NOTHING in git, tags never moved, payloads never edited). ZERO NEW CODE DEFECTS
beyond the era's OWN fixture half (caught, fixed FORWARD inside the era, said so above). Chain: `26d1cce` feat(db,cli)
· `5d9671e` feat(ui) · `8f0e6fc` chore(ci) · `483b33a` fix(tests,ci) (the fixture half rides BOTH doors) · `7e0150a`
chore(ci) (comment truth to the measured census) · `eb34fc5` chore (banner) · this record + tag `v0.27.0`. · **FOLDED post-tag on the PUSHED tree at `94e8993`** (the era's OWN chain+tag run reads
**`46707187107` — CI #74 — FAILURE**, 2026-12-01 **17:47:11Z**, **15 m 3 s**, head `94e8993` = this record = the tag's
target (tag-obj `4f5620d7…` 7 739 B payload PUT, `^{}` → `94e8993`; ONE run id watched INPROGRESS→CLOSED); **the WHY,
from the run's OWN job records via `gh api`** (the Actions page hides job conclusions — said so): `test` (the fixture
server + the WHOLE grown smoke block, the FOUR fish steps INCLUDED) = **SUCCESS**, `quality` = SUCCESS, linux build =
SUCCESS — and the two halves that failed/moved are ENVIRONMENT, NAMED: the windows job died AT `Check out the tree`
(every build step SKIPPED — the tree was NEVER compiled there, ZERO build inputs touched), and the macOS job came back
CANCELLED with ZERO steps (never started — GitHub's OWN cascade after a sibling failure, on top of #73's earlier macOS
cancel: TWO consecutive runs with runner halves, the class measured not assumed); the pushed tree's OWN local gates
measured green (mirror **66 rc 0 ZERO NONZERO**, `cargo build` rc 0 naming ZERO, clippy **0 errors / 923 PUT** across
the fold — the era's OWN SET, the ~270-line MOVE happened at the code commits); recorded FORWARD honestly, NOT chased,
NOT re-pushed-to-force-a-run (the frame never forces CI; an era that NEEDS the windows/macOS halves re-measures at
THAT era). Post-tag witnesses on the PUSHED tree (FRESH ports 10211 mirror · 10212 map with recipes-less B crawl
10213 · 10214 pair vs the REBUILT worktree @ TAGGED `6b2ccab` (v0.26.0 frame, its build green naming ZERO, its binary
answers `unknown verb fish` rc `2` 46 B — the BEFORE witness NAMED); fresh processes/DBs; user file read read-ONLY
via COPY with EXPLICIT `WGT_DB` — invocation lesson kept CLEAN, ZERO slips): mirror of the LANDED 65-step block
**66 commands rc `0` ZERO NONZERO**, access census **55 GETs** with the era's OWN +4-arithmetic re-measured PUT
(detail 19 / icon-file 6 / tooltip 10 / live-search 3 PUT / recipe-file 17 PUT — the fixture row's sampled quartet,
the fishing verbs NOTHING); map: fish faces rc `0` (`fish` 393 B `897120db` — bytes ride the window's seed, the
SHAPE + rc totals are the claim, said so both ways: `matching 1 / listed 1 / shown 1` · `fish --icons` 2 993 B REAL
icon bytes · refusals rc `2` 145/57 B) beside the CRAFT faces PUT (`0`×12 · `2`×5 · `4`×2 over the era's OWN 19-face
family — driver caption class said so, the TALLY answers 19) + PIN FOUR rc `0`×4 PUT + through-rides BYTE-EQUAL
4 399 / 188 / 1 543 / 1 129 / 2 127 / 764 B; crawls A 66/55 / B 63/**38 = 55 − 17 exactly**; pinned pair on the
user COPY: **14/16 EQUAL — the TWO fish faces BORN each NAMED, md5-stable ACROSS windows** (`fish --limit 3`
NEW rc `0` 898 B `04882541` BOTH pre/post-tag vs frame rc `2` 46 B `unknown verb fish`; `fish-zone list` NEW
rc `0` 27 B `0aa7d02c` BOTH vs frame rc `2` 51 B) + the WHOLE craft family + PIN half + base doors BYTE-FOR-BYTE;
user ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL since v0.20.0 —
the user touched NOTHING). Pushed-tree greps PUT (README ON THE REMOTE): **11 128 B / 126 lines md5 `1624d36c`** —
front `**v0.27.0` ONCE beside a ladder top row `v0.27.0` (paragraph and table AGREE — ADR 0036's front half alive),
**25 rows / longest 354 B**, and **ZERO "user" words file-wide (the VOICE law measured WHERE it SHIPPED — the
GitHub front is the app's own voice, feature-state first)**; CI parse **65 step-lines + plant one** PUT (68 raw
`cargo run --`); UI grep `node --check` PARSE-OK · 413 / 1 775 / 521 · 8 nameplates · 17 `data-tab=` PUT · DOM
NEVER WITNESSED (the launch-audit rule); banner `0.27.0` (measured `strings -a` on BOTH binaries — era tree AND
the rebuilt v0.26.0 frame carries `0.25.0;`, the docs era's PUT word-for-word); **remote tags 86 ls-remote lines ·
43 tags · ZERO moved** (`v0.27.0^{}` → `94e8993` PUT — and #74/#73's runner halves moved NOTHING in git: tags
NEVER moved, payloads NEVER edited — an environment failure never launders a tag). The fold's diff is **docs ONLY —
FOUR files** (CHANGELOG · DEVLOG · DEVELOPMENT · ADR 0042's OWN appendix; **README UNMOVED at the fold — said so:
the CLEAN app-voice front stays the front, fold numbers ride the RECORD homes**): ZERO Rust, ZERO UI, ZERO ci.yml,
ZERO schema, ZERO money line. The annotated tag `v0.27.0` stays PUT on `94e8993`, payload never edited; **the fold's
OWN push starts the run v0.28.0 measures** (ADR 0011's ladder — never chased here).

## v0.26.0 — the README FRONT rides one short summary per version: the audit wall dies BY USER REQUEST, the detail keeps its four homes, and the v0.25.0 frame answers the SAME doors — a docs era's ZERO-delta proof

The user's eighteenth ask — "clean up the front of the github page … one short summary of change
per each version number … a total of 24" — taken EXACTLY: the README front is what every reader sees,
and it had outgrown being readable: the `Status:` chain paragraph (84 427 B over physical lines 8–91,
md5 `52fd0e56` before) plus the 41-row ladder table whose recent cells grew to 10–14 KB each (v0.25.0
row 10 372 B, v0.24.0 14 613 B — whole README 231 877 B / 211 lines) became a COMPACT front block +
a **24-row table, ONE short summary per release** (11 161 B / 129 lines, longest row 280 B, 24 DISTINCT
rows `v0.2.0` … `v0.25.0`). The user's "24" read honestly against the census: **25 majors minus the
`v0.1.0` scaffold = 24 releases that CHANGED behavior**; the 16 patch releases (`v0.5.1`–`v0.5.3`,
`v0.8.1`, `v0.9.1`–`v0.9.9`, `v0.10.1`, `v0.11.1`, `v0.12.1`) keep their names and their FULL records
in the CHANGELOG — the front POINTS there and never duplicates audit numbers. NOTHING is deleted from
the repo: every word of history still rides word-for-word in its FOUR homes (CHANGELOG.md · docs/DEVLOG.md
dated narrative · docs/DEVELOPMENT.md measurement ladder · docs/DECISIONS/ ADRs) — the chain commit's
diff is README.md ONLY (45/127, said so at the commit), ZERO tag moved, ZERO git object moved. The
front NAMES the CURRENT release (ADR 0036's front half KEPT: `**v0.26.0` in the paragraph beside a
table whose top row is `v0.25.0` — paragraph and table AGREE); its **"Before it:" chain half DIES BY
REQUEST** and ADR 0041 records WHICH half died and where its facts live (the DEVELOPMENT ladder keeps
the full chain word-for-word — docs eras grow THAT ladder at the record, the same breath rule). Rows
ride the eras' OWN CHANGELOG headings at POINTER level: no number lost, no number invented, no rewrite
from memory; the `done` column KEPT (the roadmap's honest word); `v0.26.0` gets PROSE in the front,
NOT a 25th row (double-naming one release is the refusal class). The era moves NOTHING that answers:
**ZERO code line, ZERO ci.yml line, ZERO schema, ZERO money rule, ZERO request** — `cargo build` rc `0`
naming ZERO, banner PUT at `0.25.0` (PATCH-class docs era, v0.21.0's precedent: docs eras never move it;
the frame's OWN witness: `strings -a` reads `wow-goldtool 0.25.0;` in BOTH the era binary and the REBUILT
frame @ TAGGED `9392fff`), clippy **0 errors / 882 PUT across the era** — the SET not moving IS the
ZERO-code claim. ADR 0041 keeps the decision, the EIGHT rejects with measures, and the pointers:
[ADR 0041](./DECISIONS/0041-the-readme-front-rides-one-short-summary-per-version-the-audit-wall-dies-by-user-request-and-the-detail-keeps-its-four-homes.md).

Changed

- **THE README FRONT** (`docs(readme) 40bba7a`, ONE file, 45 ins / 127 del): the 76 440 B chain paragraph
  replaced by the compact current-release block; the 41-row ladder table replaced by 24 short rows
  (one pointer sentence per behavior-changing release) + the patch/scaffold pointer line. ZERO other file
  in THIS commit (chain rule: ADR 0041 + the era's records land in the record commit, NEXT).

Measured (this era's own witnesses — fresh ports 10171 mirror / 10172 map with the recipes-less B crawl
on 10173 / 10174 pair vs a REBUILT worktree @ TAGGED `9392fff` (the v0.25.0 record — its tag's OWN target;
its build green naming ZERO, its binary's `USER_AGENT` still reads `0.25.0;` — the BEFORE frame for the
docs era's ZERO-delta proof); fresh processes/DBs; ZERO real-host; the user's file read read-ONLY via a
COPY with EXPLICIT `WGT_DB` — the INVOCATION lesson kept CLEAN, ZERO slips): filled at the record once
the audits land — expected and ONLY-possible shape: mirror **62 rc 0 ZERO NONZERO** with tallies PUT
**51 GETs / 17 recipe GETs** (a docs era CANNOT move the access census — and the tally IS the proof), map
**CRAFT FOURTEEN rc totals PUT `0`×9 · `2`×3 · `4`×2** + **PIN FOUR PUT** (the v0.25.0 era's OWN family
re-rode — every face identical), through-rides BYTE-EQUAL, and the pinned pair **14/14 EQUAL, ZERO DELTas**
— the era moved ZERO code line, so a DELTA would MEAN the splice touched a door; it did not (the diff is
README.md ONLY); crawl B **34 GETs = 51 − 17**; the user's ORIGINAL verified UNCHANGED (44 023 808 B +
mtime-ns `1 795 566 381 543 858 680`, IDENTICAL since v0.20.0 — the user touched NOTHING); **ladder row
OWED HERE and MEASURED: the v0.25.0 FOLD push's own run reads `46683313308` SUCCESS — CI #71**, 2026-12-01
15:47:25Z, **17 m 52 s**, head `448cd59` = that fold commit on `refs/heads/main`, ONE run id, NO CANCELLED
sibling (GitHub's OWN Actions page; per-job closes need the `actions:read` scope the token lacks — said so);
the era's OWN chain+tag run lands POST-TAG in the fold (ADR 0011, never chased here) and the fold's OWN
push starts the run the NEXT era measures; remote tags at record time **83 ls-remote lines · 41 tags · ZERO
moved** (`v0.25.0^{}` → `9392fff` PUT — the fold push moved `main` ONLY; the fold's push then rode, measured
CLOSED above; older anchors PUT). ZERO new code DEFECTS (the era moved ZERO code — the audits' claim is the
IDENTITY itself). Chain: `40bba7a` docs(readme) (the front) · this record + tag `v0.26.0`. · **FOLDED post-tag on the PUSHED tree at `6b2ccab`** (the era's OWN chain+tag run reads
**`46689185527` SUCCESS** — CI **#72**, 2026-12-01 **16:16:35Z**, **11 m 34 s** — ONE run id watched INPROGRESS→CLOSED
on the SAME id (no CANCELLED sibling), head `6b2ccab` = this record = the tag's target (verified through the remote's OWN
`^{}` line: tag-obj `731714919c…` 4 296 B payload → `6b2ccab`, payload NEVER edited); **the fold WAITED until the run
CLOSED before pushing** — the ordering rule, never push while one flies; the fold's OWN push starts the run v0.27.0
measures, never chased here). Post-tag witnesses on the PUSHED tree (FRESH ports 10181 mirror · 10182 map with the
recipes-less B crawl 10183 · 10184 pair vs a REBUILT worktree @ TAGGED `9392fff` (v0.25.0 frame, its OWN build green
naming ZERO); fresh processes/DBs; ZERO real-host; the user's file read read-ONLY via a COPY with EXPLICIT `WGT_DB` —
the INVOCATION lesson kept CLEAN, ZERO slips this era): mirror of the LANDED 61-step block **62 commands rc `0`, ZERO
NONZERO**, fixture tallies PUT **51 GETs / 17 `/data/` recipe-file GETs ZERO ADDED**, category census PUT 18/5/8/3/17
total PUT; map **CRAFT FOURTEEN rc totals PUT `0`×9 · `2`×3 · `4`×2 WORD-FOR-WORD** from the v0.25.0 era (every face
PUT: `--all` 240 B `ecdd7ec0` · `--all --icons` BYTE-EQUAL at 240 B · `--icons` 247 B `2900bbcf` · conflict rc `2` 112
B · bare rc `2` 101 B · `--bogus` 49 B — the driver's OWN label prints the old family caption — driver-artifact class
said so, the TALLY answers 14) + **PIN FOUR rc `0`×4 PUT** + through-rides BYTE-EQUAL at 4 399 / 188 / 1 543 / 1 129 /
2 127 / 764 B (bytes ride each window's OWN seed — the IDENTITY and the rc totals are the claim, said so both ways);
crawl B born WITHOUT the recipes stage: **34 GETs = 51 − 17 exactly** (the locality arithmetic — UNMOVED by a docs era,
visible again); pinned pair on the user COPY vs the TAGGED v0.25.0 frame: **14/14 EQUAL — ZERO DELTas** (BOTH binaries
answer the SAME md5s — `Blacksmithing --limit 3` 1 627 B `51379894` BOTH, `--all --icons --limit 1` 4 167 B `290ebae5`
BOTH, bare rc `2` 101 B BOTH, `Nope` rc `4` 104 B BOTH — the docs era's ZERO-delta proof AT the era's OWN door family,
the v0.21.0 class re-rode: a DELTA would MEAN the splice touched a door, it did not, the diff is README.md ONLY); user
ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL since v0.20.0 — the user
touched NOTHING). Pushed-tree greps PUT: README 11 161 B / 129 lines md5 `d0d933ff` — front `**v0.26.0` ONCE beside a
ladder whose top row is `v0.25.0` (paragraph and table AGREE), **24 rows / 24 DISTINCT versions / longest 280 B** — the
CLEAN front measured ON the remote; CI parse **61 step-lines + plant one** PUT (64 raw `cargo run --` file-wide — ZERO
ci.yml line touched by the era); UI grep `node --check` PARSE-OK · 405 / 1 728 / 520 · 8 nameplates · 17 `data-tab=`
PUT — the DOM NEVER WITNESSED (the launch-audit rule); banner PUT `0.25.0` (docs era, v0.21.0's precedent kept); clippy
**0 errors / 882 PUT** across the fold — the SET not moving IS the era's and the fold's ZERO-code claim (honest contrast
kept: v0.25.0 MOVED it 870 → 882 with ~85 grown Rust lines; this era grew ZERO); **remote tags 84 ls-remote lines · 42
tags · ZERO moved** (`v0.26.0^{}` → `6b2ccab` PUT on the record · `v0.25.0^{}` → `9392fff` · `v0.24.0^{}` → `57df232` ·
older anchors PUT — the fold push moved `main` ONLY). The fold's diff is **docs ONLY — FOUR files** (CHANGELOG, DEVLOG,
DEVELOPMENT, ADR 0041's OWN appendix; **README UNMOVED at the fold — said so: the CLEAN front keeps its shape, fold
numbers belong to the RECORD docs, a fold sentence in the front would re-fatten the very thing the ask cleaned**):
ZERO Rust, ZERO UI, ZERO ci.yml, ZERO schema, ZERO money line (`cargo build` rc 0 naming ZERO). The annotated
tag `v0.26.0` stays PUT on `6b2ccab`, payload never edited.

## v0.25.0 — the PROFIT feature ships its THREE DEFERRED items: `--all` ranks across the EIGHT jobs through the SAME filter law, `--icons` READS the DB's OWN icon bytes (ZERO GETs added), and the profit tab PINS its shown rows through the ONE generalized pin machinery

The user's seventeenth ask — "go ahead", taken as the era's OWN forward words: ADR 0037 DEFERRED and SAID SO cross-job
ranking, `--icons` on profit rows and pinning profitable rows from this tab; ADR 0039 kept the fee class open FORWARD.
The era SHIPS all THREE as ONE feature grown WITHIN its own section (ZERO new nameplate, the frame census PUT word-for-word:
8 nameplates · 17 attrs): `craft-profit (NAME | --all) [--limit N] [--offset N] [--icons]` — `--all` makes the WHERE half
EMPTY through the SAME `recipes_where`/`recipes_count` helpers (ADR 0035's ONE rule — the door's filter rider), and ADR 0037's
REFUSE of an "any job" table was a MEASURE ("mixing EIGHT answers a different question") which this era ANSWERS ONCE honestly:
the cross-job rank rides and EVERY row carries its OWN job chip, the answer echoes `job: null` beside the whole-table count;
a job word AND `--all` together answer rc `2` (EITHER/OR/NEVER-BOTH — two filters laundering one answer is ADR 0014's refusal
class, the conflict measured at 112 B, and it stays a SCRATCH map half — never a green CI step, ADR 0011); `--icons` REUSES
the frame's OWN bare flag + the `recipes_rows` `with_icons` half and fills ProfitRow's THREE new optional icon fields through
the SAME readers the recipes door's cooked cell rides (`icon_b64_of`/`icon_at_of`/`icon_missing_at_of`) — ICON BYTES ARE READ,
NEVER FETCHED at the door (ADR 0017/0012's locality proof re-re-re-confirmed: the mirror of the GROWN 61-step block keeps the
fixture tallies PUT at **51 GETs / 17 recipe GETs, ZERO ADDED**); the THREE icon states ride the stamps (ADR 0006's class —
bytes vs checked-gone vs never-fetched, the frame's OWN `recipe_icon` helper paints the `◇` words; census: TODAY all 333
profitable crafted rows carry bytes, so the EMPTY states stay a LAW not a legend, honest when they trip). The profit tab
grows its OWN `btn-profit-pin` — pinRecipes was GENERALIZED ONCE into `pinRows(rows, note)` + a thin wrapper (handlers PUT):
ONE writer machinery for the DB's ONE `pin_recipe_` set from TWO tabs (ADR 0035's namespace kept — profit rows ARE recipe
rows; a per-tab copy writing the same set is what that ADR refuses). ADR 0040 keeps the decision, the door probes and the
EIGHT rejected alternatives with measures: [ADR 0040](./DECISIONS/0040-the-profit-feature-ships-its-three-deferred-items-all-names-the-whole-table-through-one-filter-law-icons-read-the-dbs-own-bytes-and-the-pin-machinery-is-generalized-once.md).

Added

- **THE DOOR'S TWO NEW FACES** (`feat(db,cli) 23d1659`, TWO Rust files, 81 ins / 30 del): `--all` (bare-flag whitelist grown
  + the parser gate: `--all` EMPTYs the WHERE half through the ONE helpers chain; `job` echoes `null` for the whole-table
  answer) + `--icons` riding the `recipes_rows` `with_icons` half — ONE `with_icons` machinery for THREE doors (search hits
  / recipes / profit rows, ADR 0014's one-code-path kept); ProfitRow grows THREE optional icon fields (`crafted_icon_b64`/
  `crafted_icon_at`/`crafted_icon_missing_at` — read through the SAME readers the recipes door's cooked cell rides, ZERO
  requests); the EITHER/OR conflict answers rc `2` naming its OWN words (112 B measured); bare usage GREW its words 70 B →
  101 B (said so); HONEST shape echo: the THREE icon fields ride as NULLs on EVERY rc-`0` craft answer even WITHOUT `--icons`
  (user-copy `craft-profit Blacksmithing --limit 3` 1 393 B → 1 627 B, counters BYTE-STABLE `profitable 44` BOTH — the fee law
  UNMOVED, the shape grew — said so at the pair, never assumed).
- **THE TAB GROWS WITHIN ITS SECTION** (`feat(ui) 828ae8d`, THREE UI files 43/12): the select's NINTH option `all jobs (ranked
  across the EIGHT)` (value `ALL` mapped to the door's bare `--all`, ONE argv shape click ≡ cargo line, ADR 0014) — the guard
  note GREW to NAME the option (the v0.22.0 REFUSAL words replaced honestly: the refusal's MEASURE survives as the option's
  words, every row names its OWN job); the tab ASKS `--icons` on EVERY profit read (the cooked cell grows the crafted item's
  OWN bytes through the frame's OWN `recipe_icon` — SIX call sites, ZERO new machinery, ZERO new size rule — `.listicon` 24 px
  PUT); `btn-profit-pin` pins the SHOWN profit rows through `pinRows(profit_shown, profit-note)` — pinRecipes' body was
  GENERALIZED ONCE into `pinRows(rows, note)` + a thin wrapper (the btn-recipes-pin handler UNMOVED: `pinRecipes()` calls
  `pinRows(recipes_shown, recipes-note)`): ONE writer, the DB's ONE `pin_recipe_` set, the `pin add` row-guard UNMOVED (ADR 0035's
  refusal class kept: a per-tab COPY writing the same set would make "pinned" mean two things); ZERO new nameplate, ZERO new
  `data-tab=` attr (census PUT 8 nameplates · 17 attrs — the profit tab grew WITHIN its own section, ADR 0034's frame UNMOVED,
  `show_tab` 2/7/2 word-for-word).
- **TWO smoke steps for the NEW faces** (`chore(ci) 0129d73`, **59 → 61 step-lines + plant one**, 64 raw file-wide): `craft-profit
  --all --limit 3` + `craft-profit Blacksmithing --icons --limit 3` — BOTH LOCAL, ZERO requests (icon bytes are the DB's OWN
  copies the icon stage wrote once-EVER — `--icons` READS them; if a flag ever FETCHED, the fixture tally WOULD move and the
  tally IS the proof — PUT at 51 GETs / 17 recipe GETs re-confirmed across the GROWN block); profit CONTENT (icons and all)
  rides the window's seed — CI asserts rc + shape NEVER a number (ADR 0011 kept); the rc-`2` conflict half stays a SCRATCH map
  measure, NEVER a green step (ADR 0011's words beside the block).
- **Banner `0.24.0 → 0.25.0`** (`chore 62717d8`, `Cargo.lock`'s OWN line SAME commit 2/2 — a FEATURE era moves it: THREE
  user-facing faces ship; measured consequence: `USER_AGENT` `strings -a` reads `wow-goldtool 0.25.0; data source: thewowdb.com`
  (the v0.24.0 tree carried `0.24.0;`), ZERO requests touched by the era).

Measured (this era's own witnesses — fresh ports 10151 mirror / 10152 map with the recipes-less B crawl on 10153 / 10154 pair
vs a REBUILT worktree @ TAGGED `57df232` (v0.24.0 frame, its OWN build green naming ZERO; its binary answers `unknown flag
--all` rc `2` at 47 B — the door's BEFORE witness, NAMED), user probes on FRESH COPIES with EXPLICIT `WGT_DB` — the INVOCATION
lesson kept CLEAN this era (ZERO slips recorded), fresh processes/DBs, ZERO real-host, the user's ORIGINAL verified UNCHANGED
44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL to the v0.20.0–v0.24.0 windows): mirror of the LANDED 61-step
block **62 commands rc `0`, ZERO NONZERO** (pin steps 39 / 10 / 13 066 / 6 / 6 B ride the window, the FOUR craft steps rc `0`
WITH the grown shapes, ZERO access-log bytes across the LOCAL windows, fixture tallies PUT at **51 GETs / 17 `/data/` recipe-file
GETs ZERO ADDED** — the `--icons` step spent ZERO GETs, the locality proof for the icon face; category census PUT 18/5/8/3/17,
total PUT); map, the era's OWN CRAFT family GROWN to FOURTEEN (the v0.24.0 TEN + the FOUR new faces — the driver's OWN label
prints the family name, the TALLY answers 14): **rc totals `0`×9 · `2`×3 · `4`×2** — `craft-profit --all` rc `0` 240 B md5
`ecdd7ec0` answering `matching 12 / profitable 0` over the FIXTURE's WHOLE 12-row table (cross-job filter honest on the fixture
too — the whole-table count answers the table's OWN census), `--all --icons --limit 2` BYTE-EQUAL to `--all` at 240 B (rows EMPTY
this window — icons move bytes ONLY inside rows, said so), `Enchanting --icons` 247 B (rows [] — the no-crafted skip unchanged),
conflict rc `2` at 112 B naming the EITHER/OR words, bare rc `2` GREW to 101 B (usage words — said so), `--bogus` rc `2` 49 B
PUT; PIN FOUR all rc `0` PUT (fixture `pin list` 6 B md5 `2e208c00` · `pin add 132` 35 B md5 `b3c7085c` this window · `recipes
--pinned` 1 249 B md5 `9869cba0` this window · `pin drop 132` 6 B `2e208c00`); through-rides BYTE-EQUAL at 4 399 / 188 / 1 543 /
1 129 / 2 127 / 764 B (bytes ride each window's OWN seed — the IDENTITY and the rc totals are the claim, said so both ways);
crawl B born WITHOUT the recipes stage: 57 steps 34 GETs — 51 − 34 = 17 = the recipe files EXACTLY (the locality arithmetic
visible again); pinned pair on the user COPY vs the TAGGED v0.24.0 frame: **11/14 EQUAL — the THREE DELTas EXACTLY at the faces
this era grew**: (1) `craft-profit Blacksmithing --limit 3` NEW rc `0` 1 627 B md5 `51379894` vs OLD rc `0` 1 393 B md5
`05a20c48` — counters BYTE-STABLE (`profitable 44 / shown 3` BOTH — the fee law UNMOVED) and the answer grew by the THREE NULL
icon fields per row (the honest shape echo, Option fields serialize null, said so); (2) bare `craft-profit` rc `2` err 71 B →
101 B (the usage message GREW its OWN words); (3) `craft-profit --all --icons --limit 1` NEW rc `0` 4 167 B md5 `290ebae5`
answering `job null / matching 1 240 / profitable 333 / shown 1` — the ONE row carries 3 460 chars of the crafted item's OWN
icon b64 (REAL bytes read from the DB's OWN copies, ZERO fetched) vs OLD rc `2` 47 B `unknown flag --all` — the face BORN
this era, its BEFORE/AFTER on REAL data named; PUT beside them: `craft-profit Nope` rc `4` 103 B BOTH · the whole PIN half
EQUAL (`pin list` `[]` 3 B BOTH — pinned set STILL EMPTY · `pin add 132` rc `4` 109 B BOTH — spell 132 NOT in the user's recipe
table, the row-guard refusal honest BOTH binaries, said so · `recipes --pinned` rc `4` 104 B BOTH) · six base doors md5-equal
BOTH; UI witnesses parse/grep ONLY (`node --check` PARSE-OK, DOM NEVER WITNESSED): index.html 397 → 405 (option + button + the
section comment grown WITH the DOM truth — ADR 0036's class), app.js 1 706 → 1 728, app.css 519 → 520 (ONE JOINED running line);
`btn-profit-pin` 2/1/1 · `profit_shown` 0/4 · `pinRows` 1/5 · `all jobs` 2/2; clippy **0 errors / 882 — the SET MOVED 870 → 882
and THAT IS the claim of an era whose Rust GREW ~85 lines** (said so; ZERO new ERROR); **LADDER row OWED HERE and MEASURED: the
v0.24.0 FOLD push's own run reads `46668169204` SUCCESS — CI #69**, 2026-12-01 14:30:27Z, **11 m 24 s**, head `5b44c9c` = that
fold commit on `refs/heads/main`, ONE run id, NO CANCELLED sibling (GitHub's OWN Actions page; per-job closes need the `actions:read`
scope the token lacks — said so); the era's OWN chain+tag run lands POST-TAG in the fold (ADR 0011's ladder, never chased here)
and the fold's OWN push starts the run the NEXT era measures; remote tags at record time **80 ls-remote lines · 40 tags · ZERO
moved** (`v0.24.0^{}` → `57df232` PUT — the fold push moved `main` ONLY · older anchors PUT); ZERO new code DEFECTS found by the
audits — the DELTas are the era's OWN door faces, each NAMED against the frame (the contrast named rather than faked). Chain:
`23d1659` feat(db,cli) (the faces) · `828ae8d` feat(ui) (the tab) · `0129d73` chore(ci) (the steps) · `62717d8` chore (banner) ·
this record + tag `v0.25.0`. · **FOLDED post-tag on the PUSHED tree at `9392fff`** (the era's OWN chain+tag run reads
**`46677711814` SUCCESS** — CI **#70**, 2026-12-01 **15:19:32Z**, **17 m 10 s** — ONE run id, watched INPROGRESS→CLOSED
on the SAME id (no CANCELLED sibling), head `9392fff` = this record = the tag's target (verified through the remote's OWN
`^{}` line: tag-obj `44d2e77d…` 6 655 B payload → `9392fff`, payload NEVER edited); the run measured LONGER than the
era-next windows (17 m — the era's grown Rust, a cold CI build pays it, the number rides as MEASURED, not compared);
**the fold WAITED until the run CLOSED before pushing** — the ordering rule, never push while one flies). Post-tag witnesses
on the PUSHED tree (FRESH ports 10161 mirror · 10162 map with recipes-less B crawl 10163 · 10164 pair vs a REBUILT worktree
@ TAGGED `57df232` (v0.24.0 frame, its OWN build green naming ZERO); fresh processes/DBs; ZERO real-host; the user's file
read read-only via COPIES with EXPLICIT `WGT_DB` — the INVOCATION lesson kept CLEAN, ZERO slips this era): mirror of the
LANDED 61-step block **62 commands rc `0`, ZERO NONZERO** (the FOUR craft steps rc `0` WITH the grown shapes, pin steps rc
`0`, ZERO access-log bytes across the LOCAL windows, fixture tallies PUT at **51 GETs / 17 `/data/` recipe-file GETs ZERO
ADDED** — the `--icons` face spent NOTHING, the tally IS the locality proof; category census PUT 18/5/8/3/17 total PUT);
map **CRAFT FOURTEEN rc totals PUT `0`×9 · `2`×3 · `4`×2** (the era's OWN family: v0.24.0's TEN + FOUR new faces — `--all`
rc `0` 240 B `ecdd7ec0` `matching 12` over the FIXTURE's whole table, cross-job honest on the fixture · `--all --icons`
BYTE-EQUAL at 240 B — rows EMPTY, icons move bytes ONLY inside rows, said so · `Enchanting --icons` 247 B · conflict rc
`2` 112 B · bare rc `2` 101 B GREW usage said so) + **PIN FOUR rc `0`×4 PUT** + through-rides BYTE-EQUAL at 4 399 / 188 /
1 543 / 1 129 / 2 127 / 764 B (bytes ride each window's OWN seed — the IDENTITY and the rc totals are the claim, said
so both ways); crawl B born WITHOUT the recipes stage: **34 GETs = 51 − 17 exactly** (the locality arithmetic visible);
pinned pair on the user COPY: **11/14 EQUAL — the THREE DELTas EXACTLY at the faces this era grew** (`Blacksmithing --limit
3` NEW rc `0` 1 627 B md5 `51379894` vs frame rc `0` 1 393 B md5 `05a20c48` — counters BYTE-STABLE `profitable 44` BOTH,
the fee law UNMOVED, the THREE NULL icon fields grew the shape (the honest shape echo, Option fields serialize null — said
so at the pair, never assumed); bare rc `2` err 71 → 101 B usage-message growth said so; `--all --icons --limit 1` NEW rc
`0` 4 167 B md5 `290ebae5` `job null / matching 1 240 / profitable 333 / shown 1` — 3 460 chars of REAL icon bytes READ
(ZERO fetched) vs frame rc `2` 47 B `unknown flag --all` — the face BORN this era, BEFORE/AFTER on REAL data named not
faked) + the WHOLE PIN half PUT on the copy (`pin list` `[]` 3 B BOTH — pinned set STILL EMPTY · `pin add 132` rc `4` 109
B BOTH — spell 132 NOT in the user's recipe table, the guard refusal honest BOTH binaries, said so · `recipes --pinned`
rc `4` 104 B BOTH) + six base doors md5-equal BOTH, ORIGINAL verified UNCHANGED (size 44 023 808 B + mtime-ns `1 795 566
381 543 858 680`, IDENTICAL to the v0.20.0–v0.24.0 windows — the user touched NOTHING since, a fact from the measurement).
Pushed-tree greps PUT: README line 8 = 76 440 B md5 `07754a20`, front `**v0.25.0` beside a ladder whose top row carries
`v0.25.0` — the paragraph and its table AGREE (ADR 0036's class kept closed the SIXTH time; paragraph counts grown v0.25.0
`1` + the demoted chain v0.24.0 `4` / v0.23.0 `4` / v0.22.0 `6` / v0.21.0 `2` / v0.20.0 `9` / v0.19.0 `5`, older chain
VERBATIM); CI parse **61 step-lines + plant one** PUT (64 raw `cargo run --` file-wide — ZERO ci.yml line moved by the
fold); UI grep `node --check` PARSE-OK · 8 nameplate buttons · 17 `data-tab=` attrs · index 405 / app.js 1 728 / app.css
520 · `btn-profit-pin` 2/1/1 · `profit_shown` 0/4 · `all jobs` 2/2 · `show_tab` 2/7/2 PUT word-for-word — the DOM NEVER
WITNESSED (the launch-audit rule); clippy **0 errors / 882 PUT** across the docs fold — the SET not moving IS the fold's
ZERO-code claim (the era's own MOVE 870 → 882 happened at the code commits, said so); **remote tags 82 ls-remote lines ·
41 tags · ZERO moved** (`v0.25.0^{}` → `9392fff` = the tag's target · `v0.24.0^{}` → `57df232` · `v0.23.0^{}` → `ab3f042`
· older anchors PUT). The fold's diff is **docs ONLY** — FIVE files (CHANGELOG, README, DEVLOG, DEVELOPMENT, ADR 0040's
OWN appendix): ZERO Rust, ZERO UI, ZERO ci.yml, ZERO schema, ZERO SQL const, ZERO money line (`cargo build` rc `0` naming
ZERO — the hard-link line being the FS-artifact class). The annotated tag `v0.25.0` stays PUT on `9392fff`, payload never
edited; **the fold's OWN push starts the run the NEXT era measures** (ADR 0011's ladder — the row v0.26.0 will read) —
never chased here.

## v0.24.0 — THE PROFIT TABLE honors the AH's 5% selling CUT: fee is INTEGER copper, profit answers the NET you actually GET, and the cut rides its OWN column fed by the door

The user's sixteenth ask (verbatim, typos kept): "make sure in the profit we also honor the 5% auction house
cut. Otherwise the profit figure will not be reflective of real sales conditions. Make a new column showing
how much money the 5% auction house cut is for each entry". Read as the app's OWN math question: the gold a
sale ACTUALLY yields is `sell − fee − cost` with the game's 5% cut on the buyout — and the frame's money law
means the fee is INTEGER copper (`fee = sell * 5 / 100`, division truncates = floor, floats NEVER ride money:
measured on Sageblade's OWN sell, `10 006 500 * 0.95` in f64 lands at 9 506 174.999… — a naive cast would
ANSWER one copper SHORT of the integer law's 9 506 175). The ask's OWN cut moves WITH the fee (materials cost
LESS than what you ACTUALLY GET), and the 5% is NEVER silent: rows that look profitable RAW but die by the
cut ride the NEW seventh `skipped` counter `fee_killed`, and the sets stay a PARTITION (`profitable + fee_killed
+ equal + losing + the THREE skip halves = matching` — measured probe on the user's OWN byte-COPY: Blacksmithing
44 + 8 + 1 + 122 + 36 + 0 + 4 + 35 = 250 = matching; the v0.22.0 RAW census said 52 profitable and **52 − 8 = 44**
is the cut's work, visible not assumed). ADR 0039 keeps the decision, the census (raw 356 → NET **333** profitable
today, 23 rows KILLED by the cut — the thin-margin jobs eat it: LW 92→88 · Tailoring 71→67 · Engineering 55→53 ·
BS 52→44 · Cooking 42→40 · Alchemy 35→32 · FA 7→7 · Ench 2→2; the ±1c rounding class sits on 515 of the 877
computable rows, 207 of them raw-profitable, NAMED not hidden — the answer rides floor, the optimistic edge,
said so beside the number it ships) and the TEN rejected alternatives with measures: [ADR 0039](./DECISIONS/0039-the-profit-table-honors-the-ah-5-percent-selling-cut-fee-is-integer-copper-floor-net-profit-is-listed-and-the-cut-kills-ride-a-named-counter.md).

Added

- **THE FEE in the profit math** (`feat(db,cli) 622f942`, TWO Rust files, 45 ins / 4 del): `ProfitRow` gains
  `fee_copper` + `fee_money` (the DB's ONE formatter — money beside its OWN copper), `profit_*` now answers
  NET (`sell − fee − cost`), `ProfitTally` gains the seventh `skipped` key `fee_killed` (rows RAW-alive but
  cut-dead — counted, named, NEVER listed: their net does not make gold); ZERO schema line (the fee is a
  COMPUTED function of the stamped twin — ADR 0037's stored-nothing law re-rode: a stored fee would rot the
  moment the twin refreshes), ZERO DB column, ZERO new request (the door stays LOCAL — the fee rides the twin
  ADR 0017 fetched ONCE EVER, arithmetic costs the crawler NOTHING), ZERO new flag (the fee is the game's LAW
  not a knob — a `--no-fee` half REJECTED and SAID SO, the ask named honoring it; the RAW sell STILL rides
  visibly so the shell can recompute the cut's effect at ZERO cost).
- **THE FEE COLUMN on the tab** (`feat(ui) c6bf1e5`, THREE UI files, 18 ins / 8 del): the profit table's SIXTH
  column `th.col-fee` = `AH cut (5%)` BETWEEN the sell and the cost (the math reads left to right: sell · cut
  · materials · profit), the `profit_row` painter rides the door's OWN `fee_copper`/`fee_money` through the
  frame's OWN `money_cell` (money in the cell, exact copper in the hover — the ask's "how much money the cut
  is for EACH entry" answered by DATA, the painter NEVER re-derives — ADR 0014's one code path), the profit
  HEADER grew its OWN words `profit (live, after cut)` beside the `fee_killed` clause in the note (the table
  never SHOWS net under a raw header or the reverse — header and math move in ONE commit); `col-fee` JOINS the
  ONE header rule (app.css ONE line moved IN PLACE, 519 PUT — ADR 0031's ONE place kept for a sixth column).

Changed

- **Banner `0.23.0 → 0.24.0`** (`chore 7ef9163`, `Cargo.lock`'s OWN line SAME commit — a FEATURE era moves it:
  the profit TABULATION changed; measured `USER_AGENT` consequence: `strings -a` reads `wow-goldtool 0.24.0;
  data source: thewowdb.com`, ZERO requests touched by the era).

Measured (this era's own witnesses — fresh ports 10111 mirror / 10112 map DEAD 10113 / 10114 pair DEAD 10115
vs a REBUILT worktree @ TAGGED `ab3f042` (v0.23.0, banner `0.23.0`, its OWN build green naming ZERO) + a
fresh user-COPY probe with an EXPLICIT `WGT_DB` (the v0.23.0 era's INVOCATION lesson kept — and honestly
recorded AGAIN: the BEFORE-frame rebuild probe ran `craft-profit Blacksmithing --limit 3` WITHOUT the override
during the worktree build-check and OPENED the ORIGINAL; harm measured ZERO — the door is all-SELECT — and
the file verified UNCHANGED right there, 44 023 808 B + mtime-ns `1 795 566 381 543 858 680`): mirror of the
LANDED 59-step block **60 rc 0 ZERO NONZERO** (the TWO craft steps rc `0`, tallies PUT **51 GETs / 17 recipe
GETs ZERO ADDED** — the fee is arithmetic over the stamped twin, ADR 0017's pull count UNMOVED; category
census PUT with the rebuilt driver's classifier 9/2 artifact said so again); exit map **rc totals PUT at
77 doors `0`×47 · `2`×11 · `4`×19** — CRAFT TEN PUT `0`×6 · `2`×2 · `4`×2 — with the ANSWER SHAPE grown
where the fee rides: fixture `Blacksmithing --limit 3` 233 B `ffa20ef0` → **250 B md5 `96ba9925`** (the
`fee_killed` key + the row fields), `Enchanting` → 247 B `2900bbcf`, `First Aid` UNQUOTED → 246 B `a80e9b60`
(join proof STILL byte-identical semantics: `matching 1` rides, only the shape moved), `--limit 0`/`-1`
byte-IDENTICAL at 250 B in this empty-ranked window (bounds STILL launder NOTHING), `--pinned` through-ride
BYTE-EQUAL `96ba9925` (no pinned semantics on this door — still true with the fee), bare rc `2` at 70 B,
`Nope` rc `4` at 103 B PUT (a job word launders NOTHING even with the fee); PIN family PUT (26 = `0`×16 ·
`2`×4 · `4`×6, the driver caption 24/75 artifact said so), base 41 PUT at `0`×25 · `2`×5 · `4`×11; through-
rides BYTE-EQUAL at 4 392 / 188 / 1 533 / 1 103 / 2 119 / 763 B (this window's OWN seed, identity + rc
totals the claim); pinned pair vs the TAGGED v0.23.0 frame: **29/29 base BYTE-IDENTICAL + PINPAIR 6/7
EQUAL — the ONE DELTA EXACTLY where the fee grew the answer**: `craft-profit Blacksmithing --limit 3` pinned
233 B md5 `ffa20ef0` → new 250 B md5 `96ba9925` (the shape growth, the ONLY moved byte-pair among the
PINPAIR asks) while bare rc `2` BOTH and `Nope` rc `4` BOTH (refusals moved ZERO byte — the fee cannot
launder a refusal, ADR 0032's word re-rode) + PIN half PUT (`pin list` 6 B md5 `2e208c00` · `pin add 132`
35 B md5 `fbc926aa` both binaries same window · `recipes --pinned` 1 247 B md5 `8491072d` · `pin drop 132`
6 B) + **13/13 md5-equal** user-copy doors, ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns, IDENTICAL
to the v0.20.0–v0.23.0 windows — the user touched NOTHING since); the door's OWN probe on the fresh COPY:
`craft-profit Blacksmithing --limit 3` rc 0 `matching 250 / profitable 44 / shown 3` + `skipped` cost_incomplete
36 · no_crafted_item 0 · crafted_no_auction 4 · crafted_not_fetched 35 · sell_below_cost 122 · sell_equal_cost
1 · fee_killed 8 — partition ADDS UP to 250, rows carry fee + NET: Sageblade 10 006 500 sell / fee 500 325
(`50g 3s 25c`) / profit 3 837 703 (`383g 77s 3c`) · Lionheart Helm 6 400 000 / 320 000 (`32g`) / 1 137 122
(`113g 71s 22c`) · Masterwork Stormhammer 1 054 500 / 52 725 (`5g 27s 25c`) / 418 463 (`41g 84s 63c`) — and
the v0.22.0 RAW census said 52 profitable: **52 − 8 = 44 EXACTLY**, the cut's work visible; UI witnesses
parse/grep ONLY (`node --check` PARSE-OK, DOM NEVER WITNESSED): index.html 392 → 397 (thead + h2 words +
section comment grown WITH the DOM truth — ADR 0036's class), app.js 1 701 → 1 706 (fee cell + painter
comment + note clause), app.css 519 PUT (ONE line JOINED 2+-); `col-fee` 2/1/1 · fee_copper/fee_money 0/2/0
· fee_killed 0/2/0 · `AH cut (5%)` 1/0/0; skill chip rode PUT into this commit (`skillchip` 0/6/4); clippy
**0 errors / 870 advice — the SET MOVED (869 → 870) and THAT IS the claim of an era whose Rust GREW ~45
lines** (said so; ZERO new ERROR); **ladder row OWED HERE and MEASURED: the v0.23.0 FOLD push's own run reads
`46560889946` SUCCESS — CI #67**, 2026-12-01 02:25:00Z, **10 m 35 s**, head `837cb85` = that fold commit on
`refs/heads/main`, ONE run id, NO CANCELLED sibling (GitHub's OWN Actions page; per-job closes need the
`actions:read` scope the token lacks — said so); the era's OWN chain+tag run lands POST-TAG in the fold
(ADR 0011's ladder, never chased here) and the fold's OWN push starts the run the NEXT era measures; remote
tags at record time 78 ls-remote lines · 39 tags · ZERO moved (`v0.23.0^{}` → `ab3f042` PUT — the fold push
moved `main` ONLY, `v0.22.0^{}` → `9151565` · `v0.21.0^{}` → `1b70829` · older PUT). Chain: `622f942` feat(db,cli)
(the fee math + the fee DATA) · `c6bf1e5` feat(ui) (the fee COLUMN + the net headers) · `7ef9163` chore (banner)
· this record + tag `v0.24.0`. · **FOLDED post-tag on the PUSHED tree at `57df232`** (the era's OWN chain+tag run reads
**`46567551362` SUCCESS** — CI **#68**, 2026-12-01 **03:18:30Z**, **8 m 11 s**, head `57df232` = this record = the tag's
target (verified through the remote's OWN `^{}` line: tag-obj `1a8ae8ad…` 4 575 B payload → `57df232`, payload NEVER
edited after the chain+tag push), ONE run id at that head, NO CANCELLED sibling (read off GitHub's OWN Actions page;
per-job closes need an `actions:read` scope the CLI token lacks — said so); **the fold WAITED until the run CLOSED
before pushing** — the observed ordering rule, never push while one flies). The era's audit drivers were LOST when the
session restarted — **REBUILT this session** (mirror = replay of the LANDED block, map = CRAFT TEN + PIN FOUR + through-
rides + a crawl B born WITHOUT the recipes stage, pair = user-COPY doors NEW vs a REBUILT v0.23.0 frame @ TAGGED `ab3f042`
with its OWN build green naming ZERO; **every binary call carries an EXPLICIT `WGT_DB`** — the INVOCATION lesson kept
BY the rebuild) — and honest where the rebuild stumbled: rebuilding the frame needed ONE probe of `craft-profit Blacksmithing
--limit 3` that ran WITHOUT the override and OPENED the ORIGINAL — harm ZERO (the door is all-SELECT), the file verified
UNCHANGED in the SAME breath (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`), the THIRD instance of this lesson
in the era's span, **RECORDED again, never swallowed**; the rebuild driver's FIRST mirror pass ALSO stumbled — quoted
`add-item` args broke under naive `split()`, the manual row 900000000 never got born, `item 900000000 --cached` answered
4 — recorded honestly, FIXED by running steps through bash (the committed block's own quoting), the SECOND pass green).
Post-tag witnesses on the PUSHED tree (local `rev-parse HEAD` == remote `refs/heads/main`; fresh ports 10141 mirror ·
10142/10143 map crawls · 10144 pair — the real host saw NOTHING, the user's file read via copies only): mirror of the
LANDED 59-step block **60 commands rc `0`, ZERO NONZERO** (pin steps rc `0` at 39 / 10 / 13 066 / 6 / 6 B, the TWO craft
steps rc `0` WITH the grown shape, ZERO access-log bytes across the LOCAL windows), fixture tallies PUT at **51 GETs /
17 `/data/` recipe-file GETs** with the category census PUT **18/5/8/3/17** (the rebuilt driver counts the categories
cleanly — the earlier driver's WORD-vs-PATH 9/2 artifact class stays recorded AT its own eras, said so); map: crawl A
60 steps 51 GETs + crawl B born WITHOUT the recipes stage 57 steps **34 GETs — 51 − 34 = 17 = the recipe files EXACTLY,
the locality arithmetic visible**; **CRAFT TEN rc totals PUT `0`×6 · `2`×2 · `4`×2** (`Blacksmithing --limit 3` rc `0`
250 B md5 `96ba9925` `matching 2 / profitable 0 / cost_incomplete 2` — the EMPTY-ranked fixture windows answer the SAME
bytes across seeds in THIS window class, md5 match with the pre-tag window said so honestly · `Enchanting` rc `0` 247 B
`2900bbcf` `no_crafted_item 2` · `First Aid` UNQUOTED rc `0` 246 B `a80e9b60` `matching 1` — join semantics UNMOVED, the
shape grew · bare rc `2` at 71 B PUT · `Nope` rc `4` at 104 B PUT — **the fee CANNOT launder a refusal** (ADR 0032's
word re-rode) · `--limit 0`/`-1` BYTE-IDENTICAL at 250 B (bounds STILL launder NOTHING, re-confirmed WITH the fee) ·
`--pinned` through-ride BYTE-EQUAL `96ba9925` · the EMPTY-table ask rc `4` 103 B · `--bogus` rc `2` 49 B naming the
typo) + **PIN FOUR all rc `0`** (`pin list` 6 B md5 `2e208c00` · `pin add 132` 35 B md5 `b3c7085c` this window ·
`recipes --pinned` 1 249 B md5 `9869cba0` this window · `pin drop 132` 6 B `2e208c00`) + through-rides BYTE-EQUAL at
4 399 / 188 / 1 454 / 1 129 / 2 127 / 497 B (bytes ride each window's OWN seed, the IDENTITY is the claim); the FULL
77-door map + 29-base pair stay cited from the PRE-tag windows (10111/10112/10114 — the record commit moved ZERO code
line, so the binaries answer the SAME, said so both ways); **pinned pair (user COPY, NEW vs REBUILT v0.23.0 frame):
12/13 EQUAL — the ONE DELTA EXACTLY at the fee's door**: `craft-profit Blacksmithing --limit 3` NEW rc `0` 1 393 B md5
`05a20c48` answering `matching 250 / profitable 44` WITH fee fields vs the frame rc `0` 1 250 B md5 `0e6d04e7` answering
RAW `profitable 52` — the era's OWN BEFORE/AFTER witness **ON REAL DATA** (and the frame's src answers ZERO `fee_killed`
keys — the shape absent BEFORE, present AFTER, named); bare `craft-profit` rc `2` at 71 B BOTH and `craft-profit Nope`
rc `4` at 104 B BOTH (the fee never touches a refusal); the PIN half EQUAL on the copy (`pin list` `[]` 3 B rc `0` BOTH
· `pin add 132` rc `4` 109 B BOTH — spell 132 is NOT in the user's recipe table, the row-guard refusal honest on BOTH
binaries · `recipes --pinned` rc `4` 104 B BOTH — pinned set STILL EMPTY today · `item 25 --cached` / `search sword` /
`search sword --where description` / `stats --limit 3` / `status` / `recipe 132` / `recipes --profession Cooking` md5-
EQUAL both sides); ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL to the
v0.20.0–v0.23.0 windows — the user touched NOTHING since, a fact from the measurement). Pushed-tree greps PUT: README
line 8 = 70 807 B md5 `5659e1bc` front `**v0.24.0` beside a ladder whose top row carries `v0.24.0` — the paragraph and
its table AGREE (ADR 0036's class kept closed the FIFTH time; paragraph counts grown v0.24.0 `1` + the demoted chain v0.23.0
`4` / v0.22.0 `5` / v0.21.0 `2` / v0.20.0 `8` / v0.19.0 `5` / v0.18.0 `3`, older chain text VERBATIM); CI parse **59
step-lines + plant one** PUT (62 raw `cargo run --` file-wide — ZERO ci.yml line moved by the fold); UI grep `node --check`
PARSE-OK · 8 nameplate buttons · 17 `data-tab=` attrs · index 397 / app.js 1 706 / app.css 519 · `fee_killed` 0/1/0
(GREP line-count — the whole note lives on ONE line, said so) · `col-fee` 2/1/1 · `skillchip` 0/6/4 · `show_tab` 2/7/2
PUT word-for-word — the DOM NEVER WITNESSED (the launch-audit rule); clippy **0 errors / 870 PUT** across the docs fold
(the SET NOT moving IS the fold's ZERO-code claim — the era's own MOVE 869 → 870 happened at the code commits, said
so); **remote tags 80 ls-remote lines · 40 tags · ZERO moved** (`v0.24.0^{}` → `57df232` = the tag's target · `v0.23.0^{}`
→ `ab3f042` · `v0.22.0^{}` → `9151565` · older anchors PUT). The fold's diff is **docs ONLY** — FIVE files (CHANGELOG,
README, DEVLOG, DEVELOPMENT, ADR 0039's OWN appendix): ZERO Rust, ZERO UI, ZERO ci.yml, ZERO schema, ZERO SQL const,
ZERO money line (`cargo build` rc `0` naming ZERO — the hard-link line being the FS-artifact class). The annotated tag
`v0.24.0` stays PUT on `57df232`, payload never edited; **the fold's OWN push starts the run the NEXT era measures**
(ADR 0011's ladder) — never chased here.

## v0.23.0 — the PROFIT rows SHOW the recipe's OWN skill beside the name (the door ALREADY answered it — a DISPLAY era, ZERO Rust)

The user's fifteenth ask (verbatim, typos kept): "on the ranked by profit list, also show the tailoring
skill needed next to the recipe name". Read PER JOB, as the fetched set states it (ADR 0021: ONE carrier
states job + skill on the recipe's OWN profession scale): a Blacksmithing row shows Blacksmithing skill,
a Tailoring row Tailoring's — the ask's word "tailoring" names the EXAMPLE job, not a global scale. The
door ALREADY answers the field — `ProfitRow.skill_required` has ridden since v0.22.0's birth, measured on
a fresh byte-copy of the user's OWN file BEFORE the commit landed: `craft-profit Blacksmithing --limit 3`
rows carry `"skill_required": 300` (Plans: Sageblade 4 338 028 c = 433 g · Plans: Lionheart Helm 1 457 122 c ·
Plans: Masterwork Stormhammer 471 188 c) — so the era ships a DISPLAY and NOTHING else: ZERO Rust, ZERO DOM,
ZERO CSS rule, ZERO ci.yml, ZERO schema, ZERO new answer, ZERO request. ADR 0038 keeps the decision (placement
= the ask's OWN words beside the name, the frame's OWN `chip_word`+`.skillchip` machinery at a THIRD site,
the NULL guard honest — 0 of 1 240 rows NULL TODAY, a measurement not a law — and a skill is NOT money, so
it rides NEITHER money machinery), the census (today: 0 NULL of 1 240; profitable rows span skills 1–300,
58 distinct among 356) and the SEVEN rejected alternatives with measures: [ADR 0038](./DECISIONS/0038-a-ranked-list-grows-its-own-look-by-riding-a-field-the-door-already-answers-the-skill-chip-is-beside-the-name-per-job-and-not-money.md).

Changed

- **THE PROFIT rows gain the skill chip BESIDE the name** (`feat(ui) 0eede79`, ONE file, app.js 14 ins / 1 del,
  1 688 → 1 701 lines): inside the name cell, right after the opener button (the profit table has FIVE columns
  and gets NO sixth — a new `col-skill` th would restripe a header the tab already owns, the ask's OWN words
  said "next to the recipe name"); the SAME guard and the SAME `chip_word("skill N", "skillchip")` shape the
  Recipes tab's painter uses byte-for-byte, the SAME `.skillchip` CSS class — app.css PUT 519 lines, ZERO new
  rule (ADR 0031's rule kept for a THIRD table); the money cells moved NOT one byte (a skill number is NEITHER
  money NOR a copper count — ADR 0015/0032 UNMOVED).
- **Banner `0.22.0 → 0.23.0`** (`chore d6fe0e0`, `Cargo.lock`'s OWN line SAME commit — a FEATURE era moves it:
  the ranking tab NOW SHOWS what the ask asked for; measured consequence: `USER_AGENT` rides `CARGO_PKG_VERSION`
  — `strings -a` reads `wow-goldtool 0.23.0; data source: thewowdb.com` against `0.22.0;` on the v0.22.0 tree,
  ZERO requests touched by the era).

Measured (this era's own witnesses — fresh ports 10091 mirror / 10094 map DEAD 10095 / 10096 pair DEAD 10097 +
a fresh user-COPY probe, fresh processes/DBs, ZERO real-host, the user's ORIGINAL read read-only and never opened
by an audit binary — ONE census slip recorded honestly inside ADR 0038, the lesson kept FORWARD): mirror of the
LANDED 59-step block **60 rc `0`, ZERO NONZERO** — the era moved ZERO ci.yml line and the SAME block re-confirmed
green; tallies PUT **51 GETs / 17 recipe-file GETs ZERO ADDED** (LOCAL display spent NOTHING; census-category
artifact 9/2 said so again, prose PUT 18/5/8/3/17 total PUT); exit map PUT **77 doors `0`×47 · `2`×11 · `4`×19**
(CRAFT TEN PUT at `0`×6 · `2`×2 · `4`×2, PIN 26 PUT, base 41 PUT — the door moved ZERO byte: a DISPLAY era's map
answers the PRETAG totals word-for-word), through-rides BYTE-EQUAL at 4 392 / 188 / 1 533 / 1 103 / 2 119 / 763 B
(this window's OWN seed — the sizes differ from the v0.22.0 window's, bytes ride each window, the IDENTITY and the
rc totals are the claim); pinned pair vs a REBUILT v0.22.0 frame @ TAGGED `9151565` (banner `0.22.0`, own build
green naming ZERO): **29/29 BYTE-IDENTICAL + PAIR doors 7/7 EQUAL — the THREE craft asks NOW EQUAL both sides**
(`Blacksmithing --limit 3` rc `0` 233 B md5 `ffa20ef0` both, bare rc `2` both, `Nope` rc `4` both — v0.22.0's tag
ALREADY carries the door, so this era's CLI BEFORE witness says ZERO deltas and the chip's claim rides ONLY the
UI grep) + user-copy 13/13 md5-equal, ORIGINAL UNCHANGED (44 023 808 B + mtime-ns IDENTICAL to the v0.20.0–v0.22.0
windows — the user touched NOTHING since); the DISPLAY's own door witness on a fresh byte-COPY: `craft-profit Blacksmithing
--limit 3` rc `0` `matching 250 / profitable 52 / shown 3` + `skipped` 36+4+35+122+1 = 198, 52 + 198 = 250 ADD-UP
honest, rows carrying `skill_required` 300/300/300 with money words `433g 80s 28c` / `145g 71s 22c` / `47g 11s 88c`;
UI grep parse/grep ONLY (`node --check` PARSE-OK, the DOM NEVER WITNESSED): app.js 1 688 → 1 701, `skillchip`
4 → 6, `chip_word("skill ` 2 → 3, index.html PUT 392 · app.css PUT 519; **clippy 0 errors / 869 advice PUT** —
the SET NOT moving IS the era's ZERO-Rust claim (`git diff` pre-record moved ONLY `ui/app.js` + the two manifest
files); banner MOVED (lock SAME commit); **ladder row OWED HERE and MEASURED: the v0.22.0 FOLD push's own run reads
`46553759822` SUCCESS — CI #65**, 2026-12-01 01:29:40Z, **7 m 52 s**, head `9b8d000` = that fold commit on `refs/heads/main`,
ONE run id, no CANCELLED sibling (GitHub's OWN Actions page; per-job closes need an `actions:read` scope the token lacks
— said so); the era's OWN chain+tag run lands POST-TAG in the fold (ADR 0011's ladder, never chased here) and the fold's
OWN push starts the run the NEXT era measures; remote tags at record time 76 lines · 38 tags · ZERO moved (`v0.22.0^{}`
→ `9151565` — the fold push moved `main` ONLY). Chain: `0eede79` feat(ui) · `d6fe0e0` chore (banner) · this record +
tag `v0.23.0`. · **FOLDED post-tag on the PUSHED tree at `ab3f042`** (fresh 10101 mirror / 10102 map DEAD 10103 /
10104 pair DEAD 10105 vs a REBUILT worktree @ TAGGED `9151565` — banner `0.22.0`, its OWN build green naming ZERO —
the fold WAITED until the era's own run CLOSED before pushing, the observed ordering rule, never push while one flies):
the era's OWN chain+tag run reads **46557917495 SUCCESS** — CI **#66**, 2026-12-01 **02:01:37Z**, **8 m 25 s**, head
`ab3f042` = this record = the tag's target (verified through the remote's OWN `^{}` line: tag-obj `d90c07dd…` 2 106 B
payload → `ab3f042`, payload NEVER edited after the chain+tag push), ONE run id at that head, NO CANCELLED sibling
(read off GitHub's OWN Actions page; per-job closes need an `actions:read` scope the CLI token lacks — said so).
Post-tag witnesses on the PUSHED tree (local `rev-parse HEAD` == remote `refs/heads/main`): mirror of the LANDED
59-step block **60 commands rc `0`, ZERO NONZERO** (pin steps rc `0` at 39 / 10 / 13 066 / 6 / 6 B, the TWO craft
steps rc `0`, ZERO access-log bytes added during the LOCAL step windows, tallies PUT at **51 GETs / 17 `/data/`
recipe-file GETs with ZERO GETs ADDED** — the era moved ZERO ci.yml line and the SAME block re-confirmed green;
category census PUT — the rebuilt driver's WORD-vs-PATH classifier split the `live-search tooltip` ask 9/2,
recorded AND corrected, total PUT, said so); exit map **PUT word-for-word at 77 doors `0`×47 · `2`×11 · `4`×19** —
CRAFT TEN PUT at `0`×6 · `2`×2 · `4`×2, PIN family PUT (26 = `0`×16 · `2`×4 · `4`×6 — the driver caption printed
24/75 while the tally answered 26/77: a CAPTION, never a door, said so), base 41 PUT at `0`×25 · `2`×5 · `4`×11
(a DISPLAY era moves ZERO door byte — the map IS the proof); through-rides BYTE-EQUAL at 4 394 / 188 / 1 543 /
1 106 / 2 122 / 764 B (this window matched the v0.22.0 window's sizes byte-for-byte — bytes ride each window's
OWN price seed, an identical match is a coincidence SAID SO, the IDENTITY and the rc totals are the claim);
pinned pair vs the TAGGED `9151565` frame **29/29 BYTE-IDENTICAL + PAIR doors 7/7 EQUAL — the THREE craft asks
NOW answer EQUAL BOTH sides** (`craft-profit Blacksmithing --limit 3` rc `0` 233 B md5 `ffa20ef0` on BOTH binaries
· bare rc `2` BOTH · `Nope` rc `4` BOTH — v0.22.0's tag ALREADY carries the door, so the CLI's BEFORE witness
answers ZERO deltas and this era's chip claim rides ONLY the UI grep — the DELTAs are EXACTLY where an era grows
a DOOR, and this era grew NONE, the contrast named honestly) + PIN PUT half (`pin list` 6 B md5 `2e208c00` ·
`pin add 132` 35 B md5 `0d3eddf7` — both binaries, SAME window stamp, said so · `recipes --pinned` 1 249 B md5
`126df6a8` · `pin drop 132` 6 B) + **13/13 md5-equal** user-copy doors (user-copy `pin list` rc `0` 3 B `[]` ·
`recipes --pinned` rc `4` 103 B on BOTH binaries — the pinned set STILL EMPTY today; PUT md5s `bbc17f2d` 4 293 B
+ `c1fe9d13` 21 090 B both sides), ORIGINAL verified UNCHANGED (size 44 023 808 B + mtime-ns `1 795 566 381 543
858 680`, IDENTICAL to the v0.20.0–v0.22.0 windows — the user touched NOTHING since, a fact from the measurement).
Pushed-tree greps PUT: README line 8 = 66 210 B md5 `c3656e5f`, front `**v0.23.0` beside a ladder whose top row
carries `v0.23.0` — the paragraph and its table AGREE (ADR 0036's class kept closed, the fold moved the row TAIL
only, front PUT across the fold); CI parse **59 step-lines + plant one** PUT (62 raw `cargo run --` file-wide —
ZERO ci.yml line moved by the fold); UI grep PARSE-OK · 8 nameplate buttons · 17 `data-tab=` attrs · index 392 /
app.js 1 701 / app.css 519 · `skillchip` 0/6/4 · `show_tab` 2/7/2 PUT word-for-word — the DOM NEVER WITNESSED
(the launch-audit rule); clippy **0 errors / 869 advice PUT** across the docs fold (the SET not moving IS the
fold's ZERO-code claim); **remote tags 78 ls-remote lines · 39 tags · ZERO moved** (`v0.23.0^{}` → `ab3f042`
= the tag's target · `v0.22.0^{}` → `9151565` · `v0.21.0^{}` → `1b70829` · `v0.20.0^{}` → `fd5e39f` · older
anchors PUT). The fold's diff is **docs ONLY** — FIVE files (CHANGELOG, README, DEVLOG, DEVELOPMENT, ADR 0038's
OWN appendix): ZERO Rust, ZERO UI, ZERO ci.yml, ZERO schema, ZERO SQL const, ZERO money line (`cargo build` rc
`0` naming ZERO — the hard-link line being the FS-artifact class). The annotated tag `v0.23.0` stays PUT on
`ab3f042`, payload never edited; **the fold's OWN push starts the run the NEXT era measures** (ADR 0011's ladder
— the row v0.24.0 will read) — never chased here.

## v0.22.0 — THE CRAFT-PROFIT tab is born: `craft-profit NAME` READS the recipe table + the DB's OWN live price layer (ZERO requests at the door — ADR 0017's price stage owns the PULL, once per copied record EVER) and answers the job's rows RANKED by profit = live sell − live material cost, ONLY where materials cost LESS than the sell, the bound cutting the RANKED answer AFTER the rank (`matching`/`profitable` answer the sets, `shown` the page — ADR 0009's rule kept for a ranked door); the tab is PERMANENT and born COMPLETE (FOUR halves in ONE commit — a HALF-born tab is as much a lie as a HALF-dead one), and TWO latent defects the era's OWN doors caught are fixed FORWARD in this chain: the pinned listener block born TWICE at v0.20.0's `feat(ui)` (2 → 1 measured) and `join_tail` doubling the second tail word since v0.7.0 (measured: `job "First AidAid"` on a probe DB, `?q=First%20AidAid` on a DEAD port) — tags stay PUT, fixes land FORWARD

The user's fourteenth ask (verbatim, typos kept): "Lets work on the main feature this app will have. The
ability to find a way to generate gold. Lets start with the easier side. We have live pricing we can pull
from our API, we also have recipes for jobs. Make a new tab, that lets you choose a job, once you choose a
job, it will pull live values for all items used in the recipes as well as for the items we can craft with
those recipes. It will then see where the materials cost less than the sell price of the item, then list
them from most to least profit." Read as the app's OWN join question, it needed NO new wire and NO new
stored fact: cost is the ONE `craft_cost` tally the `--costs` column shares (ADR 0032), sell is the crafted
row's OWN live twin (ADR 0017/0023), profit is a COMPUTED difference over stamped values — and the ask's
"pull live values" half rides the price stage that ALREADY owns the once-EVER fetch rule (a door fetching at
click would launder it: measured, a second price press asks ZERO; the refresh is the Sync tab's Price button,
named in the tab's note beside the cells). ADR 0037 keeps the decision, the census (356 of 1 240 rows profitable
on the user's file today, per-job counts, vendor-vs-live ratios 1.0×–20.4× for the basis reject) and the TWELVE
rejected alternatives with measures: [ADR 0037](./DECISIONS/0037-the-craft-profit-door-reads-the-dbs-own-live-layer-ranks-by-profit-and-the-tab-is-born-complete.md).

Added

- **THE CRAFT-PROFIT door** (`feat(cli,db) 5c9ea3a`, TWO Rust files, 222 ins): `craft-profit NAME [--limit N]
  [--offset N]` — LOCAL, ZERO requests; the WHERE half rides the SAME `recipes_where` + `recipes_count` helpers
  (ADR 0035's — this door is its THIRD rider); rows rank profit DESC / spell id ASC over the job's WHOLE answer
  (ties impossible: 1 240 rows / 1 240 DISTINCT spell ids, measured), the bound cuts AFTER the rank (a SQL bound
  would cut by skill order BEFORE profit exists — the door's point would die); the answer keeps SIX `skipped`
  counters so NOTHING about a job is silent (`cost_incomplete` / `no_crafted_item` / `crafted_no_auction` vs
  `crafted_not_fetched` — the TWO NULLs kept apart by the stamps, ADR 0006 — `sell_below_cost` / `sell_equal_cost`
  — "less than" refused equality, 2 such rows today); money beside EVERY copper, counts beside words only
  (ADR 0015/0032 kept for the THIRD money surface); the job word is the whole verb tail (`join_tail`, ADR 0009's
  shape — `craft-profit First Aid` keeps its space).
- **THE CRAFT-PROFIT tab, born COMPLETE** (`feat(ui) eea5132`, THREE UI files, 132 ins / 8 del): nameplate
  `tab-profit` (PERMANENT — an EMPTY ranking is a TRUTH the note counts, not a tab that may hide; unlike v0.20.0's
  CONDITIONAL Pinned nameplate it rides only `tab-off`) + section `profit-card` (job `<select>` with the EIGHT job
  words and a `choose a job` FIRST option — the guard rides LOCALLY: no job chosen answers the note with ZERO
  requests and ZERO door calls, ADR 0004's no-answers-from-air half for the UI) + button `btn-profit-read` +
  table `table.profit-hits` + note `profit-note`, the `runCraftProfit` function, its listeners and ONE delegated
  handler over the table (a profit row's name cell is the SAME `openrecipe` button carrying its OWN spell id — the
  card window floats OVER this tab, ADR 0029 kept for a THIRD table, never a second opener); the `profit_row`
  painter does NOT re-derive a number (every word/copper arrives from the door; money cells ride the frame's OWN
  `money_cell`, exact copper in the hover); app.css JOINES the table (`table.profit-hits`, `th.col-profit`,
  `#profit-hits tr td`, the hover and the ONE `openrecipe` click shape all ride the recipes tables' rules — ADR
  0031/0035's rule for a third table, never a copy) + ONE new running rule; the DOM census comment grew in the
  SAME commit (EIGHT nameplates / NINE sections / 17 attrs measured by grep — ADR 0036's class: the census comment
  rides the era that moves the DOM).
- **TWO smoke steps for the CRAFT door** (`chore(ci) 7ceb968`, 57 → **59 step-lines + plant one**, 62 raw
  `cargo run --` file-wide): `craft-profit Blacksmithing --limit 3` + `craft-profit Enchanting` — the tab's OWN
  argv, LOCAL (ZERO requests — the fixture access-log tallies stayed PUT at 51 GETs / 17 recipe GETs with ZERO
  ADDED, the locality proof re-confirmed for the THIRD door family); profit CONTENT rides the window's price seed,
  so CI asserts rc + shape, NEVER a number (ADR 0011's rule — the Enchanting step's `no_crafted_item 2` / rows
  [] truth holds in every window: the set states an enchant as a slot effect, not an item in a bag).

Changed

- **`join_tail`'s doubled append dies BY NAME** (`fix(cli) bcad4f2` — found by this era's OWN door echoing its
  job word, fixed FORWARD in this chain, v0.7.0's tag stays PUT): the v0.7.0 shape appended every tail word TWICE
  — measured BEFORE on a seeded probe DB: `craft-profit First Aid` answered `{"job": "First AidAid"}` and the
  SAME latent shape sent `live-search First Aid` as `?q=First%20AidAid` (DEAD port 9, ZERO real host — this is
  the FIRST time ADR 0009's "whole verb tail as ONE query" claim was ever MEASURED and it was HALF-TRUE); measured
  AFTER: `{"job": "First Aid", "matching": 1}` BYTE-EQUAL to the QUOTED form (229 B md5 `1d00e148`) and `?q=First%20Aid`;
  single-word tails moved ZERO bytes (`search sword --limit 4` still 185 B on the probe DB — every earlier window's
  measures stay VALID, said so).
- **The DUPLICATED Pinned listeners die BY NAME** (`fix(ui) c72f747` — found by this era's OWN grep census of
  the shipped tree, fixed FORWARD, v0.20.0's `feat(ui)` `1368f12` BORN them twice, its tag stays PUT): the pinned
  listener block (comment + `btn-pinned-read`/`btn-pinned-unpin` listeners + the delegated handler) landed TWICE,
  so a pinned READ ran `runPinned()` twice (two LOCAL door calls, two paints) and a pinned row click ran
  `runRecipeCard` twice — the frame's OWN words forbid it (ONE delegated handler per table, "anything else inside
  the table answers nothing"); after the fix ALL THREE counts answer 1 (grep; app.js 1 706 → 1 688, PARSE-OK —
  ZERO rename, ZERO mute).

Measured (this era's own witnesses — fresh ports 10051 + 10052 mirror / 10061 + 10072 map with DEAD 10073 / 10071
+ 10081 pair with DEAD 10082, fresh processes/DBs, ZERO real-host, the user's file read read-only and NEVER opened
by a binary): mirror of the LANDED 59-step block **60 commands rc `0`, ZERO NONZERO** with the fixture tallies PUT at
**51 GETs / 17 recipe-file GETs, ZERO ADDED** and the category census PUT (18/5/8/3/17 — the rebuilt driver's WORD-vs-PATH
classifier split the `live-search tooltip` ask 9/2, recorded AND corrected, total PUT, said so); exit map GROWN to
**77 doors at `0`×47 · `2`×11 · `4`×19** — CRAFT family TEN at `0`×6 · `2`×2 · `4`×2 (the bare door rc `2` at 70 B naming
its OWN shape; `craft-profit Nope` the recipes door's OWN rc `4` at 103 B — a job word launders NOTHING; `Blacksmithing
--limit 3` rc `0` 233 B `matching 2 / profitable 0 / skipped.cost_incomplete 2`; `Enchanting` rc `0` `matching 2 / no_crafted_item
2`; `First Aid` UNQUOTED rc `0` = quoted BYTE-EQUAL 229 B md5 `1d00e148` after the join fix; `--limit 0`/`-1` answer the
SAME 233 B in this window (the ranked set EMPTY there — a bound at/above answers NOTHING different, and `-1` mirrors the
recipes door's measured SQLite token, SAID SO); `--pinned` through-ride BYTE-EQUAL (this door has NO pinned semantics —
the flag launders NOTHING); over the EMPTY-table DB the OWN refusal rc `4` 103 B; `--bogus` rc `2` names the typo) over
the PIN family PUT (26 = `0`×16 · `2`×4 · `4`×6) and the base 41 PUT (`0`×25 · `2`×5 · `4`×11), through-rides BYTE-EQUAL
4 394 / 188 / 1 543 / 1 106 / 2 122 / 764 B; pinned pair vs the v0.20.0 frame @ TAGGED `fd5e39f` (rebuilt, own build
green naming ZERO) **29/29 + PIN 4/4 BYTE-IDENTICAL + 13/13 md5-equal** — with the era's OWN BEFORE witness on the SAME
pair (the tagged frame answers `unknown verb craft-profit (run help to see the verbs)` rc `2` for EVERY craft ask — the
PIN doors answer PUT both sides because that era BORN them; the CRAFT doors DELTA exactly where this era BORN its door,
the contrast named rather than faked); user-copy `pin list` `[]` 3 B + `recipes --pinned` rc `4` 103 B (`--profession
Cooking` the SAME 103 B) on BOTH binaries, PUT md5s `bbc17f2d` 4 293 B + `c1fe9d13` 21 090 B, the ORIGINAL UNCHANGED
(44 023 808 B + mtime-ns IDENTICAL to the v0.20.0/v0.21.0 windows — the user touched NOTHING since, a fact from the
measurement); user file read-only census as above (356 profitable of 1 240 today, 1 240/1 240 DISTINCT spell ids, `watch`
149, ZERO `pin_recipe_` keys — schema `8` PUT, ZERO stored profit facts); UI witnesses parse/grep ONLY (`node --check`
PARSE-OK, DOM NEVER WITNESSED): EIGHT nameplates / NINE sections / 17 attrs, index 337 → 392 / app.js 1 638 → 1 688 (the
tab born + the duplication closed) / app.css 518 → 519, `show_tab` 2/7/2 PUT word-for-word, `pin-off` 5/6/2 PUT; CI parse
59 step-lines + plant one PUT at the record (ZERO further moves); `cargo build` rc `0` naming ZERO at every commit, `cargo
clippy --all-targets` **0 errors / 869 advice** — the SET MOVED from v0.21.0's 843, WHICH IS the claim of an era whose Rust
GREW ~230 lines (said so; ZERO new ERROR); banner MOVED `0.20.0 → 0.22.0` (`chore 10826c3`, `Cargo.lock`'s OWN line SAME
commit — a FEATURE era; measured consequence: `USER_AGENT` rides `CARGO_PKG_VERSION`, so the crawler's string moved
`wow-goldtool 0.20.0; …` → `0.22.0; …` across the era's two binaries, `strings -a` measured; ZERO requests touched by the
door itself). Ladder row owed HERE and MEASURED (ADR 0011): the v0.21.0 FOLD push's own run reads **46538128218 SUCCESS**
— CI **#63**, 2026-11-30 23:36:36Z, **11 m 10 s**, head `1a2c918` = that fold commit, ONE run id, no CANCELLED sibling
(GitHub's OWN Actions page; per-job closes need an `actions:read` scope the CLI token lacks — said so); the era's OWN
chain+tag run is measured POST-TAG in the fold (ADR 0011's ladder, never chased here) — the fold's OWN push starts the run
the NEXT era measures. Chain: `5c9ea3a` feat(cli,db) · `eea5132` feat(ui) · `c72f747` fix(ui) (the pinned duplication,
FOUND by this era's own census, fixed FORWARD) · `7ceb968` chore(ci) · `10826c3` chore (banner) · `bcad4f2` fix(cli)
(the join_tail, FOUND by this era's own door, fixed FORWARD) · this record + tag `v0.22.0`. · **FOLDED post-tag on the PUSHED tree at `9151565`** (fresh 10053 mirror / 10054 map
DEAD 10055 / 10056 pair DEAD 10057 vs a REBUILT worktree @ TAGGED `fd5e39f` — its OWN build green naming ZERO — fresh
processes/DBs, the real host saw NOTHING, the user's file read read-only and NEVER opened by a binary): the era's OWN
chain+tag run reads **46550229033 SUCCESS** — CI **#64**, triggered via push 2026-12-01 **01:03:17Z**, **7 m 7 s**, head
`9151565` = this record = the tag's target (verified through the remote's OWN `^{}` line: tag-obj `399d431…` 1 351 B
payload → `9151565`, payload NEVER edited), ONE run id at that head, NO CANCELLED sibling (GitHub's OWN Actions page;
per-job closes need an `actions:read` scope the CLI token lacks — said so); the fold WAITED until the run CLOSED before
pushing (the observed ordering rule: a fresh push cancels a branch's in-flight run — never push while one flies).
Post-tag witnesses on the PUSHED tree (local `rev-parse HEAD` == remote `refs/heads/main`, the audits rode the pushed
tree itself): mirror of the LANDED 59-step block **60 commands rc `0`, ZERO NONZERO** (pin steps rc `0` at 39 / 10 /
13 066 / 6 / 6 B, the TWO craft steps rc `0`, ZERO access-log bytes added during the LOCAL step windows, tallies PUT at
**51 GETs / 17 recipe-file GETs ZERO ADDED**, category census PUT — the rebuilt driver's WORD-vs-PATH classifier split
the `live-search tooltip` ask 9/2, recorded AND corrected, total PUT, said so); exit map **77 doors at the SAME totals
`0`×47 · `2`×11 · `4`×19** — CRAFT TEN at `0`×6 · `2`×2 · `4`×2 (`Blacksmithing --limit 3` rc `0` 233 B md5 `ffa20ef0`,
`First Aid` UNQUOTED rc `0` 229 B md5 `1d00e148` = quoted, `Nope` and the EMPTY-table ask the OWN rc `4` 103 B refusal,
bare rc `2` 70 B, `--bogus` rc `2`) over PIN 26 PUT (`0`×16 · `2`×4 · `4`×6 — the driver caption printed 24/75 while the
tally answered 26/77, a CAPTION, never a door, said so) and base 41 PUT at `0`×25 · `2`×5 · `4`×11; through-rides BYTE-
EQUAL at 4 394 / 188 / 1 543 / 1 106 / 2 122 / 764 B (this window matched the pre-tag window's sizes — bytes ride each
window's OWN seed, the identity and the rc totals do not); pinned pair vs the TAGGED `fd5e39f` frame **29/29 BYTE-IDENTICAL
+ PIN doors 4/4** (`pin list` 6 B md5 `2e208c00` · `pin add 132` 35 B md5 `b91915dd` — both binaries stamped the SAME
second, said so · `recipes --pinned` 1 249 B md5 `0ce63a1c` · `pin drop 132` 6 B) **+ the era's OWN BEFORE witness on the
SAME pair**: the craft asks DELTA exactly where the door is NEW (the tagged frame answers `unknown verb craft-profit
(run help to see the verbs)` rc `2`, the new tree rc `0` 233 B / rc `4` per map — the contrast named, never faked) **+
13/13 md5-equal** over fresh `cp` copies (user-copy `pin list` rc `0` 3 B `[]` · `recipes --pinned` rc `4` 103 B · `Cooking`
103 B IDENTICAL on BOTH binaries — the pinned set STILL EMPTY today; PUT md5s `bbc17f2d` 4 293 B + `c1fe9d13` 21 090 B
BOTH sides; ORIGINAL verified UNCHANGED — 44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL to the v0.20.0–v0.21.0
windows: the user touched NOTHING since, a fact from the measurement). Pushed-tree grep/parse re-measures PUT: README
line 8 = 62 890 B md5 `84f6f335` front `**v0.22.0`, ladder top row `v0.22.0`, paragraph counts v0.22.0 `1` + the demoted
chain entry `v0.21.0` `2` + the four grown chain entries (v0.20.0 7 · v0.19.0 5 · v0.18.0 3 · v0.17.0 3 — older chain text
VERBATIM, ADR 0036's rule kept); CI parse **59 step-lines + plant one** PUT (62 raw `cargo run --` file-wide — ZERO ci.yml
line moved by the fold); UI grep PARSE-OK · 8 nameplate buttons · 17 `data-tab=` attrs · index 392 / app.js 1 688 / app.css
519 · `tab-profit` 1/0/0 · `profit-hits` 1/3/4 · `btn-profit-read` 1/5/1 · `pin-off` 5/6/2 PUT · `show_tab` 2/7/2 PUT word-for-word
(the DOM NEVER WITNESSED — the launch-audit rule); clippy **0 errors / 869 advice PUT** across the docs fold (the SET not
moving IS the ZERO-code claim for the fold itself — the era's MOVE happened at the code commits); **remote tags 76 ls-remote
lines · 38 tags · ZERO moved** (`v0.22.0^{}` → `9151565` = the tag's target · `v0.21.0^{}` → `1b70829` · `v0.20.0^{}` →
`fd5e39f` · older anchors PUT). The fold's diff is **docs ONLY** — FIVE files (CHANGELOG, README, DEVLOG, DEVELOPMENT, ADR 0037's OWN appendix): ZERO Rust, ZERO UI, ZERO ci.yml, ZERO schema, ZERO SQL const, ZERO money line (`cargo build` rc
`0` naming ZERO — the hard-link line being the FS-artifact class). The annotated tag `v0.22.0` stays PUT on `9151565`,
payload never edited; **the fold's OWN push starts the run the NEXT era measures** (ADR 0011's ladder) — never chased here.

## v0.21.0 — the README's Status paragraph CATCHES UP with its own ladder (the front names the CURRENT release, the FOUR eras it had skipped enter the `Before it` chain in ONE edit point at the head, and NOTHING in the app moved — a PATCH era, banner PUT at `0.20.0`, the era's own pinned pair answers 29/29 + 4/4 + 13/13)

No ask opened this era — the era OPENS the record that CLOSED v0.21.0's predecessor: v0.20.0's
fold RECORDED measured defect (2), "README's Status paragraph still opens THE v0.16.0 while its own
ladder carries v0.20.0 — the paragraph's growth lands FORWARD", and it lands HERE, FORWARD, exactly
as promised (ADR 0011's discipline: a measured defect lands in the NEXT era, never smuggled into
the era that found it). The fix is ONE edit point at the head of the paragraph's giant logical line:
the front grows to `**v0.21.0 — the README CATCHES UP WITH ITS OWN LADDER**` with the CURRENT frame
truth (SIX permanent nameplates + ONE conditional `Pinned recipes` behind `.pin-off`, `data-tab=` 15
over SEVEN buttons / EIGHT sections — re-measured by grep off the shipped tree) and the FOUR skipped
eras enter the `Before it` chain in DESCENDING order: v0.20.0 (the PIN, ADR 0035) / v0.19.0 (ADR 0034)
/ v0.18.0 (ADR 0033) / v0.17.0 (ADR 0031 + 0032) — each entry ONE line pointing at its record, numbers
QUOTED FROM that record, not re-measured here, said so; the old front demotes to `Before it: **THE
v0.16.0` and EVERYTHING after the insertion rides byte-for-byte (assert-greps: the v0.15.0 fold
sentence, the owed-row sentence and the v0.9.7 defect sentence VERBATIM) — history NEVER moves (a
chain entry's numbers rode the window that measured them, ADR 0011's rule applied to docs, and the
v0.9.7 entry's `Overview · Search · Sync · Item card · Writes · Live look · Analytics` census stays
PUT even though `data-tab="item"`/`data-tab="live"` answer ZERO in `ui/index.html` TODAY — the front
grows the CURRENT truth beside it rather than editing a grave of measurements). The pattern is
MEASURED, not invented: `git show` reads the front as `Status: **v0.9.1 —`, `**v0.10.1 —`, `**v0.11.1
—`, `**v0.12.1 —` — patch eras took the front ON THEIR OWN release (ADR 0036 keeps the decision and
EIGHT rejected alternatives with measures). ZERO Rust line, ZERO UI line, ZERO ci.yml line, ZERO
schema line, ZERO wire field, ZERO money line, ZERO request; `Cargo.toml`/`Cargo.lock` an EMPTY diff.
Witnesses (ADR 0036 keeps the table): mirror **58 commands rc 0, ZERO NONZERO** (10001), tallies PUT
at **51 GETs / 17 recipe-file GETs, ZERO ADDED** across the five LOCAL pin steps; exit map **67 doors
`0`×41 · `2`×9 · `4`×17 — the SAME grown totals** (10021), through-rides BYTE-EQUAL; pinned pair vs
the TAGGED `fd5e39f` frame **29/29 + PIN doors 4/4 BYTE-IDENTICAL + 13/13 md5-equal** (10011) — a
DOCS era's ZERO-delta proof: the v0.20.0 frame ALREADY answers the PIN (the refusal pair at 44/49 B
was THAT era's BEFORE witness, there is none here); user file IDENTICAL FIVE days later (44 023 808
B + mtime-ns UNCHANGED, schema 8 · `meta` 588 / ZERO `pin_recipe_` · 1 240/1 240 · `watch` 149);
clippy **0 errors / 843 advice PUT** — the SET STAYS 843, WHICH IS the ZERO-Rust claim (v0.20.0's SET
MOVED because the Rust GREW; this era grew ZERO line); CI parse 57 step-lines + plant one PUT. Ladder
row owed HERE and MEASURED (ADR 0011): the v0.20.0 FOLD push's own run reads **45550295865 SUCCESS**
— CI **#61**, 5 jobs in **10 min 35 s** (2026-11-25T04:57:58Z, head `0c2d5b4` = that fold commit,
ONE run id, no CANCELLED sibling — read off GitHub's OWN Actions page; per-job close times need an
`actions:read` scope the CLI token does not have, said so, never guessed) — and the era's OWN chain+tag
run is measured POST-TAG in the fold (ADR 0011's ladder, never chased here). Measured defects HERE:
ZERO new on the pushed tree — the TWO recorded at v0.20.0: (1) the UI census comment, re-confirmed
TRUE on this tree in the v0.20.0 fold, stays honest · (2) THE PARAGRAPH ITSELF — fixed HERE, its
BEFORE witness is the 0/0/0/0 count of v0.17.0–v0.20.0 in the paragraph against a ladder carrying
them, its AFTER witness is the grown front + chain. Banner PUT at `0.20.0`. · **FOLDED post-tag on the
PUSHED tree at `1b70829`** (fresh 10031 mirror / 10032 map with DEAD 10033 / 10041 pair vs a REBUILT
worktree @ TAGGED `fd5e39f` — the era's own BEFORE frame, its OWN build green naming ZERO — fresh
processes/DBs, the real host saw NOTHING, the user's file read read-only and NEVER opened by a binary):
the era's OWN chain+tag run reads **46534546156 SUCCESS** — CI **#62**, triggered via push 2026-11-30
**23:12:54Z**, **10 m 40 s**, head `1b70829` = this record = the tag's target — verified through the
remote's OWN `^{}` line: tag-obj `067665eb…` (972 B object) → `1b70829`, payload NEVER edited after the
push; ONE run id at that head, NO CANCELLED sibling (GitHub's OWN Actions page; per-job close times need
an `actions:read` scope the CLI token lacks — said so, never guessed); the pushed tree greps PUT — local
`rev-parse HEAD` == remote `refs/heads/main` at `1b70829`, line 8 = 59 511 B md5 `31c7ed6e` front
`**v0.21.0`, ladder top row `v0.21.0`, CI parse **57 step-lines + plant one** PUT (60 raw `cargo run --`
file-wide, ZERO ci.yml line moved), UI grep PARSE-OK · 7 nameplate buttons · `data-tab=` 15 · `pin-off`
5/6/2 · `show_tab` 2/7/2 PUT word-for-word (the UI census comment TRUE again, defect (1) re-confirmed
honest); post-tag mirror **58 commands rc `0`, ZERO NONZERO** with pin steps rc `0` at 39 / 10 / 13 070
/ 6 / 6 B and tallies PUT at **51 GETs / 17 recipe-file GETs, ZERO ADDED** (category census PUT detail 18
· icon-file 5 · tooltip 8 · live-search 3 · recipe files 17 — the driver's rebuilt classifier splits the
`tooltip`-word live-search ask 9/2 AGAIN, recorded and corrected, total PUT, said so); exit map **67 doors
at the SAME grown totals `0`×41 · `2`×9 · `4`×17** (PIN family 26 at `0`×16 · `2`×4 · `4`×6 — the block's
two clearance doors ride the tally while the driver caption prints 65/24, said so — over the base 41 PUT),
through-rides BYTE-EQUAL at 4 394 / 188 / 1 543 / 1 106 / 2 122 / 764 B (this window matched 10021's and
the v0.20.0 fold's 9964 window; 10002's differed at 4 386 — bytes ride each window's OWN seed, no cross-window
equality claimed); pinned pair vs the TAGGED `fd5e39f` frame **29/29 BYTE-IDENTICAL + PIN doors 4/4** (`pin
list` 6 B md5 `2e208c00` · `pin add 132` 35 B md5 `699ba372` — BOTH binaries stamped the SAME second, the md5
equality rides that stamp, said so · `recipes --pinned` 1 249 B md5 `21f1a8d3` · `pin drop 132` 6 B) **+ 13/13
md5-equal** over fresh `cp` copies (`pin list` rc `0` 3 B `[]` · `recipes --pinned` rc `4` 103 B · Cooking 103
B answered IDENTICALLY on BOTH binaries; `recipes --limit 3` 4 293 B md5 `bbc17f2d` and the Blacksmithing step
21 090 B md5 `c1fe9d13` PUT both sides), the ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566
381 543 858 680`); user file census PUT read-only (schema `8` · `meta` 588 / **ZERO** `pin_recipe_` — the pinned
set is STILL EMPTY · 1 240/1 240 · `watch` 149); clippy **0 errors / 843 advice PUT** on the docs fold — the SET
not moving IS the ZERO-Rust claim; **remote tags 74 ls-remote lines · 37 tags · ZERO moved** (`v0.21.0^{}` →
`1b70829` · `v0.20.0^{}` → `fd5e39f` · older PUT). The fold's diff is **docs ONLY** — FIVE files (CHANGELOG,
README, DEVLOG, DEVELOPMENT, ADR 0035's and 0036's tail appendices): ZERO Rust, ZERO tests/, ZERO ci.yml, ZERO
CSS, ZERO schema, ZERO SQL const (`cargo build` rc `0` naming ZERO — the hard-link line being the FS-artifact
class); tag `v0.21.0` stays PUT on `1b70829`; **the fold's OWN push starts the run the NEXT era measures** — ADR
0011's ladder, never chased here.

Added

- **ADR 0036** — the decision that a README Status paragraph must name the release its own ladder
  carries, with the EIGHT rejected alternatives and their measures.

Changed

- **The README Status paragraph front + chain** (`fix(readme) 761300f`, ONE file, ONE line modified):
  the catch-up itself — BEFORE 50 060 B md5 `849a6d1c` front `THE v0.16.0`, AFTER 59 511 B md5
  `31c7ed6e` front `v0.21.0` with the four chain entries grown.

## v0.20.0 — a PIN rides the DB's OWN `meta` keys `pin_recipe_<spell_id>` (ZERO schema line): the `pin` trio is born, the recipes door grows ONE bare `--pinned` flag, the Recipes tab's `Watch the cooked items` affordance DIES ALL ITS HALVES in ONE commit, and the PINNED recipes tab rides as the panel's CONDITIONAL eighth nameplate

The user's thirteenth ask (the half quoted verbatim, typos kept): "if there are recipes pinned this
spawns a new tab 'pinned recipes', which holds all pinned recipes". A pin is ONE `meta` key plus ONE
stamp (`pin_recipe_<spell_id>` → the added-at stamp), and the `meta` table ALREADY speaks that prefixed-key
vocabulary (`schema_version`, `list-page-<n>-etag`/`-more`/`-count` via `meta_page_key`, `recipe_etag_<file>`
via `recipe_etag_key`) — so ZERO schema line moved, ZERO new table, ZERO new column, and the pinned draw is
ONE bare `EXISTS` over `meta`'s OWN PRIMARY KEY (schema `8` PUT, 51 GETs / 17 recipe-file GETs PUT, ZERO new
request). A SPELL id is NOT an item id, so the PIN does NOT ride the `watch` table: that table feeds `sync --watch`
a CRAWL of ITEM ids, and 651 of 1 240 spell ids land on an item row of which only **20** are `Recipe` rows
(ADR 0035 keeps the decision, the census and the ELEVEN rejected alternatives with measures:
[ADR 0035](./DECISIONS/0035-a-pin-rides-the-dbs-own-meta-keys-and-the-pinned-tab-is-the-conditional-eighth-nameplate.md)).

Added

- **The PIN trio** (`feat(cli,db) 8099de1`, TWO Rust files, 250 ins): `pin add SPELL_ID [SPELL_ID ...]` ·
  `pin list` · `pin drop SPELL_ID`, riding the DB's OWN `meta` keys. `pin add` GUARDS every asked id against the
  recipe table BEFORE any write (`has_recipe_row`, the `SQL_ROW_OF_ID`/`has_row_of_id` guard `mark_missing_at` names
  in db.rs's OWN words), because a pin feeds a DRAW — the batch is ALL-OR-NOTHING, measured: `pin add 1723 999999`
  answered rc `4` at 111 B naming 999999 while `pin list` answered the SAME 11 B md5 `9cf8ae5f` before and after
  (ZERO stored, ZERO lost); the refusal reuses the CARD door's OWN words (ADR 0025's no-invented-answers rule).
  `pin drop` keeps `SQL_WATCH_DROP`'s idempotent truth (an un-pinned id removes ZERO rows and answers rc `0`, claiming
  NOTHING — measured at 9 B `[999999]` with the list BYTE-IDENTICAL before and after), and re-pinning an already-pinned
  id REFRESHES the stamp through `SQL_SET_META`'s upsert PUT (measured: 35 B rc `0`, `meta` still ONE row for that id,
  its value the NEW stamp). The set read `SQL_PINS_OF` asks an EXACT prefix test `substr(key, 1, 11) = ?` and NEVER a
  LIKE — measured on a scratch DB speaking this DB's OWN schema lines (SQLite 3.54.1), `key LIKE 'pin_recipe_%'` ALSO
  answered the planted `pinXrecipeY7` and `PIN_recipe_7` (LIKE's `_` is a wildcard AND LIKE is case-insensitive), and
  the door orders the set NUMERICALLY (`CAST(substr(key, 12) AS INTEGER) ASC`, like `SQL_WATCH_LIST` orders `id ASC`):
  `pin add 1723 132` then `pin list` answered `[132,1723]` at 11 B, where TEXT order would answer `[1723,132]` — a lie.
  Refusals ride STDERR with stdout 0 B: bare `pin` rc `2` at 60 B, `pin add`/`pin foo` rc `2` at 35 B, `pin add abc`
  rc `2` at 36 B naming the SPELL namespace, `pin list` rc `0` at 3 B `[]`.
- **The recipes door's ONE bare flag `--pinned`** (`feat(cli,db) 58d7d89`, ZERO new wire field): the rows it answers
  ARE the pinned set and `matching` answers the NARROWED count beside them (ADR 0009's rule kept for the new filter —
  `recipes --pinned --limit 1` answers 1 row of `matching 2`). `SQL_WHERE_PINNED` is ONE clause, an `EXISTS` key-equality
  join over `meta`'s PRIMARY KEY, so ONE indexed lookup per row and a CONSTANT SQL size no matter how many pins a user
  carries. The WHERE half now lives in ONE helper `recipes_where(profession, pinned)` BOTH recipes doors ride — as of
  v0.19.0 each door wrote its OWN copy of `"WHERE profession = ? "`, one rule in two places (ADR 0014's rule).
- **The PINNED recipes tab — the panel's CONDITIONAL eighth nameplate** (`feat(ui) 1368f12`): `btn-recipes-pin` aims
  the DB's OWN local door at the SHOWN rows' SPELL ids, the pinned card `#pinned-card` answers `btn-pinned-read`
  (`recipes --pinned --icons --costs --learned` — the SAME argv a `cargo run --` line takes, ADR 0014's one-code-path rule)
  and `btn-pinned-unpin` (`pin drop`), and `refresh_pin()`/`set_pin_visible()` write the tab's visibility from the DB's
  OWN local door `pin list` (ZERO requests) at first paint in `boot()`. The nameplate button AND its card ride ONE class,
  `pin-off`, and app.css's `.pin-off { display: none; }` hides BOTH — while the pinned set answers NO spell id the panel
  shows SIX activities and never a seventh holding NOTHING (ADR 0034's word: a HALF-dead tab is a LIE), and `show_tab`
  stays PUT word-for-word (it knows only `tab-on`/`tab-off`; ADR 0029's `pip`/`pip-closed` precedent, kept for a section
  that IS an activity). `table.pinned-hits` is JOINED to the recipes table's rules, never copied, and its rows ride the
  SAME `recipe_row` painter + the SAME `col-*` classes + the SAME row-click opener, so pinned money, learned words and
  clicks are the Recipes tab's — ONE code path, ZERO new money line (ADR 0015/0023's contract rode PUT).
- **FIVE smoke steps for the PINNED machinery** (`chore(ci) 7a17c08`, 52 → **57 step-lines**, plant one PUT): `pin add
  132 202` · `pin list` · `recipes --pinned --icons --costs --learned` · `pin drop 202` · `pin list` (132 and 202 are the
  FIXTURE's OWN recipe rows), pressed where the recipes stage already wrote its rows; all FIVE are LOCAL, so the fixture's
  tallies stay PUT at **51 GETs / 17 recipe-file GETs with ZERO GETs added** and the unchanged tally IS ADR 0012's locality
  proof. The rc-`4` half of the map is NOT a green step (ADR 0011's rule).

Removed

- **The Recipes tab's `Watch the cooked items` affordance, ALL ITS HALVES in ONE commit** (`feat(ui) 1368f12`): its
  `btn-recipes-watch` button, its listener, its `watchRecipes()` function WITH its OWN comment block, and the census
  sentence in `runRecipes`' note that named it — because a nameplate over an absent function is a LIE (ADR 0034's word
  kept; the SAME death the LIVE LOOK tab rode at v0.19.0). The PIN affordance was born in the SAME commit (the ask is ONE
  swap). The `watch` VERB, its table, the Writes tab's `btn-watch-hits` and the Details tab's `btn-detail-watch` stay PUT —
  they name the OTHER namespace: `watch` feeds a CRAWL of ITEM ids, and a spell id is NOT an item id (measured 651 of 1 240
  lands, only 20 `Recipe` rows). Census: `watchRecipes` 0/2/0 → ZERO, `btn-recipes-watch` 1/3/0 → 0/2/0 (the TWO survivors
  are the comment sentences that name the dead button BY NAME as history, never a listener).

Changed

- **The Cargo banner rides `0.19.0 → 0.20.0`** (`chore a0f4836`, `Cargo.toml` + `Cargo.lock`'s OWN version line, SAME commit —
  a FEATURE era moves it; ZERO Rust line in this commit, the code landed EARLIER — ADR 0014's chain rule). Measured consequence:
  `USER_AGENT` is built from `env!("CARGO_PKG_VERSION")` (`wowdb.rs:34`), so the crawler's string moves with the banner —
  `strings -a` over the two binaries the era owns reads `wow-goldtool 0.19.0; data source: thewowdb.com` on the trio tree and
  `wow-goldtool 0.20.0; …` on this tree, the same one-line truth v0.6.0's DEVLOG entry recorded; ZERO requests are touched
  by the era (the pin doors and the pinned draw are LOCAL, ZERO GETs added).

Measured (this era's own witnesses — fresh ports 9945 / 9946 / 9947 / 9948 / 9951 / 9952 / 9953 / 9954 / 9987, fresh processes/DBs, ZERO real-host, the user's file read read-only and NEVER opened by a binary): mirror of the LANDED block
**58 commands rc `0`, ZERO NONZERO** (the driver's OWN parse: 57 step-lines + plant one, EXECs the already-built binary) with
the fixture's tallies PUT at **51 GETs / 17 recipe-file GETs, ZERO ADDED** across the FIVE pin steps (rc `0` at 39 / 10 / 13 070 /
6 / 6 B) and the SAME category census the v0.19.0 windows carried (detail 18 · icon-file 5 · tooltip 8 · live-search 3 · recipe
files 17); exit map GROWN to **67 doors at `0`×41 · `2`×9 · `4`×17** — the PIN family alone 26 doors at `0`×16 · `2`×4 · `4`×6, the
v0.19.0 base riding PUT at `0`×25 · `2`×5 · `4`×11 — with the flag's through-rides BYTE-EQUAL (`item 25 --cached` 4 392 == 4 392 B
· `search sword` 188 == 188 · `stats --limit 3` 1 533 == 1 533 · `status` 1 103 == 1 103 · `recipe 132` 2 119 == 2 119 ·
`search sword --where description` 763 == 763); pinned pair vs the v0.19.0 frame @ TAGGED `d37866d` **28/28 BYTE-IDENTICAL +
13/13 md5-equal** (the era's BEFORE witness on that SAME pair: the tagged frame answers rc `2` at 44 B `unknown verb pin …` and rc
`2` at 49 B `unknown flag --pinned …`); UI witnesses parse/grep ONLY (`node --check` PARSE-OK, the DOM NEVER WITNESSED — the
launch-audit rule): SEVEN nameplate buttons, `class="tab` 8, `data-tab=` 15, EIGHT `section[data-tab]`, `index.html` 285 → 337 /
`app.js` 1 488 → 1 638 / `app.css` 499 → 518, `pin-off` 5/6/2; CI parse 57 step-lines + plant one (60 raw `cargo run --` mentions
file-wide); `cargo build` rc `0` naming ZERO at every commit, `cargo clippy --all-targets` **0 errors / 843 advice (843 arrows)** —
the SET MOVED from v0.19.0's 824, which IS the claim of an era whose Rust GREW ~370 lines; user file UNCHANGED read-only (schema
`8` · `meta` **588** rows, **ZERO** carrying `pin_recipe_` → the user's pinned set is EMPTY today, so the conditional nameplate shows
NOTHING today · 1 240 recipe rows / **1 240** distinct spell ids · `watch` 149 today against 134 in the v0.19.0 windows, a DB fact
said so · size 44 023 808 B + mtime-ns verified PUT); **measured defects TWO, fixed FORWARD**: `ui/app.js:33`'s census comment claimed
"SEVEN nameplates and EIGHT `data-tab` sections" while the pushed v0.19.0 tree answers SIX + SEVEN + 13 attrs (v0.19.0's tab death
never grew it — the comment LIED for ONE era; on THIS tree it is TRUE again AND grew the note naming the conditional nameplate) ·
`README.md`'s Status paragraph still opens "THE v0.16.0" while its own ladder carries `v0.20.0` (four eras rode it PUT, measured at
`d37866d`/`70d2f20`/`473a63f`/`026d311`) — the ROW pattern held, the paragraph's growth lands FORWARD. Banner MOVED `0.19.0 → 0.20.0`
(lock SAME commit). Ladder row owed HERE and MEASURED: the v0.19.0 FOLD push's own run **45512577961 SUCCESS** — CI **#59**, 5 jobs
(quality 2 m 16 s · test 6 m 14 s · the three build jobs "3 completed") in **6 m 34 s**, triggered via push 2026-11-24 23:45Z by
`asmodeuszoz`, head `7b27c1d680e483150357c2034a697f7b56ad7775` = that fold commit on `refs/heads/main`, ONE run id at that head,
status "Success" (read off GitHub's OWN Actions page; per-job closes beyond those durations need an `actions:read` token the CLI
does not have, said so) · **FOLDED post-tag on the PUSHED tree at `fd5e39f`** (fresh **9963** mirror / **9964** exit map with DEAD port 9965
nothing binds / **9973** pinned pair vs a REBUILT worktree @ TAGGED `d37866d` — banner `0.19.0`, its OWN build green
naming ZERO — fresh processes/DBs, the real host saw NOTHING, the user's file read read-only and NEVER opened by a
binary): the era's OWN chain+tag run reads **45547667045 SUCCESS** — CI **#60**, triggered via push 2026-11-25 **04:34:07Z**
by `asmodeuszoz`, **9 m 33 s**, head `fd5e39f` = this record = the tag's target — verified through the remote's OWN `^{}`
line: tag-obj `e47ddf82…` (945 B object / 789 B message payload) → `fd5e39f`, payload NEVER edited after the chain+tag
push; ONE run id at that head, NO CANCELLED sibling in the page's run list (read off GitHub's OWN Actions page; per-job
close times beyond the total need an `actions:read` scope the CLI token does not have — said so, never guessed). Post-tag
mirror **58 commands rc `0`, ZERO NONZERO** with the FIVE pin steps rc `0` at 39 / 10 / 13 070 / 6 / 6 B and the fixture's
tallies PUT at **51 GETs / 17 recipe-file GETs, ZERO ADDED** (category census PUT: detail 18 · icon-file 5 · tooltip 8 ·
live-search 3 · recipe files 17) — ADR 0012's locality proof re-confirmed on the pushed tree; exit map at **the SAME
grown totals 67 doors `0`×41 · `2`×9 · `4`×17** — the PIN family 26 at `0`×16 · `2`×4 · `4`×6 over the base 41 riding PUT
at `0`×25 · `2`×5 · `4`×11 — through-rides BYTE-EQUAL at 4 394 / 188 / 1 543 / 1 106 / 2 122 / 764 B (bytes ride the
window's OWN seed, the identity and the rc totals do not); pinned pair **28/28 BYTE-IDENTICAL + 13/13 md5-equal** vs the
tagged frame = this era's REGRESSION proof over grown code, WITH the era's BEFORE witness on the SAME pair (that frame
answers rc `2` at 44 B `unknown verb pin (run help to see the verbs)` for `pin`/`pin list`/`pin add 132` and rc `2` at 49
B `unknown flag --pinned (run help to see the verbs)` for the `--pinned` asks), the user-copy truth `pin list` rc `0` at
3 B `[]` (the file carries ZERO pins today → the conditional tab shows NOTHING today) and `recipes --pinned` rc `4` at
103 B (as does `--profession Cooking`), PUT md5s on BOTH binaries (`recipes --limit 3` 4 293 B md5 `bbc17f2d` · the
Blacksmithing step 21 090 B md5 `c1fe9d13`), the ORIGINAL verified UNCHANGED (size 44 023 808 B + mtime-ns 1 795 566 381
543 858 680); user file UNCHANGED read-only (SQLite 3.54.1 · schema `8` · `meta` **588** rows, **ZERO** carrying the
`pin_recipe_` prefix · 1 240 recipe rows / **1 240** distinct spell ids · `watch` 149 · tombstones 0); CI parse on the
pushed tree STILL **57 step-lines + plant one** (FIVE pin step-lines, 60 raw `cargo run --` mentions file-wide); UI grep
re-measure PARSE-OK — SEVEN nameplates · `class="tab` 8 · `data-tab=` 15 · EIGHT sections · 337 + 1 638 + 518 lines ·
`pin-off` 5/6/2 · `show_tab` 2/7/2 PUT (defect (1) re-confirmed HONEST on the shipped tree); clippy local **0 errors /
843 advice (844 warm)** — the SET moved from v0.19.0's 824 because the era grew ~370 Rust lines and STAYS 843 across this
docs-only fold. **Remote tags 72 ls-remote lines · 36 tags · ZERO moved** (`v0.20.0^{}` → `fd5e39f` · `v0.19.0^{}` →
`d37866d` · `v0.18.0^{}` → `70d2f20` · `v0.17.0^{}` → `473a63f` · `v0.14.0^{}` → `c065815` PUT · older anchors ride where
they were). Measured defects on the pushed tree: the TWO stay recorded, ZERO new (defect (1) is TRUE again on THIS tree
— SEVEN / EIGHT / 15 measured, and the comment grew the note naming the conditional nameplate · defect (2): the README
Status paragraph still opens "THE v0.16.0" while its OWN ladder carries `v0.20.0`, its growth lands FORWARD). The fold's
diff is **docs ONLY** — FIVE files (CHANGELOG, README, DEVLOG, DEVELOPMENT, ADR 0035's OWN appendix): ZERO Rust line,
ZERO tests/ line, ZERO ci.yml line, ZERO CSS rule, ZERO schema line, ZERO SQL const (`cargo build` rc `0` naming ZERO —
the hard-link incremental-cache line being the FS-artifact class, NEVER a named warning). Tag `v0.20.0` stays PUT on
`fd5e39f`. The fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder) — never chased here.

## v0.19.0 — the LIVE LOOK tab DIES (button + card + `runLive` + handler, ONE commit, all FOUR halves together) while the `live-search` DOOR rides PUT word-for-word — SIX activity tabs now, ZERO Rust line, ZERO CSS rule, ZERO CI step, ZERO request rule moved · 2026-11-24 · tag `v0.19.0`

The user's twelfth ask (verbatim, typos kept): "we don't need that tab, lets get rid of it". Read as a
SURFACE fact, and the census BEFORE one line moved says what the death would MOVE: the tab's SEVEN ids
(`tab-live` / `live-card` / `live-fields` / `live-text` / `btn-live` / `live-hits` / `live-note`) ×1 each
in `ui/index.html`, its TEN JS refs + `runLive` ×2 in `ui/app.js`, `data-tab=` ×15 and SEVEN nameplates —
and ZERO of those ids exists in `src/` (Rust names the DOOR and the SEPARATE live-PRICE family). The door
behind the tab is NOT the tab: `live-search TEXT` keeps its verb, its usage entry, its exit trio and the
CI block's THREE door witnesses (ADR 0009's one-request proof rides those lines), and ADR 0034 keeps the
decision + SEVEN rejected alternatives with measures ([ADR 0034](./DECISIONS/0034-the-live-look-tab-dies-and-the-live-search-door-rides-put.md)).

Removed

- **The LIVE LOOK tab, in ONE commit** (`feat(ui) 8cf537b`, TWO UI files, 76 del): the strip's nameplate
  button, the WHOLE `live-card` section (h2 + field + button + hits table + note, 18 contiguous lines), the
  `runLive` function WITH its OWN comment block, and its delegated handler — ALL FOUR halves together, because
  a HALF-dead tab is a lie (a nameplate to a section `show_tab`'s loop can never turn on / dead DOM that shows
  nothing forever / a handler over ids that no longer exist, throwing on click). Census before/after: `index.html`
  304 → 285 lines, `app.js` 1 545 → 1 488, the SEVEN ids and TEN refs → ZERO each, `runLive` 2 → 0, `data-tab=`
  15 → 13, nameplates SEVEN → SIX. **ZERO CSS moved for the death** (measured BEFORE the removal: ZERO `#live`-id
  rules exist — the card drew only SHARED classes (`table.mini hitstable` / `.card wide` / `.field` / `.act` /
  `.source`), so ZERO look-rule died with the card); **ZERO Rust / ZERO `tests/` / ZERO `ci.yml` / ZERO schema /
  ZERO wire / ZERO money-formatter line** (the era's diff is FOUR files / 2 ins / 78 del, the 2/2 being the banner
  pair); the live-PRICE family stays PUT and SEPARATE — `live_cell` ×5, `live_shown` ×8, `live-missing` ×1,
  `live-none` ×1 in `app.js` and `.live` ×7 in `app.css` (ADR 0023), plus `btn-price` "Price: live refresh" and
  the card window's `Re-check online` button, which already answers the live re-check of a record this tab showed.

Changed

- **The Cargo banner rides `0.18.0 → 0.19.0`** (`chore ebc49ed`, `Cargo.toml` + `Cargo.lock`'s OWN version line,
  SAME commit — a FEATURE era moves it; ZERO Rust line in this commit, the code landed EARLIER — ADR 0014's chain
  rule).

Measured (this era's own witnesses, fresh ports 9943 / 9983 / 9995 + fresh processes/DBs, ZERO real-host, the
user's file read read-only): mirror of the LANDED block **53 commands rc `0`, ZERO NONZERO** with the fixture's
own tallies PUT at **51 GETs / 17 recipe-file GETs** and the category census naming the door ALIVE (detail 18 ·
icons 5 · tooltip 8 · **live-search `/search/` 3** · recipe files 17); exit map **41 doors at `0`×25 · `2`×5 ·
`4`×11 — the SAME totals** the v0.17.0/v0.18.0 maps carried, the door's own two doors riding PUT (bare `live-search`
rc `2`, `live-search sword --fixture` rc `0` at 1 017 B) and ZERO rc moved; pinned pair vs the v0.18.0 frame @ TAGGED
`70d2f20` **28/28 BYTE-IDENTICAL + 13/13 md5-equal** with the grown argv through-rides BYTE-EQUAL (`recipes --icons
--costs --learned` 47 433 == 47 433 B / `recipe 637 --learned` 1 507 == 1 507 B — NO pinned refusal THIS era, the flag
was born at v0.18.0; this era's BEFORE witness is the UI census: pinned SEVEN tab ids + 15 attrs vs new ZERO + 13);
CI parse STILL 52 step-lines + plant one PUT (the THREE live-search step-lines rode PUT); clippy **0 errors / 824
advice PUT** (823 arrows to `src/`) — the SET not moving IS the ZERO-Rust claim; `cargo build` rc `0` naming ZERO
every commit; user file UNCHANGED (schema `8` · 19 258 · 4 602/14 656 · 1 240/1 240 · kinds 804/413/23 · **0 of 477**
scroll copies carry a vendor/zone word — the honest zero re-confirmed · 134 · 4 344 + 258 · 0/0); UI witnesses parse/grep
ONLY (`node --check` PARSE OK, the DOM NEVER WITNESSED); measured defects ZERO. Ladder row this era owes and MEASURED:
the v0.18.0 FOLD push's own run **45470757073 SUCCESS** 5/5 in **6 min 59 s** (run #57, attempt 1, ONE run id, head
`026d311` = that fold commit — the `test` job CLOSED it at 19:36:30Z, the FIRST test-closed run in the measured chain;
its own log pressed exactly 52 `cargo run --` steps INCLUDING the THREE live-search steps, the door riding PUT through
that fold; lint 0 errors / 873 heads vs 824 warm local on this tree, build jobs ZERO named warnings). · **FOLDED post-tag
on the PUSHED tree at `d37866d`** (fresh 9944 / 9985 with a DEAD port 9986 / 9996 + the fold's OWN THIRD mirror reading
9998, fresh processes/DBs, the real host saw NOTHING, the user's file read read-only and NEVER opened by a binary): the
era's OWN chain+tag run reads **45509597320 SUCCESS** 5/5 in **8 min 3 s** (run #58, attempt 1, ONE run id, NO CANCELLED
sibling — 23:23:44Z → 23:31:47Z, head `d37866d` = this record = the tag's target, verified through the remote's OWN `^{}`
line: tag-obj `9d1baeda…` payload 8 771 B → `d37866d`); quality closed 23:25:56Z · macos 23:28:32Z · linux 23:30:43Z ·
windows 23:31:39Z · **the `test` job CLOSED the run at 23:31:47Z** — the SECOND test-closed run in the measured chain, a
scheduling fact on GitHub's side said so; Ubuntu-libs apt executed 3 quality/test/linux · SKIPPED 2 macos/windows; the
`test` job pressed EXACTLY **52 `cargo run --` step-lines** (the era moved ZERO CI line — the run's OWN verb census:
`sync` 15 · `recipes` 8 · `recipe` 6 · `search` 7 · `item` 3 · **`live-search` 3** · `refresh-twins` 3 · `stats` 2 ·
`add-item`/`delete-item`/`set-item`/`undelete-item`/`watch` 1 each), the THREE live-search steps named `sword` / `"Worn
Shortsword"` / `tooltip` (×3 census) riding PUT into the era's OWN run; GitHub's OWN lint step reads **0 errors / 871
`-->` arrows to `src/`** with its generated summary answering **871 warnings** (860 duplicates on the test-target shape ·
11 on the bin shape) on the FRESH all-targets compile vs **0 errors / 824 advice (823 arrows→src)** warm local on the
pushed tree — heads ride the fresh compile, the advice SET stayed **824** PUT, which IS the ZERO-Rust claim; the FOUR
build jobs + quality's Build dev/release steps printed **ZERO named warnings** — the run's ONLY `warning:` lines are the
Lint job's own advice, the set of ZERO stayed ZERO on GitHub's own toolchains. Post-tag mirror **53/53 rc `0`, ZERO NONZERO
on TWO windows** (9944 + 9998) with the fixture's OWN tallies PUT at **51 GETs / 17 recipe-file GETs, ZERO ADDED, on BOTH**
and the SAME category census on both (detail 18 · icons 5 · tooltip 8 · **live-search `/search/` 3** · recipe files 17 = 51)
— the door ALIVE on THREE asks, ZERO DB written, the unchanged tally on a THIRD window IS the locality proof re-confirmed.
Exit map **SAME 41-door totals `0`×25 · `2`×5 · `4`×11** (9985): the door's OWN doors rode PUT again (bare `live-search` rc
`2`, its usage words at 64 B on STDERR and stdout 0 B · `live-search tooltip` rc `0` at 1 290 B, the NAMES-only empty-groups
answer with its own no-chase note on STDERR · grounded `live-search sword --fixture` rc `0` at 1 017 B), the CARD door's pair
measured on BOTH halves (`recipe 132` == `--fixture <DEAD 9986>` at **2 122 == 2 122 B**, md5 `21bc3ab9` on both; over the
EMPTY DB the dead-host ask answers the SAME no-row refusal at **108 == 108 B**), through-rides BYTE-EQUAL (`search sword --costs`
== `--learned` == itself **188 == 188 B**, card `recipe 637 --learned` == `recipe 637` at **1 507 == 1 507 B**), ZERO rc moved
ANYWHERE; usage/refusal words measured whole on STDERR (48 B `recipe wants a spell id, for example: recipe 132` · 40 B
`recipe wants a numeric spell id, got abc` · 51 B `unknown flag --fixtures (run help to see the verbs)` · 55 B `unknown verb
recipe-suggest (run help to see the verbs)` · rc-`4` words 111 B on `999999` · 108 B on `132` over EMPTY · 103 B `the recipe
table holds no rows (for this filter): run sync --stage recipes to pull the files` · 78 B `item 999999 has no stored copy:
fetch it with sync --stage detail --ids 999999`). Pinned pair **AGAIN 28/28 BYTE-IDENTICAL + 13/13 md5-equal** (9996 vs the
v0.18.0 frame @ TAGGED `70d2f20`, md5s PUT and identical to this era's pre-tag window: stats be44e700 · stats --icons 656f0f3c
· stats --limit 3 ce12af50 · item 25 --cached 82e349c1 · item 40 b16828b5 · item 12809 --cached ac1e452f · status b80d8abb ·
watch list 02b3e228 · refresh-twins 77088fd7 · search sword --where description 2b7ebedb · Blacksmithing c1fe9d13 · recipe 132
--icons d41d8cd9 (rc `4`) · recipe 638 d41d8cd9 (rc `4`)) + grown argv BYTE-EQUAL 47 433 == 47 433 / 1 507 == 1 507 / 1 274 ==
1 274 B; **NO pinned refusal this era** (the flag was BORN at v0.18.0, the pinned frame HAS it) — the BEFORE witness stays the
UI census (pinned SEVEN ids / 15 attrs / SEVEN nameplates vs new ZERO / 13 / SIX). **Remote tags 70 lines · 35 tags, ZERO moved**
(`v0.19.0^{}` → `d37866d` · `v0.19.0` → tag-obj `9d1baeda…` 8 771 B PUT · `v0.18.0^{}` → `70d2f20` PUT · `v0.17.0^{}` → `473a63f`
PUT · `v0.14.0^{}` → `c065815` PUT, older anchors ride · `refs/heads/main` = `d37866d`). CI on the pushed tree: **52 step-lines
+ plant one PUT**, the THREE live-search step-lines rode PUT, ZERO `ci.yml` line moved by the era OR the fold. User file UNCHANGED
read-only: schema 8 · 19 258 · 0 deleted · 4 602/14 656 · 1 240/1 240 · learned 1 240/0 · kinds 804/413/23 · 804 name a scroll ·
747 ALIVE · 477 copies · **0 of 477** where-words (the honest zero RE-CONFIRMED) · watch 134 · 4 344 + 258 · 0/0. UI re-measures
(parse/grep ONLY, DOM NEVER WITNESSED): PARSE OK · the SEVEN ids + TEN refs + `runLive` answer ZERO in BOTH files · `data-tab=` 13
· SIX nameplate buttons (`class="tab` 7 lines = 6 + the strip's `nav class="tabs"`) · ZERO `#live` · `.live` STILL ×7 · live family
PUT (`live_cell` ×5 / `live_shown` ×8 / `live-missing` ×1 / `live-none` ×1). Measured defects ZERO (notes: no-argv `[]` LAUNCHES
the GUI · bare `search` rc 0, the empty word is legal · unwatched `watch drop` rc 0, idempotent · refusals ride STDERR with stdout
0 B). The fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder) — never chased here.

## v0.18.0 — the RECIPES tab grows a LEARNED-FROM column: ONE `--learned` flag makes the LIST door reach the stored `learned_json` for the FIRST time THROUGH the card door's OWN machinery, the SET's words carry the learn half + the DB's OWN rows carry the seen fact, and ZERO vendor names are INVENTED — the DB owns no vendor places (0 of 477 copied scroll tooltips name one) · 2026-11-24 · tag `v0.18.0`

The user's eleventh ask (verbatim, its own typos kept): "for recipes, also show where it's learned
from. Trainer or from items if it is an item where to get it from." The ask OUTRUNS the data, and the
census says so before one line moves ([ADR 0033](./DECISIONS/0033-where-a-recipe-is-learned-from-rides-the-doors-own-bytes.md),
census + SEVEN rejects): the learn half is ALREADY in the fetched set — `learned_json` has been stored
since v0.10.0 and READ by the card door since v0.12.0 (ADR 0021 wrote that debt where it lives) — and
the WHERE half the ask names is the set's OWN `acquisition` word (vendor 254 + drop 361 + quest 64 +
multiple 43 + unresearched 82 = exactly the 804 schematic rows, trainer exactly the 413, automatic
exactly the 23, over the user's own file `sqlite3 -readonly`). The scroll's OWN tooltip copies answer
the "where to get it" question EXACTLY ZERO times: **0 of 477** copies carry a vendor/zone/"sold·bought·reward·quest·drop·obtained"
WORD (regex census) — this DB owns NO vendor places, so naming a vendor would be ADR 0004's invented-answer
species; the honest answer goes as far as the SET's word says, and the tab note SAYS that zero.

Changed

- **The `recipes` door grew ONE flag `--learned` and ANSWERS where each recipe is learned from**
  (`feat(cli,db) 88cd52f`, TWO files `src/cli.rs` + `src/db.rs`, 81 ins / 4 del): the bytes are read
  THROUGH the card door's OWN machinery — SAME `from_str` decode shape, SAME decode-error WORDS, SAME
  `word_at`/`id_at` by-key helpers (ADR 0014's one-code-path restated at the learned facts: the tab
  column and the card block CANNOT drift about one row) — and the ONE new fact this DB owns,
  `learned_scroll_seen`, rides the SAME `live_name_price_of` reader the crafted join on this very door
  uses (`SQL_LIVE_NAME_PRICE`, tombstone guard included: 747 of the user's 804 scroll ids have an ALIVE
  row, 57 ride the DB-never-saw home APART, ADR 0004/0016's two-NULLs rule restated). FOUR serde-`skip`
  fields on `RecipeRow` ONLY: unasked the door's bytes stay PUT (pair 28/28 BYTE-IDENTICAL + 13/13 md5),
  asked they ADD (fixture window 12 993 → 13 383 B; the 8 rows the fixture never learned keep the fields
  ABSENT EVEN WHEN asked). ZERO new verb (usage grown on the `recipes` door entry), ZERO new SQL const
  (`SQL_RECIPE_ROWS` grew ONE selected column, the card's OWN SELECT rode PUT), ZERO new request (the
  replay kept the fixture tally PUT at 51 GETs / 17 recipe GETs — that unchanged tally IS the locality
  proof, ADR 0012); the flag rides parsed-and-ignored through the doors that never asked (`search sword
  --learned` == itself 188 == 188 B), and the CARD door — which answered learned-from UNASKED since
  v0.12.0 — rode PUT word-for-word (card twins BYTE-EQUAL: 1 507 == 1 507 / 1 433 == 1 433 / 1 211 ==
  1 211, the flag PARSES and the card IGNORES it).
- **The tab grew a LEARNED-FROM column between name and skill, answered by ONE `learn_cell`**
  (`feat(ui) ac2ea55`, TWO files, 55 ins / 3 del): the honest states are the FETCHED SET's words
  (TRAINER / AUTOMATIC / the SCROLL named BY VALUE with the set's own name + id) beside this DB's ONE
  fact (`this DB has the scroll's row` vs `this DB never saw this id`) beside the set's OWN source
  word (vendor / drop / quest / multiple / unresearched, BESIDE, never instead), and every gap states
  its OWN gap (`the set states NOTHING…` / `…names NO scroll` / `the set states no source word`); the
  column carries ZERO copper (money census over asked vs unasked windows: the SAME 25 money tokens on
  BOTH sides, ZERO learned-field copper — ADR 0015's contract has NOTHING to say here, measured); the
  tab ASKS `--learned` in its OWN argv (EXACTLY 1 argv site: a `cargo run -- recipes --icons --costs
  --learned` line answers the SAME words the column shows); the tab note grew ONE clause that NAMES
  the honest zero (no vendor places in this DB, 0 of 477 copies name one — measured, not asserted).
- **The column's header rides the frame's ONE recipe-header rule by JOINED selector** (`feat(ui)
  1266b38`, `ui/app.css`, 1 ins / 1 del): `th.col-learned` JOINS the six sibling `th`'s it sits among
  — ONE rule, ZERO second copy, ZERO new class, ZERO new colour token (the cell's looks ride the
  `mat-none` / `matname` classes the tab ALREADY draws, painted at `app.css` 382/383 PUT).
- **The smoke block's recipes step IS the tab's OWN argv and grew `--learned`** (`chore(ci) 56934fb`,
  ONE line MOVED, step count stays 52 + plant one PUT, ZERO new CI step — the card door already answered
  learned-from since v0.12.0): every number in the grown block comment was MEASURED on a FRESH mirror
  (port 9911) BEFORE the line landed (55/55 rc `0`, tally PUT 51 / 17, tab step 47 433 B asked vs 47 043
  B unasked this window, fixture learned shapes 132 = scroll 60 seen TRUE / 637 = scroll 2589 seen FALSE
  / 202 trainer / 334 automatic / the OTHER 8 rows keep ALL FOUR fields ABSENT); the through-rides and
  the pinned REFUSALS live on the scratch audits, NEVER on a green line (ADR 0011's split kept).
- **A FEATURE era moves the banner** (`chore 55b5480`, `Cargo.toml` + `Cargo.lock`, 2 ins / 2 del):
  `0.17.0 → 0.18.0`, the lock's OWN version line follows in the SAME commit, ZERO Rust line here.

Measured fresh BEFORE the tag: mirror replay of the LANDED block **52/52 rc `0** fresh 9932 (tally PUT 51
GETs / 17 recipe GETs — the learned facts ask NOTHING of the wire); exit map **41 doors = base 31 at the
SAME totals `0`×19 · `2`×5 · `4`×7** + the costs five (PUT into this era) + the learned five → **`0`×25
· `2`×5 · `4`×11** fresh 9972 (the EMPTY-table + no-row refusals GROW with the flag: a flag cannot turn a
refusal into an empty success; through-rides `search sword --learned` == `--costs` == itself SAME-BYTES,
card `recipe 637 --learned` SAME-BYTES); pinned pair vs the v0.17.0 tree (worktree @ TAGGED `473a63f`,
banner `0.17.0`) **28/28 BYTE-IDENTICAL + 13/13 md5-equal** unasked + the pinned binary **REFUSES all
THREE `--learned` shapes rc `2** "unknown flag --learned" — the BEFORE witness the flag is NEW not
renamed — asked fields ADD 3 382 → 3 568 B, unasked learned-byte census ZERO (fresh 9993); user file
UNCHANGED (`sqlite3 -readonly`: schema 8 · 19 258 · 4 602/14 656 · 1 240/1 240 · watch 134 · 4 344 +
258 · 0/0/0) with the learned census fresh over it (804/413/23 = 1 240 none silent · 747/804 alive · 0 of
477 where-words); UI witnesses PARSE OK + `col-learned` ×1 in html/js/css each + ONE `learn_cell` def +
ONE call + EXACTLY 1 `--learned` argv site (parse/grep ONLY, DOM NEVER WITNESSED); clippy **0 errors /
824 advice — MOVED from 822 because Rust GREW** (said so, gate OFF, ADR 0011's expected-set rule), `cargo
build` rc `0` naming ZERO at every commit. Era diff 8 files / 160 ins / 11 del. Ladder row owed and
MEASURED: the v0.17.0 FOLD push's own run (head `041e60b`) read **45455020142 SUCCESS** 5/5 in **10 min
49 s** (run #55, attempt 1, ONE run id, no CANCELLED sibling — 18:01:48Z → 18:12:37Z, quality 18:04:10Z
· linux 18:07:25Z · macos 18:08:27Z · test 18:08:41Z · windows 18:12:36Z closed it; Ubuntu-libs apt
lines 3 on quality/test/linux, skipped 2 macos/windows; the `test` job pressed exactly 52 `cargo run --`
steps — the folded block, recipes step PUT at `--icons --costs` ×1 census — its lint answered 0 errors /
870 `warning:` heads with 868 arrows to src/, the SAME tree locally (pinned worktree @ `473a63f`) answers
0 errors / 822 heads, so the heads ride the fresh all-targets compile and the advice SET did not move,
and the named build-warning set stayed ZERO in every build job); the era's OWN chain+tag run lands
FORWARD — measured in this era's fold, never chased here (ADR 0011's ladder). · **FOLDED post-tag on the PUSHED tree at `70d2f20`** (fresh 9942/9982/9994, real host untouched, user file read read-only): the era's OWN chain+tag run reads **45466798572 SUCCESS** 5/5 in **11 min 50 s** (run #56, attempt 1, ONE run id, NO CANCELLED sibling — 19:07:08Z → 19:18:58Z, head `70d2f20` = this record = the tag's target, verified via the remote's OWN `^{}` line (`a60d592e` payload 12 925 B → `70d2f20`); quality closed 19:09:23Z · linux 19:14:39Z · test 19:15:41Z · windows 19:16:43Z · the macos job STARTED LATE 19:12:12Z and **CLOSED the run at 19:18:57Z** — where jobs land is a SCHEDULING fact, said so; Ubuntu-libs apt lines 3 executed on quality/test/linux, SKIPPED 2 macos/windows; the `test` job pressed EXACTLY **52 `cargo run --` steps** — the landed block with its **ONE grown line**: `cargo run -- recipes --icons --costs --learned` (×1 census in the run's OWN log) — **the era's FIRST green CI line carrying the flag** (a MOVED line, NOT a new step: the card door already answered learned-from since v0.12.0), and its OWN JSON answers the four fixture learned shapes (`learned_type` ×4, `learned_scroll_seen` TRUE ×1 + FALSE ×1 riding APART); GitHub's OWN log reads `cost_copper":14496` + `cost_money":"1g 44s 96c"` (×2 list row + card) while my fresh mirror window reads 14 427 c / `1g 44s 27c` — bytes ride the run, tallies do not; the quality lint answered **0 errors / 873 heads (871 arrows to src/)** fresh all-targets vs **0 / 824 heads** warm-cache local on this tree — the heads ride the compile while the advice SET moved 822 → 824 because RUST GREW (said so, gate OFF, ADR 0011's expected-set rule); the FOUR build jobs printed **ZERO named warnings** — the set of ZERO stayed ZERO on GitHub's own builds). Post-tag mirror **52/52 rc `0**, ZERO NONZERO** (9942): tallies end where the crawl left them — **51 GETs, 17 recipe GETs, ZERO ADDED** — the learned facts ask NOTHING of the wire, the unchanged tally IS the locality proof; the learned tab step answers `matching 12` at **47 433 B** this window; cost census rode PUT (12/12 `cost_missing`, money 1/12 — 467 COMPLETE at 14 427 c / `1g 44s 27c`). Exit map **SAME 41-door totals `0`×25 · `2`×5 · `4`×11** (9982, fresh seed + EMPTY DB): base 31 at the SAME totals kept SIX eras in a row + costs five + learned five, through-rides SAME-BYTES, card 637 ride SAME-BYTES. Pinned pair **AGAIN 28/28 BYTE-IDENTICAL + 13/13 md5-equal** (9994 vs the pinned v0.17.0 frame @ TAGGED `473a63f`, BEFORE frame PUT: banner `0.17.0` · ZERO `learned_scroll_seen` in its `db.rs` · ZERO `--learned` in its `cli.rs`; this window's md5s: stats 6ba913f7 · stats --icons 32e2dc86 · stats --limit 3 89194bc6 · item 25 0b02173c · item 40 0c2ac523 · item 12809 2c1d01cd · status 973bb9be · watch list dc0cb5ab · refresh-twins ea136265 · search sword --where description 4351388a · Blacksmithing a28062d9 · recipe 132 --icons 84463d78 · recipe 638 d21b4486): the FOUR learned fields add ZERO bytes unasked (unasked learned-byte census ZERO), asked they ADD (3 377 → 3 563 B; `recipe 467 --learned` 1 209 == 1 209 SAME-BYTES), and the PINNED binary **REFUSES all THREE `--learned` shapes rc `2**` — the BEFORE witness, scratch audits only, NEVER a green line. **Remote tags 68 lines · 34 tags, ZERO moved** (`v0.18.0^{}` → `70d2f20`, `v0.17.0^{}` → `473a63f`, `v0.16.0^{}` → `4f3c217`, `v0.14.0^{}` → `c065815`, older anchors ride). CI on the pushed tree: **52 step-lines + plant one** PUT, the ONE grown `--learned` line ×1 in the run's OWN log. User file UNCHANGED (`sqlite3 -readonly`): schema 8 · 19 258 items · **0** deleted · 4 602/14 656 copies · 1 240 rows / 1 240 DISTINCT spell ids · learned **1 240 NOTNULL / 0 NULL** · kinds 804/413/23 · **747/804** ALIVE scroll rows · fresh regex re-read of the 477 copies: **0** carry where-words (sold|vendor|bought|reward|quest|drop|purchas|found in|obtained) — the honest zero CONFIRMED again on the pushed tree · watch 134 · twins 4 344 + 258 · `vendor_buy`/`price_trend_normal`/deleted 0/0/0. UI re-measures (parse/grep ONLY, DOM NEVER WITNESSED): PARSE OK · `col-learned` EXACTLY ×1 each in html/js/css · `learn_cell` ONE def + ONE call · `--learned` argv sites EXACTLY 1 · `data-tab=` attrs STILL 15 PUT. The fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder) — never chased here.

## v0.17.0 — the SEARCH TAB owns its list surface (icons move BETWEEN id and name, grow 24 → 32 px under id-scoped rules) AND the two recipe doors answer the TOTAL CRAFTING COST: ONE `--costs` flag, ONE `craft_cost` behind the tab column + card line, money ONLY beside a COMPLETE total · 2026-11-24 · tag `v0.17.0`

The user's tenth ask (verbatim, its own typos kept): "Somne items to work on for the next version:in
tahe search tab show the icons between ID and name instead. Also make those icons a little larger. In
the recipes tab and detail cards add a column with the total crafting cost based on live prcices." TWO
fact families ride ONE banner move: the icon position/size ([ADR 0031](./DECISIONS/0031-the-search-list-owns-its-icon-position-and-size.md),
census + SEVEN rejects) and the cost ([ADR 0032](./DECISIONS/0032-the-total-crafting-cost-on-the-recipe-doors.md),
flag/helper/states census + SEVEN rejects). The ask names BOTH icon neighbours (absolute placement,
not a swap hint) and says `a little larger` (a notch — the card's 72 px is the NEXT jump, rejected with
measures); it says `live prcices` — and the live layer `price_min_now` is EXACTLY why the stored min
never feeds the cost (ADR 0023 measured the two differing ON THE SAME row).

Changed

- **The icon cell rides BETWEEN the id and the name** (`feat(ui) f064e2c`, TWO files, 9 ins / 2 del):
  the `#hits` thead's `col-icon` th moves BEFORE `col-name` (`ui/index.html:107`) and `hit_row` draws
  its `iconcell` td BEFORE the `namecell` td — the SAME reorder in BOTH halves, in ONE commit, because
  a header label sits ABOVE its cell POSITIONALLY (table layout; the move-in-the-row-only alternative
  would make the header LIE — rejected at the ADR). ZERO CSS moved for the MOVE itself (measured before
  one line moved: the header's ONE rule at `app.css:227` is class-keyed and joined — order-independent).
  **The click stayed PUT word-for-word**: the opener button lives in its OWN `namecell` wherever that
  cell sits (ADR 0030's opener, the delegated split BY CLASS, `runCard_from_row`, the `item ID --cached`
  door — the pair's search doors BYTE-IDENTICAL + `search sword --costs` 188 == 188 B through-ride say
  so); the OTHER tables' theads/rows rode PUT (mini keeps `group | id | name`).
- **The Search table's row icons grow 24 → 32 px, its icon cell 34 → 44 px** (`feat(ui) fe1b278`,
  ONE file `ui/app.css`, 15 ins): TWO id-scoped rules — `#hits .listicon {32 px}` + `#hits td.iconcell
  {width: 44px}` — the ADR 0027 id-scoping lesson kept (a bare `.listicon` edit would move the Recipe
  rows' material + cooked cells too: 3 778 of them over the user's file): plain `.listicon` STAYS 24 px,
  `table.mini .listicon` STAYS 20 px, the card's 72 px + its 21 id rules ride PUT (grep census: 2 base
  rules PUT, 21 card rules STILL 21); the cell rides the SAME notch (44 − the base rule's 12 px padding
  = 32 content exactly); ZERO new class, ZERO new colour token, the SAME `icon_cell` draws.

Added

- **The two recipe doors grow ONE flag `--costs`** (`feat(cli,db) 5c068d5`, TWO files, 134 ins / 6 del —
  the era's Rust step): the usage tail grew on the TWO door entries ONLY (`recipes ... [--costs]`,
  `recipe SPELL_ID [--icons] [--costs]`) — ZERO new verb, the SAME doors the tab clicks (a second door
  the rows could DISAGREE through was rejected at ADR 0032); `Invocation.costs` + `bare_flag` + parse
  ONE line each. The cost: ONE `CostTally` + ONE `craft_cost(reagents)` BOTH doors call AFTER their OWN
  joins — Σ (count>1 ? count : 1) × the join's `price_now_copper`: the DB's **LIVE** layer (the ask says
  live; NEVER the stored `price_min`), ZERO new SQL, ZERO request (LOCAL doors: the replay kept the
  crawl's tally at **51 GETs / 17 recipe-file GETs PUT** — that unchanged tally IS the locality proof,
  ADR 0012). Money = the frame's OWN `money_of` beside the copper, riding ONLY when EVERY material has
  a live price (ADR 0015: money beside EVERY copper it labels); an incomplete set answers the COUNT
  `cost_missing` with words, NEVER an invented zero (ADR 0004) and NEVER money beside a count — the
  fixture card 132 measured `cost_missing 2` with `cost_copper`/`cost_money` ABSENT (serde's skip even
  strips an incomplete total's money fields WHEN asked). The THREE fields on `RecipeRow` + `RecipeCard`
  ride serde `skip_serializing_if` — unasked the answer keeps its bytes EXACTLY (pinned pair **28/28
  BYTE-IDENTICAL + 13/13 md5-equal** vs the v0.14.0 worktree @ TAGGED `c065815`, fresh 9911; asked bytes
  ADD: `recipes --limit 3` 3 377 → 3 428 B, `recipe 467` 1 209 → 1 272 B; the PINNED binary REFUSES all
  THREE `--costs` shapes rc `2` `unknown flag --costs (run help to see the verbs)` — the BEFORE witness
  the flag is NEW not renamed, measured on the scratch pair, NEVER a green CI line, ADR 0011's split).
  Schema **`8` PUT** (read-only re-read says `8`): cost is DERIVED at answer time, NEVER a stored
  column (the stored-cost alternative would AGGE behind the live twin — the ADR's measure). The count
  multiplier rides the set's OWN stated `count`: the fresh user census read 3 778/3 778 material cells
  STATING a count (1 264 × 1 / 2 514 × >1 / **0 NULL**) — so "NULL reads as ONE" is a stated rule,
  never a measured need.
- **The Recipes tab grows a `col-cost` column and the recipe card a cost LINE** (`feat(ui) 96496cb`,
  TWO files, 44 ins / 7 del): ONE `cost_cell(one, mats)` answers BOTH surfaces — the tab td AND the
  card's `rcardcost` div — FOUR honest states: complete rides `money_cell` (words + the EXACT copper
  on hover), partial `cost incomplete - N of M materials have no live price`, all-unpriceable
  `no live prices yet - the price refresh must write them`, empty `nothing to cost - the set states
  no materials` — COUNTS with words, ZERO money beside a count (ADR 0015's OTHER half). The tabs ASK:
  tab argv `["recipes","--icons","--costs"]` + card `["recipe",N,"--icons","--costs"]` — EXACTLY 2
  `--costs` sites in the UI, so a `cargo run -- recipes --icons --costs` / `cargo run -- recipe N
  --icons --costs` line answers the SAME bytes (ADR 0014's one-code-path restated at the card); the
  tab's note grew ONE clause naming the cost rule beside every other column's truth (ADR 0019's note
  discipline kept).
- **The cost's paint rides the frame's OWN looks** (`feat(ui) 446f85d`, TWO files, 18 ins / 6 del):
  `th.col-cost` JOINS the ONE recipe-header rule and `.rcardcost` JOINS the rcard words rule (ONE look,
  joined selector, ZERO second copy — the v0.16.0 era's own frame lesson kept), and ONE new class
  `.costnote` (italic like the mat-none sibling it sits under, ZERO new colour token) carries the THREE
  WORD states — they are notes, not chips, because the counts they carry ride words beside them and
  NEVER money; the JS class string moved costchip → costnote in the SAME commit (drawn words ride PUT).
- **CI grows THREE `--costs` step-lines 49 → 52, plant line stays ONE** (`chore(ci) 4b6c024`, ONE
  file, 50 ins): the list step = the tab's OWN argv `cargo run -- recipes --icons --costs` after the
  v0.14.0 tab step, and TWO card steps `recipe 467 --costs` (the COMPLETE card) + `recipe 132 --icons
  --costs` (the honest-PARTIAL) after the v0.12.0 card quartet — every number quoted in the block's
  comments was MEASURED on a FRESH mirror BEFORE the block landed (driver parsed the committed 49 and
  pressed THESE THREE extra: 52/52 rc `0`, tally PUT, 12/12 rows carry `cost_missing`, money rides 1/12
  — the fixture's cost rides the RUN's moving price seeds: 14 604 copper / `1g 46s 4c` one window vs
  19 340 / `1g 93s 40c` the next, bytes 47 017 / 1 269 / 7 345 vs 47 027 / 1 272 / 7 347 — bytes ride
  the run, TALLIES do not); the rc-2 refusal pair stays measured-on-scratch, not a green line.

Measured (the era's OWN witnesses — fresh ports 9931/9941/9951/9961/9995/9911, FRESH processes/DBs,
ZERO real-host for the audit crawl):

- **Mirror, committed block replayed (fresh 9961): 52/52 rc `0`, ZERO NONZERO** (parse: 52 step-lines
  committed, plant one; presses UNCHANGED; fixture tally ends where the crawl left it **51 GETs / 17
  recipe GETs, ZERO added** = the cost doors ask NOTHING); the pre-landing candidate mirror (9931)
  measured the SAME 52/52 with the THREE new shapes BEFORE the block landed — the honest order the CI
  comment names.
- **Exit map fresh 9995: 36 doors = the BASE 31 at the SAME totals `0`×19 · `2`×5 · `4`×7** (every era
  since v0.15.0 kept these — kept AGAIN) + the era's FIVE `--costs` shapes: `0`×3 (`recipes --costs
  --limit 3`, `recipe 467 --costs`, and `search sword --costs` — the through-ride: flag PARSES and the
  door ignores, answers BYTE-EQUAL, 188 == 188 B) + `4`×2 (`recipe 999999 --costs` = the door's OWN
  no-row words grown with the flag, and `recipes --costs` over the EMPTY recipe table = the SAME no-rows
  refusal BEFORE any rows read — the flag cannot turn a refusal into an empty success, ADR 0004's
  rule). Money census over the doors' OWN answers: **0 pairing defects** grown with the new cost
  answers (the 12/13 `cost_missing` counts wear ZERO money).
- **Pinned v0.14.0 pair (fresh 9911, rebuilt worktree @ TAGGED `c065815`): 28/28 BYTE-IDENTICAL + 13/13
  md5-equal** (md5s pinned in this record: `stats` 83e3e784 · `stats --icons` 3cef3911 · `stats --limit
  3` b490fe3e · `item 25 --cached` 6f14fe9d · `item 40` 5ad258b3 · `item 12809 --cached` a22fd7b4 ·
  `status` 48bba880 · `watch list` dc0cb5ab · `refresh-twins` ea136265 · `search sword --where description`
  51482bc0 · Blacksmithing door ce77da4b · `recipe 132 --icons` ded6e551 · `recipe 638` d21b4486) — the
  cost fields adding ZERO bytes unasked, measured.
- **User file UNCHANGED** (`sqlite3 -readonly`, NEVER written, NEVER crawled): schema `8` (meta key
  `schema_version`) · 19 258 items · 4 602 tooltip copies / 14 656 without · 1 240 recipes / **1 240
  DISTINCT** `spell_id` · watch **134** · `vendor_sell` 4 231 · `price_min_now` **4 344** + **258**
  checked-empty · `vendor_buy` **0** · trend **0** · deleted **0**; the cost census over the SAME read-only
  set: **3 778 material cells → 3 642 live-priced, 136 WITHOUT live = 135 alive rows with NULL-live + 1
  id with NO row AT ALL** — said so honestly: an earlier dump read mis-split this 136/0, the fresh re-read
  splits 135/1, the ADR carries the fresh split) and rows **1 146 complete / 94 partial / 0 all-unpriceable**,
  counts 1 264 × 1 / 2 514 × >1 / 0 NULL.
- **UI launch witnesses (parse/grep ONLY — the webview NEVER renders in the build room, DOM cost NOT
  WITNESSED, NOT CLAIMED, the rule every record since v0.14.0 carries)**: `node --check` PARSE OK; thead
  `col-icon` between `col-id`/`col-name` grep-true; `hit_row` draws `iconcell` before `namecell`; TWO
  `#hits` icon rules; the TWO base rules PUT (24 px / 34 px); `table.mini` 20 px PUT; the card's 72 px +
  **21 id rules STILL 21**; `col-cost` EXACTLY ×1 in html/js/css; `--costs` argv sites EXACTLY 2; `data-tab`
  attrs STILL 15; the joined opener rule STILL ONE; nameplates STILL 7.
- **Builds named ZERO on every commit** (`cargo build` rc `0`; the hard-link incremental-cache notice is
  the FS artifact, never a named warning); `cargo clippy --all-targets` **0 errors / 822 advice lines —
  the number MOVED from the 811 of v0.16.0 because Rust GREW this era** (stated honestly, ADR 0011:
  expected-sets claimed only where a truth of ZERO holds; `-D warnings` gate stays OFF).
- **Measured DEFECTS: ZERO.** Said-so NOTES (not defects): the map's no-argv door `[]` HANGS because it
  LAUNCHES THE GUI — NEVER a CLI shape in an audit; bare `search` answers rc `0` (the empty-word search is
  legal); an unwatched `watch drop` answers rc `0` idempotent — the era's map rode TRUE usage/refusal doors
  (`live-search` bare rc `2`, `undelete-item 25` rc `4`) for those two slots.
- **The ladder row OWED by the v0.16.0 FOLD — measured (run #53 = 45268096674, push head = `2b18a7e`,
  the fold's OWN commit)**: attempt 1 — the **macos job CANCELLED by GitHub** (0 steps, EMPTY log,
  `ended_at` null: a SCHEDULING fact of GitHub cancelling the job, NOT a tree fact — the OTHER 4 jobs
  SUCCESS, the `test` job pressing **49 `cargo run --` steps green** on the pushed fold tree); attempt
  2 (via `gh run rerun --failed`) = **SUCCESS 5/5**: run started 2026-11-24T15:02:39Z, macos job (id
  138539803263, attempt 2) re-created 15:02:44Z and started 15:12:48Z, run closed at **15:19:55Z**; the
  macos re-run's own log: **12 end-actions, 11 success + ONE skipped** (the Ubuntu-libs installer's
  inner action — macos never builds it), apt line **0** on the macos log. Where jobs land stays a
  scheduling fact, said so rather than smoothed.

**Chain + honest close:** banner MOVED `0.16.0 → 0.17.0` (`chore ef9da01`; Cargo.lock's OWN line follows
in the SAME commit; ZERO Rust line in THIS commit); ADR 0031 + 0032 carry the censuses + SEVEN rejects
each; pointers: 0014/0015/0021/0025/0027 GROWN, 0016/0023/0030 RIDDEN. Tags never moved. Chain: `f064e2c`
feat(ui) · `fe1b278` feat(ui) · `5c068d5` feat(cli,db) · `96496cb` feat(ui) · `446f85d` feat(ui) ·
`4b6c024` chore(ci) · `ef9da01` chore · this record + tag `v0.17.0`.

**FOLDED — measured post-tag on the PUSHED tree at `473a63f` (FRESH ports 9922/9962/9993, FRESH
processes/DBs; the tag's tree verified through the remote's OWN `^{}` line `1bc3a11d…` → `473a63f`, tag
object `1bc3a11d`, payload 13 152 B).** The era's OWN chain+tag run reads **45445146139 SUCCESS**, 5/5
jobs green in **18 min 7 s** (17:25:10Z → 17:43:17Z, run **#54**, attempt 2 — the era's OWN run took
TWO attempts of ONE run id, read and reported as CANCELLED-then-green-rerun, not smoothed: attempt 1's
**macos job CANCELLED by GitHub** (job 138626737972, 15 min 0 s queue→cancel, 0 steps, log not found,
`ended_at` null — "The job was not acquired by Runner of type hosted even after multiple attempts" +
FOUR capacity annotations, GitHub's scheduling fact NOT a tree fact) with the OTHER 4 jobs SUCCESS, the
`test` job 8m4s green over the 52-step block; attempt 2 via `gh run rerun --failed` = SUCCESS 5/5, the
macos RE-RUN job 138638295644 created 17:25:15Z, started 17:35:19Z after the capacity wait, 7 min 58 s,
and **CLOSED the run at 17:43:17Z — the first macos-closed run in the measured chain**, a scheduling fact
said so; per-job durations as GitHub reports them: test 8m4s · linux 6m34s · windows 7m7s · quality 2m46s
· macos 7m58s). Each job answers **12 end-actions, 11 success + ONE skipped** — every skipped one the Rust
-toolchain installer's OWN inner action (`__dtolnay_rust-toolchain.__run_3`, `__run_2` on windows), never
a workflow step; Ubuntu-libs `apt-get` lines 3 each on the test/quality/linux logs, **0** on macos/windows
(measured this window; the line count rides GitHub's OWN log content). The `test` job pressed exactly
**52 `cargo run --` steps** incl the era's THREE `--costs` ones, and GitHub's OWN test-job log reads
`recipe 467 --costs` answers `cost_copper":17655` + `cost_money":"1g 76s 55c"` (×2 = the list row + the
card) and `cost_missing` 0×2 · 1×7 · 2×5 — my fresh mirror's window reads 17 493 c / `1g 74s 93c` for the
same recipe: bytes ride the run, tallies do not. Post-tag mirror **52/52 rc `0`, ZERO NONZERO** (9922:
driver's OWN parse 52 step-lines committed + plant one, presses UNCHANGED; tally PUT **51 GETs / 17
recipe GETs ZERO added** = the locality proof; cost census **12/12 rows carry `cost_missing`, money
1/12** — 467 COMPLETE at 17 493 c / `1g 74s 93c`, the three `--costs` steps 47 043 / 1 274 / 7 350 B this
window). Exit map **36 doors = the BASE 31 at the SAME totals `0`×19 · `2`×5 · `4`×7** (9962) + the era's
FIVE `--costs` shapes `0`×3 + `4`×2 (`search sword --costs` through-ride BYTE-EQUAL **188 == 188 B**;
`recipe 999999 --costs` = the door's OWN no-row words grown with the flag; `recipes --costs` over the EMPTY
recipe table = the SAME no-rows refusal BEFORE any rows read — the flag cannot launder a refusal into an
empty success). **The pinned v0.14.0 pair 28/28 BYTE-IDENTICAL + 13/13 md5-equal** (9993 vs the worktree
@ TAGGED `c065815`: this window's md5s `stats` 233a4da1 · `stats --icons` e386e0f8 · `stats --limit 3`
15bcb553 · `item 25 --cached` 30166ade · `item 40` 27a39fef · `item 12809` 1960e408 · `status` f34671f0
· `watch list` dc0cb5ab + refresh-twins ea136265 STABLE across windows · `search sword --where description`
e6fdef6c · Blacksmithing e4cf14ef · `recipe 132 --icons` 958a7ffc · `recipe 638` d21b4486 deterministic);
the PINNED binary REFUSES all THREE `--costs` shapes rc `2` `unknown flag --costs (run help to see the
verbs)` — the BEFORE witness the flag is NEW not renamed, measured on the scratch pair, NEVER a green CI
line (ADR 0011's split); asked bytes ADD (`recipes --limit 3` 3 377 → 3 428, `recipe 467` 1 209 → 1 272 B);
pinned frame PUT (banner `0.14.0` at `c065815`, 19 `data-tab` attrs, ZERO `cost_copper` in its `db.rs`).
**Tag census 33 tags / 66 remote lines, ZERO moved** (`v0.17.0^{}` → `473a63f`, `v0.16.0` → `4f3c217`,
`v0.15.0` → `eaeee89`, `v0.14.0` → `c065815` ride PUT). CI on the pushed tree: **52 step-lines + plant one
PUT**; user file UNCHANGED (`sqlite3 -readonly`, NEVER written, NEVER crawled): schema 8 · 19 258 · 4 602/14
656 · 1 240/1 240 · 134 · 4 231 · 4 344 + 258 · `vendor_buy`/trend/deleted 0/0/0; UI witnesses re-measured
(parse/grep ONLY — the webview NEVER renders in the build room, DOM/IPC of the moved column and the cost
line NOT WITNESSED, NOT CLAIMED): PARSE OK · 2 `#hits` icon rules · `col-cost` ×1 · `.costnote` ×1 · `data-tab`
15 PUT · joined opener rule STILL ONE. The fold's OWN push starts the NEXT run — measured in the NEXT era's
record (ADR 0011's ladder), NEVER chased here.

## v0.16.0 — the SEARCH ROWS open their windows BY NAME: the name cell becomes the opener button, the separate `card` chip label dies, and the look rides the recipe name's ONE rule by JOINED selector · 2026-11-23 · tag `v0.16.0`

The user's ninth ask: "make it so in the search results I can click the item name just like it is
for the recipes." The Recipes tab already answers by its names (ADR 0025 drew the recipe name cell
AS the click target); v0.15.0 gave the search rows an opener BESIDE a plain-text name — a chip LABELED
`card` riding `.rowact`'s chip-box furniture (measured off the tree at `00f94ba` before one line moved:
`td.namecell` = name text + `view` anchor + watch chip + `pipbtn` chip; the handler split, `runCard_from_row`
and the `item ID --cached` door were already there PUT; SEVEN nameplates + 8 sections; `hit_row` ONE caller).
ADR 0030 keeps the census and the SEVEN rejected alternatives with measures.

Changed

- **The name cell becomes the opener** (`feat(ui) f78a6b0`, ONE file `ui/app.js`, 14 ins / 7 del): the
  search row draws `<button class="pipbtn" data-id>NAME</button>` FIRST in the cell — the SAME `data-id`
  the watch half carries, the label fallback riding the recipe cell's OWN shape (`name || hit.id` — a
  clickable name is never blank). The `card` word and the trailing chip die with it; `view` and the watch
  toggle stay PUT. **The click's other half stayed PUT word-for-word**: class, delegated handler split
  BY CLASS, `runCard_from_row`, the window's `card-id` field, `runCard(false)`, the `item ID --cached`
  door — ADR 0014's ONE code path kept, NOT grown. The search note moved with the surface (ADR 0019's
  rule): "each row's OWN NAME is its window opener (click it like the Recipes tab's names open theirs)".
- **The look is ONE joined rule, never a second copy** (`feat(ui) 239c2a4`, ONE file `ui/app.css`, 15
  ins / 14 del): `#recipe-hits tr td button.openrecipe` gains `#hits tr td button.pipbtn` in its selector
  list — the frame already joins selectors (its `th.col-job, th.col-recipe, ...` header rule is the
  precedent) — so the two names are ONE click shape: gold, `font: inherit`, dotted underline, no box,
  and NO hover on either (measured: `button.openrecipe` never HAD a hover rule; the chip's OWN gold hover
  died with the chip — "just like the recipes" rides the recipe shape EXACTLY). The chip-box TWO rules
  DIED; ZERO new rules, ZERO new colour tokens.
- **CI stays PUT at 49 step-lines + plant one** — ZERO door argv, ZERO fixture line, ZERO CI line; the
  mirror's OWN parse and GitHub's OWN test-job log both say 49. **The ladder row owed by the v0.15.0
  fold is now MEASURED:** the v0.15.0 fold push's own run **45260568565 SUCCESS**, 5/5 jobs green in
  **10 min 57 s** (20:33:18Z → 20:44:15Z, run **#51**, attempt 1, ONE run id, no CANCELLED sibling,
  head `00f94ba` = that FOLD commit, whose tree carries the tagged `eaeee89`); per-job ends `test` → 20:38:20Z
  · macos → 20:40:43Z · quality → 20:42:13Z · linux → 20:43:08Z · **windows → 20:44:14Z — the windows job
  CLOSED this run** (a scheduling fact, said so — the FIRST windows-closed run in the measured chain: the
  v0.14.0 era run closed on quality, its fold run closed on macos, the v0.15.0 run closed on linux). Each
  job answers **12 end-actions, 11 success + ONE skipped** (every skipped one the Rust-toolchain installer's
  OWN inner action `__dtolnay_rust-toolchain.__run_2/3`, never a workflow step); Ubuntu-libs apt line 7 on
  `test`/quality/linux logs, 0 on macos/windows. The `test` job pressed exactly **49 `cargo run --` steps**
  (the era moved ZERO CI line), and its step answers read 12 976 B (`recipes`) / **46 776 B (`recipes --icons`,
  ALL 12 of matching 12)** / 2 171 B (`--offset 10`) — the bytes ride the run's seed (my mirror: 46 793 B),
  the tallies do not.
- **The doors moved ZERO BYTES** (fresh 9911/9941/9971, FRESH processes/DBs, ZERO real-host for the crawl):
  mirror **49/49 rc `0`, ZERO NONZERO** (9811-style parse: 49 step-lines committed, ZERO moved, plant one;
  presses UNCHANGED 4/3/5/`rate_limited`1 · 5/5/7 complete · 8/8 pages/**8 SAME copy**/0 written; tallies
  end where the crawl left them **51 GETs / 17 recipe-file GETs, ZERO added** = locality proof; census 12/6/4/0/0).
  Exit map **SAME 31-door totals `0`×19 · `2`×5 · `4`×7** (fresh 9941; this era grew **ZERO new door shape** —
  the name click rides the door it already rode; the eight carried shapes re-measure `0`×7 + `4`×1: `recipes
  --icons` 46 793 B = ALL 12 of matching 12, `--limit 0` 0 rows at 52 B rc `0` EMPTY not 4, EMPTY-DB rc `4`)
  with money **0 pairing defects**, counts 19/19/19 wearing none. **Pinned v0.14.0 pair AGAIN 28/28 BYTE-IDENTICAL
  + 13/13 md5-equal** (fresh 9971 vs the worktree @ TAGGED `c065815`, banner `0.14.0` PUT, NINE nameplates = the
  BEFORE witness): nine card doors 2 124 / 7 330 / 6 673 / 4 107 / 643 / 1 209 / 1 155 / 6 740 / 4 033 B, **the
  item doors `item 25/40 --cached` 4 341 / 4 076 B and the search doors 185/182 B measured byte-identical on
  BOTH binaries** (the name-button era touched not one answer byte), unbounded `recipes --icons` **46 793 B = ALL
  12 of matching 12 on BOTH binaries**; user file md5s UNCHANGED through BOTH binaries (LOCAL doors, ZERO requests):
  `stats` be44e700 · `item 25 --cached` 82e349c1 · `search` 5d8e2281 · `watch list` 02b3e228 · `recipes --limit 3`
  bbc17f2d · Blacksmithing c1fe9d13. The user's file census UNCHANGED (`sqlite3 -readonly`, NEVER written, NEVER
  crawled): schema **8** · 19 258 · 4 602 copies / **14 656 without** · 1 240/1 240 · 1 240 `learned_json` · watch
  **134** · `vendor_sell` 4 231 · `price_min_now` 4 344 + 258 price-less · `vendor_buy` **0** · trend **0** · deleted
  **0** · `sync_state` 6.
- **UI launch witnesses** (parse/grep ONLY — the webview NEVER renders in the build room, DOM/IPC cost NOT
  WITNESSED, same rule the v0.15.0/v0.14.0 records carry): `node --check` PARSE OK; `>card</button>` label count
  **ZERO**; the name-button draw EXACTLY 1 (class `pipbtn` + `data-id`); the ONE joined selector `button.openrecipe,
  #hits tr td button.pipbtn` = 1; standalone `button.pipbtn` rule blocks **ZERO** and `button.pipbtn:hover` **ZERO**
  (died with the chip); `.pip`/`.pip-closed` still 2; nameplates still **SEVEN**; `data-tab` attrs still **15**
  (7 + 8, `writes` rides three); closers still 2; the `openrecipe` draw PUT; ADR 0027's 21 id-scoped rules **STILL
  21** (72/39 px); Search tab's `--limit 40` PUT; `recipes-pager` 0. Builds named **ZERO** on every commit (FS notice
  aside); `cargo clippy --all-targets` the SAME **0 errors / 811 advice** rc `0`. ZERO Rust, ZERO SQL, ZERO wire,
  ZERO schema (`8` stays), ZERO exit code, ZERO money formatter, ZERO request rule, ZERO fixture line, ZERO CI step.
- **Measured defects: ZERO.** Banner MOVED `0.15.0 → 0.16.0` (`chore fecb6c2`; the lock's OWN version line follows
  the banner in the SAME commit — settling `0.14.0 → 0.16.0` in one jump, the lock having lagged one banner since
  v0.15.0's build, a house note kept honest). ADR 0025 gained a GROWN pointer (its "the name cell IS the click target"
  now covers BOTH tables), 0029 a CHANGED pointer (the opener's LABEL moved onto the name, its LOOK onto the recipe
  look), 0021/0027 RIDDEN pointers; tags never moved. Chain: `f78a6b0` feat(ui) · `239c2a4` feat(ui) · `fecb6c2` chore
  · this record + tag `v0.16.0`.

**FOLDED — measured post-tag on the PUSHED tree at `4f3c217` (fresh ports 9921/9951/9981, FRESH
processes/DBs; the tag's tree verified through the remote's OWN `^{}` line `d5fab777…` → `4f3c217`, tag
object `d5fab777`, payload 9 559 B).** The era's OWN chain+tag run reads **45265336918 SUCCESS**, 5/5
jobs green in **9 min 50 s** (21:01:18Z → 21:11:08Z, run **#52**, attempt 1, ONE run id, no CANCELLED
sibling, head = this record = the tag's target) — the SHORTEST measured run in the chain so far, and the
**linux job CLOSED it at 21:11:08Z** (the second linux-closed run, after v0.15.0's own: where jobs land
is a scheduling fact, said so rather than smoothed; ends quality → 21:03:32Z · macos → 21:07:52Z · `test`
→ 21:08:28Z · windows → 21:10:38Z). Each job answers **12 end-actions, 11 success + ONE skipped** — every
skipped one the Rust-toolchain installer's OWN inner action (`__run_2` windows, `__run_3` the others), never
a workflow step; Ubuntu-libs 7 on `test`/quality/linux logs, 0 on macos/windows. The `test` job pressed exactly
**49 `cargo run --` steps** (ZERO CI line moved by the era — the block stayed PUT) and GitHub's OWN test-job log
step answers read `recipes` 12 992 B / **`recipes --icons` 46 792 B, ALL 12 of matching 12** / `--offset 10` 2
173 B — my mirror's 46 793 B: bytes ride the seed, tallies do not. Post-tag mirror **49/49 rc `0`, ZERO NONZERO**
(9921: parse 49 step-lines committed, ZERO moved, plant one; presses UNCHANGED; **51 GETs / 17 recipe GETs ZERO
added**; census 12/6/4/0/0). Exit map **SAME 31-door totals `0`×19 · `2`×5 · `4`×7** (9951; eight shapes AGAIN
`0`×7 + `4`×1, `--limit 0` 0 rows 52 B rc `0` EMPTY not 4, EMPTY-DB rc `4`) with money **0 defects** (counts
19/19/19 wearing none). **The pinned v0.14.0 pair AGAIN 28/28 BYTE-IDENTICAL + 13/13 md5-equal** (9981 vs the
worktree @ TAGGED `c065815`: item doors 4 341/4 076 B and search doors 185/182 B identical on BOTH binaries,
`recipes --icons` 46 793 B = ALL 12 of matching 12 on BOTH; user md5s UNCHANGED be44e700/82e349c1/5d8e2281/02b3e228/bbc17f2d/c1fe9d13).
**Tag census 32 tags / 64 remote lines, ZERO moved** (`v0.16.0` → `4f3c217`); CI on the pushed tree: **49 step-lines
+ plant one** PUT; user file UNCHANGED (schema 8 · 19 258 · 4 602/14 656 · 1 240/1 240 · 134 · `vendor_buy`/trend 0
— `sqlite3 -readonly`, never written, never crawled); UI witnesses re-measured PARSE OK + card-label count ZERO + ONE
joined selector + 21 id rules STILL 21 + `--limit 40` PUT (DOM/IPC NOT WITNESSED). The fold's OWN push starts the NEXT
run, measured in the NEXT record (ADR 0011's ladder).

## v0.15.0 — the CARD WINDOWS stop being tabs: a row click floats the card OVER the tab it came from, the two card nameplates die, and the doors answer BYTE-IDENTICAL · 2026-11-23 · tag `v0.15.0`

The user's eighth ask: "make the recipe card no longer a tab but a window-in-window overlay when
clicking a recipe in the Recipes tab — the same for the search: clicking an item should pull up a
picture-in-picture item card instead of the item card being a whole tab." A card's WHAT was decided
at v0.12.0 (ADR 0025); this ask is its WHERE, measured off the tree at `e449b60` before one line
moved: the strip answered **NINE nameplates**, **TWO of them ARE card windows**, and ADR 0018's
`show_tab` loop (the ONE truth, 10 `data-tab` sections) hides every other section the moment a card
tab turns on — so clicking a row and opening its card tab **hides the list the click came from**
(`display: none` gets no events: the frame's own comment above app.js says so, the clicked row
vanishes beside its own window). The cure the ask names: the window opens ON the tab that is already
in front. Measured too: the search rows carried **ZERO** open-a-card affordance today, while the
recipe rows already ride the `openrecipe` button + ONE delegated handler; and ADR 0027's **21
id-scoped `#recipe-card` rules** are id-scoped, NOT tab-scoped — they can ride an overlay untouched.

Changed

- **The two card nameplates die; the windows ride the clicks** (`feat(ui) b5bcb25`, TWO files
  `ui/index.html` + `ui/app.js`, 89 ins / 15 del): the `tab-card` / `tab-recipe-card` buttons die
  (strip NINE → **SEVEN** nameplates) and the two sections drop their `data-tab` — ADR 0018's loop
  NEVER sees a card window again; the windows' visibility is held by `open_pip`/`close_pip` ALONE
  (`pip-closed` hides with the frame's OWN `display: none` mechanism, `pip` floats). Each window
  grows its OWN `Close this window` button — the ONLY closer: closing hides the window back where
  it was born, the tab underneath stays where it was. The recipe click stays EXACTLY PUT (button,
  delegated handler, door `recipe SPELL_ID --icons`) with ONLY `show_tab("recipe-card")` →
  `open_pip("recipe-card")`; the search row grows the opener it never had (measured ZERO today):
  a `pipbtn` button carrying the SAME item id as the watch toggle, and the ONE delegated handler
  over `#hits` splits the halves BY CLASS — the opener fills the window's field and lands on
  `runCard(false)` = `item ID --cached`, ZERO requests, the window answers offline like its door.
  Notes move with the surfaces (ADR 0019's rule). **ZERO Rust line, ZERO `SQL_` const, ZERO wire
  struct, ZERO schema line (`8` stays), ZERO exit code, ZERO money formatter, ZERO request rule,
  ZERO fixture line, ZERO CI step.** ADR 0029 keeps the decision, the census table and the SEVEN
  rejected alternatives with their measures (restyle-with-nameplates-left, switch-underneath,
  second renderer — ADR 0014's drift, new door/flag — the pinned pair measures the doors
  BYTE-IDENTICAL so the window IS a paint fact, whole-cell clicks — the delegated pattern's
  `event.target` is the button, re-parent — `position: fixed` floats without moving a node,
  auto-close — a window with a hidden second lifecycle answers nothing about why).
- **The overlay's paint is the frame's OWN silhouette again** (`feat(ui) 6b4f50c`, ONE file
  `ui/app.css`, 32 ins, FOUR rules): `.pip` floats the SAME `.card` panel — fixed inset, lit-brass
  trim (`--edge-lit`), gold hairline, DEEPER shadow than a laid panel — so the window sits visibly
  IN FRONT of its tab: picture in picture; `button.pipbtn` rides `.rowact`'s furniture. ZERO new
  colour token, ZERO new mechanism, ZERO `index.html`/`app.js` line in this commit.
- **CI stays PUT at 49 step-lines + plant one** — this era grew ZERO door argv, so the smoke block
  did not move; the mirror's OWN parse says so, and measured **49/49 commands rc `0`, ZERO
  NONZERO** on fresh port **9711** with stage presses UNCHANGED (budget-3 recipes 4 / 3 / 5 /
  `rate_limited` 1 · resumed-from-3 5 / 5 / 7 complete · re-pull 8 requests / 8 pages / **8 the
  SAME copy** / 0 written), the fixture's tallies ending where the crawl left them — **51 GETs,
  17 recipe-file GETs, ZERO added** = the locality proof — census recipe 12 / item 6 / copies 4 /
  `vendor_buy` 0 / trend 0.
- **The exit map at the SAME 31-door totals `0`×19 · `2`×5 · `4`×7** on fresh port **9741** (fresh
  seed + fresh EMPTY DB + a DEAD port): ZERO door fact moved, and v0.14.0's OWN eight shapes answer
  AGAIN **rc `0`×7 + rc `4`×1** (`recipes` 12 968 B · `recipes --icons` 46 768 B = **ALL 12 of
  matching 12** · `--limit 0` 0 rows at 52 B rc `0` · `--limit -1` 12/12 · `--limit 12 --icons` the
  SAME 46 768 B · `--offset 10` 2 of 12 · `--profession Enchanting --icons` 2 of 2 at 4 632 B ·
  EMPTY-DB rc `4`); this era grew **ZERO new door shape** (the window rides existing doors). Money
  over the door's OWN answers: **0 pairing defects**, counts 19/19/19 with **none wearing money**.
- **The answers move ZERO BYTES, measured as the strong pair** (fresh port 9771 + ONE fresh DB):
  the PINNED v0.14.0 tree (worktree at the TAGGED `c065815`, its OWN build green ZERO named, banner
  `0.14.0` PUT, NINE nameplates + the card tabs PRESENT = the BEFORE witness) vs the new tree →
  **28/28 BYTE-IDENTICAL, ZERO DELTAs** (the nine card doors 2 124 / 7 330 / 6 673 / 4 107 / 643 /
  1 209 / 1 155 / 6 740 / 4 033 B, the recipes doors in BOTH shapes — unbounded `recipes --icons`
  **46 793 B on BOTH binaries** — and the pre-existing set `status` 1 242 / `stats` 1 773 / `item
  25/40 --cached` 4 341 / 4 076 / `search` 185 / 182 / `watch list` 8) — plus **13/13 md5-equal**
  through BOTH binaries over the user's OWN file (LOCAL read-only doors, ZERO requests). The pair's
  surface census rides too: pinned `data-tab="recipe-card"` PRESENT / `pip-closed` ABSENT / `open_pip`
  ABSENT vs new ABSENT / PRESENT / PRESENT, banners `0.14.0` PUT vs `0.15.0` MOVED.
- **UI launch witnesses** (parse/grep ONLY — the webview NEVER renders in the build room, DOM/IPC
  cost stays **NOT WITNESSED**): `node --check` PARSE OK, SEVEN nameplates, 15 `data-tab` attrs
  (7 buttons + 8 sections), ZERO `data-tab="card"`/`"recipe-card"`, ZERO `show_tab("card")`/`"recipe-card"`
  sites, `open_pip`/`close_pip` 3 each, 2 closers, the `pipbtn` census, FOUR CSS rules, ADR 0027's
  **21 id-scoped `#recipe-card` rules STILL 21** (`.listicon` 72 / `.noicon` 39 px), `recipes-pager`
  0, the Search tab's `--limit 40` PUT. The user's file census UNCHANGED: schema **8** · 19 258
  items · 4 602 copies / **14 656 without** · 1 240 recipes / 1 240 distinct spell ids · `learned_json`
  1 240 set · watch **134** · `vendor_sell` 4 231 · `price_min_now` 4 344 + 258 price-less · pending
  0 · `vendor_buy` 0 · trend 0 · tombstoned 0 (`sqlite3 -readonly`, NEVER written, NEVER crawled).
  Builds named **ZERO** on every commit (FS notice aside); clippy the SAME **0 errors / 811 advice**.
- **CI ladder, owed row MEASURED:** the v0.14.0 fold push's own run **45222898599 SUCCESS**, 5/5
  jobs green in **17 min 36 s** (17:00:47Z → 17:18:23Z, run #49, attempt 1, ONE run id, no
  CANCELLED sibling, head `e449b60` = that FOLD commit); per-job ends quality → 17:02:41Z · linux
  → 17:09:08Z · windows → 17:09:51Z · `test` → 17:15:53Z · **macos → 17:18:23Z** (the macos job
  CLOSED it — a scheduling fact, said so); each job **12 end-actions = 11 success + 1 skipped**
  (`__dtolnay_rust-toolchain.__run_2` on windows, `__run_3` on the others — the installer's OWN
  inner action, never a workflow step), Ubuntu-libs step ABSENT on macos/windows; the `test` job
  pressed exactly **49 `cargo run --` steps** (this era moved ZERO CI line) and the unbounded
  `recipes --icons` step answered ALL 12 of matching 12 at 46 792 B with **19 counts, 0 money
  beside them**. ADR 0018/0021/0025/0027/0028 gained CHANGED/GROWN/RIDDEN pointers; tags never
  moved. FEATURE era MOVES the banner (`chore ff84417`): `0.14.0 → 0.15.0`. Chain: `b5bcb25`
  feat(ui) · `6b4f50c` feat(ui) · `ff84417` chore · this record + tag `v0.15.0`.

**FOLDED — measured post-tag on the PUSHED tree at `eaeee89` (fresh ports 9811/9841/9871, FRESH
processes/DBs, the real host untouched, the user's file LOCAL read-only doors, ZERO requests, ZERO crawl);
the tag's tree verified through the remote's OWN `^{}` line `5f344fce…` → `eaeee89`.** The era's OWN
chain+tag run reads **45253921925 SUCCESS**, 5/5 jobs green in **10 min 16 s** (run **#50**, attempt 1,
ONE run id, no CANCELLED sibling, head `eaeee89` = this record = the tag's target); the linux job CLOSED
it at 20:05:35Z — a scheduling fact, said so — and its 10 min 16 s against v0.14.0's 18 min 15 s says
WHERE the jobs landed, nothing else. Each job answers **12 end-actions, 11 success + ONE skipped**, the
skipped one the Rust-toolchain installer's OWN inner action (`__run_2` windows, `__run_3` the other four),
never a workflow step; Ubuntu-libs ABSENT on the windows/macos logs. The `test` job pressed exactly
**49 `cargo run --` steps** (ZERO CI line moved by the era — the block stayed PUT) and, from GitHub's OWN
test-job log, the tab's OWN argv `recipes --icons` answered **`"matching": 12` at 46 792 B** (my mirror:
46 793 B on the same argv — **the bytes ride the seed, the tallies do not**). Post-tag mirror **49/49 rc
`0`, ZERO NONZERO** on fresh 9811 with the driver's OWN parse saying **49 step-lines committed, ZERO step
moved, plant one** and stage presses UNCHANGED (budget-3 recipes 4/3/5/`rate_limited` 1 · resumed-from-3
5/5/7 complete · re-pull 8/8 pages/**8 SAME copy**/0 written), tallies ending where the crawl left them —
**51 GETs, 17 recipe-file GETs, ZERO added** — census 12/6/4/0/0. Exit map fresh 9841: the **SAME 31-door
totals `0`×19 · `2`×5 · `4`×7**, this era's eight shapes AGAIN **`0`×7 + `4`×1** (its `recipes --icons` = ALL
12 of matching 12 at 46 793 B, `--limit 0` 0 rows at 52 B rc `0` with EMPTY not 4, EMPTY-DB rc `4`), money
over those answers **0 defects**, counts 19/19/19 wearing none. **The pinned v0.14.0 pair AGAIN 28/28
BYTE-IDENTICAL, ZERO DELTAs + 13/13 md5-equal** fresh 9871 (pinned worktree @ TAGGED `c065815`, its OWN
build green ZERO named, banner `0.14.0` PUT, NINE nameplates PRESENT = the BEFORE witness vs the new SEVEN
+ `pip-closed`/`open_pip` PRESENT, banner `0.15.0` MOVED). Tag census on the remote: **62 lines · 31 tags,
ZERO moved** (`v0.15.0` → `eaeee89`, `v0.14.0` → `c065815`). Pushed-tree re-measures (same rule: the webview
NEVER renders in the build room, DOM/IPC NOT WITNESSED): fresh build **49.07 s**, named **ZERO**; PARSE OK;
SEVEN nameplates; 15 `data-tab` attrs (`writes` rides three); ZERO card `data-tab`/`show_tab` sites; TWO
closers; the `pipbtn` census; FOUR `.pip` rules; ADR 0027's **21 id rules STILL 21** (72/39 px); `--limit 40`
PUT. CI on the pushed tree: **49 cargo step-lines + plant one** (parse). User's file UNCHANGED (`sqlite3 -readonly`):
schema 8 · 19 258 · 4 602/14 656 · 1 240/1 240 · 1 240 `learned_json` · watch 134 · 4 231/4 344+258 · `vendor_buy`
0 · trend 0 · deleted 0 · `sync_state` 6. The fold's OWN push starts the NEXT run, measured in the NEXT record — ADR 0011's ladder.

## v0.14.0 — the RECIPES TAB shows the WHOLE set: its pager dies, the door never had a cap, and ZERO door line moved · 2026-11-23 · tag `v0.14.0`

The user's seventh ask: "recipes tab, get rid of the limit for how many hits are to be shown and
just show all at all times." A limit is asked FOR by a surface, so the era started by finding WHERE
the Recipes tab's limit lived — measured off the tree at `v0.13.0` before one line moved: the tab
owned a `<select class="field" id="recipes-pager">` with options `25` / `50` / `100` "a page", asked
the door as `["recipes","--limit",limit,"--icons"]` (`--limit 100 --icons` answers **100 rows of
matching 1 240** at 1 363 515 B — the door HID 1 140 rows), while the DOOR already answers the rest
(ADR 0022's paging rule, riding SQLite's own negative-limit token): `recipes --icons` with NO bound
answers **ALL 1 240 rows of matching 1 240** at 16 696 238 B, and `--limit 1240 --icons` answers the
**SAME 16 696 238 B** — a bound at or above the count changes NOTHING, which is why the cap DIED
instead of growing. The Search tab's second bound (`argv.push("--limit","40")`, hardcoded) was left
PUT — the ask named the Recipes tab, and the record names which bound is which.

Changed

- **The tab stops bounding** (`feat(ui) d491877`, TWO files `ui/index.html` + `ui/app.js`, 19 ins /
  9 del): the `recipes-pager` select dies (a control with no question left to answer), the tab asks
  `["recipes","--icons"]` with `--profession` only when a job is picked — so the tab's argv IS the
  door's OWN argv and a `cargo run -- recipes --icons` line shows the SAME rows (ADR 0021 / ADR 0014's
  one-door rule kept) — and the tab's NOTE moves the same breath (ADR 0019's rule): no more "showing
  100 of 1240", instead **ALL the rows this filter answers are shown**, naming why a bound would be a
  lie and naming the Watch button's reach. **ZERO Rust line, ZERO `SQL_` const, ZERO wire struct,
  ZERO schema line (`8` stays, measured), ZERO exit code, ZERO money formatter, ZERO request rule,
  ZERO fixture line.** ADR 0028: a bound is a SURFACE fact — the door keeps `--limit` because a shell
  that prints 16.7 MB for the whole set must be able to bound ON REQUEST, and killing the flag would
  move ADR 0022's paging pair, four bounded CI steps, the map doors measured with bounds and the Search
  tab's bound. SEVEN rejected alternatives with measures, all measured before one line moved (grow the pager
  → a bound at/above matching answers the SAME bytes, so it cannot do what it claims; `--limit 0` → measured
  0 rows of matching 12, zero means NONE not ALL, ADR 0004's EMPTY half; `--limit -1` → works via SQLite's
  token but hides the fact behind it; a virtual scroll → a page size is a cap again, which is what the ask
  refused; re-capping the Watch button → ADR 0021's rule speaks of the "shown rows", so capping would give
  "shown" a second meaning; a second unbounded door `recipes-all` → refused by ADR 0014's one-code-path rule
  (a click and a list row could then disagree about the set); and removing the door's `--limit` flag itself
  → refused with the decision above, it would move ADR 0022's paging pair, four bounded CI steps, the map's
  bounded doors and the Search tab's bound).
- **CI grows ONE step, 48 → 49 step-lines** (`ci ebc690b`, plant one stays, 14 `- name:` steps
  unchanged): the block gains the tab's OWN argv `cargo run -- recipes --icons`, ZERO requests — over
  the fixture's 12 rows the door answers **12 of matching 12** at 46 793 B, 19 reagent cells (7 carrying
  the DB's OWN icon bytes, 8 money words, **19 counts carried with 0 money beside a count** — ADR 0015's
  count half), 6 crafted cells carrying icon bytes, 2 rows stating NO crafted item (the Enchanting shape).
  Measured on fresh mirrors BEFORE the block landed (ports 9521 / 9531, driver parsed the committed block
  + these very steps): **49/49 commands rc 0, ZERO NONZERO**; measured AGAIN on the landed block (9541):
  **49/49 rc 0**, stage presses UNCHANGED (budget-3 recipes 4 / 3 / 5 / `rate_limited` 1 · resumed-from-3
  5 / 5 / 7 complete · re-pull 8 requests / 8 pages / **8 the SAME copy** / 0 written), the fixture's OWN
  tallies ending where the crawl left them — **51 GETs, 17 recipe-file GETs, ZERO added**, which IS the
  locality proof — census recipe **12** / item 6 / copies 4 / `vendor_buy` **0** / trend **0**.
- **The answers move ZERO BYTES, measured as the strongest pair a UI era can draw:** the PINNED v0.13.0
  tree (worktree at the TAGGED `b927109`, its OWN build green with ZERO named in 1 m 22 s, banner
  `0.13.0` PUT, the pager select PRESENT) vs the new tree over one fresh fixture process (9561) + one
  fresh DB → **28/28 BYTE-IDENTICAL, ZERO DELTAs** — the nine card doors (2 119 / 7 325 / 6 670 / 4 105
  / 643 / 1 207 / 1 154 / 6 737 / 4 032 B), the recipes doors in BOTH shapes (unbounded `recipes --icons`
  **46 768 B on BOTH binaries**, `--limit 0` 52 B, `--limit -1` = the unbounded 12 968 B, `--limit 100
  --icons` 46 768 B) and the pre-existing set (`status` 1 239 · `stats` 1 761 · `item 25/40 --cached`
  4 336 / 4 072 · `search` 185 / 182 · `watch list` 8) — plus **13/13 md5-equal** through BOTH binaries
  over the user's own file (cards 25 213 / 7 004 / 9 430 / 3 596 / 3 453 B, rc `4` on `8800111` at 113
  B). The era's headline door over the user's WHOLE file is byte-identical across binaries too: **16 696
  238 B, md5 `4f1982d6`, 1 240 rows of matching 1 240** (3 778 reagent cells: 3 514 icon-byte cells /
  3 642 money-word cells / 3 778 counts carried with NO money beside them; 897 crafted cells with icon
  bytes, 873 money words, 884 live words; 133 rows with NO crafted item — the Enchanting shape — and 10
  crafted ids with no row; the same set WITHOUT `--icons` costs 3 399 938 B).
- **The exit map keeps the totals it had:** the 31 doors v0.13.0's map carried answer the **SAME totals
  `0`×19 · `2`×5 · `4`×7** (fresh port 9551 — this era moved ZERO door fact), and the era's OWN eight
  shapes answer **rc `0`×7 + rc `4`×1** (the EMPTY-DB door's own no-row words, never a new refusal; `--limit
  0` answers 0 rows at rc `0`, ADR 0004's EMPTY half). Money over the door's OWN answers: **0 pairing
  defects**, counts carried 19 / 19 / 19 with none wearing money.
- **The tab's cost, stated where it can only be stated:** the whole set costs 16 696 238 B of door answer
  and **4 411 icon data URIs** (3 514 reagent + 897 crafted) to paint, against the old cap's ≈1 363 515 B.
  The webview never renders in the build room (the launch-audit rule), so the DOM cost and the Tauri IPC
  cost are **NOT witnessed** — this era states measured bytes and refuses to claim a smooth 1 240-row paint.
  The Watch button's reach grew the same way (ADR 0021's rule UNCHANGED, NOT capped): its ONE batched
  `watch add` argv carries **1 095 ids of the 1 240 rows** (133 Enchanting crafts with no crafted item and
  10 ids with no row skipped honestly); measured on a **SCRATCH COPY** of the user's file the door answers
  rc `0` / 6 036 B — the user's file was NEVER written, NEVER crawled — and the Details door then fetches
  exactly those records under ADR 0017's once-EVER pending rule, so the cost is a user-chosen click.
- **CI banner:** a FEATURE era MOVES the version banner `0.13.0 → 0.14.0` (`chore 25846dc`, `Cargo.toml`
  + `Cargo.lock` together — the v0.11.0-through-v0.13.0 shape). `cargo build` answers ZERO named warnings
  and `cargo clippy --all-targets` the SAME **0 errors / 811 advice lines** (rc 0) — the era touched ZERO
  Rust, which is exactly what those witnesses claim.
- **CI ladder, owed rows MEASURED:** the previous era's two rows land here as measured. Its chain+tag run
  reads **45199646115 SUCCESS**, 5/5 jobs green in **16 min 4 s** (run #46, attempt 1, head `b927109` =
  that tag's target: quality **7/7** with the Lint step **completed/success** — the local measure of the
  SAME command reads 0 errors / the SAME 811 advice lines — `test` **8/8** with the CLI smoke step GREEN,
  linux **8/8**, macos **7/8**, windows **7/8**, one `skipped` Ubuntu-libs step on each non-linux target
  as designed; the run reads longer than v0.12.x's 8–9 min because the macos job opened 5 min 1 s after
  the run opened — a scheduling fact, said so). And the v0.13.0 **fold push's own run**, which this era
  owes and had never been waited for, reads **45204000066 SUCCESS**, 5/5 jobs green in **9 min 56 s**
  (15:19:50Z → 15:29:46Z, run #47, attempt 1, exactly ONE run id, no CANCELLED sibling, head `6fd2e3e` =
  the FOLD commit itself; per-job ends quality → 15:22:46Z · windows → 15:26:14Z · macos → 15:28:30Z ·
  linux → 15:29:44Z · `test` → 15:29:46Z; each job answers **12 end-actions, 11 success + ONE skipped**,
  and the skipped one is the Rust-toolchain installer's OWN inner action `__dtolnay_rust-toolchain.__run_N`,
  never a workflow step — the Ubuntu-libs step is simply ABSENT on the macos/windows jobs; the `test` job
  pressed exactly **48 `cargo run --` steps**, because the fold's tree still carries the 48-step block:
  this era's `ci` commit landed AFTER the fold). The run this era's chain+tag push starts is measured in
  the NEXT record (ADR 0011's ladder), never chased here.

**The fold — post-tag, the PUSHED tree, all FRESH ports/processes/DBs (the real host untouched, the user's
file read read-only through LOCAL doors, ZERO requests, ZERO crawl).** The tag's tree (`c065815`, verified
through the remote's OWN `^{}` resolution `868eff3…` → `c065815`) answers the way the record says, measured
AGAIN rather than cited. **The era's OWN chain+tag run reads 45217976658 SUCCESS**, 5/5 jobs green in **18
min 15 s** (16:34:12Z → 16:52:27Z, run #48, attempt 1, ONE run id, no CANCELLED sibling, head `c065815` =
the TAGGED tree): macos → 16:40:48Z · linux → 16:40:56Z · `test` → 16:42:20Z · windows → 16:42:27Z · **quality
→ 16:52:27Z** — the Lint job closed the run this time, so the run reads longer than v0.13.0's 16 min 4 s
because of WHERE the quality job landed: a scheduling fact, said so. Each job answers **12 end-actions, 11
success + ONE skipped**, the skipped one being the Rust-toolchain installer's OWN inner action, never a
workflow step; the `test` job pressed exactly **49 `cargo run --` steps** — this era's block, the new step
INCLUDED, all rc 0 — and that step (the tab's OWN argv) answers **12 rows of matching 12** there with 19
reagent cells (7 icon-byte cells, 8 money words, **19 counts with 0 money beside them**), 6 crafted icon-byte
cells, 2 rows with NO crafted item, at 46 792 B (my fresh mirrors measured 46 793 B: the bytes ride the seed,
the tallies do not). The Lint step reads **completed/success** on CI's own build at 0 errors / **858** advice —
the SAME 858 the v0.13.0 fold's run measured, which is what a ZERO-Rust era claims (the local invocation's 811
stays quoted separately, as ADR 0011 requires). Fresh post-tag witnesses on the pushed tree: mirror **49/49
commands rc `0`, ZERO NONZERO** (9611, block re-PARSED at 49 step-lines + plant one, ZERO step moved; stage
presses UNCHANGED — budget-3 recipes 4/3/5/`rate_limited` 1 · resumed-from-3 5/5/7 complete · re-pull 8/8 pages
/ **8 answered the SAME copy** / 0 written; fixture tallies **51 GETs / 17 recipe-file GETs, ZERO added** = the
locality proof; census recipe 12 / item 6 / copies 4 / `vendor_buy` 0 / trend 0); exit map at the **SAME 31-door
totals `0`×19 · `2`×5 · `4`×7** (9631, fresh seed + fresh EMPTY DB + a DEAD port) plus this era's OWN eight
shapes **rc `0`×7 + rc `4`×1** (`recipes` 12/12 at 12 993 B · `recipes --icons` 12/12 at 46 793 B · `--limit 0`
**0 rows** at 52 B with rc `0` · `--limit -1` 12/12 · `--limit 12 --icons` the SAME 46 793 B as unbounded ·
`--offset 10` 2 of 12 at 2 174 B · `--profession Enchanting --icons` 2 of 2 at 4 634 B · `--limit 100 --icons`
over the EMPTY DB rc `4` on the door's OWN no-row words), money over those answers **0 pairing defects** with
counts 19/19/19 wearing none; and the pinned v0.13.0 pair **AGAIN 28/28 BYTE-IDENTICAL, ZERO DELTAs** (9671 —
pinned at the TAGGED `b927109`, its OWN build green ZERO named in 1 m 22 s, banner `0.13.0` PUT, the pager select
PRESENT) + **13/13 md5-equal** over the user's own file (9 cards 25 213 / 7 004 / 9 430 / 3 596 / 3 453 B, rc 4
on `8800111` 113 B), the recipes doors in BOTH shapes (`recipes --icons` **46 793 B on BOTH binaries**, `--limit
0` 52 B, `--limit -1` = the unbounded 12 993 B, `--limit 100 --icons` 46 793 B) and the nine card doors at 2 124
/ 7 330 / 6 673 / 4 107 / 643 / 1 209 / 1 155 / 6 740 / 4 033 B; this era's HEADLINE door over the user's whole
file is byte-identical across the binaries: **16 696 238 B, md5 `4f1982d6`, 1 240 rows of matching 1 240** (3
778 reagent cells — 3 514 icon-byte cells / 3 642 money-word cells / **3 778 counts carried with NO money beside
them**; 897 crafted icon-byte cells, 873 money words, 884 live words; 133 rows with NO crafted item and 10 crafted
ids with no row; 3 399 938 B asked without `--icons`). The tab's shape on the pushed tree, quoted: `node --check`
rc 0, `recipes-pager` answers ZERO in BOTH UI files, the argv reads `var argv = ["recipes", "--icons"];`, the
job select stays ONE, the Search tab's `--limit 40` stays PUT, CI answers 49 `cargo run` mentions, banner `0.14.0`
vs the pinned `0.13.0` PUT. The Watch button's reach, fresh: **1 095 ids of the 1 240 rows** in ONE batched
`watch add` → rc `0` / 6 036 B on a SCRATCH COPY, `watch list` then answering **1 129 ids** (134 watched + 995
new); the user's file stays schema **8** / 19 258 items / 4 602 copies / **14 656 without** / 1 240 recipes /
watch **134** / `vendor_buy` 0 / trend 0 read read-only. Tags stay put — the remote answers 30 tags, its OWN
`^{}` lines reading `v0.13.0` → `b927109` and **`v0.14.0` → `c065815`**, ZERO moved; CI stays 49 step-lines +
plant one, and the fold is docs-only, so it cannot move the build. The fold's OWN push starts the NEXT run,
measured in the NEXT ladder row (ADR 0011's ladder)

Refs: [ADR 0028](./docs/DECISIONS/0028-a-hits-tab-shows-the-whole-answer.md) (this era's decision: a bound
is a SURFACE fact, with the measures and SEVEN rejected alternatives), [ADR 0022](./docs/DECISIONS/0022-one-paging-rule-per-door.md)
(the paging rule the tab now rides: no `--limit` = the rest), [ADR 0021](./docs/DECISIONS/0021-the-recipe-doors.md)
(the tab and the door it asks), ADR 0014 / ADR 0012 (one door, local door = ZERO requests), ADR 0015 (money never
beside a COUNT — 3 778 counts stayed money-free), ADR 0011 (measured witnesses, the launch-audit rule); [docs/DEVLOG.md](./docs/DEVLOG.md)
carries the cap census, the fresh mirrors, the pinned pair and the map.

## v0.13.0 — the CARD WINDOW gets bigger: its type ~1.45×, its icons ×3 (24 → 72 px), and the frame's sizes stay PUT · 2026-11-23 · tag `v0.13.0`

The user's sixth ask: "in the recipe card, when I pull up a single recipe, everything needs to
be larger, the font and the icon need a lot larger too." A card is ONE entry on its OWN tab, read
once from a distance; the Recipes LIST, the search hits and the mini analytics rows are dense
tables read by scanning. So the sizes moved per SURFACE, and the frame's own numbers were measured
BEFORE anything moved: at v0.12.1 the card was drawn with LIST sizes — its OWN type at 10.5–13.5 px,
its icons through `.listicon` at 24 px, the SAME class the list and the hits ride (`table.mini
.listicon` already overrides that class to 20 px for the mini rows — scoping a shared class to one
surface is the frame's OWN mechanism, not a new one), its `no bytes` stand-in `.noicon` at 13 px,
its panel furniture at list grades (`h2` 15 · `.note` 12.5 · `.field`/`button.act` 13 px). The only
icon size in the frame that belongs to a WINDOW is the Item card's `.iconimg` at 56 px — and the
card's icons had to PASS it ("a lot larger").

Changed

- **The card window's type and icons grow; every other surface stays put** (`feat(ui) d2f532a`, ONE
  file `ui/app.css`): the card's OWN classes move in place (13 → 19 · 13.5 → 20 · 12.5 → 18 · 12 →
  17 · 11 → 16 · 10.5 → 15 px, a step of ≈ ×1.45), its icons take THREE times the list's box
  (`.listicon` 24 → **72 px**, larger than any icon the frame draws today, the Item card's 56 px
  included), and the `no bytes` stand-in rides the SAME ×3 at 13 → **39 px** (the frame's own 13/24
  ratio times 72 = 39.0 — the box keeps its SHAPE rather than lying about the space an icon would
  take). The shared classes grow ONLY inside the panel: 21 id-scoped rules (`#recipe-card .chip` 12
  → 17, `.jobchip` 11.5 → 17, `.skillchip` 11 → 16, `.tierchip` 10.5 → 15, `.matname`/`.mat-none`
  → 17, `.mat-not-in-db`/`.cooked-none`/`.cooked-not-in-db` 10.5 → 15, `.live` 11 → 16,
  `.live-missing`/`.live-none` 10.5 → 15, `.listicon` 72, `.noicon` 39) plus the panel furniture
  (`h2` 15 → 22, `.note` 12.5 → 18, `.field`/`button.act` 13 → 19, gaps and paddings with them).
  **ZERO `ui/app.js` line, ZERO `ui/index.html` line** — app.js draws the SAME TWELVE classes it
  always drew, so ADR 0014's one-code-path rule survives intact (a card's material cell IS the code
  that draws a list row's), and the sizes are the frame's own px mechanism, not `transform: scale()`
  (rejected on measure: it paints, it does not lay out) and not a root/`rem` step (rejected: it would
  move the 12+ `font-size` rules the OTHER tabs ride). PUT and still quoted in the same file: `.listicon`
  24 px, `table.mini .listicon` 20 px, `.iconimg` 56 px, `.note` 12.5 px outside the card, `h2` 15 px.
- **The door's answers move ZERO bytes** — measured, not asserted: the PINNED v0.12.1 tree (worktree
  at the TAGGED `d2c26de`, its OWN build green with ZERO named in 1 m 22 s, banner `0.12.0` PUT) vs
  the new tree over ONE fresh fixture process (port 9451) + ONE fresh DB answer **22/22 BYTE-IDENTICAL,
  ZERO DELTAs** (the NINE card doors included, 2 124 / 7 330 / 6 673 / 4 107 / 643 / 1 209 / 1 155 /
  6 740 / 4 033 B), and **13/13 md5-equal** through BOTH binaries over the user's OWN file (card doors
  25 213 / 7 004 / 9 430 / 3 596 / 3 453 B, rc `4` on `8800111` at 113 B). The mirror replay stays
  green on THREE fresh ports (48/48 rc 0, ZERO nonzero — the block re-PARSED at 48 step-lines, plant
  one, the era moved NO step; the four card steps 7 333 / 6 673 / 4 107 / 643 B; the fixture's OWN
  tallies 51 GETs with 17 recipe-file GETs, ZERO added = the locality proof; census recipe 12 / item
  6 / copies 4 / `vendor_buy` 0 / trend 0) and the exit map re-runs at the **SAME 31-door totals
  `0`×19 · `2`×5 · `4`×7** (fresh port 9407). Money over the card doors' OWN answers: **0 pairing
  defects**, reagent COUNTS carried with NO money beside them (ADR 0015's count half).
- **CI banner:** a FEATURE era MOVES the version banner `0.12.0 → 0.13.0` (`chore 1f4b08f`, `Cargo.toml`
  + `Cargo.lock` together — the v0.11.0 / v0.12.0 shape; contrast the v0.12.1 PATCH era that left it
  PUT). `cargo build` answers ZERO named warnings and `cargo clippy --all-targets` the SAME
  **0 errors / 811 advice** (rc 0) — this era touched ZERO Rust, which is exactly what those witnesses
  claim. Ladder row owed and measured: the v0.12.1 fold push's own run **45102837594 = SUCCESS**,
  5/5 jobs green in **9 min 31 s** (02:54:26Z → 03:03:57Z, run #45, ONE run id, no CANCELLED sibling,
  head `290da81`) — quality 7/7 Lint step GREEN, `test` 8/8 with the CLI smoke step GREEN, linux 8/8,
  macos 7/8, windows 7/8 (`skipped` Ubuntu-libs). This era's own chain+tag run is measured in the
  NEXT record (ADR 0011's ladder).

**The fold — post-tag, the PUSHED tree, all FRESH ports/DBs (the real host untouched, the user's
file read read-only through LOCAL doors, ZERO requests, ZERO crawl).** The tag's tree (`b927109`,
verified through the remote's OWN `^{}` resolution `b09d646` → `b927109`) answers the way the record
says, measured AGAIN rather than cited: the mirror replay is **48/48 commands rc `0`, ZERO NONZERO**
on fresh port 9471 (the driver re-PARSES the committed block: 48 `cargo run` step-lines + plant one,
the era moved NO step), the stage presses UNCHANGED (budget-3 recipes 4 requests / 3 pages / 5 rows /
`rate_limited` 1 · resumed-from-3 5 / 5 / 7 complete · re-pull 8 requests / 8 pages / **8 answered the
SAME copy** / 0 written), the FOUR card steps answering **7 333 / 6 673 / 4 107 / 643 B**, the fixture's
OWN GET tallies ending where the crawl left them — **51 GETs, 17 of them recipe-file GETs, ZERO added**,
which IS the locality proof — and the census at recipe **12** / item 6 / copies 4 / `vendor_buy` **0** /
trend **0**. The exit map holds the **SAME 31-door totals `0`×19 · `2`×5 · `4`×7** on fresh 9481 (nine
card doors rc 0, SEVEN rc-`4` doors in the SAME words, FIVE rc-`2` doors at the SAME words, rc `3`
UNREACHABLE from this door). And the PINNED pair answers BYTE-IDENTICAL **AGAIN**: the pinned v0.12.1
binary (`d2c26de`, own build green ZERO named 1 m 22 s, banner `0.12.0` PUT) vs the pushed tree = **22/22
BYTE-IDENTICAL, ZERO DELTAs** (the NINE card doors included: 2 116 / 7 322 / 6 668 / 4 104 / 643 / 1 206
/ 1 153 / 6 735 / 4 031 B in this window) and **13/13 md5-equal** through BOTH binaries over the user's
OWN file (cards 25 213 / 7 004 / 9 430 / 3 596 / 3 453 B, rc `4` on `8800111` 113 B) — so the same claim
this era drew pre-tag is measured a SECOND time on the pushed tree, and it did not soften. Money over
those very answers: **0 pairing defects**, reagent COUNTS 2 / 2 / 2 / 2 / 2 carried with NO money beside
them (ADR 0015's count half on the bigger words). GitHub's own verdict for the tag's tree: **45199646115
SUCCESS**, 5/5 jobs green in **16 min 4 s** (created/run_started 14:56:38Z → updated 15:12:42Z, run #46,
attempt 1, exactly ONE run id, no CANCELLED sibling, head = the TAGGED tree) — quality **7/7** with the
Lint step **completed/success** (the local measure of the SAME command says 0 errors / the SAME 811 advice
lines), `test` **8/8** with the CLI smoke step GREEN (the 48-step block, the four card steps included),
linux **8/8**, macos **7/8**, windows **7/8** (one `skipped` Ubuntu-libs step on each non-linux target, as
designed); the run reads longer than v0.12.x's 8–9 min because the macos job opened 5 min 1 s after the run
opened — a scheduling fact on GitHub's side, not a tree fact. The user's own file's tallies stay INTACT
(read `sqlite3 -readonly`): schema **`8`**, 19 258 items, 4 602 tooltip copies, **14 656 without**, 1 240
recipe rows / 1 240 distinct `spell_id`s, `price_min_now` **4 344** + `price_now_missing_at` **258** = the
4 602 each asked ONCE, pending **0**, `vendor_buy` **0**, `price_trend_normal` **0**, tombstoned **0** — the
card's live chips are a TRUTH, not a defect. Ladder owed and closed here: the era's OWN chain+tag run is
**45199646115 = SUCCESS** (above); the fold's OWN push starts the NEXT run, measured in the NEXT record
(ADR 0011's ladder), never chased here.

Refs: [ADR 0027](./docs/DECISIONS/0027-a-cards-sizes-are-scoped-to-the-window.md) (this era's decision:
a size is a SURFACE fact, with FOUR rejected alternatives and their measures),
[ADR 0025](./docs/DECISIONS/0025-the-recipe-card-window.md) (the door whose cells got bigger — its bytes
did NOT move), ADR 0014 (one code path — the reason a NEW icon class was rejected), ADR 0015 (the money
contract on bigger words), ADR 0011 (measured witnesses, the launch-audit rule: the webview never renders
in the build room, so NOTHING here claims a rendered card); [docs/DEVLOG.md](./docs/DEVLOG.md) carries
the before/after size censuses, the pinned pair and the CI verdict.

## v0.12.1 — the `never_loop` ERROR the era's own CI run rode dies BY NAME: clippy answers 0 errors again, NOTHING was muted and NOTHING moved · 2026-11-23 · tag `v0.12.1`

A PATCH era (contrast the v0.12.0 FEATURE era that MOVED the Cargo banner `0.11.0 → 0.12.0`: here the
banner stays PUT at `0.12.0` and `Cargo.toml` / `Cargo.lock` answer an EMPTY diff, the shape the v0.9.1 /
v0.10.1 / v0.11.1 patch eras rode). It answers the ONE build-time defect v0.12.0's fold measured on its
OWN chain+tag run: GitHub's run **45095439290 measured FAILURE** (4/5 jobs, 8 min 9 s) because the quality
job's lint step rode **ONE clippy ERROR** — `error: this loop never actually loops` at
`src/db.rs:3029:5`. The door was NEVER broken (its rc `0` witnesses are v0.12.0's, and the smoke block was
GREEN on GitHub): the shape it was written in is a lie about the read. `spell_id` is the `recipe` table's
PRIMARY KEY (measured: 1 240 rows, ids distinct, the card door's map answered rc `4` for absent ids, never
two rows), so AT MOST ONE row answers; a `for` around a body that always returns can never take a second
turn, which is exactly what `clippy::never_loop` — DENY-by-default — calls an ERROR. The honest repair is
clippy's OWN suggestion: take the row (`if let Some(one_row) = mapped.next()`), the shape the established
single-row doors already ride. NO mute, NO gate (ADR 0024's rule kept: a mute would keep the lie; ADR 0011's
`-D warnings` gate STAYS OFF for clippy's ADVICE — an ERROR is not advice, and it is fixed instead).

Fixed

- **`recipe_card` TAKES the one row the PRIMARY KEY states** (`fix(db) 56e0356`): the always-returning
  `for one_row in mapped {` becomes `if let Some(one_row) = mapped.next()` plus a comment naming WHY
  (the key states at most one row; the walk could never repeat; the ERROR is what v0.12.0's run rode,
  fixed BY NAME). `cargo clippy --all-targets` goes **1 ERROR / 811 advice → 0 errors / 811 advice**
  (rc 101 → rc 0, the same 811 lines, 0 `never` hits), so the lint step is informational AGAIN and its
  step NAME plus `ci.yml`'s header comment are true again — the workflow needed NO move. The named
  rustc tally stays ZERO before and after (this was never a dead-code warning: an ERROR-level clippy
  diagnostic is a DIFFERENT gate, and the record keeps the two apart). Behavior moves ZERO: measured on
  FRESH ports/DBs, the pinned v0.12.0 binary (`ace683a`, its OWN build green in 1 m 23 s, banner `0.12.0`)
  vs the fixed binary answer **22/22 BYTE-IDENTICAL** on the fixture DB — the NINE card doors included,
  where earlier patch pairs compared only the pre-existing doors — and **13/13 md5-equal** through BOTH
  binaries over the user's OWN 19 258-row file (read-only, ZERO requests), and the mirror replay stays
  **51/51 rc 0** with the same stage tallies (48 step-lines unchanged, plant one).
- **CI ladder, measured since the tag:** the v0.12.0 fold push's own run measured
  **45098365666 = FAILURE**, 4/5 jobs green in **11 min 20 s** (02:07:22Z → 02:18:42Z, run #43, attempt 1,
  ONE run id, no CANCELLED sibling, head `89cab34` = the fold record) — linux build 8/8 · macos 7/8 ·
  windows 7/8 (their Ubuntu-dev-libraries step `skipped`, as designed: only the linux target links gtk) ·
  `test` 8/8 with the **CLI smoke step GREEN** (the 48-step block, the four card steps included, passes on
  GitHub's own builds) — quality 6/7 with the **Lint step = failure**, the SAME step its v0.12.0 sibling
  rode, which is exactly what the tree implied BEFORE the read (NOTHING about the code moved between the
  tag and that push, so the ERROR still rode it); the expectation was stated first, the measure agreed, per
  ADR 0011's ladder. This era's own chain+tag run — the FIRST tree since v0.12.0 whose lint step measures
  0 errors — **MEASURED IN THE FOLD: `45101284057 = SUCCESS`**, 5/5 jobs green in **8 min 13 s** (02:37:33Z
  → 02:45:46Z, run #44, attempt 1, ONE run id, no CANCELLED sibling, head `d2c26de` = the TAGGED tree) —
  quality **7/7 with the Lint step completed/success**, GREEN for the FIRST time since v0.11.1 (so its
  "informational" NAME is true of this tree again), `test` **8/8 with the CLI smoke step GREEN** (the 48-step
  block, the four card steps included, on GitHub's own build of the tagged tree), linux 8/8 · macos 7/8 ·
  windows 7/8 (their Ubuntu-dev-libraries step `skipped`, as designed). The verdict moved **FAILURE → SUCCESS
  with ZERO workflow lines moved** — the step is the same text and the `-D warnings` gate is still off, only
  the tree's shape moved, and that is what this era claims, measured. Post-tag witnesses (fresh ports/DBs,
  the real host seen NOTHING, the user's file read read-only): mirror replay on fresh 9341 **51/51 rc 0** with
  the SAME stage tallies and the card steps at 7 333 / 6 673 / 4 107 / 643 B, the fixture's GET tallies ending
  where the crawl left them (51 GETs, 17 recipe-file GETs, **ZERO added** = the locality proof); the exit map
  on fresh 9373 at the **SAME 31-door totals `0`×19 · `2`×5 · `4`×7** (a PATCH era moves ZERO semantics); and
  the PINNED v0.12.0 binary (`ace683a`, banner `0.12.0` PUT) vs the pushed tree **16/16 md5-equal, ZERO DELTAs**
  over the user's OWN file — card doors 25 213 / 7 004 / 9 430 / 3 596 / 3 453 B plus `recipe 27835` BARE 3 705
  B, rc `4` on `638` 109 B · `8800111` 113 B · `999999` 112 B — with the PRIMARY-KEY fact the fix rides read
  ON that file (**1 240 recipe rows, 1 240 DISTINCT `spell_id`s**) and **0 money-pairing defects** over these
  very answers. The fold's own push starts the NEXT run, measured in the NEXT record (ADR 0011's ladder),
  never chased here.

Refs: [ADR 0026](./docs/DECISIONS/0026-a-clippy-error-is-not-advice.md) (the era's ADR: an ERROR rides
the run, so it dies BY NAME), [ADR 0025](./docs/DECISIONS/0025-the-recipe-card-window.md) (whose
consequence bullet this closes), [ADR 0024](./docs/DECISIONS/0024-the-four-named-warnings-die-by-name.md)
(fix-not-mute, and every rejected mute recorded), [ADR 0011](./docs/DECISIONS/0011-ci-asserts-only-what-is-true.md)
(the `-D warnings` gate stays off, CI states only measured truths); [docs/DEVLOG.md](./docs/DEVLOG.md)
carries the censuses, the pinned pair and the CI verdict.

## v0.12.0 — a recipe row OPENS ITS OWN CARD: one click reads ONE local door, and the card shows the entry as the GAME shows it · 2026-11-22 · tag `v0.12.0`

The user's ask: "when looking at a recipe, clicking it in the list should open a detailed window
showing it like it would appear in the game." "As the game shows it" is only honest if the window is
built from words the TWO sources already own — nothing was invented. The fetched set states the
entry itself (job, name, the skill number + tier word + its grey-to-green band) AND names the
**scroll that teaches it BY VALUE** in `learned_json` (measured on the user's own file today:
**804 of 1 240** entries state a `schematic_item` with an `item_id`, **413** state the `trainer`
word, **23** the `automatic` word — and 747 of the 804 stated ids have an item row, 477 of those
carry the scroll's OWN tooltip copy). The item rows this DB owns carry the in-game cells: name,
quality, the two levels, the game's money, the icon bytes and the record's copied description
(ADR 0012's readable twin). Two other candidate joins were REJECTED on measurement, not on looks:
`spell_id` as an item id (651 spell ids land on an item row but only 20 of those rows are `Recipe`
rows — spell ids and item ids are different namespaces) and the name link `"Recipe: " + crafted
name` (**123** of 1 240 entries reach an item row at all, while 716 items carry `item_type Recipe`
and just 250 are named `Recipe:*` — and of those 123 that reach, ZERO land on this entry's own
crafted id: all 123 attach to a DIFFERENT item, so the name join does not merely under-reach, it
MIS-attaches). So the card composes: the SCROLL cell through
the set's own stated id, the RESULT cell through `crafted_item_id`, and one cell per MATERIAL
through the reagent ids — every join BY VALUE, and every gap a state word the door ships. Bonus,
recorded where it lives: `learned_json` gets its FIRST reader here, which closes the stored-with-
no-reader debt ADR 0021 wrote about that very column.

Added

- **the card door's read + its cells** (`feat(db) 0b717a4`): `recipe_card(conn, spell_id, with_icons)`
  reads ONE `recipe` row (its own `SQL_RECIPE_CARD_ROW`, because the LIST door's SELECT never
  reaches `learned_json`) and answers `Option<RecipeCard>` — `None` = "this spell id has no row",
  which the verb turns into rc `4`. Each cell (`RecipeCell`) rides the readers the item card and
  the list joins ALREADY use — `live_name_price_of` (name + stored min + the live twin + BOTH stamps),
  `money_of`, `icon_b64_of` / `icon_at_of` / `icon_missing_at_of`, `tooltip_text_of` / `tooltip_at_of`
  / `tooltip_missing_at_of` — and the materials ride `join_recipe_reagent` UNTOUCHED, so a card
  cell cannot say something different from a list row about the same id (ADR 0014's one-code-path
  rule). Only FOUR columns the list door never reads come from a SELECT of its own
  (`SQL_CARD_CELL`: quality, the two levels, vendor sell) — and it carries the SAME `deleted_at IS
  NULL` guard, because the stamp readers above have no tombstone guard of their own, so the door
  asks them ONLY for a row it saw alive (ADR 0010's rule made true, measured: `SQL_TOOLTIP_*` /
  `SQL_ICON_*` select on `id` alone).
- **the verb `recipe SPELL_ID [--icons]`** (`feat(cli) 29ac737`): LOCAL, ZERO requests (ADR 0009/0012's
  local-door rule). The exit trio measured on the user's own file: an unknown spell id answers rc
  `4` naming the stage that would have written it (112 B), a missing id answers rc `2` "recipe wants
  a spell id, for example: recipe 132" (48 B), a non-numeric one answers rc `2` "recipe wants a
  numeric spell id, got abc" (40 B) — ADR 0004's contract, identical CLI/GUI. The usage line names
  the verb (`recipe SPELL_ID [--icons]`), and the parser's existing multi-word verb reading is
  untouched (`recipe abc` still answers "unknown verb recipe abc" — the door is ONE word).
- **the fixture speaks the THREE `learned_from` shapes the real host was measured carrying**
  (`test(fixture) a03008b`): keys exactly `item_id · item_name · type` — row 132 states a
  `schematic_item` naming item 60 (a row the detail stage wrote AND the tooltip stage copied),
  637 states one naming 2589 (an id the DB never saw), 202 states the `trainer` word alone,
  334 the `automatic` word, and 638 keeps the explicit NULL. The door's answer over the fixture's
  12 rows (fresh port + fresh DB, ONE observation window): 8 doors rc `0` (7 330 · 1 155 · 6 673 ·
  4 033 · 4 107 · 643 · 1 209 · 6 740 B) and rc `4` on `999999`; the scroll cell for 132 answers
  IN GAME (`in_db true`, db name "Fixture Detail 60" beside the set's own, `Common`, both levels,
  vendor `500 ↔ 5s`, stored `17624 ↔ 1g 76s 24c` with live `15624 ↔ 1g 56s 24c` at 1795394930 — the
  RUN's pair, fixture prices seed per process — the copy's own 44-char words ("Fixture Detail 60 Item
  Level 1 Sell Price: 7c") and row 60's icon answering CHECKED-GONE (`icon_at` NULL, `icon_missing_at`
  1795394929 SET, ZERO copied bytes — the third icon state); 637's scroll cell answers `in_db false` with the SET's name
  beside it and NO crafted cell at all (the enchanting shape); the money contract measured on
  these very answers: **0 pairing defects** (a money word beside EVERY copper — vendor sell, stored
  min, live twin) and **13 counts carried with NO money beside them** (ADR 0015's count half);
  `vendor_buy` / `price_trend_normal` read **0 / 0** in the fixture census, ADR 0016's NULLs still
  unwritten.
- **the NINTH nameplate tab + the row CLICK** (`feat(ui) 53d5977`): clicking a recipe row's name
  opens THAT entry's card — the name cell is a button carrying its own spell id, and ONE delegated
  handler over the hits table reads it (the same pattern the search hits and the tab strip ride, so
  a 100-row page plants no closures), fills the door's id and runs the SAME argv a `cargo run --
  recipe N` line takes (ADR 0014). The list stays a list. The panel draws the entry's own words
  (job chip · name · spell id · skill number · tier word · the set's grey-to-green band · the
  `acquisition` word + note + the set's provenance) and then the cells: `crafts` / `teaches the
  spell` / the material cells — via `recipe_mats` REUSED on the card's materials, so the material
  markup is the SAME code the rows draw. Quality rides the frame's OWN `.chip c-<quality>` classes
  exactly as the search hits draw them (no second palette); the tooltip block is labelled as the
  record's OWN copy, printed as TEXT (ADR 0012's twin, never upstream's markup). The new chips name
  the gaps: `the set states NOTHING about how this recipe is learned` / `the set states the word
  alone — no scroll item exists…` / `the DB never saw this id alive` / `no crafted item — this
  craft puts an enchant on a slot`. UI witnesses stay parse/grep (launch-audit rule, no display in
  the build room): `node --check` parses the grown app.js, and the CSS names the EXACT twelve new
  classes app.js draws (`openrecipe`, `rcardbox`, `rcardhead`, `rcardname`, `rcardlearn`, `rcardmats`,
  `rcell`, `rcellname`, `rcopy`, `rcopyhead`, `learn-word`, `learn-none`) with everything else riding
  existing classes.
- **CI's smoke block grows the card door's four green steps** (`ci 2b1784f`): **44 → 48 step-lines**,
  plant line stays one (measured: 14 `- name:` steps unchanged, raw `cargo run` mentions 46 → 50) —
  `recipe 132 --icons` / `recipe 202 --icons` / `recipe 637 --icons` / `recipe 638`, the four
  learned-from shapes, ZERO requests, so the fixture's GET tallies cannot move and the unchanged
  tally IS the proof the door asks nothing. The door's rc `4` is NOT committed as a green step
  (ADR 0011's split rule, kept from v0.10.0): it is measured on scratch, as is the pinned BEFORE
  witness that this verb is NEW — the v0.11.1 binary answering the same argv rc `2` "unknown verb
  recipe".
- **the Cargo banner rides 0.12.0** (`chore aa70092`): a FEATURE era, so the banner MOVES
  `0.11.0 → 0.12.0` (`Cargo.toml` + `Cargo.lock`) — the shape the v0.10.0/v0.11.0 feature eras
  moved and the v0.9.1/v0.10.1/v0.11.1 patch eras left put, honestly contrasted.


Changed

- **ADR 0021's `learned_json` bullet gets a pointer**: the column's stored-with-no-reader debt
  closes AT this door (its measured tables stay history, the pointer pattern ADR 0010/0011 established).
- **`docs/DATABASE.md`** names the card door (its SELECTs, the four columns it adds, the tombstone
  rule made true in the DOOR because the stamp readers carry none) and moves `learned_json`'s
  "no reader yet" line to what the card reads.
- **`docs/API.md`** grows the second source's `learned_from` census — an upstream fact, measured
  today (804 `schematic_item` / 413 `trainer` / 23 `automatic`, keys `item_id · item_name · type`,
  and the reach 804 → 747 rows → 477 copies).
- **README status + roadmap row**, **`docs/DEVELOPMENT.md` milestone row**: the named-warning set
  stays ZERO at this release (this era planted NINE names and killed them with the door that reads
  them — recorded, not muted).


## v0.11.1 — the FOUR named build warnings die BY NAME: the named set shrinks FOUR to ZERO, and not one of them was muted · 2026-11-22 · tag `v0.11.1`

A patch era answering "fix them and if not fixable mute them": the FOUR named warnings
that rode every build since v0.8.0 (`PendingSql`'s privacy, `Tooltip`'s unread fields,
`open_db`, `catalogue`) all died BY NAME. Every one of the four was fixable — a mute was
available for each and every rejected mute is recorded in ADR 0024, so the ask's second
branch never had to be taken. No behavior, no wire, no schema and no answer moved: the
era is the compiler's own verdicts made true.

Fixed

- **`pending_plan` stops claiming `pub`** (`fix(stats) 523dfcc`): rustc's `private_interfaces`
  warning said the signature cannot be honored — the fn reaches `pub(crate)` while its return
  type `PendingSql` is usable only `pub(self)`. Both `use crate::stats` lists leave the name
  out and its FOUR callers are this module's own queue doors, so the function (not the type)
  is what narrowed; widening `PendingSql` was rejected because nothing outside consumes a
  queue-plan type. The named tally goes FOUR → **THREE**.
- **`Tooltip` narrows to the keys a reader reads** (`fix(models) 7b3bdb0`): nine fields rustc
  called dead (`id, kind, name, quality, version, build, icon_url, links, attribution`) die,
  `html` (the copy stage's) and `fields` (the price stage's `price.min`) stay. The mirror
  already types ONLY what has a reader twice in this file (`TooltipFields` types only `price`,
  the recipe shapes the same), ADR 0021 already called a stored-without-reader field dead code,
  and `docs/API.md` keeps the whole measured key list, so the documentation duty rides where
  probe records live. The honest cost is recorded where the struct lives, not hidden: `id` was
  serde's required-key check, nothing compares a tooltip's own id against the request URL's,
  and a non-object body still fails to parse and still aborts its stage. The tally THREE → **TWO**.
- **`open_db` dies** (`fix(db) 6333783`): a wrapper bundling `db_path` with a body
  character-for-character identical to `open_db_at`'s, with zero call sites — the entry points
  resolve through `db_path` (`cli.rs`'s `open_at`, `cmd_status`) and the GUI reaches the same
  door through `cli_ok`'s argv (ADR 0014). Its comment's "every entry point goes through this"
  stopped being true when they moved, and `open_db_at`'s own comment named the dead function,
  so it was rewritten in the same breath. Muting it would have kept a second, unreachable copy
  of the schema rules — the drifting truth `docs/DATABASE.md` exists to prevent. Tally TWO → **ONE**.
- **`catalogue` dies WITH its import names** (`fix(sync) 316bb0e`): the sync module's one-line
  `return coverage(conn)` re-export lost its caller (`cli.rs` reads `stats.rs`'s `coverage`
  directly), and `sync.rs`'s `use crate::stats` line named `coverage` + `Coverage` ONLY for it
  — leaving either behind would have traded this dead-code warning for an unused-import one, the
  swap ADR 0011's "the set is expected" rule refuses. The removed wrapper's promise ("used by
  `status` and the UI footer") moved onto `coverage`'s own comment, so no claim was buried with
  a grave. Tally ONE → **ZERO**: this era's builds answer NOTHING named, and the `hard linking
  … incremental cache` notice — the FS artifact of the clear-the-cache mechanic, never a fifth
  named warning — answered ZERO times across this era's builds.

Changed

- **ADR 0024** records the four fates: fix-vs-mute per warning, the witnesses (call sites,
  readers, serde's derives), and the rejected alternative for each — including keeping `id` to
  preserve serde's required-key check, and every `#[allow(...)]` that was available and not
  chosen. It also states what did NOT move: ZERO SQL constant, wire shape, schema, exit code,
  money formatter, UI line or request-rule line, and the trio's NULL-vs-0 truth (ADR 0016)
  untouched.
- **`docs/DEVELOPMENT.md`** keeps its v0.8.0 census as history and names the current ZERO;
  **`docs/DATABASE.md`**'s "two doors into the schema helper" now names the doors that exist —
  `db_path` (who picks the file) and `open_db_at` (who opens and stamps it).
- **`ci.yml` moves ZERO steps** (44 step-lines + plant one, measured 14 `- name:` steps / 46 raw
  `cargo run` mentions on both sides): this era has no behavior delta to smoke. Its two LIVE
  claims are corrected because they would lie from here on — the header comment ("this build's
  four dead-code warnings … are intended") and the lint step's NAME — while keeping the history
  (FOUR through v0.11.0, ZERO from v0.11.1) and ADR 0011's reason the `-D warnings` gate stays
  off (clippy answers 0 errors and hundreds of its OWN advice lines).
- The version banner stays put at `0.11.0` — a PATCH era, the v0.9.1 / v0.10.1 shape: `Cargo.toml`
  and `Cargo.lock` answer an EMPTY diff. `tests/` too (no fixture delta to smoke), `ui/` ZERO lines.

Removed

- The two wrappers (`sync::catalogue`, `db::open_db`), `Tooltip`'s nine unread fields, and
  `pending_plan`'s unhonored `pub`. The era's whole Rust diff is FOUR files / 40 insertions /
  49 deletions (`git diff e1dc5c6..HEAD`), and the only `SCHEMA_SQL` / `meta_set` lines inside
  it are the REMOVED wrapper's own body copy — the schema constant itself never moved.

Chain: `523dfcc` fix(stats) · `7b3bdb0` fix(models) · `6333783` fix(db) · `316bb0e` fix(sync) ·
`092ab61` ci (the two claims, ZERO steps) · record + tag `v0.11.1`. Post-tag audits (the 44-step mirror
replay, the exit map grown at 89 doors, the pinned v0.11.0 binary vs the new one, the user's own
file read read-only) land FORWARD in this era's fold.

## v0.11.0 — the LIVE price IN the recipe cell: the stored min keeps its cell and hover, the live pair rides beside it, the two live NULLs stay two honest chips · 2026-11-22 · tag `v0.11.0`

A feature release answering the deferred question v0.9.9 and ADR 0020 recorded
("live price IN the cell = next release's honest question") — with a producer on
it now: the price stage (v0.9.6, ADR 0017) ALREADY writes `price_min_now` beside
the stored `price_min` (schema 7's OWN columns, its own stamp pair); the recipe
door was reading only the stored half.

Added

- **The live twin in the by-value joins** (`feat(db) ff99bce`): `SQL_LIVE_NAME_PRICE`
  widens to `price_min_now, price_now_at, price_now_missing_at` in the SAME SELECT
  (one read per row — no second query, ADR 0014's one-code-path), `LiveNamePrice`
  mirrors them, and BOTH joins (`join_recipe_reagent` + the crafted join in `recipes_rows`)
  fill live copper + live money words (Rust's ONE formatter, ADR 0015's pair) + the
  TWO stamps. The stamps are not decoration: the two NULLs mean different things and
  only they keep them apart — `price_now_missing_at` set = "looked, the AH offers
  NOTHING right now" (ADR 0017's third state), both stamps NULL = "the live price was
  never refreshed yet". Measured over the fixture's own set (fresh DB, ZERO real-host):
  stored `18490 ↔ 1g 84s 90c` (the RUN's seed) with live `17490 ↔ 1g 74s 90c` /
  `16490 ↔ 1g 64s 90c` — live differs 5, "no auction right now" 1, "not refreshed yet"
  4, and the 2 enchanting crafts (crafted id NULL) carry NO live noise; reagents 11 of
  19 join a row (4 live pairs, 4 price-less, 3 not refreshed). The Blacksmithing door
  answers BOTH states side by side in 2 rows (crafted 40 = missing-stamped, crafted 60
  = live differs) — the shape the new CI step reads.
- **The recipe tab's cell draws it** (`feat(ui) 0690f38`): the money IN a cell stays
  the STORED min with its exact-copper hover (ADR 0015 untouched); the LIVE money span
  (`class="live"`) rides beside it ONLY when the two DIFFER — its hover keeps the EXACT
  live copper, live == stored adds NOTHING (a second identical number is noise); the
  two honest chips `no auction right now` (`live-missing`) / `live price not refreshed
  yet` (`live-none`) ride the stamps; NO live noise at all for an id the DB has no row
  for (the joins wrote no live fields — `not in your DB` / `the DB never saw this id`
  stay the honest words); ONE conditional note sentence in the ADR 0020 pattern (cell
  = STORED vs live = LAST ASK, no numbers — numbers ride the cells), shown only when
  a live part fired. CSS names the EXACT trio `.live` / `.live-none` / `.live-missing`
  (parse + grep witnesses only, the launch-audit rule — the webview never rendered in
  the build room).
- **CI grew ONE step (43 → 44 step-lines + plant one)**: `cargo run -- recipes
  --profession Blacksmithing --icons --limit 3` reads BOTH live states in ONE answer
  with ZERO requests added (the door is LOCAL, ADR 0012's rule — the fields come from
  the price stage's OWN press above): fresh mirror measured BEFORE the block landed,
  driver generated from these very steps — **47/47 commands rc 0, ZERO NONZERO**
  (`TOTAL_STEPS=47`); the step's RUN: `matching 2`, spell 202 crafted 40 stored
  `20622 ↔ 2g 6s 22c` with `crafted_now_missing_at` 1795366692 set (missing state,
  its OWN copied bytes ride: b64 2 596 chars, stamp 1795366661), spell 683 crafted 60
  live `18622 ↔ 1g 86s 22c` DIFFERENT from stored `20622` with `crafted_now_at`
  stamped — and spell 683's crafted icon stays its honest "no copied bytes" state.

Changed

- **ADR 0023** records the decision (the four parts: one read carries the twin / the
  two NULLs stay two answers named by the stamps / the cell rule / the conditional
  note); ADR 0020's deferred bullet gets the pointer — the SEARCH-hit cell stays
  stored-only (`HIT_COLUMNS` and the Hit money pair measured UNCHANGED, its wire-shape
  deferral still stands where recorded); ADR 0021 gets the pointer that its join now
  carries the live trio (READ, no schema hop, ZERO new requests).
- **docs/DATABASE.md** names the READ beside the live-column paragraph: the columns are
  schema `7`'s OWN (born with ADR 0016, written at ADR 0017) — THIS release READS them,
  the schema stays `8` (no hop, no new column).
- `vendor_buy` and `price_trend_normal` stay NULL UNTOUCHED (ADR 0016's honest grounds:
  NO producer ever wrote them — this release reads `price_min_now`'s twin, never fills
  the other two); the trio contract's NULL-vs-0 split and ADR 0015's money rule
  (words NEVER beside auction COUNTS — no count moved) ride unchanged.
- The version banner moves `0.10.0 → 0.11.0` (Cargo.toml + lock, `chore`): a FEATURE
  release — a new cell shape, new door fields READ, a new CI step — not a patch over
  the old shape (contrast v0.10.1, which left the banner put through its patch chain).
  Schema stays `8`.

Refs: ADR 0023, ADR 0017 (the producer side already measured there), ADR 0016's trio
contract, ADR 0015's money rule, ADR 0020's deferred question, ADR 0021's by-value
join, ADR 0012's local-door rule, [docs/DEVLOG.md](./docs/DEVLOG.md), tag `v0.11.0`.

## v0.10.1 — the paging doors ride one rule: `--offset` without `--limit` answers, twice · 2026-11-22 · tag `v0.10.1`

A patch era: v0.10.0's post-tag map measured a defect class that lives on TWO doors and
named the fix FORWARD; this chain is that fix. One composition rule, called by the two
doors that page — no feature, no schema move, no new door.

Fixed

- **`--offset` WITHOUT `--limit` answered an error instead of rows — on BOTH paging doors.**
  `search sword --offset 3` and `recipes --offset 10` answered rc **4** carrying SQLite's raw
  refusal `near "OFFSET": syntax error … OFFSET ?`: SQLite refuses `OFFSET` unless a `LIMIT`
  precedes it. The recipe twin was recorded in ADR 0021's post-tag section; the search twin
  shows the class was BORN with v0.9.0's door and never measured until the v0.10.0 exit map
  ran it today. One rule answers it twice (ADR 0014's one-code-path): `query.rs::paging_clause`
  is the ONLY place a paging clause is written, `search_plan` and `recipes_rows` call it, and
  "the rest of the rows" rides SQLite's OWN negative-limit token — measured today on the DB
  this tool links (sqlite 3.54.1): `LIMIT -1 OFFSET 3` answers rows 4..10 of a 10-row scratch
  table, IDENTICAL to the bare SELECT's tail. Measured after the fix (a 12-row scratch store
  born by the DB's own writer, ZERO requests — both doors are local): `search paging --offset
  4` answers the 8-row tail, `--offset 11` answers 1 row, `--offset 40` answers an EMPTY set
  rc **0** (the door's no-row-past-the-end shape, never a 4); `recipes --offset 10` answers 2
  rows of `matching 12` (spell ids 3024/3023), `--offset 2` answers 10, `--offset 12` answers
  empty rc 0, `--profession Alchemy --offset 1` answers 1 of matching 2.
- **The working pair did not move** (ADR 0022): `--limit 4 --offset 10` answers the SAME rows
  before and after — measured md5-equal against the PINNED v0.10.0 binary over one shared fresh
  fixture (`recipes --limit 4 --offset 10` 1 629 B both sides, `search sword --limit 4 --offset
  4` 182 B both, `search sword --limit 4` 185 B both). The fix rides ONLY the broken composition.

Changed

- **The CI block grew TWO steps (41 → 43 step-lines + plant one)** so CI can SEE the fix:
  `recipes --offset 10` + `search sword --offset 4`, ZERO requests added (both doors are LOCAL,
  ADR 0012's rule, so the GET tallies cannot move). Fresh mirror measured BEFORE the block
  landed, driver generated from these very steps: **46/46 commands rc 0, ZERO NONZERO**
  (`TOTAL_STEPS=46`); the steps' rc delta measured BOTH binaries over the CI DB — rc **4**
  pinned (raw refusal) → rc **0** now (`search sword --offset 4` answers `total 0` + `hits []`:
  the store holds no sword row there, and an empty tail is the door's own shape, never a 4;
  `recipes --offset 10` answers 2 rows of `matching 12`).
- ADR 0022 records the rule (SQLite's measured negative-limit semantics, and the two shapes
  REJECTED instead: a second SELECT asking the DB how big the store is would add a query the
  door never needed, an arbitrary cap would hide rows); ADR 0021's post-tag section gains the
  CLOSED pointer; `docs/DATABASE.md` states the composition rule beside the search SQL it
  already documents. NO redaction parser was invented for a raw-SQL message class that can no
  longer occur (inventing a decoder for text the tool can no longer produce is invention) —
  ADR 0004's message rule is satisfied by composition, not by a filter.
- Money (ADR 0015) rides the SAME steps untouched: the fixture RUN's pair `18908 ↔ 1g 89s 8c`
  beside every reagent copper; yesterday's `17371 ↔ 1g 73s 71c` moved because the fixture seeds
  prices per RUN — recorded honestly, the rule did not. The README banner moves to v0.10.1;
  the Cargo banner stays put at `0.10.0` through a patch chain (the same honest shape the v0.9.1
  patch era left put), schema stays `8`.

Refs: ADR 0022, ADR 0021's post-tag defect record, ADR 0014's one-code-path rule,
ADR 0012's local-door rule, ADR 0004's exit-code contract, ADR 0015's money rule,
[docs/DEVLOG.md](./docs/DEVLOG.md), tag `v0.10.1`.

## v0.10.0 — the recipe doors: every job with every recipe, icons + money beside the materials · 2026-11-22 · tag `v0.10.0`

Added

- **`sync --stage recipes`, the SIXTH crawl stage and the only one on a SECOND host** (ADR
  0021): eight conditional GETs, one per classic `<profession>_recipes.json` of the MIT
  dataset docs/API.md now records (241 981 .. 26 372 B each, **2 843 484 B** and **1 240
  entries** measured the same day), the file ETags riding `meta` (`recipe_etag_<file>`)
  so a re-pull pays real `304`s and writes NOTHING, the UPSERT (`ON CONFLICT (spell_id)
  DO UPDATE`) keeping the rows a re-answered file writes, and the resume cursor being the
  FILE count already done — the same stop→resume discipline every other stage keeps, kept
  for a dataset instead of a queue. `--budget` bounds FILES per run. The stage is
  deliberately NOT chained into "Pull all info" (ADR 0021 records why: the chain's
  contract is "the catalogue is complete" over the API's doors).
- **Schema 8: the `recipe` table + the `recipe__crafted` index** — additive, born fresh
  and arriving by hop (`SQL_MIGRATE_TO_V8`, the ladder's case `7 =>`), so a v0.9.9 file
  (19 258 rows) migrates in place instead of being refused; measured pre-tag on a
  schema-7 scratch copy: the table + index land, rows intact, a SECOND open re-migrates
  NOTHING, and the pinned v0.9.9 binary refuses the new file honest (rc 4, file untouched).
- **The `recipes` verb — the LOCAL door** (zero requests, the local-door rule ADR 0012
  set for search and stats): `recipes [--profession NAME] [--limit N] [--offset N]
  [--icons]` reads the table and joins BY VALUE through the item rows this DB already
  owns, so the cooked item AND every reagent answer their live name, their money words
  and their icon. `--profession` rides the dataset's OWN word (measured per file:
  `Cooking`, `First Aid`, …), bound never interpolated; the count and the rows share ONE
  WHERE chain (the "showing 40 of 1250" rule cannot drift); an empty table is
  `not_found` rc 4 — the door says the stage never ran, it never prints a recipe from air
  (ADR 0004).
- **The EIGHTH nameplate tab** (ADR 0018's frame kept): one row per recipe — profession
  chip · recipe name · skill requirement + tier band · one material cell per reagent
  (icon = the DB's OWN bytes as a data URI, `◇` otherwise; price in money words with the
  EXACT copper in the hover, via the ONE `money_cell`) · the cooked item through its own
  card. The Sync tab grows its OWN button `Recipes: fetch the set` on the SAME
  `runSync(stage)` loop as every other stage button (ADR 0019's shape, ADR 0014's one
  code path), and `Watch the cooked items` batches ONE `watch add` call over the cooked
  ids of the shown rows, skipping honestly the two kinds it cannot watch (an
  enchanting craft has no crafted item; an id the DB never has a row for is refused by
  the watch verb's own guard).
- **CI grows SEVEN steps** (34 → 41 step-lines, plant one): the stage pressed THREE times
  (budgeted 3 files / 5 rows / 4 requests with the fixture's one-429 gate retried, resumed
  at file 3 and completed 5 more files / 7 rows, then the re-pull answering **8 files,
  8 answered the same copy, 0 rows written**), and four `recipes` door steps that read the
  fixture's 12 rows with ZERO requests. Measured mirror answers: `matching 12`, money
  beside EVERY copper answer (8 pairs at `19603` ↔ `1g 96s 3c`), 11 reagent slots riding
  DB rows (3 of them `price_copper: null` → money null → the UI's "no price"), 8 slots
  `in_db: false` with "not in your DB" beside the set's own words, 10 crafted slots riding
  DB rows (`Fixture Detail 25/40/60/12809` — the detail stage's overwrite, the set's
  `crafted_item_name` riding BESIDE it) and 2 answering `crafted_item_id: null` → "no
  crafted item — enchanting craft".

Honest about what did NOT move

- **The API's doors answer nothing about professions or materials** (measured 2026-11-22,
  docs/API.md's new section): the five probed professions paths answer `404`, 0 of 716
  recipe-card copies say "Requires Materials", 699 of 716 say "Teaches you how to…", the
  `?q=Recipe` door answers NAMES only (259 ids, undercounting the 716 type-`Recipe` rows),
  and Blizzard's own `data/wow/recipe/2424` answers `404` today (the exact namespace its
  2025 bug report names, plus the 11.2.0 guesses). The tab's job words/skill numbers come
  from the FETCHED set and its flavor prose — never invented from an API shape.
- **No Jewelcrafting, no TBC rows, no forever-beta rows** (ADR 0021 + the tab's own note
  say so): the classic set measured today has EIGHT professions, the set's TBC files are
  another era, its `*_forever_recipes.json` files another id space (`spell_id 1283400`,
  `crafted_item_id 279961`) that cannot join these rows.
- **Money keeps ADR 0015's rule for the new tab**: words beside every copper answer (reagents
  AND the crafted item), the exact copper in the hover, and NOTHING money-shaped beside an
  auction COUNT; an unpriced reagent answers "no price", never 0c (ADR 0016's NULL truth
  restated).
- **The dataset is FETCHED, never shipped**: 2.6 MB of an external set committed to the repo
  would be a second, drifting copy the day the source moves; the docs carry the measured
  counts, the fetched file is the truth, MIT attribution rides the footer, the tab note and
  docs/API.md.
- **`learned_json` is stored but has NO reader yet** (ADR 0021): the door's chip reads the
  entry's plain `acquisition` word; a stored field without a reader is dead code in the door's
  shape, the reader is a later honest question.
- **The four named warnings stay four** the whole chain (incremental-clear mechanic every
  build); `node --check` parses the grown `app.js` (PARSE witness only — the webview never
  launched in the build room, the launch-audit rule kept).

Fixed

- **`fix(db)`: the crafted join now carries the copper TWIN of its money word** — the field
  was in `RecipeRow` but the builder had no start and the join site filled only the words,
  so the compiler caught the missing field (E0063) before a money word could ever ship
  without its number (ADR 0015's contract needs both sides).
- **`fix(cli)`: a targeted ask on the recipe stage answers 2, never a whole pull** —
  measured BEFORE the fix on the REAL host: `sync --stage recipes --ids 25` answered rc 0
  with the whole 8-file pull (1 240 entries written), the flag doing nothing the report said.
  The refusal lands before `open_at`/`build_client`, so it spends ZERO requests (measured on
  a scratch DB, the fixture saw nothing).

## v0.10.0 — the recipe doors: every job with every recipe, fetched once, read locally ever after · 2026-11-22 · tag `v0.10.0`

Added

- **`sync --stage recipes`, the SIXTH crawl stage and the only one on a SECOND host** (ADR
  0021): the classic recipe set of the MIT second source docs/API.md now records — eight
  `<profession>_recipes.json` files (measured today: 241 981 .. 26 372 B each, **2 843 484 B**,
  **1 240 entries**, `recipe_count` matching every array), ONE request each, conditional GETs
  riding the `meta` table (`recipe_etag_<file>`) so a re-pull pays real 304s and writes NOTHING,
  the resume cursor being the FILE count already done and `--budget` bounding FILES per run — the
  same stop→resume discipline every other stage keeps, kept for a dataset instead of a queue.
  Against the real host the stage wrote **1 240 rows in 8 requests, rc 0** (the tool's own
  real-set witness, recorded in ADR 0021 and asserted nowhere in CI).
- **Schema 8: the `recipe` table + the `recipe__crafted` index** — additive, born fresh (SCHEMA_SQL)
  AND arriving by hop (`SQL_MIGRATE_TO_V8`, the ladder's case `7 =>`), so a v0.9.9 catalogue
  (19 258 rows) migrates in place instead of being refused. Measured pre-tag on a schema-7
  scratch copy born by the PINNED v0.9.9 binary: `7 → 8`, 5 rows / 4 priced intact, table +
  index land, 0 recipe rows, a SECOND open re-migrates NOTHING (byte-identical `status`), and
  the pinned v0.9.9 refuses the new file honest (rc 4, file untouched).
- **The `recipes` verb — the LOCAL door** (ZERO requests, the local-door rule ADR 0012 set for
  search and stats): `recipes [--profession NAME] [--limit N] [--offset N] [--icons]` reads the
  table and joins BY VALUE through the item rows this DB already owns, so the cooked item AND
  every reagent answer their live name, their money words and their icon. `--profession` rides the
  dataset's OWN word (measured per file: `Cooking`, `First Aid`, …), bound never interpolated;
  the count and the rows share ONE WHERE chain (the "showing 40 of 1250" rule cannot drift);
  an empty table answers **rc 4** — the door says the stage never ran, it never prints a recipe
  from air (ADR 0004).
- **The EIGHTH nameplate tab** (ADR 0018's frame kept): one row per recipe — profession chip ·
  recipe name · skill requirement + tier band · one material cell per reagent (icon = the DB's
  OWN bytes as a data URI, `◇` otherwise; price in money words, EXACT copper in the hover via
  the ONE `money_cell`) · the cooked item through its own card. The Sync tab grows its OWN
  button `Recipes: fetch the set` on the SAME `runSync(stage)` loop as every other stage button
  (ADR 0019's shape), NOT chained into "Pull all info" (recorded deferral, ADR 0021), and
  `Watch the cooked items` batches ONE `watch add` call over the cooked ids of the shown rows,
  skipping honestly the two kinds it cannot watch.
- **CI grows SEVEN steps** (34 → 41 step-lines + plant one): the stage pressed three times
  (budgeted 3 files / 5 rows / 4 requests / `rate_limited 1` → resumed at file 3, 5 more files /
  7 rows / `complete true` → the re-pull answering 8 files / **8 answered the same copy** /
  **0 rows written**), and four `recipes` door steps that read the fixture's 12 rows with ZERO
  requests — money beside every copper answer, the join states by name (`in_db: false` +
  "not in your DB", `crafted_item_id: null` + "no crafted item — enchanting craft",
  `price_copper: null` → "no price", the DB-side name `Fixture Detail 25` riding BESIDE the
  set's own `crafted_item_name`).

Honest about what did NOT move

- **The API answers none of this** (measured 2026-11-22, docs/API.md's new sections): the five
  probed professions paths answer `404`, 0 of 716 recipe-card copies say "Requires Materials",
  699 of 716 say "Teaches you how to…", `?q=Recipe` answers NAMES only (259 ids, undercounting
  the 716), and Blizzard's own `data/wow/recipe/2424` answers `404` today. The tab's job words /
  skill numbers / material LISTS are the FETCHED set's own — never invented from an API shape.
- **No Jewelcrafting, no TBC, no forever-beta rows** (ADR 0021 + the tab's note say so): the
  classic set has EIGHT professions; the set's TBC files are another era; its
  `*_forever_recipes.json` files carry `game_version "forever-beta"` in an id space
  (`spell_id 1283400`, `crafted_item_id 279961`) that cannot join these rows.
- **The join's states are measured, not guessed** (same day, the user's own 19 258-row file):
  1 105 distinct crafted ids → **1 095 have an item row, 10 do not**; **133 entries carry NO
  crafted id at all, all 133 Enchanting**; 416 distinct reagent ids → **415 have a row, 1 does
  not**, **392** already answer a `price_min`.
- **Money keeps ADR 0015's rule for the new tab**: words beside every copper answer (reagents AND
  the crafted item), exact copper in the hover, NOTHING money-shaped beside an auction COUNT or
  a row count; an unpriced reagent answers "no price", never 0c (ADR 0016's NULL truth restated).
- **The dataset is FETCHED, never shipped**: 2.6 MB of an external set committed to the repo would
  be a second, drifting copy the day the source moves; the docs carry the counts, the fetched
  file is the truth, and MIT attribution rides the footer, the tab note and docs/API.md.
- **`learned_json` is stored but has NO reader yet** (ADR 0021): the door's chip reads the entry's
  plain `acquisition` word; a stored field without a reader is dead code in the door's shape.
- **The four named warnings stay four** the whole chain (incremental-clear mechanic every build);
  `node --check` parses the grown `app.js` (PARSE witness only — the webview never launched in
  the build room, the launch-audit rule kept).

Fixed

- **`fix(db)` `be9e934`:** the crafted join's money word had NO copper twin — `RecipeRow.crafted_price_copper`
  existed in the struct but the builder had no start and the join site filled only the words, so
  the compiler caught the missing field (E0063) before a money word could ship without its number.
- **`fix(cli)` `24e02bc`:** a targeted ask on a whole-door stage now answers **2**, never a silently
  ignored flag — measured on the REAL host BEFORE the fix: `sync --stage recipes --ids 25` answered
  rc 0 with the WHOLE 8-file pull (1 240 entries written), the flag doing nothing the report said.
  The refusal sits before `open_at`/`build_client`, so it spends ZERO requests (measured on a scratch DB).

## v0.9.9 — the live-sort knob: order what the AH offers NOW, the shown cell stays the stored min · 2026-11-21 · tag `v0.9.9`

Added

- **`--sort price-now` on the search door** (ADR 0020): `ORDER BY (price_min_now IS NULL) ASC,
  price_min_now ASC, name ASC` — the SAME NULL-last pattern every other price sort already uses,
  and honest about WHICH NULLs land there: rows never refreshed AND rows checked price-less at
  ask time (their own stamps keep the kinds apart; the sort does not care and does not guess).
  Usage string lists the key; unknown keys still fall back to the default exactly as before.
- **`cheapest LIVE price first` in the Search tab's sort field** — the select's value rides the
  EXISTING `--sort` argv (zero new wiring, ADR 0014's path).
- **The note moves with the knob** (only when it is on): "this order reads the LIVE min buyout
  the Sync tab's Price button (or the CLI stage) wrote, one ask per copied record ever; the price
  column stays the DB's STORED min, and rows with no live price sort last…" — not decoration: the
  live order can make the price column LOOK out of order (measured mirror: 60 live 16 106 before
  25 live 17 106, both stored 18 106), so the note names which is which beside every hit.
- **The CI block grows ONE step** (33 → 34 step-lines, plant one): `search detail --where all
  --sort price-now --limit 8` — green BECAUSE the knob works (measured both binaries: v0.9.8
  answers the default fallback 12809,25,40,60; v0.9.9 answers the live order 60 before 25);
  ZERO requests added (search reads the DB), GET tallies cannot move.

Honest about what did NOT move

- **The price CELL stays the stored min** (deferred, said so in ADR 0020): showing the live price
  IN the cell needs per-row live fields on the wire + their own money pair — next release's honest
  question; the note carries the sentence instead this release. Money rule (ADR 0015) rides
  untouched: the grown sentence carries NO numbers at all, hover-copper unchanged.
- **`--priced` filter stays the stored-min rule** — the knob is an ORDER, not a FILTER.
- **Schema 7 unchanged — NO hop**: `price_min_now` is already a schema-7 column (born at 6 with
  ADR 0016); this release READS it for the first time.
- **The wire did not move for everything else**: default-order doors BYTE-IDENTICAL vs the v0.9.8
  binary (`search sword --where description --sort price --icons --limit 5` 3 359 B; `detail
  --where all --limit 8` md5 equal) — the knob rides ONLY the new key; bogus sort key still
  IDENTICAL hits vs default (fallback rule unchanged); exit-map totals re-run post-tag (101 doors,
  expected identical) in the verification fold FORWARD.
- The webview's rendered look stays never-witnessed (no display): the option is a grep+parse
  witness; ADR 0011's line: the CI block grew a witness of a DOOR's order, not the select.

Chain: `b8abbd8` feat(search) → `536ea1d` feat(ui) → `b700a57` ci → `8ed805d` chore → this record
carries the tag.

## v0.9.8 — the Sync tab grows its stage buttons: icons / descriptions / price refresh, same argv, one honest note each · 2026-11-21 · tag `v0.9.8`

Added

- **Three stage buttons in the Sync tab** (ADR 0019): `Icons: copy the files` · `Descriptions: copy` ·
  `Price: live refresh` — the stages the v0.9.6/v0.9.7 records had kept CLI-side ("said so, not
  slipped in") now have doors. All three land in the SAME `runSync(stage)` loop: same chunk of 25,
  same cancel-at-chunk-end, same `sync_state` resume, same "no progress this chunk → stop" guard, and
  same `cli_ok(["sync","--stage",X,"--budget",chunk])` argv the cargo line takes — ADR 0014's rule:
  a click and a `cargo run --` are ONE code path down to the report JSON. A second Price click asks
  ZERO (ADR 0017's pending rule: one live ask per copied record, EVER, measured on this same verb).
- **The runSync completion note names the third state when there is one**: `, N answered the stage's
  own third state (checked once, never asked again)` ONLY when the report carries `missing > 0` —
  deliberately generic words ("the stage's OWN third state", ADR 0006's pattern): detail = gone
  upstream, icons/tooltip = file/copy 404, price = the AH offers nothing right now. Reports without
  that field keep their note BYTE-IDENTICAL — no `missing 0` noise is invented.
- **Notes moved the SAME breath so none can lie beside the buttons**: the card's static note names
  the door ("the Sync tab's Price button or the CLI stage") and its API-touch claim gets its honest
  card-scope ("on the card itself…"); the card's dynamic sentence names the door that exists; the
  live-row comment replaces the v0.9.6 "the panel has no button for this stage" claim with what is
  true SINCE this release (gui.rs facts stay: the Rust shell still builds no card, reads no column —
  the button is webview-side).

Honest about what did NOT move

- **Zero Rust**: the release diff names `ui/index.html` + `ui/app.js` (buttons + notes) + Cargo.toml/lock
  (banner) — every stage verb, pending rule, stamp and exit code was ALREADY the CLI's; the wire is
  byte-unchanged BY CONSTRUCTION, and the post-tag replays (mirror replay on fresh ports, wire byte
  pairs vs the v0.9.7 binary, the 90-door map + 11 extension doors re-run) MEASURE that, landing
  FORWARD in the verification fold.
- **Pull-all chain stays list→detail→icons→tooltip, price NOT chained** (ADR 0019's recorded deferral):
  the chain's contract is "the catalogue is complete", the refresh re-asks a LIVE pair under the
  once-EVER rule — chaining it would make a second pull-all ask zero and say nothing new; the button
  is its own activity, said where the chain's note lives, not silently added.
- The webview itself stays unlaunchable here (no display): `node --check` is a PARSE witness, grep
  witnesses count 3+3+1 — the rendered panel is recorded as never-witnessed, exactly as ADR 0018 drew
  the line for the frame.
- CI block UNCHANGED (still 33 step-lines + plant one): the block already runs the very stage verbs
  the buttons reach; ADR 0011's rule holds (CI cannot see the webview; the release grew no witness it
  cannot keep).

Chain: `058d21b` feat(ui) → `d60bc84` chore (banner 0.9.8, lock rides) → this record carries the tag.

## v0.9.7 — the panel gets the AH frame: seven activity tabs, the same verbs under the skin · 2026-11-21 · tag `v0.9.7`

Added

- **Seven activity tabs** (ADR 0018): the crammed page (EIGHT cards stacked at once) becomes
  `Overview · Search · Sync · Item card · Writes · Live look · Analytics` on a nameplate strip
  inside the panel's top edge. The twin-refresh button JOINS the Writes tab — the four DB verbs and
  the twin refresh are ONE activity (both send ZERO requests). One truth in app.js (`show_tab`)
  keeps exactly one tab visible (`tab-off` display:none — the layout enforces the rule, hidden
  buttons get no events); the strip rides the delegated-handler pattern the hits table already
  used; the first paint is PAINTED by the static classes so it never waits on script.
- **The Auction House frame — CSS-ONLY**: deep blue-black room with light falling from the top,
  AH-panel fields with bronze trim and a gold inner hairline, the AH's corner ORNAMENTS as three
  borders (`main::before`/`main::after` L-brackets), nameplate tabs (uppercase, letter-spaced, lit
  tab gold with a gold underline), parchment-gold headers, squarer radii. NO Blizzard asset copied
  — only the SILHOUETTE (panel + gold trim + tabs) is borrowed, in plain CSS; still no webfonts,
  no remote assets, no generated images (the offline rule keeps its teeth).

Fixed

- **The live note's dangling fragment** (`fix(ui)`): the live card's success path ended with
  `+ hits_link` — an identifier with NO definition anywhere (grep counted ONE occurrence: the use
  site), so the note building ALWAYS threw a `ReferenceError` and the card answered with raw error
  text instead of the door's note. Measured with node both ways (the original expression throws;
  the FIXED real line runs and RETURNS the note), fixed FORWARD: the honest sentence the fragment
  promised but never delivered — every live hit row already carries its own upstream `view` link.

Honest about what did NOT move

- **Zero Rust**: the release's diff names 5 files (ui/×3 + Cargo.toml/lock banner); `SCHEMA_VERSION`
  stays `7`, no hop; the wire doors answer byte-identical across the release (mirror replay + exit
  maps re-run on FRESH ports post-tag, landing FORWARD in the verification fold — ADR 0011's rule:
  the CI block cannot see the webview, and this release did not touch it either: still 33 step-lines
  + plant one).
- **What cannot be witnessed here, recorded as such**: the window's LOOK (no display on this FS —
  never claimed), and the embed: the binary maps the ui FILENAMES in plaintext (`index.html` ×14,
  `app.css` ×1) but tauri v2 COMPRESSES the content (content greps answer 0) — this CORRECTS the
  v0.9.6-era phrasing "the green run re-embedded the edited files" where quoted in this record:
  the greppable witness is the filename map + green build, not the content bytes.
- The crawl buttons stay the five (list · pull-all · details:watch · details:hits · Cancel) —
  icons/tooltip/price stages stay CLI-side, notes unchanged; quality chips keep the GAME's hues
  (a fact stays a fact); money rules ride UNTOUCHED (ADR 0015); icons stay DB-bytes data URIs
  (ADR 0008/0014); the attribution footer stays OUTSIDE the tabs so it reaches every screen.
- bends recorded, not swept: the FIRST build after `fix(ui)` skipped the house's
  `rm -rf target/debug/incremental` mechanic and the FS's spurious hard-linking warning counted as
  a fifth line ("5 warnings" in that summary) — the FOUR named warnings were always exactly four,
  re-measured with the mechanic the same breath.

Chain: `35342b9` feat(ui) tabs → `24971fe` fix(ui) live note → `5c7eb09` feat(ui) frame skin →
`c6d2b18` chore banner → this record carries the tag.

## v0.9.6 — the live min buyout: ADR 0016's first producer, one live ask per copied record · 2026-11-21 · tag `v0.9.6`

Added

- **The FIFTH crawl stage, `sync --stage price`** (ADR 0017): one live ask per record that ALREADY
  holds a tooltip copy, and the door is the TOOLTIP door itself — measured live 2026-11-21 it
  answers `fields.price` with a CURRENT min (id 25 `min 149` @ its own `updated_at 22:25:10`; ids
  202/237/763 answer 5000/3500/4425 while their STORED copies carried NO price at all, so the
  live value moves APART from `price_min` ON THE SAME record — ADR 0016's two-columns rule with
  evidence). It writes ADR 0016's reserved `price_min_now` plus its OWN stamp pair (`price_now_at`
  = our ask time; the door's `updated_at` TEXT is deliberately not stored — two stamps of one
  fact, ours says when WE looked). Schema **6 → 7**, additive ALTERs, `check_schema` now chains
  v1..v6 up to 7.
- **The pending rule is the crawl twin** (copy EXISTS — only copied records have something to
  re-ask, ADR 0010's measured reason — AND never written AND never checked-empty, no manual rows,
  no tombstones, `id ASC`): **one request per copied record, EVER** (measured: a second press
  asks ZERO, `complete true`). NO `If-None-Match` even though the copy stage stored an ETag:
  `fields.price` was NEVER parsed before, so a 304 would answer "unchanged since a read that
  never saw this field" — the door's own ~5-min server cache keeps the pass polite. Fresh
  writes sample NOTHING: ADR 0007's price sample stays on the DETAIL write (the trend that
  would eat denser samples is later work). The stage counts and stamps the measured third
  state (live id 200 answers `fields.price` as literal NULL — "looked, the AH offers NOTHING
  right now" → `price_now_missing_at`, value NULL, never invented).
- **The card door grows the live pair** as top-level siblings: `price_min_now` + `price_min_now_money`
  (ADR 0015's money formatter rides the live copper; hover keeps the exact copper; `price_available`/`price_realms`
  stay auction COUNTS with no money), and the card UI grows ONE money row beside its AGED stored
  rows (measured pair: live `16190 ↔ 1g 61s 90c` against stored `17190 ↔ 1g 71s 90c` on the
  same row). Search/stats doors stay UNCHANGED (the sort column stays `price_min`, the live-sort
  knob is later work); `gui.rs` was read before the claim — the window gains nothing (it draws
  no card, reads no column).

Fixed

- **The third state COUNTS** (`fix(sync)`): the first mechanism run STAMPED the null-price row
  but the report answered `missing:0` — the stamp existed, the counter did not, so the report
  lied about the door's third state; counted the same breath, re-measured `missing:1` + its note.

Honest about what did NOT move

- **`vendor_buy` and `price_trend_normal` stay reserved on MEASURED negatives**: no vendor-buy door
  or key anywhere (4 602 detail copies answer the SAME 28-key set, `vendor_sell` only; upstream's
  OWN developers page lists exactly FOUR doors — list, record, search, tooltip), the only upstream
  "can be bought" signal is its own flavor prose `"Available from enchanting vendors."` on exactly
  ONE copy (id 247786) — prose is not a price; ZERO trend words in 19 258 rows (all 20 "volume"
  hits are `Volume I/II/III` book titles) and no trend door. NULL in THOSE two still means
  "no producer has ever written it".
- **The card door is NOT byte-identical this release: +2 keys** — that is THIS release's documented
  wire delta; v0.9.5's byte-identity claim stays scoped to that release's hop. `price_now_at` stays
  OFF the wire until a reader wants the when (recorded).
- bends recorded, not swept: the hop and the stage landed in ONE commit (`9f794e4 feat(db,cli)` —
  the planned separate `feat(db)` hop commit was never made, the "one logical change" rule bent
  and SAID so); the fixture's `RUN`-before-dict move needed TWO commits (the first only moved
  words — the rerun died with the same `NameError` — the second carried the actual move); the
  mirror shipped an unread `vendor_sell` field named by the build's FIFTH warning, trimmed the
  same breath (a mirror entry without a reader is dead code).
- CI **grew 31 → 33** cargo steps + plant line one (the refresh press + its idempotent second
  press), replayed **33/33 rc 0 + plant rc 0 BEFORE committing** on a driver generated from the
  committed block (fresh port 9207, fresh scratch DB): press 1 requests 3 / written 2 at live
  16 175/15 175 against stored 17 175 / missing 1 + note, press 2 ZERO asks. Post-tag audits
  (mirror replay, pre-hop pairs, the exit-code map grown honestly, the pinned window, the user's
  file 6 → 7) land FORWARD in the verification and CI folds.

## v0.9.5 — the price homes: FOUR columns own FOUR questions, carved now, filled later · 2026-11-21 · tag `v0.9.5`

Added

- **Three reserved columns** (ADR 0016): `vendor_buy` (what a vendor BUYS — only when the
  item can be bought at all), `price_min_now` (the CURRENT auction-house min buyout) and
  `price_trend_normal` (the historic "normal" the live trend answers) join the schema beside
  the `vendor_sell` / `price_min` / `price_market` homes that already exist. **Schema 5 → 6**,
  additive ALTERs, and `check_schema` now chains EVERY stale shape (v1..v5) up to 6 — the
  staircase v0.9.0's comment promised since its own hop.
- **The reservation moves ZERO bytes**: no producer, no reader, no door, no UI change this
  release — measured with BOTH binaries (the v0.9.4 tree at `4875222`, built in a scratch
  worktree, and this one) over two copies of ONE fixture DB: 12 of 13 doors BYTE-IDENTICAL
  at the same byte counts, and `status` identical once its own `db.path` echo is pinned
  (the paths cannot match: the OLD binary refuses the file the NEW one migrated).
- **The migration is real and idempotent**: the user's own file went 5 → 6 the moment a
  door opened it — **19 258 rows / 4 231 vendor_sell / 4 285 history samples intact**, trio
  NULL on all of them, and a SECOND open re-migrated NOTHING (second `status`
  byte-identical).

Honest about what did NOT move

- **NULL in the trio means "NO PRODUCER HAS EVER WRITTEN IT"** — deliberately NOT yet the
  "fetched / fetched-and-not-there" split the price columns carry; the third state arrives
  WITH the first producer, never before it (ADR 0011's rule: no plan for a door that does
  not exist). HOW the values get fetched is later work — the user said so, and no upstream
  door has EVER answered these words, so the column NAMES are ours and docs/API.md gains
  nothing (never invent upstream shapes).
- `price_min` (the stored copy's cheapest AH buy, an aging payload's number) and `price_min_now`
  (what the AH says NOW) are TWO columns on purpose: one column answering two questions over
  time is two truths in one word.
- **money (ADR 0015) waits**: `money_of` takes any `Option<i64>` copper, so the words will
  reach these columns the day producers write them — with ZERO measured rows there is ZERO
  money to answer now, and money of NULL was rejected by ADR 0004's rule again.
- **CI gains no step** (31 stays 31 + one plant line, verified by step-line count after the
  edit): the smoke file is now BORN at 6, and the ALTER chain does NOT run in CI — CI has
  no schema-5 file — so the migration gets measured on scratch copies in the post-tag audit
  (ADR 0011's honest split).
- **the stale direction keeps its honest refusal**: the pinned v0.8.1 binary answers exit
  4 — `database on disk uses schema 6, this build wants 4` — over a migrated file, untouched.

Refs: ADR 0016, ADR 0015's money formatter (it will reach these columns later), ADR 0007's
sampling rule, ADR 0011's CI rule; schema is `6` — the FIRST hop since v0.9.0's own.

## v0.9.4 — prices read like the GAME writes them (`2g 50s`), copper stays the number · 2026-11-21 · tag `v0.9.4`

Added

- **Money words beside every copper number** (ADR 0015): one formatter in `src/db.rs`
  (`money_text`, `money_of`, `money_of_avg`) writes the game's OWN wording — 100 copper is 1
  silver, 100 silver is 1 gold, and the unit is proven from the **DB's own tooltip copies**,
  because a copied tooltip already states its sell price in money words (`money_text(vendor_sell)`
  equals the row's own copy for **4 230 of 4 231** rows). A zero denomination is DROPPED exactly
  as the copies write it (`25000` ↔ `2g 50s`, `20000` ↔ `2g`, `20042` ↔ `2g 42c`), and the average
  **floors** to whole copper (`AVG(price_min) 54 391.705896` → `5g 43s 91c`).
- **The money siblings ride the answers, not the DB**: `Hit` grew `price_min_money`/`price_market_money`,
  `Coverage` grew `min/max/avg_price_money`, `QualityStat` and `Extreme` grew their mean/row money,
  `PriceSample` grew the sample pair (filled by `history_of` from the copper the read carries), and
  the card answers `price_min_money`/`price_market_money`/`vendor_sell_money` as top-level sibling
  fragments beside `item` — never inside it, the same ground `icon_b64` has: `ItemDetail` and `Price`
  mirror the wire (docs/API.md), and money is OURS, upstream never answered that word. Money reads the
  MERGED detail (ADR 0010's merge-last rule), so a money word cannot disagree with the number beside it.
- **The UI shows money in the cell and the exact copper in the hover**: one `money_cell` renders
  the words Rust wrote, so the webview does no copper maths and cannot drift. Money reaches the hits
  table, both price lists, the card's price rows and its trend bars' hovers, the status grid's price
  range and average, the by-quality bar labels and the stats note's spread; `ui/index.html` names money
  in the three price theads and in the notes a card shows before its first click, and `ui/app.css` gives
  `.moneycell` `tabular-nums` so a money column's digits align.

Honest about what did NOT change

- **the DB grew nothing**: money is derived at answer time, so there is no `*_money` column, no
  schema hop (`schema_version` stays `5` on the mirror's and the user's DB after a replay that ran
  every money door), nothing to migrate and **no refresh door** — `refresh-twins` over the mirror still
  answers 4 copies / 0 rewritten / 4 matching / ZERO requests. The sorts and the scripts keep reading
  INTEGER copper (docs/DATABASE.md's numeric contract survives unchanged), and `SQL_COVERAGE`/`SQL_QUALITY`/
  `SQL_CHEAP`/`SQL_RICH`/`SQL_PRICE_SAMPLE`/`SQL_HISTORY_OF`/`HIT_COLUMNS` are untouched, so the read slots
  stay `0..14`.
- **`price_available` and `price_realms` never become money**: they are auction COUNTS (measured, row 25
  answers `available 12` for 12 offers of 15 000 copper; `realms` spans `1..12`), and money riding a count
  would be a lie — the card's `available` row stays a plain count.
- **an unpriced row keeps answering `null` beside `null`** and the UI cell still says `no price`, never
  `0c` (ADR 0004's rule against made-up zeros): measured, 0 rows in the user's DB sit at copper 0 in any
  of the four copper columns, so `0c` is a RULE and not a measurement.
- **money adds no CI step and no request**: the smoke block stays 31 `cargo run --` steps + one plant line,
  every step keeps its own exit code, and the fixture's GET tallies cannot move (ADR 0011's rule again).
- **money needs no flag**, unlike ADR 0014's icons: money costs about 56 bytes per priced row on the mirror
  and the longest money string measured in the user's whole DB is 13 chars (`1334g 99s 49c` for `13 349 949`).

Refs: ADR 0015, ADR 0010's merge-last rule, ADR 0004's exit-code contract, ADR 0011's CI rule,
ADR 0014's sibling-fragment precedent; schema stays `5` — money writes nothing.

## v0.9.3 — the lists draw the DB's own icon: `--icons` on the list doors · 2026-11-21 · tag `v0.9.3`

Added

- **`--icons`** (ADR 0014), a no-value flag on the two list doors: `search TEXT … --icons`
  and `stats --icons` put each row's icon next to it, from the **DB's own bytes** — the
  doors read `icon_blob`/`icon_at`/`icon_missing_at` and call the ONE `b64_text` encoder,
  which moved into `src/db.rs` beside the bytes it encodes so the card and the lists
  cannot encode the same copy two ways. **ZERO requests leave either door**, so ADR 0004's
  network door (`3`) is unreachable here: these doors answer `0`, `2` (usage) and `4`
  (missing DB) only, and the mirror replay's GET tally not moving is the proof.
- **The icon trio on the row shapes**: `Hit` and `Extreme` grew `icon_b64` / `icon_at` /
  `icon_missing_at`. The keys are always present; the base64 payload rides only when asked
  (measured: about 3.1 K chars per icon — avg 2 327 bytes per copy — so an unbounded hit
  list would be huge and `--limit` bounds it). Rows are COLLECTED before the per-row
  icon reads run, so a list can never straddle a write of the table it came from.
- **The UI draws an icon column** on the search hits and on both price lists
  (cheapest/priciest), asks both with `--icons` at its own bounds (40 hits, 6 extremes),
  and shows a placeholder glyph (`◇`) where a row has no bytes — with the WHICH state of
  the row's own stamps in the hover (`icon_missing_at` set → checked as gone upstream;
  neither stamp → never fetched). ADR 0008's rule again: upstream's `icon_url` rides the
  row shape but is never an image src.

Honest about what did NOT need to change

- **the item card needed no code**: it has rendered an actual `<img>` (a data URI, never a
  hotlink) since v0.6.0. The lists were the gap, the card was not;
- **the watch list gained no panel**: `ui/index.html` has no watch table (measured — the only
  watch surface is the `Watch these hits` button and the sync scope), so the watched rows
  gain icons where they appear, in the hits table, and no panel was invented;
- **the live-search table keeps no icon column**: that door reads and writes NO DB (ADR 0009),
  so upstream's names have no local copy to show.

Grounded by measurement, on the user's own DB

- 4 030 rows hold icon bytes, 1 was checked as gone upstream, 15 228 were never asked; all
  4 602 detailed rows carry an `icon_url` but only 4 030 carry bytes — so hotlinking the
  address would show an image the DB never claims;
- the encoder did not change across the move: `item 25 --cached` answered `icon_b64` of 2 596
  chars before and after, same sha256 prefix, and the emitted base64 decodes back to the DB's
  own 1 945 bytes.

Refs: ADR 0014, ADR 0008's icon stage, ADR 0004's exit-code contract, ADR 0011's CI rule;
schema stays `5` — the doors write nothing.

## v0.9.2 — old copies get their twin re-derived, with ZERO requests · 2026-11-21 · tag `v0.9.2`

Added

- **`refresh-twins`** (ADR 0013): one ask re-derives every twin in the DB from the copy it
  already holds. The copy is the source of truth, so **ZERO requests leave the door** —
  ADR 0004's network door (`3`) is unreachable here and the doors are `0` and `4` only.
  It writes only rows whose twin differs or is missing, rides tombstoned and manual rows
  (ADR 0012's rule is that the twin matches what the DB SAYS), collects every row before
  writing any (a sqlite row walk over the table it rewrites must not interleave), and is
  idempotent: a second press answers `0 rewritten` and still exits `0`.
- **The UI button `Reword the copies`** calls the SAME verb through the same one-command
  path (ADR 0005), and prints the door's own numbers.
- **CI smoke grew the door** (24 → 29 cargo steps + one plant line): first press answers
  0 rewritten / 4 unchanged, the v0.9.0 glued shape is planted with python3's own sqlite3
  (the same interpreter the fixture server needs — no new dependency), the phrase search
  answers `0`, refresh answers `1 rewritten`, the same search answers `1`, a third press
  answers `0`.

Honest size of the gain, measured on the user's 4 602 copies

- readable card row on every copy, and `twin == derivation(copy)` for the whole DB —
  ADR 0012's gap and v0.9.1's residue both close here, without a re-fetch;
- the description door is a substring door, so only phrases spanning an ELEMENT boundary
  gain findability: `damage speed` +358 rows, `hand one` +90, `sword 1` +14, `1 main` +3;
  `main hand` stays 75 before AND after and `sell price: 7` stays 291.

Changed

- `docs/DATABASE.md`'s honest-gap paragraph now names the door that closes it; the version
  banner moves 0.9.0 → 0.9.2 (the v0.9.1 patch chain left it put). The schema does NOT
  move: the refresh writes columns schema `5` already has.

Refs: ADR 0013, ADR 0012, ADR 0010's merge rule, ADR 0004's exit-code contract,
[docs/DEVLOG.md](./docs/DEVLOG.md), tag `v0.9.2`.

## v0.9.1 — the scope door answers and the twin keeps its spaces: v0.9.0's measured defects fixed forward · 2026-11-21 · tag `v0.9.1`

Fixed

- **`search TEXT --where …` hung instead of answering** (found by measurement, not by theory):
  both post-tag replays of v0.9.0 froze **2 h 01 m in state R** at the same door, and a scratch
  `timeout 5` repro answers **rc 124** — the `--where` block's bare `continue` on VALID values
  skipped the parser's shared value-flag advance (`index = index + 2`). It now falls through
  like every other value flag (`--sort`/`--quality`/…); measured after: the `description`/`all`/
  `name` doors answer rc **0** in well under a second and a bogus scope still answers the usage
  door **2** with the same message.
- **The twin glued words at element boundaries** (`Worn ShortswordItem Level 2Main HandOne-Handed
  Sword1 - 3 DamageSpeed 1.9…` across the user file's first 4 602 copies): live tooltip html is
  MINIFIED — adjacent spans, no whitespace between them — and the v0.9.0 derivation DROPPED spans.
  The fixture could not show this: its stand-in card carries spaces AT the tag boundaries, so
  fixture-shaped data cannot disprove claims about the live shape (only a live pass can). The rule
  now: every `<…>` span leaves ONE space, then collapse whitespace runs, trim.
- Honest residue, stated not swept: the 4 602 glued twins already on the user's file stay in their
  v0.9.0 shape until a copy's CONTENT changes (the pending rule never re-asks stamped copies, and
  a `304` writes nothing per ADR 0007) — a refresh door is a named plan for a later milestone, not
  invented code.

Changed

- ADR 0012's derivation bullet and audit row carry the correction (with the hung-replay and
  cancelled-run facts); `docs/DATABASE.md` and `docs/DEVELOPMENT.md` state the corrected span →
  space rule; the DEVLOG gained the v0.9.0 post-tag verification section and this entry.

Refs: ADR 0012, ADR 0004's exit-code contract, [docs/DEVLOG.md](./docs/DEVLOG.md), tag `v0.9.1`.

## v0.9.0 — the copies become READABLE and FINDABLE: every copied tooltip gets a readable twin · 2026-11-21 · tag `v0.9.0`

Added

- **The readable twin** (ADR 0012): schema `5` — `tooltip_text` / `tooltip_lc` derived from the
  copy **in the SAME write** on EVERY write path: the tooltip stage derives from the MERGED copy
  (ADR 0010's overrides merge LAST, so the twin always matches what the DB SAYS), `set-item ID
  tooltip_html=…` derives beside the stated value, `add-item` births it with the stated fields —
  the `name` → `name_lc` pair shape the name columns have ridden since v0.1.x. The derivation is
  exactly the measured three moves (drop `<…>` spans, collapse whitespace runs, trim): TWO live
  tooltip bodies read whole — the plain id 25 (1404 b of `html`) and id 728, picked off the USER's
  own DB because its `raw_json` carries flavor (`"Teaches you how to cook Westfall Stew."` shows in
  its `twdb-quote`) — hold div/span/img tags with class/src/width/height/alt/loading/decoding
  attributes and **ZERO entities**, so NO decoder is invented (an entity would show verbatim; the
  words still search). Why it had to exist: the copy's `<img>`s hotlink pixels from
  `render.worldofwarcraft.com` and `thewowdb.com/assets` — pasting the copy into a card would
  break the icon stage's rule (nothing hotlinks, the DB gets the bytes) — and grepping markup for
  words finds tags, not meaning.
- **The local search door grew a scope**: `search TEXT --where name|description|all` (the LOCAL
  door — upstream's OWN was measured NAMES-only at v0.7.0, docs/API.md): default `name` keeps
  every existing search exactly what it was, `description` reads `tooltip_lc` behind `IS NOT NULL`
  (never-fetched and checked-gone records skip honestly), `all` is name OR description; a bogus
  scope answers the usage door (`2`); tombstoned rows stay invisible in EVERY scope
  (`visible_clause` stays first); the door stays DB-only — ZERO requests.
- **The UI grew both sides**: the search panel's where select (names only | descriptions |
  anywhere — ONE argv pair, the same door the CLI answers) and the card's `description (readable
  copy)` row that RENDERS the twin as words, while the raw upstream markup row stays printed-as-
  TEXT (v0.8.0's escape rule, unchanged: an upstream body cannot write our card).
- **CI's smoke block grew 21 → 24 steps**: the `add-item` step now ALSO states a description (its
  twin is born beside it), and the block ends with `search sword --where description`,
  `search sword --where all` and the manual row's DB-only card (`item 900000000 --cached` —
  `MANUAL_ID_BASE` on a fresh DB). The fixture grounds the counts with its OWN code: its detail
  server assigns `body["name"] = "Fixture Detail <id>"` to every detailed row, so the LIST door's
  row named "Worn Shortsword" gets its name OVERWRITTEN and NO final name carries "sword" while
  the copied tooltip of 25 does — both search steps answer 2 (row 25 + the manual mug), a name
  scope would answer 0: findable exactly where names cannot.
- **`check_schema` now chains EVERY stale shape up to 5** (v1→v2→v3→v4→v5, all additive): the
  user's own 19 258-row catalogue rides the chain the moment a 0.9.x build opens it.

Changed

- `SQL_SET_TOOLTIP` grew the two derived columns (value count `4 → 6`, `bind_sql`'s marker count
  moves with it); the card now carries BOTH tooltip shapes (`tooltip_html` printed as text,
  `tooltip_text` rendered); `docs/DATABASE.md` grew the readable-twin section with the honest
  gap — a row migrated from schema 4 that ALREADY had a copy has no twin until its next tooltip
  write (SQLite's `ALTER` cannot run Rust's reader; duplicating it across languages is exactly
  the drift that file exists to forbid), and `docs/API.md` records the tooltip copy's measured
  shape (ZERO entities in two live bodies, the two hotlink hosts) as ADR 0012's ground.

Added

- **The repo's own icon assets**: `icons/icon.png` (512 px) and `icons/icon.ico` (seven
  entries, 16–256 px) — our own art, drawn by hand in PIL (a dark navy card, a gold coin, an
  "W" made of four strokes, never a font), verified real by `file` (`PNG image data 512 x 512`,
  `MS Windows icon resource - 7 icons`). They are product work, not a CI side effect:
  `tauri.conf.json`'s `bundle.icon` ALREADY named `icons/icon.png` for a file that never
  existed, and the windows-2025 build answered `` `...icons/icon.ico` not found; required for
  generating a Windows Resource file during tauri-build`` (run #3, measured).

Changed

- **The workflow is rewritten at the measured truths** ([ADR 0011](./DECISIONS/0011-ci-asserts-only-what-is-true.md),
  commits `c29e45c` → `5c888b9` → `f29a2b2` → `59b8379`): every `uses:` names a resolvable
  action (`actions/checkout@v7` — the step the old file lacked — and `dtolnay/rust-toolchain@stable`),
  the Linux dev libraries ride the sonames our OWN binary answers (`ldd target/debug/wow-goldtool` →
  `libwebkit2gtk-4.1.so.0 libgtk-3.so.0 libgobject-2.0.so.0 libsoup-3.0.so.0 libpango-1.0.so.0`,
  i.e. apt `libgtk-3-dev libwebkit2gtk-4.1-dev`, NOT the template's gtk-2 + webkit-4.0 pair),
  `cargo clippy --all-targets` stays INFORMATIONAL (measured: rc 0, 0 errors, 600 warnings —
  this build's four dead-code warnings ARE the plan `docs/DEVELOPMENT.md` names, so `-D warnings`
  would lie about it) and there is deliberately **no `cargo fmt --check` gate** (measured: it
  answers a diff on our hand-written style; a rustfmt-clean tree would be its own milestone).
  The workflow's header comment states both limits, so the file documents itself.
- **The scratch DB rides a real path and the macOS row rides the real arch** — the second
  measurement round (run #3) caught three more lies: `${{ runner.tmpDir }}` is NOT a context
  property, it evaluated to the EMPTY string so the smoke sequence died at its FIRST step with
  `cannot open /fixture.sqlite` → exit 4 (the local mirror could not see this because it hardcodes
  its own DB path — only a runner evaluates the env map); and macos-latest IS arm64 — the same
  run's toolchain step answers `host: aarch64-apple-darwin` — so `x86_64-apple-darwin` std was
  never installed and the build died with `can't find crate for std` (exit 101). Fix:
  `WGT_DB: fixture.sqlite` (relative, the checkout root, `*.sqlite` gitignored) and the matrix
  row `aarch64-apple-darwin`. Three promises still ride — linux, windows, macos.

Removed

- The three action names that never resolved (`actions/rust-action`,
  `ubuntu-setup-action/install-ubuntu-system-dependencies`,
  `windows-setup-action/install-windows-system-dependencies` — `gh api orgs/…` answers HTTP 404
  for the two orgs), and the two gate claims that were never true: a `cargo fmt` step (rewrites,
  never gates) and a `cargo lint` step (`error: no such command: lint` in cargo 1.94.0).

Nothing about the RELEASE moved: v0.8.1 is the discipline of the repository's own
infrastructure (ADR 0011), no `src/` line changed, the 21-step smoke block survives
byte-identical, and `cargo build` answers rc 0 with exactly the four documented warnings.
The banner rides 0.8.1 (`chore` `fe691c9`), so the USER_AGENT line built from
`CARGO_PKG_VERSION` now says `wow-goldtool 0.8.1` on every upstream ask.
**GitHub run #4 (`59b8379`): 5/5 jobs green in 9 min 13 s** — quality 2 min 04 s ·
build (macos) 2 min 27 s · test 4 min 19 s · build (linux) 5 min 46 s · build (windows) 9 min 12 s.
The whole story — four runs, every error quoted — is in [docs/DEVLOG.md](./docs/DEVLOG.md).

## v0.8.0 — every forever item's description copy lands, and the DB takes edits by hand · 2026-11-20 · tag `v0.8.0`

Added

- The **description copy as a FOURTH sync stage** ([ADR 0010](./DECISIONS/0010-manual-layer-and-tooltip-copy.md)):
  `sync --stage tooltip [--budget N] [--ids A,B] [--watch]` reads `/api/v1/tooltip/forever/item/<id>`
  and stores upstream's own `html` in `tooltip_html` + `tooltip_at` + `tooltip_etag`. It exists at all
  because the `forever/item` body carries NO description of any kind (measured top-level keys read
  back off the user's own `raw_json`: `attribution, icon_url, id, item_level, item_subtype, item_type,
  links, name, price, quality, required_level, unique, vendor_sell, weapon` — no prose field, no
  `html`, no `fields`). The door has the same three states as every other door — copied, checked-gone
  (`tooltip_missing_at`, from the measured `404` whose body is upstream's own JSON
  `{"error":"not_found","message":"No item 999999999999 in forever.","status":404}`), never looked at
  — revalidates with its own ETag (measured `W/"2b111cbcd3bbb4d7078f6d05"`, `cache-control public,
  max-age=300`), honours `Retry-After` and retries a `429` IN PLACE, so a rate limit never aborts a
  stage (ADR 0002/ADR 0004's contract). Cost ≈ 19 258 requests ≈ 2.7 h, staged/resumable/cancellable
  like the other three. ADR 0007's price sample stays on the DETAIL write only: a tooltip re-ask is
  not a second observation of the auction house in this build.
- The **manual layer**, one rule: overrides merge LAST. `manual_overrides` is one JSON ARRAY per row
  of `{field, value, at}` entries, applied AFTER the payload binds on every write path (`upsert_summary`
  from the list stage, `upsert_detail`, `write_tooltip`) AND on both read paths (`cached_card`, `cmd_item`)
  — so a field the user stated survives the next crawl while the columns the crawl owns keep refreshing,
  and a card can never show a value the DB does not have. Four CLI verbs: `set-item ID FIELD=VALUE`
  (exactly one whitelist field of one row, stamps `edited_at`, and rides the derived search columns
  `name_lc`/`quality_rank` in the SAME write so a rename is findable on the same breath), `add-item FIELD=VALUE […]`
  (the DB picks the id in the reserved block at `MANUAL_ID_BASE = 900000000` — measured max upstream
  id on the user's own file: `288 340` — stamps `manual_at`, and the row wears its fields as overrides
  FROM BIRTH), `delete-item ID` = the tombstone `deleted_at`, `undelete-item ID` clears it. Whitelist:
  `name, quality, item_level, required_level, item_type, item_subtype, flavor, vendor_sell, tooltip_html`
  — the auction columns stay out on purpose (an override "fixing" a live price is a permanent lie for a
  gold tool), so do `id`, the icon columns and the JSON-shaped ones.
- A UI write panel — **Say it / Make one / Hide it / Bring it back** — whose buttons send exactly those
  four verbs, and a card that prints the tooltip copy as **escaped TEXT** (it is upstream's own markup:
  rendering it would let upstream write the card), marks each field the user stated from the card's own
  override array rather than from what the panel typed, and refuses a tombstoned row.
- The status grid tells both new door families (`descriptions copied`, `checked: no description
  upstream`, `fields the user said`, `items the user made`) and "Pull all info" chains the fourth leg.
- CI grew the smoke sequence to **twenty-one steps**: the fourth stage budgeted (budget 8) and drained,
  then `set-item 25 vendor_sell=606`, `add-item "name=CI Test Mug" quality=Rare`, `delete-item 60`
  and `undelete-item 60` on the same DB.
- The fixture grew the tooltip door GROUNDED BY THE PROBE before those steps landed (unlike v0.7.0,
  where the CI steps landed before the fixture): its own `html` in upstream's class names with its
  OWN words (the probe measured upstream's 1404 b; the fixture never copies upstream's prose), its own
  ETag revalidation, and upstream's own JSON `404` body for ids it has no tooltip for — so one ANSWERED
  record (`12809`) has a real twin for the tooltip stage's third state. Its `429` gate names the tooltip
  stage, since that stage retries in place.
- `stats`/`status` coverage grew five counts — `tooltips`, `tooltip_missing`, `edited`, `manual`,
  `deleted` — and the price columns moved from read slots 7-9 to 12-14; the expected-count guard in
  the audits is what catches that drift, and the CLI, the UI and the audits read ONE answer.
- A row the user **MADE** answers its card from the DB's OWN columns (`SQL_COLUMNS_CARD`, 14 columns)
  on BOTH card doors, and the live door short-circuits BEFORE building a client — ZERO requests, because
  upstream cannot know the id. Fields only an upstream record can state answer `null` rather than being
  invented (the wire's labels, its `links` and `attribution`, the auction and weapon columns, the
  JSON-shaped ones).

Changed

- Schema `3 → 4`: four tooltip columns and four manual columns, all additive; `SQL_MIGRATE_TO_V4` is
  eight `ALTER`s and the chain now runs v1→v2→v3→v4, so the user's own 19 258-row catalogue comes up
  in one call. A file NEWER than this build is still refused, and that consequence was measured: a
  pinned v0.7.0 binary refuses the user's migrated file with `database on disk uses schema 4, this
  build wants 3` — which is why the real pull-all had to be re-pinned at a v0.8.0 snapshot.
- All three pending queues refuse a tombstone and a manual row (`SQL_PENDING`, `SQL_PENDING_ICON`,
  `SQL_PENDING_TOOLTIP` carry `deleted_at IS NULL` and `manual_at IS NULL`): a crawl never asks for a
  record upstream cannot know, and never re-stamps a row the user buried. An explicit `--ids` ask still
  reaches both — targeting is a human decision, a queue is not.
- `query.rs` grew `visible_clause()`, pushed FIRST in `where_parts`, so `search`, its `count_plan` and
  the card agree BY CONSTRUCTION that the user's rows are invisible (measured: a bare search's total
  went 6 → 5 across `delete-item 60`, and back to 6 across `undelete-item 60`).
- The version banner rides `0.8.0` (`Cargo.toml` plus the pinned `Cargo.lock`, the v0.7.0 precedent),
  and the usage line names all four stages and all four manual doors.
- The build's dead-code set grew by exactly ONE: rustc's "multiple fields are never read" on `Tooltip`
  — the measured key list rides the model so a key upstream adds cannot break a build, and the door
  reads only `html` (ADR 0009's rule: keep the measured mirror, read what the door needs). `catalogue`,
  `open_db` and `pending_plan`'s private `PendingSql` stay the documented set.

Fixed

- The fresh DB's `CREATE TABLE item` lost a comma INSIDE the Rust string — `"… tooltip_missing_at INTEGER"`
  glued onto `"icon_blob BLOB"` — so SQLite read `INTEGERicon_blob` as a type name: the `CREATE` **succeeded**
  and BOTH columns came out absent, so a fresh file had no icon bytes and no tooltip third state and every
  reader naming them would have died. The chain migration masked it (its `ALTER`s name the columns), the
  fresh write did not. Caught by reading `.schema item` back off a fresh DB. Same family as the earlier
  notes: a schema string that BUILDS is not a schema that WORKS.

## v0.7.0 — the live-search door: one human ask, one request, a look not a sync · 2026-11-20 · tag `v0.7.0`

Added

- CLI verb `live-search TEXT` ([ADR 0009](./DECISIONS/0009-live-search-door.md)): the WHOLE
  verb tail joined with spaces is the query (`live-search Worn Shortsword` asks one name),
  ONE request to the grouped `/search/` door, payload `{status, retry_after, remaining, answer}`
  with `answer` a serde pas-through of `SearchResponse` (`groups` stays a `Value`, upstream's
  `+` inside its own `more` URLs rides verbatim). Names-only means an all-empty answer is a
  success (exit `0`), and the door writes NOTHING: no row, no `meta` key, no sample, no mark.
- A live-search panel in the UI: one field, one `Ask once` button, one request per click, a
  `group · id · name` table with a `view upstream` link per hit (attribution reaches the
  ANSWER, not only the footer), and a note printing `remaining` (honestly `null` when the
  host sends no burst header), the names-only fact, and whether any group said `has_more`.
- The fixture grew the grouped `/search/` answer from the measured transcript (six groups each
  `{has_more, more, results}`, names-only substring matching, the `+` form inside its own
  `more` URLs), and its `429` gate now never names the `search` stage — the door answers a
  `429` with exit `3` (like the `item` door) rather than retrying in place, so a gated search
  stage would turn the committed CI step red.
- CI grew the smoke sequence to fifteen steps: three live-search asks — one word, the two-word
  ask riding as `%20` on the wire (the fixture's GET log is the witness), and the names-only
  trap whose all-empty answer still passes at exit `0`.

Changed

- The build's dead-code set shrank as promised: `search_url`, `SearchResponse` and
  `ApiResponse.remaining` — compiled-but-unused through v0.6.0 — got their consumer, and `cargo
  build` now warns exactly `catalogue`, `open_db` and `pending_plan`'s private `PendingSql`
  (plus the incremental-cache hardlink notice on this filesystem).
- The version banner rides `0.7.0` (`Cargo.toml` and the `User-Agent` line naming the source),
  and the usage line says both search doors now: `search TEXT […]` (local, filtered) beside
  `live-search TEXT` (upstream's own answer).
- Nothing schema-wise: schema stays `3`. The door touches no DB — audited with an impossible
  `--db` path answering exit `0` with the answer while its directory is never created.

## v0.6.0 — price history + local icons: the offline catalogue starts paying · 2026-11-20 · tag `v0.6.0`

Added

- A second table, `price_history`, and one price sample per **fresh** detail write
  ([ADR 0007](./DECISIONS/0007-price-sampling.md)): `upsert_detail` appends a row
  after a fresh (200) write — and only when the payload carried prices, so a record
  not on the AH never becomes a blank chart point — while a `304` revalidation, a
  list write, a check-mark or a re-insert write **nothing**. The ledger is what the
  card draws (one bar per stored sample, newest-N window) and what `stats`, `status`
  and the sync panel print, so the sampling rule is auditable, not decorative.
  SQLite's FK clause turned out not to be the guard: measured 2026-11-20, an `INSERT`
  referencing a missing `item` id succeeds, so the order inside `upsert_detail` is
  the guard and `seq` is auto-assigned so an append can never collide with an older
  observation.
- The icon stage `sync --stage icons` ([ADR 0008](./DECISIONS/0008-icon-storage-third-stage.md)):
  every answered record's OWN icon file is fetched once and copied into the DB as a
  `BLOB` — three states like the detail record's: copied + `icon_at`, checked-as-gone
  + `icon_missing_at` (one `404` on the icon FILE of an existing record, never asked
  again), and waiting. The pending rule requires a NON-EMPTY `icon_url`: live, 4 of
  30 detailed records answer `"icon_url": ""` (Peace Tea, Craftsman's Writ, Scroll
  of Imbue Iceknife, Lodestone), and under a NULL-only rule those would keep pending
  forever. The item card shows the local icon as a `data:` URI — nothing is hotlinked,
  which is the offline point — and CI's fixture now answers `/icon/<name>.jpg` with
  REAL `image/jpeg` bytes (1945 b and 1936 b, fetched once from the grounded asset
  host and embedded so the suite stays offline) plus one record whose icon FILE is
  gone upstream, the third state the stage must check once.
- Schema 3: three `ALTER`s append the icon columns, a `CREATE` adds `price_history`
  and its index, and the chain migrates **both** stale shapes in place — a file
  saying `schema_version = 1` (the user's own 19 258-row catalogue) gets v0.5.3's
  `detail_missing_at` first, then the v0.6.0 batch; a v2 file gets just the batch.
  A file **newer** than this build is still refused.

Changed

- `SCHEMA_VERSION` `2 → 3`; both fresh-DB stamps write the build's own version, so
  a fresh v3 file never refuses itself.
- `sync_state` gained the third stage (`kind = "icons"`); `status` prints three
  crawl rows, the icon pair (`copied`, `checked`) and the ledger count, and the
  sync panel's grid + "Pull all info" follow the chain list → detail → icons.
- The item card renders `stats` as name/value pairs (the one previously-unshaped
  field the live API has ever filled — measured) and gives the never-measured
  fields (`sockets`, `socket_bonus`, `classes`, `effects`) an honest raw row only
  when they carry something; the icon row and the trend bars join.

Fixed

- The icon queue's empty-url exclusion above (a NULL-only rule would never drain
  on the measured empty answers); and `ORDER BY` stays plain `id` here, because
  unlike the detail queue every icon candidate already carries a detail stamp, so
  a re-ask-first term would be a no-op — the docs now say what the code does.

[ADR 0007](./DECISIONS/0007-price-sampling.md) · [ADR 0008](./DECISIONS/0008-icon-storage-third-stage.md) · [docs/DEVLOG.md](./DEVLOG.md)

## v0.5.3 — patch: a record the upstream dropped is a state · 2026-11-20 · tag `v0.5.3`

Fixed

- A detail record the upstream no longer has (`404`) aborted the whole crawl
  (`item 41 answered 404` → exit `3` on the live catalogue). The list walk lists
  those ids — `OLD…`, `Deprecated …`, `… (TEST)` names sit in the user's 19 k rows
  — so the one-click "Pull all info" from v0.5.2 could never finish. `classify` now
  answers `HttpKind::Missing`, the detail crawl marks the id
  (`detail_missing_at`, guarded by a row-exists check so a mark cannot invent a row)
  and counts it in the report (`missing`), then keeps walking; the stage-2 upsert
  clears that stamp, so "gone" and "fetched" cannot both be true.
- Pending is now "never fetched **and** never checked-missing" (`SQL_PENDING`), so a
  removed record costs one request per crawl instead of one per run. The arithmetic
  holds on the migrated scratch DB: `3000 = 10 fetched + 3 checked-gone + 2987
  pending`, and the next run did not re-ask the three marked ids.
- `SCHEMA_VERSION` moved `1 → 2` **with** a migration: a file saying `schema_version
  = 1` gets `ALTER TABLE item ADD COLUMN detail_missing_at INTEGER` in place and its
  `meta` stamp moves in the same call, because refusing it would throw away a 19 258-row
  catalogue. A file **newer** than this build is still refused. Both fresh-DB stamps now
  write the build's own version, so a fresh v2 file never refuses itself.

Added

- Coverage counts the third state (`missing` in `status`/`stats`), and the status card
  prints it (`checked as gone upstream`). The pull-all notes say what a completion
  means with removed records in it: fetched, gone, and what remains live.

Changed

- `item <id>` on a removed record answers the exit-code contract's `4` (`not-found`)
  and re-stamps the mark: a human-aimed ask may re-ask once per request, a crawl may
  not. A **list page** answering `404` stays a failure (exit `3`).
- The fixture now lists one id (`127555`) that has **no** detail record and answers
  upstream's own error body, so CI exercises the third state: `item 127555` → exit
  `4`, and the crawl after it asks nothing. The exit-code audit gained that probe:
  `2 · 2 · 3 · 4 · 4 · 4 · 0`.

See [ADR 0006](./docs/DECISIONS/0006-checked-missing-third-state.md) and
[docs/DEVLOG.md](./docs/DEVLOG.md).

## v0.5.2 — patch: one click finishes the catalogue · 2026-11-20 · tag `v0.5.2`

Fixed

- Pending is now "never fetched", not "no price" (`SQL_PENDING` in `src/stats.rs`).
  The old `OR price_min IS NULL` clause kept a fetched item that is simply **not
  on the auction house** pending forever: the detail stage walked it on every run,
  so the stage never terminated on the real catalogue and no "pull everything"
  flow could honestly promise nothing left to pull. `docs/DATABASE.md` keeps those
  two states apart on purpose; the pending rule now uses the same distinction.
- A sync verb launched from the GUI never reached the API at all: the marker
  audit stopped after the DB-open point with an empty fixture access log, while
  status polls kept completing around it. reqwest's blocking client builds a
  **private tokio runtime on an internal thread** and parks the calling thread
  waiting for that runtime's startup handshake; the verb body sat on a worker of
  tauri's tokio-backed async manager, so the handshake never landed and the verb
  stalled at `build_client` with zero requests issued. `cli_call` keeps the async
  wrapper from v0.5.1 (the page still answers immediately) and the verb body now
  hops to a fresh `std` thread — the runtime-free home the headless CLI has always
  used in the CI mirrors.

Added

- "Pull all info" replaces the "Sync pending details" button: one flow runs the
  list walk to its end, then the pending-detail queue to its end, so a single
  click retires all pending work. `runSync` reports an outcome
  (`complete`/`cancelled`/`stalled`/`failed`/`already-running`) so a cancelled
  chain stops at the stage in flight instead of jumping ahead — the next click
  resumes the list from `sync_state` and the pending queue recomputes what details
  remain. A stage that is complete with zero requests is reported as complete,
  not as "made no progress". The completion note is explicit about what "nothing
  left to pull" honestly means: every listed item has a detail record, a NULL
  price on a fetched item means not on the AH, and prices stay live, so later
  syncs only revalidate (every page answers `304` from the stored ETags).

## v0.5.1 — patch: the crawl no longer freezes the webview · 2026-11-19 · tag `v0.5.1`

Fixed

- A running sync chunk no longer parks the whole app. A bare-`fn` command
  gets tauri-macros' blocking wrapper — its last acts are
  `kind.block(result, resolver)` then `return true` (`wrapper.rs:425`/`:428`)
  — so one chunk (2/s pacing, plus a `Retry-After` sleep on a 429: minutes in
  the worst case) ran synchronously **inside** the webview's IPC handler,
  which is the page's message loop: hover stopped highlighting, clicks queued
  behind the crawl for minutes. `cli_call` is now an `async` command
  (`respond_async_serialized`, tauri's tokio-backed async manager — tokio is
  a required dependency of tauri 2.x, so no feature switch was needed): same
  argv, same dispatch, same envelope, only the wrapper kind flips.
- Mid-chunk the page now says so: a ticker re-reads the DB once a second
  (coverage grows per page in list, per item in detail) and prints the
  chunk's elapsed time in the sync note; the cursor line honestly stays at
  the last chunk end, because progress truth lives in `sync_state` (ADR 0002).

Added

- The launch audit gained a witness: during a crawl, `gui: ipc verb sync`
  alternates with one-per-second `gui: ipc verb status` polls — that
  interleaving is what proves the webview runs mid-chunk
  (see [docs/DEVLOG.md](./DEVLOG.md)).

## v0.5.0 — detail-sync targets, price analytics, item card · 2026-11-19 · tag `v0.5.0`

Added

- Targeted detail sync: `sync --stage detail --ids 25,40,60` and `sync --stage detail --watch`
  visit exactly those records instead of the pending queue, which is what turns the watch list
  from something that prints into something that acts. The UI drives it with two buttons
  ("Details: watch list", "Details: shown hits") that slice the ids 20 per verb call, so
  Cancel between slices stays meaningful and one slice stays far below the 120-request burst.
- `item ID --cached`: a DB-only card read — no request at all. A record that was never
  fetched is `not-found` (the first use of that error kind, which retires its dead-code
  warning) and the UI turns the word into an offer instead of an empty card.
- UI cards: an item card that answers offline first (`Read the DB` vs `Re-check online`,
  printing when the record was fetched), a price-analytics card that renders
  `stats --limit 6` as per-quality bars in the search-chip palette plus cheapest/priciest
  extremes, and watch toggles inside the hit rows (the id travels in `data-id`, one
  delegated handler serves the whole table) with a `Watch these hits` batch action.
- Detail fetches send the stored `detail_etag` when one exists, so re-asking for the same
  ids answers `304` and rewrites nothing — the audit reads `written 0, unchanged 2`.
- The CI smoke block grew by six steps (watch add → targeted fetch → the same ids again
  answering 304s → watch-list target → DB-only card read), all eleven green in the local
  mirror before the commit.

Fixed

- Three single-column lookups in `db.rs` inferred a bare `String` getter for a nullable
  column, so a NULL came back as rusqlite's `Invalid column type Null` **DB error** (exit 4)
  instead of `None`. The pending stage never read those columns before fetching; the
  targeted stage reads `detail_etag_of` for every id, so the latent wrongness surfaced on the
  first audit run. The getters now ask for the `Option` type they always claimed to return.
- Targeted runs now answer their own question: `remaining` counts the target list ("left in
  the list", not "left pending") and `complete` means the target set was fully visited.
- `boot()` reads status, the watch list and the analytics at startup, so no card paints
  empty; the second status read is the launch audit's witness — four `gui: ipc verb …`
  lines prove the analytics render ran to the end rather than throwing after its await.

## v0.4.0 — Tauri shell + webview UI · 2026-11-19 · tag `v0.4.0`

Added

- The GUI shell lands: `tauri.conf.json` (window declared in `app.windows`, `withGlobalTauri`,
  `frontendDist: "ui"`, `bundle.icon`, no `version` key — see below), `src/gui.rs` (the
  `Builder` + `generate_context!` shell whose `run_gui()` blocks until the window closes) and
  `src/commands.rs` (the app's **one** command, `cli_call(argv)`, returning the envelope
  `{"ok":true,"result":…}` / `{"ok":false,"error":{kind,exit,message,retry_after}}`).
- `ui/index.html`, `ui/app.css`, `ui/app.js`: a status card (DB path, coverage, crawl state),
  a search card (text, quality, sort order, `priced only`) rendering the `Hit` fields with
  quality chips and a `view` link per record, and a sync card whose Cancel button works at
  chunk granularity. The attribution footer is static HTML — no code path can hide the link
  TheWoWDB's developer terms require.
- `src/cli.rs` grew `dispatch(Invocation) -> AppResult<String>`: the CLI door (`run`) and the
  GUI door (`cli_call`) send verbs through the same function, so ADR 0004's single code path
  reaches into the UI (see [ADR 0005](./docs/DECISIONS/0005-gui-ipc-commands.md)).
- Chunked sync from the UI: `sync --stage … --budget 10` (list) / `--budget 25` (detail) in a
  row until `report.complete`; Cancel raises a JS flag read at the next chunk boundary, and
  every chunk boundary is a `sync_state` write, so stopping is always resume-safe (ADR 0002).
- `build.rs` calling `tauri_build::build()` plus `tauri-build = "2.7.6"` as a **build**-dependency:
  this is what writes the global-API script list into `OUT_DIR`, i.e. what makes
  `window.__TAURI__.core.invoke` exist. It is cargo's own build script, not the Tauri CLI —
  [ADR 0001](./docs/DECISIONS/0001-flat-cargo-layout-no-cli.md) carries an amendment.
- `icons/icon.png` is generated by `tools/gen_icon.py` (codegen reads `bundle.icon` at compile
  time, so the file must exist before the first GUI build); `.gitignore` gains `/gen/` for the
  JSON schemas `tauri-build` writes next to `Cargo.toml`.
- `gui:` log lines on stderr (`gui: ipc verb status (0 words)` …) are the app's audit channel —
  nothing in `tauri`/`wry` forwards the webview console on Linux.
- `Cargo.toml` version `0.4.0`. `tauri.conf.json` deliberately omits `version`:
  `tauri-codegen` falls back to `env!("CARGO_PKG_VERSION")`, so `Cargo.toml` is the single
  version source and the "bump both files" house rule was amended, not broken twice.

Fixed

- The `cli.rs` refactor re-audited green rather than assumed so: exit-code audit `2 · 2 · 3 · 4 · 4 · 0`,
  the CI smoke mirror all `exit=0`, and the v0.3.0 contract (`resumed_from: 2`, `unchanged: 2`,
  `item 25` answered `304 reused true` from stored `raw_json`) unchanged.

## v0.3.0 — sync hardening: reuse, resume, cancel · 2026-11-19 · tag `v0.3.0`

Added

- Conditional GETs everywhere the crawler revisits: each list page keeps its ETag plus
  `has_more`/`count` continuation hints in `meta` (a `304` has no body — the crawl walks
  on using the hints), and the `sync_state` page column is an absolute cursor.
- Stop→resume: a list run that stopped by budget or cancel resumes at the page after the
  one `sync_state` says it last fetched; a finished run re-crawls from page 1, where the
  stored ETags make that a walk of `304`s. Honest reports: `resumed_from`, `unchanged`.
- Live `item` lookups revalidate instead of re-download: stored `detail_etag` goes out as
  `If-None-Match`, a `304` is answered from `raw_json` on disk, a fresh `200` is written
  through the same upsert the sync stage uses. Output gained `"reused"`.
- Cancel plumbing: both crawl loops check a `CancelFlag` before every request; the CLI
  hands out a fresh one (Ctrl-C stays resume-safe), the GUI raises it via AppState at
  v0.4.0. A cancelled run records status `cancelled` and exits 0.
- The fixture server now speaks conditional GETs (stable per-endpoint ETags, real `304`
  no-body), and the CI smoke sequence exercises the whole v0.3.0 contract: budget stop
  → resume → full re-sync (all `304`) → detail crawl → `item` answered from the DB.

## v0.2.0 — data layer + working sync · 2026-11-19 · tag `v0.2.0`

Added

- `src/` headless core, one buildable unit: `errors.rs`, `models.rs`, `wowdb.rs`,
  `db.rs`, `query.rs`, `stats.rs`, `sync.rs`, `cli.rs` plus `main.rs` argv dispatch —
  the six CLI verbs of [ADR 0004](./docs/DECISIONS/0004-headless-cli-mode.md).
- SQLite storage ([docs/DATABASE.md](./docs/DATABASE.md)): wide `item` row plus
  `meta`/`watch`/`sync_state`, list + detail upserts, `--db PATH` overriding `WGT_DB`.
- HTTP client with pacing by construction: 90-request headroom under the 120-request
  burst, 2 req/s schedule, `429` honours `Retry-After` and never aborts.
- Both sync stages verified end-to-end against a fixture server, incl. retry-in-place
  for a `429`'d item and an honest `complete`/`partial` report derived from the pending
  count.
- CI smoke test is now live (was commented in the scaffold tag): fixture server
  `tests/fixture_api.py` + `sync --stage list` + `sync --stage detail` + `stats`.
- `Cargo.toml` version 0.2.0 with the pinned dependency line unchanged. `tauri.conf.json`
  joins the tree at v0.4.0 (GUI shell), so its version bump lands there — see the DEVLOG
  note on the amended house rule.

## v0.1.0 — scaffold · 2026-11-19 · tag `v0.1.0`

Added

- Repository layout: `src/` (Rust), `ui/` (frontend assets), `docs/`, `.github/`.
- Project documentation: [DEVELOPMENT](./docs/DEVELOPMENT.md) (architecture, roadmap, house
  rules), [API](./docs/API.md) (TheWoWDB notes: paging, ETag revalidation, rate limits),
  [DATABASE](./docs/DATABASE.md) (SQLite schema + query recipes), [DECISIONS](./docs/DECISIONS/)
  (ADR-style records).
- `README.md` with the roadmap and the required data attribution, `CHANGELOG.md`,
  `LICENSE` (MIT + data note), `.gitignore` for Rust/Tauri/IDE artefacts.
- GitHub-style repository metadata: issue + PR templates, CI workflow (`build`, `test`,
  `stats` on a seeded fixture DB).
- Default `hello world` binary kept untouched (base crate compiles as-is).
