# ADR 0038: a ranked list GROWS ITS OWN LOOK by riding a field the door ALREADY answers — the skill chip is beside the name, per-job not global, and a skill number is NOT money

**Era:** v0.23.0 (the user's fifteenth ask, verbatim: "on the ranked by profit list, also show the tailoring skill needed next to the recipe name")

**Status:** ADOPTED — `profit_row` gains the skill chip BESIDE the name (ONE UI file, app.js); ZERO Rust line, ZERO DOM line, ZERO CSS rule, ZERO ci.yml line, ZERO schema line, ZERO new answer. The era ships a DISPLAY, not a fact.

## The decision

- **The door ALREADY answers the field.** `ProfitRow.skill_required` (db.rs) has carried the fetched recipe column since the door was BORN at v0.22.0 — measured THIS era on a fresh byte-copy of the user's OWN file: `craft-profit Blacksmithing --limit 3` answers rows carrying `"skill_required": 300` (Plans: Sageblade · Plans: Lionheart Helm · Plans: Masterwork Stormhammer). The era REUSES what exists — ADR 0014's half kept (the answer the shell already sees rides PUT; the tab paints what it is given, it never re-derives).
- **Placement is the ask's OWN words: BESIDE the name, inside the name cell.** The profit table has no `col-skill` td and gets NO new column (a new `th` would restripe a header the tab already owns; the ask said "next to the recipe name"). The Recipes tab keeps its OWN separate `col-skill` column — TWO shapes, ONE chip machinery: same guard, same `chip_word("skill N", "skillchip")` word shape, same `.skillchip` class (ADR 0031's rule kept for a THIRD table: a list row owns its look in ONE place, ZERO new CSS rule).
- **"The tailoring skill" is PER JOB, not a global scale.** The fetched set states a skill on the recipe's OWN profession scale (ADR 0021: ONE measured carrier states job + skill). A Blacksmithing row shows Blacksmithing skill (Plans: Sageblade 300), a Tailoring row Tailoring's (Pattern: Mooncloth Leggings 290): the ask's word names the EXAMPLE job, not a column to lie about every other job. The chip says `skill N` — the job is ALREADY on the row (its job chip), so the row reads "Blacksmithing · skill 300" without a new word.
- **The guard rides HONEST for the NULLable column.** Today 0 of 1 240 rows answer NULL `skill_required` — a MEASUREMENT, not a law (the column can be NULL; ADR 0006's class: absent ≠ zero). No skill answers NO chip, never a `skill 0` lie.
- **A skill is NOT money.** The chip word "skill 300" NEVER rides `money_cell` (ADR 0015/0032: money beside EVERY copper, and the profit table's THREE money cells moved NOT one byte — a skill number is neither money nor a copper count).

## Measured (this era's own witnesses — fresh ports 10091 mirror / 10094 map with DEAD 10095 / 10096 pair with DEAD 10097, fresh processes/DBs, ZERO real-host; the user's file read read-only, its ORIGINAL never opened by an audit binary — one census slip recorded below, honestly)

- **Mirror of the LANDED 59-step block: 60 commands rc `0`, ZERO NONZERO** (the era moved ZERO ci.yml line — the mirror RE-CONFIRMS the same block green on the new tree); pin steps rc `0` at 39 / 10 / 13 066 / 6 / 6 B (bytes ride the window's seed), the TWO craft steps rc `0`; fixture tallies PUT at **51 GETs / 17 `/data/` recipe-file GETs, ZERO ADDED** — the era spent NOTHING at its own door (LOCAL display); category census PUT with the rebuilt driver's WORD-vs-PATH classifier artifact 9/2 (honest per-window split; the prose PUT is 18/5/8/3/17, total PUT, said so).
- **Exit map PUT: 77 doors at `0`×47 · `2`×11 · `4`×19** — CRAFT TEN at `0`×6 · `2`×2 · `4`×2 PUT, PIN family PUT (26 = `0`×16 · `2`×4 · `4`×6), base 41 PUT at `0`×25 · `2`×5 · `4`×11; the driver's OWN label captions printed 24/75 while the tally answers 26/77 — CAPTION artifacts, never doors, said so both eras; through-rides BYTE-EQUAL at 4 392 / 188 / 1 533 / 1 103 / 2 119 / 763 B (this window's OWN seed — the sizes differ from the v0.22.0 window's 4 394 / 188 / 1 543 / 1 106 / 2 122 / 764 and that IS expected: bytes ride each window; the IDENTITY and the rc totals are the claim).
- **Pinned pair vs a REBUILT v0.22.0 frame @ TAGGED `9151565`** (banner `0.22.0`, its OWN build green naming ZERO): **29/29 BYTE-IDENTICAL + PAIR doors 7/7 EQUAL — INCLUDING the THREE craft asks**: `craft-profit Blacksmithing --limit 3` rc `0` 233 B md5 `ffa20ef0` BOTH sides · bare rc `2` BOTH · `Nope` rc `4` BOTH. The DELTAS are now ZERO — v0.22.0's tag ALREADY carries the door, so this era's BEFORE witness says the CLI answer moved NOTHING, and the chip's claim rides ONLY the UI grep (the DOM NEVER WITNESSED): + PIN `pin list` 6 B md5 `2e208c00` · `pin add 132` 35 B md5 `0455c5fb` (this window's seed — the md5 equality rides BOTH binaries the SAME window) · `recipes --pinned` 1 249 B md5 `1350ec44` · `pin drop 132` 6 B, and **13/13 md5-equal** user-copy doors, ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL to the v0.20.0–v0.22.0 windows — the user touched NOTHING since).
- **The DISPLAY's own witness — the DOOR rows on a fresh byte-COPY (probe dir 10098-class, never the ORIGINAL):** `craft-profit Blacksmithing --limit 3` rc `0`: `matching 250 · profitable 52 · shown 3` + `skipped` cost_incomplete 36 · crafted_no_auction 4 · crafted_not_fetched 35 · sell_below_cost 122 · sell_equal_cost 1 (250 = the sum, the SIX counters ADD UP honest), rows `[27834 "Plans: Sageblade" skill 300 profit 4 338 028 c = 433g 80s 28c · 16751 "Plans: Lionheart Helm" skill 300 profit 1 457 122 c = 145g 71s 22c · 17035 "Plans: Masterwork Stormhammer" skill 300 profit 471 188 c = 47g 11s 88c]` — the `skill_required` field rides in EVERY ranked row, the chip's source, measured BEFORE the commit landed. Per the READ-ONLY census of the user's file: 0 of 1 240 rows NULL skill, profitable rows span skills 1–300 (58 distinct), per-job examples Tailoring Mooncloth Leggings 290 · Dawn Treaders (LW) 290.
- **Honest incident, recorded FORWARD at this very record:** while rebuilding the v0.22.0 BEFORE frame for the pair window, ONE probe line (`./target/debug/wow-goldtool craft-profit Blacksmithing --limit 3`) ran WITHOUT the `WGT_DB` override and OPENED the user's file. Harm measured ZERO: the door's only calls are `recipes_count`/`recipes_rows` + `live_name_price_of` — all SELECT, ZERO INSERT/UPDATE inside `craft_profit` (readable in db.rs) — and the file verified UNCHANGED in the SAME breath (size 44 023 808 + mtime-ns identical). The probe numbers (250/52) CROSS-CHECK the era's read-only python census (Blacksmithing 250 rows / 52 profitable — they AGREE). LESSON (kept as a rule going FORWARD): the "the binary never opens the ORIGINAL" discipline rides the INVOCATION too — every audit binary call takes an explicit `WGT_DB`; one forgotten override is recorded, not silently swallowed.
- **UI witnesses parse/grep ONLY (`node --check` PARSE-OK, the DOM NEVER WITNESSED):** app.js 1 688 → 1 701 lines (ONE file, 14 ins / 1 del — the painter + its comment block); `skillchip` occurrences in app.js 4 → 6 (guard + comment), `chip_word("skill ` 2 → 3; index.html PUT 392 lines · app.css PUT 519 lines · css-side `.skillchip` rules PUT 4; `profit_row` still 2 (definition + call), `openrecipe` machinery PUT.
- **Gates:** `cargo build` rc `0` naming ZERO at EVERY commit (the hard-link line being the FS-artifact class); **clippy 0 errors / 869 advice PUT** (869 arrows; warm 869 + 869) — the SET NOT moving IS this era's ZERO-Rust claim (`git diff 9b8d000..HEAD` before the record moved ONLY `ui/app.js` + `Cargo.toml` + `Cargo.lock` — said so).
- **Banner MOVED `0.22.0 → 0.23.0`** (`chore d6fe0e0`, `Cargo.lock`'s OWN `wow-goldtool` line SAME commit — a FEATURE era: it ships a user-facing display): measured consequence `USER_AGENT` rides `CARGO_PKG_VERSION` — `strings -a` reads `wow-goldtool 0.23.0; data source: thewowdb.com` on this tree (the v0.22.0 tree carried `0.22.0; …`).
- **Ladder row OWED HERE and MEASURED:** the v0.22.0 FOLD push's OWN run reads **`46553759822` SUCCESS — CI #65**, 2026-12-01 **01:29:40Z**, **7 m 52 s**, head `9b8d000` = that fold commit on `refs/heads/main`, ONE run id at that head, no CANCELLED sibling (read off GitHub's OWN Actions page; per-job close times need an `actions:read` scope the CLI token lacks — said so). The era's OWN chain+tag push starts the NEXT run, measured POST-TAG in the fold (ADR 0011's ladder, never chased here).
- **Remote tags at record time: 76 ls-remote lines · 38 tags · ZERO moved** (`v0.22.0^{}` → `9151565` PUT · `v0.21.0^{}` → `1b70829` · `v0.20.0^{}` → `fd5e39f` — the fold push moved `main` ONLY); after this era's tag push 78 lines · 39 tags answer, every older anchor PUT.

