# ADR 0040: the PROFIT feature ships its THREE deferred items — `--all` names the WHOLE table through the SAME filter helpers, `--icons` READS the DB's OWN icon bytes (never fetches), and the profit tab's PIN button rides the ONE pin machinery from a SECOND tab

**Era:** v0.25.0 (the user's "go ahead" — taken as the era's OWN forward words: ADR 0037 DEFERRED and SAID SO cross-job ranking, `--icons` on profit rows, and pinning profitable rows from the profit tab; ADR 0039 kept that NET law open FORWARD and these three ride it, never re-litigated)

**Status:** ADOPTED — `craft-profit (NAME | --all) [--limit N] [--offset N] [--icons]` is grown (ONE bare flag `--all` NEW to the whitelist, `--icons` REUSES the frame's OWN bare flag + the recipes door's OWN `with_icons` half), the profit tab grows WITHIN its own section (NINTH select option `all jobs`, `btn-profit-pin`, icon cells) — ZERO new nameplate, ZERO new attr (the frame census PUT: 8 nameplates · 17 `data-tab=`), ZERO schema line, ZERO new table, ZERO new request, ZERO money rule moved.

## The decision

- **`--all` is a FILTER half, not a second door:** the WHERE half becomes EMPTY through the SAME
  `recipes_where`/`recipes_count` helpers (ADR 0035's ONE rule — the profit door's THIRD rider was born
  of it; ADR 0037's REFUSE of an "any job" ranking was a measure — "mixing EIGHT jobs answers a different
  question" — and this era ANSWERS that question ONCE, honestly: the ranking rides ACROSS jobs and EVERY
  row already carries its OWN `profession` + job chip, so nothing mixes silently, the door echoes
  `job: null` beside the whole-table answer, and the note says so).