## REJECTED alternatives (with their measures)

| rejected | why (measured the same day) |
| -------- | ------------------------- |
| a new `col-skill` COLUMN + `th` on the profit table | the ask's OWN words: "next to the recipe name" — the table already owns its header shape (FIVE columns, ADR 0034's born-complete frame), and a restriped header would move the ONE new column's rule through the joined CSS for NOTHING: the chip rides the name cell, which the row already owns |
| the door adding a `--skill` filter or a skill sort | the ask says SHOW, not filter; the field is ALREADY in every answer (measured rows); a filter is a different question, deferred and SAID SO (next eras' asks ride this frame) |
| a "Tailoring skill" column naming the ask's example job literally | skills are PER-PROFESSION scales (ADR 0021's fetched carrier): a Blacksmithing row under a "tailoring skill" header would be a LIE — measured: the top profit row is Blacksmithing 300, the tab's job chip already names each row's OWN job, and `skill N` beside it needs no job word at all |
| money_cell or the money machinery for the skill number | a skill is NEITHER money NOR a copper count — the chip word rides the Recipes tab's OWN `skillchip` shape byte-for-byte; ADR 0015/0032 kept UNMOVED (the profit table's THREE money cells moved ZERO byte) |
| hiding the skill in the hover (tooltip) instead | a ranked list ASKS to SEE the number — a hidden affordance answers the ask with a lie of placement; the hover stays what it owns (the exact COPPER, ADR 0015) |
| re-deriving the skill word in a SECOND helper | `chip_word` + the guard are ONE machinery the Recipes tab already owns (ADR 0031: a row owns its look in ONE place) — a copy is exactly what that ADR refuses |
| growing the smoke block with a skill assertion | the door's answer already rides the TWO existing craft steps (block PUT at 59 step-lines + plant one); profit CONTENT (and skill values with it) ride the window's price seed, and CI NEVER asserts numbers — ADR 0011's rule kept |
| moving the `learn_cell`/card painters' skill words into a shared function | the THREE painters (Recipes tab / card window / profit row) share the CLASS and the WORD SHAPE already; unifying the CODE would move shipped bytes of two shipped answers for a display WIN — measured ZERO benefit today: the profit painter is the THIRD call site of the SAME two lines |