- **A job word AND `--all` answer a USAGE error (rc `2`), not a precedence:** EITHER/OR/NEVER-BOTH — two
  filters laundering one answer is ADR 0014's refusal class restated; the refusal is MEASURED (`craft-profit
  Blacksmithing --all` rc `2` naming the EITHER/OR words) and stays a SCRATCH map half, never a green CI step
  (ADR 0011: CI runs what is TRUE — and rc 2 for a conflict IS true, but the two green steps land the door's
  REAL shapes).
- **`--icons` READS, never FETCHES:** the icon bytes ride the DB's OWN copies the icon stage wrote
  once-EVER per copied record (ADR 0007/0012's sampling law, restated at the profit rows): the door passes
  `with_icons` to the SAME `recipes_rows` helper the recipes door already answers (ONE machinery, ADR 0014)
  and fills ProfitRow's THREE NEW optional icon fields through `icon_b64_of`/`icon_at_of`/`icon_missing_at_of`
  — the SAME readers the recipes door's cooked cell rides byte-for-byte. The locality proof is the fixture
  access log: the tallies stay PUT at 51 GETs / 17 recipe GETs across the TWO NEW steps — if a flag ever
  FETCHED, the tally WOULD MOVE, and the tally IS the proof (ADR 0012's law kept visible).
- **The icon's THREE states keep the stamps (ADR 0006's class):** bytes-held vs checked-gone vs never-fetched
  ride the helper's OWN `◇` state words in the cooked cell — TODAY all 333 profitable crafted rows carry bytes
  (measured read-only), so the EMPTY states stay a LAW not a legend, painted honestly when they trip.
- **The profit tab's PIN button is a SECOND writer-window over ONE set:** pinRecipes' body was GENERALIZED
  ONCE into `pinRows(rows, note)` + a thin wrapper (handlers PUT) — the profit button pins the SHOWN rows'
  spell ids through the DB's OWN `pin add` door (ADR 0035's `pin_recipe_` namespace kept: profit rows ARE
  recipe rows, their spell ids are the SAME namespace; a per-tab COPY of the machinery writing the same set
  is exactly what that ADR refuses, and "pinned" keeps ONE meaning across tabs).
- **The fee law UNMOVED (ADR 0039's):** every new face rides the NET math byte-for-byte — probes answer the
  SAME fee money (`50g 3s 25c` Sageblade) across jobs; money beside EVERY copper, the icon is NOT money and
  rides its OWN machinery; ZERO money rule moved.

## Measured (this era's own witnesses — fresh ports 10151 mirror / 10152 map with 10153 B-crawl / 10154 pair vs a REBUILT worktree @ TAGGED `57df232` (v0.24.0 frame, its OWN build green naming ZERO, its binary answers `unknown flag --all` rc `2` — the door's BEFORE witness); fresh processes/DBs; ZERO real-host; the user's file read read-only via COPIES with explicit `WGT_DB` — NO INVOCATION slip recorded THIS era (the lesson kept clean at the probe): filled at the record once the audits land)

- **The door probes (user COPY):** `craft-profit --all` answers `job null / matching 1 240 / profitable 333 /
  shown 333 / fee_killed 23`, the SEVEN-counter partition ADDS UP to 1 240 (cross-job = the RAW-table census:
  333 profitable · 4 equal · 540 lose · 94 · 133 · 136 — SAME numbers as the read-only python census, AGREE);
  `craft-profit --all --icons --limit 2` rows carry icon triples (Sageblade b64 3 460 chars + at stamp — bytes
  + stamp, ADR 0006 states ride); `craft-profit Blacksmithing --all` rc `2` naming the EITHER/OR; bare usage
  GREW 70 B → 101 B (the message named `--all` — said so).
- (audits fill: mirror of the LANDED 61-step block — expect 62 commands; map CRAFT FOURTEEN rc totals; pair DELTas
  EXACTLY at the new flag faces while the base doors ride PUT; clippy **0 errors / 882 — SET MOVED 870 → 882,
  WHICH IS the claim of an era whose Rust GREW ~85 lines**, said so; ladder row owed HERE: the v0.24.0 FOLD push's
  own run — measured at record time.)

## REJECTED alternatives (with their measures)

| rejected | why (measured the same day) |
| -------- | ------------------------- |
| a SECOND door `craft-profit-all` | the door is ONE answer shape; a flag is ADR 0035's bare-flag pattern (the `--pinned` precedent) — a second verb would be a SECOND usage entry + dispatch half laundering the frame's ONE-door law |
| `--all` + a job word taking precedence silently | two filters, one answer, no words = a LIE of precedence; rc `2` names the EITHER/OR instead (measured refusal bytes), the user's next ask stays honest |
| FETCHING icons at the profit door for rows the DB never saw | ADR 0017's once-EVER stage owns the pull; a fetch-at-click door launders it AND makes the tab answer different bytes twice (ADR 0037's measure re-rode); rows WITHOUT bytes answer the stamped `◇` state honestly — ZERO GETs added is the proof |
| icons on ALL profit rows unconditionally (no flag) | the recipes door's OWN precedent is an OPT-IN `--icons` (ADR 0014 measured a copy ≈3.1 K chars once encoded); the tab ALWAYS asks (its rows are made to be SEEN), the SHELL stays lean — the flag keeps both honest, the wire law UNMOVED |
| a PIN PAGER or per-row pin buttons on profit rows | the frame's ONE affordance shape pins SHOWN rows (the recipes tab's `btn-recipes-pin` precedent, ADR 0020's "no pager in a tab" class); N per-row buttons is the closure-planting ADR 0020 killed, and the profit table answers 333 rows unbounded TODAY |
| pinning the whole profitable SET (not just shown) | "pin THESE" is what the recipes tab's button means beside ITS rows (ADR 0035's measured words: the shown set, not the whole table); the shell answers the wider set ALREADY (`pin add` over ANY ids — every one guarded against the table) — a second meaning for one button is the refusal class |
| a "pinned-from-profit" marker (which tab pinned it) | provenance would be a NEW `meta` key HALF (ADR 0035/0038's stored-nothing half re-rode): ONE set, ONE meaning; WHERE the pin came from is the user's shell history, not a fact the app claims |
| ranking `--all` WITHOUT job chips (pure cross-job) | a row without its job is a LIE of a table mixing EIGHT scales (the ADR 0037 measure that refused any-job — this era ANSWERS it WITH the chips, the refusal's honest half kept: cross-job needs the job VISIBLE) |

## Pointers

- **ADR 0037 GROWN (its DEFERRED words SHIPPED):** the profit door now answers `--all`/`--icons`; the RANK machinery (profit DESC / spell id ASC over the WHOLE answer, bound after) rode PUT — it ranks the cross-job set through the SAME keys; the tab's PERMANENT truth PUT (`show_tab` 2/7/2 word-for-word).
- **ADR 0039 UNMOVED (the fee law):** every probe answers the SAME fee money; profit CONTENT and icons ride the window's seed, CI NEVER asserts numbers.
- **ADR 0035 RIDDEN (grown at a second window):** ONE `pin_recipe_` namespace, `pin add` guards every id against the recipe table BEFORE any write — profit rows ARE recipe rows, and the generalized `pinRows` keeps the guard UNMOVED.
- **ADR 0031 RIDDEN:** the profit cooked cell rides the SAME `recipe_icon` helper + the frame's global `.listicon` 24 px (ZERO new size rule; `#btn-profit-pin.running` appends to the frame's OWN running precedent, app.css 519 → 520 ONE line).
- **ADR 0006 RIDDEN:** the icon triple's THREE states (bytes / checked-gone / never-fetched) ride the stamps inside the profit cell — the same class the recipes cell already painted.
- **ADR 0017 / 0012 RIDDEN (the locality proof):** `--icons` spent ZERO GETs — the fixture tallies PUT across the GROWN block ARE the proof, restated for the door's new flags.
- **ADR 0014 RIDDEN:** click ≡ `cargo run -- craft-profit --all` ONE argv; the painter NEVER re-derives; pinRows is ONE machinery from TWO windows.
- **ADR 0036 RIDDEN:** the README Status front GREW in the record the same breath the ladder grew (front `v0.25.0`, `v0.24.0` demoted word-for-word).