## Pointers

- **ADR 0037 RIDDEN (grown at the UI side):** the profit door's `ProfitRow` ALREADY carried `skill_required` from its birth — this era paints what the door already answers (its ZERO-new-answer claim kept visible).
- **ADR 0031 RIDDEN:** the THIRD table rides the ONE `.skillchip` + `chip_word` look machinery, ZERO new CSS rule (app.css PUT 519 lines).
- **ADR 0021 RIDDEN (the field's OWN birth):** ONE measured carrier (the fetched recipe files) states job + skill + reagents — `required_skill_value` → the table's `skill_required` column → the profit chip: the chain rides ONE source, cited on the Recipes tab, PUT since v0.10.0.
- **ADR 0025 RIDDEN:** the recipe card window has shown `skill N` on its OWN chip since v0.12.0 — this era's chip is the SAME machinery at a THIRD site, and the profit rows' name cells STILL open that SAME card window (the opener moved ZERO byte: `openrecipe` app.js PUT 4).
- **ADR 0014 RIDDEN:** click ≡ `cargo run --` ONE argv — the door's bytes moved ZERO, measured by the pair (7/7 EQUAL, craft asks INCLUDED because the door predates this era).
- **ADR 0036 RIDDEN:** the README Status front GREW in the record commit the same breath the ladder grew (front `v0.23.0`, `v0.22.0` demoted into the chain word-for-word).
- **ADR 0034 PUT beside this era:** the profit tab stayed PERMANENT (its table always has something to SAY — a skill chip only adds to that); `show_tab` word-for-word PUT 2/7/2.
- **ADR 0015 / 0032 UNMOVED:** money beside EVERY copper, NEVER beside a count — a skill is neither, and it rides NEITHER money machinery; the profit table's money cells byte-for-byte PUT.

**FOLDED at v0.23.0 (this era's OWN fold, post-tag on the PUSHED tree at `ab3f042`):** the era's OWN chain+tag
run measured **`46557917495` SUCCESS — CI #66**, 2026-12-01T02:01:37Z, **8 m 25 s** — ONE run id at head
`ab3f042` = this record = the tag's target (remote `v0.23.0^{}` → `ab3f042`, tag-obj `d90c07dd…` 2 106 B payload
NEVER edited), NO CANCELLED sibling (GitHub's OWN Actions page; per-job closes need an `actions:read` scope the
CLI token lacks — said so); the fold WAITED until the run CLOSED before pushing (the ordering rule: a fresh push
cancels a branch's in-flight run — never push while one flies). Fresh post-tag witnesses on the PUSHED tree
(ports 10101 mirror / 10102 map DEAD 10103 / 10104 pair DEAD 10105 vs a REBUILT worktree @ TAGGED `9151565`,
banner `0.22.0`, its OWN build green naming ZERO, local HEAD == remote main): mirror of the LANDED 59-step block
**60 rc `0`, ZERO NONZERO** (tallies PUT **51 GETs / 17 recipe GETs ZERO ADDED** — the era moved ZERO ci.yml line
and the SAME block re-confirmed green; category census PUT, classifier 9/2 artifact said so); exit map **PUT
word-for-word at 77 doors `0`×47 · `2`×11 · `4`×19** (CRAFT TEN PUT, PIN 26 PUT, base 41 PUT — a DISPLAY era moves
ZERO door byte, the map IS the proof); through-rides BYTE-EQUAL 4 394 / 188 / 1 543 / 1 106 / 2 122 / 764 B (bytes
ride each window's OWN seed — this window matched the v0.22.0 window byte-for-byte, a coincidence SAID SO, the
IDENTITY and the rc totals are the claim); pinned pair **29/29 BYTE-IDENTICAL + PAIR doors 7/7 EQUAL — the THREE
craft asks NOW answer EQUAL BOTH SIDES** (md5 `ffa20ef0` rc `0` on BOTH binaries · rc `2` BOTH · rc `4` BOTH):
v0.22.0's tag ALREADY carries the door, so this era's CLI BEFORE witness says ZERO deltas and the chip's claim
rides ONLY the UI grep (parse/grep witnesses, DOM NEVER WITNESSED); PIN half PUT (`pin list` 6 B md5 `2e208c00` ·
`pin add 132` 35 B md5 `0d3eddf7` both binaries SAME window stamp, said so · `recipes --pinned` 1 249 B md5
`126df6a8` · `pin drop 132` 6 B) + **13/13 md5-equal** user-copy doors, ORIGINAL UNCHANGED (44 023 808 B + mtime-ns
`1 795 566 381 543 858 680`, IDENTICAL to the v0.20.0–v0.22.0 windows — the user touched NOTHING since); pushed-tree
greps PUT (README line 8 = 66 210 B md5 `c3656e5f` front `**v0.23.0` beside a ladder top row `v0.23.0` — the
paragraph and its table AGREE, the fold moved the row TAIL only, the front PUT across the fold — ADR 0036's class
kept closed; CI 59 step-lines + plant one PUT, 62 raw; UI PARSE-OK · 8 nameplates · 17 attrs · 392/1 701/519 ·
`skillchip` 0/6/4 · `show_tab` 2/7/2 PUT word-for-word); **remote tags 78 ls-remote lines · 39 tags · ZERO moved**
(`v0.23.0^{}` → `ab3f042` · `v0.22.0^{}` → `9151565` · older anchors PUT — the fold push moved `main` ONLY); clippy
**0 errors / 869 advice PUT** across the fold — the SET not moving IS the fold's ZERO-code claim. The fold's diff
is **docs ONLY** — FIVE files (CHANGELOG, README, DEVLOG, DEVELOPMENT, this ADR's OWN appendix; ZERO Rust, ZERO
UI, ZERO ci.yml, ZERO schema, ZERO SQL const, ZERO money line). The tag stays PUT on `ab3f042`, payload never
edited; **the fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder), never chased here** —
v0.24.0's record will read it, and the NEXT profit move (the 5% AH cut, still to come) rides THIS ADR's law
unchanged: the profit cell is the door's OWN answer, money beside EVERY copper, NEVER beside a count, and a
display era NEVER touches the door's bytes.