## FOLDED appendix (post-tag on the PUSHED tree at `9392fff` — the era's OWN chain+tag run MEASURED, the pushed tree greps PUT, the pinned v0.24.0 frame answers the SAME doors a SECOND time on FRESH ports)

**The era's OWN run, measured at fold time (ADR 0011's ladder):** `46677711814` **SUCCESS — CI #70**, 2026-12-01 **15:19:32Z**, **17 m 10 s**, head `9392fff` = this record = the tag's target — ONE run id watched INPROGRESS→CLOSED (no CANCELLED sibling); the annotated tag's payload NEVER edited (obj `44d2e77d…` 6 655 B, its `^{}` line on the remote points at `9392fff` PUT); the 17 m measured LONGER than the era-next windows — a cold CI build pays the era's grown Rust, the number rides as MEASURED, never compared to justify; **the fold WAITED until the run CLOSED before pushing** (never push while one flies), and the fold's OWN push starts the run the NEXT era measures.

**Post-tag witnesses on the PUSHED tree (FRESH ports 10161 mirror · 10162 map with the recipes-less B crawl 10163 · 10164 pair vs a REBUILT worktree @ TAGGED `57df232`, v0.24.0 frame, its OWN build green naming ZERO; fresh processes/DBs; ZERO real-host; the user's file read read-only via COPIES with EXPLICIT `WGT_DB` — the INVOCATION lesson kept CLEAN this era, ZERO slips):** the Measured half this ADR left provisional now closes EXACTLY as written: mirror **62 rc 0 ZERO NONZERO**, fixture tallies **PUT at 51 GETs / 17 recipe GETs ZERO ADDED across the GROWN 61-step block — the `--icons` face spent NOTHING, the tally IS the locality proof** (the ADR's own claim, verified); category census PUT 18/5/8/3/17 total PUT. Map **CRAFT FOURTEEN rc totals `0`×9 · `2`×3 · `4`×2** — `--all` rc `0` 240 B `ecdd7ec0` answering `matching 12 / profitable 0` over the FIXTURE's WHOLE 12-row table (the cross-job filter honest on the fixture too), `--all --icons` BYTE-EQUAL to `--all` at 240 B (rows EMPTY this window — icons move bytes ONLY inside rows, said so), `Enchanting --icons` 247 B (rows []), conflict rc `2` 112 B, bare rc `2` 101 B GREW usage, `--bogus` rc `2` 49 B PUT; **PIN FOUR rc `0`×4 PUT** (6/35/1 249/6 B, window md5s `2e208c00`/`b3c7085c`/`9869cba0`/`2e208c00`); through-rides BYTE-EQUAL at 4 399 / 188 / 1 543 / 1 129 / 2 127 / 764 B (bytes ride each window's OWN seed — the IDENTITY and the rc totals are the claim, said so both ways); crawl B born WITHOUT the recipes stage 57 steps 34 GETs — **51 − 34 = 17 = the recipe files EXACTLY** (the locality arithmetic visible). Pinned pair on the user COPY vs the TAGGED v0.24.0 frame: **11/14 EQUAL — the THREE DELTas EXACTLY at the faces this era grew** (1) `Blacksmithing --limit 3` NEW rc 0 1 627 B md5 `51379894` vs OLD rc 0 1 393 B md5 `05a20c48` — counters BYTE-STABLE `profitable 44 / shown 3` BOTH, the fee law UNMOVED, the answer grew by the THREE NULL icon fields per row (the HONEST shape echo this ADR named, Option fields serialize null — said so at the pair, never assumed); (2) bare rc `2` err 71 B → 101 B (the usage message GREW its OWN words); (3) `--all --icons --limit 1` NEW rc `0` 4 167 B md5 `290ebae5` answering `job null / matching 1 240 / profitable 333 / shown 1` — the ONE row carries 3 460 chars of the crafted item's OWN icon b64 READ from the DB (ZERO fetched) vs OLD rc `2` 47 B `unknown flag --all` — the face BORN this era, its BEFORE/AFTER on REAL data named, not faked; PUT beside them: `Nope` rc 4 103 B BOTH, the WHOLE PIN half EQUAL on the copy (`pin list` `[]` 3 B BOTH — pinned set STILL EMPTY · `pin add 132` rc 4 109 B BOTH — spell 132 NOT in the user's recipe table, the `pin add` row-guard refusal honest BOTH binaries, said so · `recipes --pinned` rc 4 104 B BOTH), six base doors md5-equal BOTH; the user's ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL to the v0.20.0–v0.24.0 windows — the user touched NOTHING since).

**Pushed-tree greps PUT (fold gate):** README line 8 = 76 440 B md5 `07754a20`, front `**v0.25.0` beside a ladder whose top row carries `v0.25.0` (ADR 0036's class kept closed — paragraph and table AGREE); CI parse **61 step-lines + plant one** PUT (64 raw `cargo run --` file-wide — ZERO ci.yml line moved by the fold); UI parse/grep ONLY (`node --check` PARSE-OK, DOM NEVER WITNESSED): index 405 · app.js 1 728 · app.css 520 · 8 nameplates · 17 attrs · `btn-profit-pin` 2/1/1 · `profit_shown` 0/4 · `all jobs` 2/2 · `show_tab` 2/7/2 PUT word-for-word; clippy **0 errors / 882 PUT** across the docs fold — the SET NOT MOVING IS the fold's ZERO-code claim (the era's own MOVE 870 → 882 happened at the code commits); **remote tags 82 ls-remote lines · 41 tags · ZERO moved** (`v0.25.0^{}` → `9392fff` PUT · `v0.24.0^{}` → `57df232` · `v0.23.0^{}` → `ab3f042` · older anchors PUT — the fold push moved `main` ONLY). ZERO new code DEFECTS found by the post-tag witnesses — every DELTA is the era's OWN face, named against the frame. The remaining deferred words ride FORWARD again, measured against this ADR before they land: icon SIZING on profit rows (ADR 0031's per-table law to restate), the pinned-and-profit combination, and a `--sort` on the profit door.

**GROWN AT v0.27.0 ([ADR 0042](./0042-the-profit-table-answers-a-second-family-fishing-rows-rank-the-raw-stack-by-the-net-you-get-zones-are-local-facts-the-db-and-upstream-never-state-one-and-the-app-never-invents-and-the-zone-door-rides-the-pins-meta-key-machinery.md)):** the profit feature gained a SECOND family BESIDE the recipe answer (`fish` + `fish-zone` + the tab's TENTH option): the `--all` filter law KEPT its table (fish NEVER join it — mixing families launders WHICH table answered, refused by name), the pin machinery UNMOVED (and FISH do not enter it — spell-id namespace), the icon law re-rid at a THIRD door face (bytes are the stage's, ZERO fetched), and this ADR's OWN remaining deferred words (icon SIZING on profit rows, `--sort` on the profit door) stay OPEN measured against ADR 0042 too.
