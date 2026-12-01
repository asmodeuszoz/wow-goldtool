# ADR 0037: the CRAFT-PROFIT door reads the DB's OWN live layer and answers the job ranked by profit — cost is the ONE `craft_cost` tally, sell is the crafted row's LIVE twin, the door asks ZERO requests, and the bound cuts the RANKED answer AFTER the rank

**Era:** v0.22.0 (the user's fourteenth ask, verbatim: "Lets work on the main feature this app will
have. The ability to find a way to generate gold. Lets start with the easier side. We have live
pricing we can pull from our API, we also have recipes for jobs. Make a new tab, that lets you
choose a job, once you choose a job, it will pull live values for all items used in the recipes
as well as for the items we can craft with those recipes. It will then see where the materials
cost less than the sell price of the item, then list them from most to least profit.")

**Status:** ADOPTED — `craft-profit NAME [--limit N] [--offset N]` is born (verb, usage entry,
dispatch), the CRAFT-profit TAB is born COMPLETE (all FOUR halves in ONE commit — the word that
made v0.19.0's tab death ONE commit cuts BOTH ways: a HALF-born tab is as dead a lie as a HALF-
dead one), the job comes from the tab's OWN select (the guard rides LOCALLY — no job chosen
answers the note with ZERO requests, never a door asked from air), and the profit rows rank by
profit DESC / spell id ASC over the job's WHOLE answer — then the bound cuts the RANKED rows.
ZERO schema line, ZERO new table, ZERO new `meta` key, ZERO new column, ZERO new request.

## The decision

- **The door READS the live layer; it does not PULL it.** The ask's "pull live values" half is
  ALREADY owned: `sync --stage price` asks ONE live value per copied record, ONCE EVER (ADR 0017's
  measured pending rule), writes `price_min_now` + the stamp pair beside the stored copy, and the
  Sync tab's Price button IS that stage's refresh (ADR 0019). A profit door that fetched at click
  would launder the once-EVER contract (measured BEFORE: a second price press answers ZERO asks)
  and spend requests the shell cannot budget honestly. So `craft-profit` is LOCAL — ADR 0009/0012's
  local-door rule, restated for the THIRD door family — and the tab's note says so beside the row
  cells. The "pull" the user asked for is the same pull the price stage already did; the door's own
  locality proof rides the fixture access log: ZERO GETs added across the new steps.
- **Cost is the ONE `craft_cost` tally the `--costs` column shares (ADR 0032) — the profit door is
  its THIRD rider.** Materials × stated counts over the LIVE price layer, money ONLY beside a
  COMPLETE cost, an incomplete cost names HOW MANY materials cannot price. Profit NEVER launders a
  half: a row with any material lacking a live price answers NO profit (the `cost_incomplete`
  counter, not a sum with a zeroed gap — a missing price as `0c` would claim the market offers FREE).
- **Sell is the crafted row's OWN live twin** (`SQL_LIVE_NAME_PRICE` via `live_name_price_of`,
  tombstone guard included — the SAME reader the recipes door's cooked cell rides, ADR 0023): the
  AH's min AT THE LAST ask, the stamps (`price_now_at` / `price_now_missing_at`) keeping the TWO
  NULLs apart — checked-price-less vs never-refreshed (ADR 0006's rule). The user's "sell price of
  the item" reads as the live AH min — THAT is what selling for gold answers.
- **The ask's OWN cut is kept exactly:** rows where materials cost LESS than the sell; profit
  `== 0` is NOT listed (the `sell_equal_cost` counter names them — "less than" refused equality,
  measured: 2 such rows on the user's file today); `sell_below_cost` counted (519 today), never
  silently dropped.
- **The rank is the door's, in RUST:** profit only EXISTS after the joins, so the rank cannot ride
  SQL's `ORDER BY`. `matching`/`profitable` answer the sets and `shown` answers the page (ADR 0009's
  "showing 40 of 1 250" rule kept for a RANKED door: the bound cuts the ranked answer AFTER the
  rank, because a SQL bound would cut the job by the recipe table's OWN skill order BEFORE profit
  is computed — the door's whole point would die; measured: `--limit 3` answers the TOP 3 profits
  of the whole ranked set, not the first 3 rows in skill order). Tie-break spell id ASC, honest
  because the ids are DISTINCT (measured 1 240 rows / 1 240 spell ids — the tie-break can never hide
  a row).
- **The tab is PERMANENT, born COMPLETE.** Unlike the Pinned nameplate (v0.20.0's CONDITIONAL truth:
  a set can be EMPTY today, measured), an empty ranking is a TRUTH this tab counts in its note — the
  job's rows exist and NONE of them sells above cost — so the tab rides only `tab-off` (the ONE
  truth's own class) and `show_tab` stays PUT. The DOM census comment grew in the SAME commit
  (SEVEN/EIGHT/15 → EIGHT/NINE/17, measured by grep) — ADR 0036's class: the census comment rides
  the era that moves the DOM.
- **The job word is the WHOLE verb tail** (`join_tail` — the SAME shape ADR 0009 set for
  `live-search TEXT`): `craft-profit First Aid` keeps the space (measured on the fixture: matching 1,
  and the recipe table answers the `First Aid` profession), and the select's values ride the door
  UNQUOTED. No NEW wire field on `Invocation` — verb/words/limit/offset already carry it (ADR 0014's
  half: the tab and the cargo line answer with ONE argv).
- **Money contract kept for the NEW surface (ADR 0015/0023):** cost, sell and profit each ride as the
  DB's ONE formatter's words beside EVERY copper, exact copper in the hover (the frame's own
  `money_cell`), and NOTHING money-shaped sits beside a count — the SIX `skipped` counters answer
  words only.

## Measured (this era's own witnesses — fresh ports 10051 + 10052 mirror / 10061 + 10072 map with DEAD 10062 / 10073 / 10071 + 10081 pair with DEAD 10082, fresh processes/DBs, ZERO real-host (the join-proof URL echo rode a DEAD port 9, nothing else touched a host), the user's file read read-only and NEVER opened by a binary)

- **Census BEFORE one line moved (user's OWN file, read-only):** the eight job words answer
  Alchemy 113 · Blacksmithing 250 · Cooking 81 · Enchanting 152 · Engineering 161 · First Aid 15 ·
  Leatherworking 232 · Tailoring 236 (1 240 rows); the profit cut over the LIVE layer: `gt` **356**
  (listed) · `sell_below_cost` **519** · `sell_equal_cost` **2** · `no_crafted_item` **133** ·
  `cost_incomplete` **94** · crafted-with-no-live **136**; crafted ids 1 107 NOTNULL → 884 have an
  ALIVE row with a live price; reagents 416 distinct / 3 778 mentions → 415 rows / 392 live-priced;
  `vendor_sell` on 4 231 items (4 015 also live) — and SIX top profitable rows measured vendor-vs-live
  243/252 · 150/250 · 181/300 · 689/950 · 15/306 · 25/395 (ratios 1.0×–20.4×: a vendor-basis ranking
  would answer a DIFFERENT table — the reject's measure); top row today: Blacksmithing 27834 profits
  4 338 028 copper = 433 g. Per-job `gt`: LW 92 · Tailoring 71 · Engineering 55 · BS 52 · Cooking 42
  · Alchemy 35 · First Aid 7 · Enchanting 2.
- **The doors, measured on ONE fresh seeded fixture DB (10061/10072 windows, B born WITHOUT the
  recipes stage):** `craft-profit` BARE rc `2` at 70 B naming its OWN shape; `craft-profit Nope` rc
  `4` at 103 B — the recipes door's OWN filter-empty refusal words (a job word the table never answers
  launders NOTHING, ADR 0032's word re-rode); `craft-profit Blacksmithing --limit 3` rc `0` 233 B md5
  `ffa20ef0` answering `matching 2 / profitable 0 / shown 0` + `skipped.cost_incomplete 2` (the fixture's
  OWN window: profit CONTENT rides the price seed — CI asserts rc + shape, NEVER a number, ADR 0011's
  rule); `craft-profit Enchanting` rc `0` 230 B `matching 2 / no_crafted_item 2` (the set states an
  enchant as a slot effect — the 133-of-1 240 shape RE-CONFIRMED on the fixture's OWN rows);
  `craft-profit First Aid` UNQUOTED rc `0` 229 B md5 `1d00e148` `matching 1` — BYTE-EQUAL to the QUOTED
  form after the join fix (BEFORE the fix it answered `job "First AidAid"` rc 4, the doubled-word LIE
  caught by this very door); `--limit 0` and `--limit -1` answer the SAME 233 B md5 `ffa20ef0` in this
  window (the ranked set is EMPTY here so NO bound cuts anything — and `-1` mirrors the recipes door's
  measured whole-set token, SAID SO in the door's comment); `craft-profit Blacksmithing --pinned` is
  BYTE-EQUAL to the unflagged ask (md5 `ffa20ef0` — this door has NO pinned semantics; the flag PARSED-
  AND-IGNORED, it launders NOTHING); `craft-profit Blacksmithing` over the EMPTY-table DB answers the
  OWN refusal rc `4` 103 B; the unknown `--bogus` flag rc `2` names the typo (the parser's shared half).
- **Exit map GROWN: 77 doors at `0`×47 · `2`×11 · `4`×19** — the CRAFT family's TEN at `0`×6 · `2`×2 ·
  `4`×2, the PIN family 26 at `0`×16 · `2`×4 · `4`×6 (its label caption printed 24/75 while the tally
  answers 26/77 — a DRIVER caption, never a door, said so both eras), the v0.20.0 base 41 riding PUT at
  `0`×25 · `2`×5 · `4`×11 — the era's growth visible in the TALLY, not assumed; through-rides PUT BYTE-
  EQUAL with ZERO pins stored: `item 25 --cached` 4 394 == 4 394 B · `search sword` 188 == 188 ·
  `stats --limit 3` 1 543 == 1 543 · `status` 1 106 == 1 106 · `recipe 132` 2 122 == 2 122 (the CARD door
  ignores `--pinned`) · `search sword --where description` 764 == 764 (bytes ride the window's OWN seed).
- **Mirror of the LANDED block (10051 + 10052): 60 commands rc `0`, ZERO NONZERO** (the driver's OWN parse:
  59 `cargo run --` step-lines + plant one — the block GREW TWO steps this era, the craft steps INCLUDED,
  EXECs the ALREADY-BUILT binary per ADR 0006's driver-side lesson); the FIVE pin steps answered rc `0`
  at 39 / 10 / 13 066/13 070 / 6 / 6 B (bytes ride the window's seed) and ZERO access-log bytes were added
  during the LOCAL step windows; the fixture's tallies stayed PUT at **51 GETs / 17 `/data/` recipe-file
  GETs with ZERO ADDED** — the category census PUT detail 18 · icon-file 5 · tooltip 8 · live-search 3 ·
  recipe files 17 (my rebuilt driver's WORD-before-PATH classifier split the `live-search tooltip` ask 9/2
  in every window it ran, recorded AND corrected in prose, total PUT — said so). The unchanged tally IS
  ADR 0012's locality proof, re-confirmed for the THIRD door family.
- **Pinned pair vs the v0.20.0 frame @ TAGGED `fd5e39f` (10071 + 10081; rebuilt worktree, banner
  `0.20.0`, its OWN build green naming ZERO): 29/29 LOCAL doors BYTE-IDENTICAL + PIN doors 4/4**
  (`pin list` 6 B md5 `2e208c00` · `pin add 132` 35 B — both binaries stamped the SAME second, said so
  · `recipes --pinned` 1 237 B md5 `3f599e74` · `pin drop 132` 6 B) **+ 13/13 md5-equal** over fresh
  `cp` copies of the user's 44 MB file (user-copy `pin list` rc `0` 3 B `[]` + `recipes --pinned` rc `4`
  103 B answered IDENTICALLY on BOTH binaries — the pinned set STILL EMPTY). The era's OWN BEFORE witness
  rides the SAME pair: the tagged frame answers `unknown verb craft-profit (run help to see the verbs)`
  rc `2` for EVERY craft ask (the door was absent there — this era's refusal BEFORE), while the new tree
  answers `craft-profit Blacksmithing --limit 3` rc `0` 233 B and `craft-profit Nope` rc `4` — the honest
  contrast named per ADR 0037 (PIN doors had PUT answers both sides; the CRAFT doors DELTA exactly where
  the door is NEW). ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`,
  IDENTICAL to the v0.20.0/v0.21.0 windows — the user touched NOTHING since, a fact from the measurement).
- **The join_tail fix, measured BOTH doors on the SAME probe DB + URL echo (DEAD port 9, ZERO real host):**
  BEFORE `craft-profit First Aid` → `{"job": "First AidAid"}` and `live-search First Aid --fixture
  http://127.0.0.1:9` → `?q=First%20AidAid`; AFTER → `{"job": "First Aid", "matching": 1}` (229 B md5
  `1d00e148`, BYTE-EQUAL to the QUOTED form) and `?q=First%20Aid`; single-word tails moved ZERO bytes
  (`search sword --limit 4` still 185 B on the probe DB — every earlier window's measures stay VALID, said
  so).
- **The pinned-duplication close, measured:** `getElementById("pinned-hits")/btn-pinned-read/btn-pinned-unpin`
  addEventListener counts **2 → 1 · 2 → 1 · 2 → 1** (grep), `node --check` PARSE-OK, app.js 1 706 → 1 688
  (ONE deletion pass, ZERO rename, ZERO mute).
- **UI witnesses parse/grep ONLY (`node --check` PARSE-OK, the DOM NEVER WITNESSED — the launch-audit rule):**
  SEVEN → EIGHT nameplate buttons, `data-tab=` 15 → 17, SEVEN → NINE `section[data-tab]`; index.html 337 →
  392 (comment blocks ride WITH the DOM truth), app.js 1 638 → 1 688 (the tab born + the duplication closed),
  app.css 518 → 519 (ONE running rule + the JOINED selectors); `tab-profit` 1/0/0 · `profit-card` 1/0/0 ·
  `profit-hits` 2/3/4 · `btn-profit-read` 1/5/1 · `profit-profession` 1/1/0 · `col-profit` 2/1/1; PUT:
  `pin-off` 5/6/2, `show_tab` 2/7/2 word-for-word, the tab strip's delegated handler, the `hits` handler.
- **CI parse on the landed tree: 59 step-lines + plant one** (62 raw `cargo run --` mentions file-wide — the
  era grew TWO steps and the fold/next records re-measure); `craft-profit Blacksmithing --limit 3` +
  `craft-profit Enchanting` are the tab's OWN door argv (ADR 0014: a click and a cargo line — ONE code path).
- **Gates:** `cargo build` rc `0` naming ZERO at EVERY commit (the hard-link incremental-cache line being the
  FS-artifact class, NEVER a named warning); `cargo clippy --all-targets` **0 errors / 869 advice (869
  arrows; warm 869 + 869)** — the SET MOVED from v0.21.0's 843, WHICH IS the claim of an era whose Rust
  GREW ~230 lines (the door + the join fix); ZERO new clippy ERROR anywhere.
- **Ladder row owed HERE and MEASURED:** the v0.21.0 FOLD push's own run reads **46538128218 SUCCESS** —
  CI **#63**, triggered via push 2026-11-30 **23:36:36Z**, **11 m 10 s**, head `1a2c918` = that fold commit on
  `refs/heads/main`, ONE run id at that head, no CANCELLED sibling (read off GitHub's OWN Actions page; per-job
  close times need an `actions:read` scope the CLI token lacks — said so, never guessed). The era's OWN chain+tag
  run is measured POST-TAG in the fold (ADR 0011's ladder, never chased here); the fold's OWN push starts the
  run the NEXT era measures.

## REJECTED alternatives (with their measures)

| rejected | why (measured the same day) |
| -------- | ------------------------- |
| the profit door FETCHES live values at click | ADR 0017's once-EVER contract is the app's own measured rule (a second price press asks ZERO); a fetch-at-click door spends an un-budgetable burst OUTSIDE any stage, launders that rule, and would make the same tab answer DIFFERENT bytes on the second read — the locality proof ADR 0012 keeps; the refresh the user asked for already rides the Sync tab's Price button |
| profit basis = `vendor_sell` ("the sell price of the item") | the vendor price is not gold you make by selling — measured on SIX of the user's OWN profitable rows: `vendor_sell` 243 vs live 252 / 150 vs 250 / 181 vs 300 / 689 vs 950 / 15 vs 306 / 25 vs 395 — ratios 1.0× to 20.4×, the RANKING differs by basis and vendor rows sit at 4 231 of 19 258 items (4 015 with live); the ask named the LIVE layer ("we have live pricing we can pull from our API"); a vendor-basis profit would claim VENDOR money as market gold |
| stored profit columns / a `profit` table | profit is a COMPUTED fact over stamped live values — a column would freeze what the AH said at one ask and rot the moment the twin refreshes (schema hop for NOTHING: every ingredient is ALREADY on disk, the joins measured at v0.10.0/v0.12.0); ZERO schema line, ZERO `meta` key |
| list the `sell_below_cost` rows too (rank all) | the ask's OWN words: "where the materials cost LESS than the sell price"; a row you cannot make gold from is noise in a GOLD table — and the counter beside it keeps the zero honest (never silent) |
| include profit `== 0` rows | "less than" refused equality — measured TODAY: 2 such rows on the user's file; they ride their OWN counter, not the list |
| sort by a SQL `ORDER BY` over the recipe table | profit does not EXIST in SQL — it is (live sell − Σ live materials × counts) after TWO joins; baking it into SQL would need the reagent arithmetic inside the SELECT (one rule in TWO places, ADR 0014's refusal) AND would cap the wrong rows BEFORE the rank (the door's whole point, measured on Blacksmithing: skill-order-first ≠ profit-order-first) |
| an "any job" ranking option on the tab | mixing EIGHT jobs' ranked tables into one answers a DIFFERENT question than the one the tab's OWN selector asks (measured today: 356 profitable rows across EIGHT jobs — LW 92 / Tailoring 71 / Engineering 55 / BS 52 / Cooking 42 / Alchemy 35 / First Aid 7 / Enchanting 2); a cross-job top list is next era's honest question (the door answers it per job; an `--all` half would double the door's answer shape) |
| a per-row PIN button on the profit tab (pin the profitable rows) | TWO affordances writing ONE set in TWO places (the Pin button already owns `pin_recipe_` over the RECIPES tab's shown rows, ADR 0035); a second writer would make "pinned" mean two things by tab — deferred and said so (next era's question, the door's argv `pin add` already answers it from any shell) |
| a REFRESH button inside the profit tab | a SECOND path to the SAME stage (ADR 0019 owns the Sync tab's stage buttons, ONE runSync loop): the profit tab READS; the refresh is the Price button's, named in the note beside the cells — a tab that re-fetched is the row-1 laundering again |
| the tab guards `--limit` itself (a pager like v0.14.0 killed) | ADR 0028's measured rule kept for a THIRD tab: a tab that bounds silently is a lie; the WHOLE ranked answer is painted and `shown` answers beside it |
| reusing the Recipes tab with a profit note | the ask named a NEW tab, and the rows ARE a different shape (ranked subset with a profit column the recipes door never answers) — a note on the recipes table would answer NOTHING about the ranking; ADR 0014's ONE code path kept: the profit rows ride the SAME joins, not a copy |
| icons on the profit rows | deferred and SAID SO (next era's honest question): the ranking tab's cells are money cells now; growing `--icons` would ride the icon machinery the door already answers — ZERO money rule moved and ZERO icon claim made here |
| negative `--limit` laundering SQLite's whole-set token silently into the ranked door | the recipes door's OWN measured behavior (ADR 0022: `--limit -1` answers ALL) is mirrored in Rust and SAID SO beside it — same meaning, no second surprise |

## Pointers

- **ADR 0017 RIDDEN (this era):** the price stage owns the live pull and its once-EVER rule — the
  profit door READS that layer (the door's ZERO-GET locality proof is the fixture access log).
- **ADR 0032 RIDDEN:** `craft_cost` answers ONCE, THREE doors ride it now (the recipes list, the card,
  the profit rank) — money ONLY beside a COMPLETE total, the missing-materials count beside words.
- **ADR 0023 RIDDEN:** the crafted row's LIVE twin + the stamps — the SAME reader the cooked cell rode;
  the profit row's hover keeps the exact copper (ADR 0015).
- **ADR 0009 RIDDEN:** `join_tail` verb tail (the job keeps its space) + the count echo rule kept
  for the RANKED door (`matching`/`profitable` answer the sets, `shown` the page).
- **ADR 0025 / 0021 RIDDEN:** the recipe table's rows and joins census is THAT era's measure (1 107
  crafted NOTNULL → rows/live 884 today; 416 distinct reagents → 415 rows / 392 with live) — quoted,
  re-measured read-only this era, said so.
- **ADR 0034's word INVERTED:** a HALF-born tab is as much a lie as a HALF-dead one — the CRAFT-profit
  tab's FOUR halves (nameplate, section, function, listeners) landed in ONE commit.
- **ADR 0031 / 0035 RIDDEN:** the profit table is JOINED (`table.profit-hits`, `#profit-hits tr td`,
  the ONE `openrecipe` click shape ride the recipes tables' rules), never a copy; its name cell opens
  the SAME card window (ADR 0029 over the tab its click came from).
- **ADR 0036 RIDDEN:** the DOM census comment grew in the SAME commit that moved the DOM (EIGHT /
  NINE / 17 measured) — the census class stays closed.
- **ADR 0029 RIDDEN:** the profit table's delegated handler shape is the THIRD table's — one opener.

**FOLDED at v0.22.0 (this era's OWN fold, post-tag on the PUSHED tree at `9151565`):** the era's OWN chain+tag run
measured **`46550229033` SUCCESS — CI #64, 2026-12-01T01:03:17Z, 7 m 7 s** — ONE run id at head `9151565` = this record
= the tag's target (remote `v0.22.0^{}` → `9151565`, tag-obj `399d431…` 1 351 B payload NEVER edited), NO CANCELLED
sibling, read off GitHub's OWN Actions page (per-job closes need an `actions:read` scope the CLI token lacks — said so);
the fold WAITED until the run CLOSED before pushing (the ordering rule: a fresh push cancels a branch's in-flight run —
never push while one flies). Fresh post-tag witnesses on the PUSHED tree (ports 10053 mirror / 10054 map DEAD 10055 /
10056 pair DEAD 10057 vs a REBUILT worktree @ TAGGED `fd5e39f`, its OWN build green naming ZERO, local HEAD == remote
main): mirror of the LANDED 59-step block **60 rc `0`, ZERO NONZERO** (pin steps 39 / 10 / 13 066 / 6 / 6 B, the TWO
craft steps rc `0`, ZERO access-log bytes across the LOCAL windows, tallies PUT **51 GETs / 17 recipe GETs ZERO ADDED**,
census PUT — the rebuilt driver's classifier 9/2 artifact recorded AND corrected, said so); exit map **77 doors at the
SAME grown totals `0`×47 · `2`×11 · `4`×19** (CRAFT 10 = `0`×6 · `2`×2 · `4`×2 — the join fix's proof rode IN the map:
`First Aid` UNQUOTED 229 B md5 `1d00e148` = quoted BYTE-EQUAL; `Nope` and the EMPTY-table ask the OWN rc `4` 103 B refusal;
`--limit 0`/`-1` the SAME 233 B in an empty-ranked window (bounds launder NOTHING, `-1` rides the SQLite token SAID SO);
`--pinned` BYTE-EQUAL `ffa20ef0` — no pinned semantics on this door, the flag claims NOTHING; `--bogus` rc `2` names the
typo) over PIN 26 PUT (`0`×16 · `2`×4 · `4`×6 — the driver caption printed 24/75 while the tally answered 26/77, a CAPTION
said so) and base 41 PUT; through-rides BYTE-EQUAL 4 394 / 188 / 1 543 / 1 106 / 2 122 / 764 B (bytes ride each window's
OWN seed — this window matched the pre-tag window's sizes, a coincidence SAID SO, never a claim); pinned pair **29/29
BYTE-IDENTICAL + PIN 4/4 + 13/13 md5-equal** — the era's OWN BEFORE witness rides the SAME pair (the tagged frame answers
`unknown verb craft-profit (run help to see the verbs)` rc `2` for every craft ask vs the new tree's rc `0` / rc `4` per
map — the DELTAS are EXACTLY where this era BORN its door, named rather than faked; the PIN doors answer PUT both sides
because v0.20.0 BORN them); user-copy `pin list` `[]` 3 B / `recipes --pinned` rc `4` 103 B / Cooking 103 B IDENTICAL on
BOTH binaries (the pinned set STILL EMPTY today — the conditional tab STILL shows NOTHING today), PUT md5s `bbc17f2d` 4
293 B + `c1fe9d13` 21 090 B both sides, ORIGINAL UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL
to the v0.20.0–v0.21.0 windows — the user touched NOTHING since, a fact from the measurement); pushed-tree greps PUT (README
line 8 = 62 890 B md5 `84f6f335` front `v0.22.0` beside a ladder top row `v0.22.0` — the paragraph and its table AGREE,
ADR 0036's class kept closed, older chain VERBATIM; CI 59 step-lines + plant one PUT, 62 raw; UI grep PARSE-OK · 8 nameplates
· 17 attrs · 392/1 688/519 · `pin-off` 5/6/2 PUT · `show_tab` 2/7/2 PUT word-for-word, DOM NEVER WITNESSED); **remote tags
76 ls-remote lines · 38 tags · ZERO moved** (`v0.22.0^{}` → `9151565` · `v0.21.0^{}` → `1b70829` · `v0.20.0^{}` → `fd5e39f`
· older PUT — the TWO FORWARD fixes moved NO tag); clippy 0 errors / 869 advice PUT across the docs fold — the SET not
moving IS the fold's ZERO-code claim (the era's MOVE 843 → 869 happened at the code commits). The fold's diff is **docs
ONLY** — FIVE files (CHANGELOG, README, DEVLOG, DEVELOPMENT, this ADR's OWN appendix). The tag stays PUT on `9151565`;
the fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder), never chased here — and this ADR's own rule
keeps the CRAFT-profit class open FORWARD: the profit door answers per job, the rank rides the stamps, and the NEXT era
grows what this era DEFERRED and SAID SO (cross-job ranking, `--icons` on the profit rows, pinning profitable rows from
the profit tab — every one measured against this ADR's table before it lands).

**GROWN AT v0.23.0 ([ADR 0038](./0038-a-ranked-list-grows-its-own-look-by-riding-a-field-the-door-already-answers-the-skill-chip-is-beside-the-name-per-job-and-not-money.md)):** the profit door ALREADY ANSWERED `skill_required` in
every ranked row from its birth — v0.23.0 PAINTS it (a DISPLAY era: ONE file, ZERO Rust, ZERO new answer; measured
on a fresh byte-COPY before the commit landed: `craft-profit Blacksmithing --limit 3` rows carry skill 300 — Sageblade
4 338 028 c · Lionheart Helm 1 457 122 c · Masterwork Stormhammer 471 188 c, and the job's SIX `skipped` counters ADD
UP 36+4+35+122+1 = 198, 52 + 198 = 250 = `matching`, honest sums on REAL data). The door's answer shape moved ZERO
byte (the pair window re-answers the craft asks EQUAL both sides against the TAGGED v0.22.0 frame), and the tab's
PERMANENT truth rode PUT beside the new chip.

**GROWN AT v0.24.0 ([ADR 0039](./0039-the-profit-table-honors-the-ah-5-percent-selling-cut-fee-is-integer-copper-floor-net-profit-is-listed-and-the-cut-kills-ride-a-named-counter.md)):** the profit door's COST half UNMOVED (the ONE `craft_cost`
tally), its SELL half gained the game's 5% AUCTION HOUSE cut rider (fee = sell*5/100 INTEGER floor — the
stored-nothing law RE-RODE: a stored fee would rot on the next twin refresh); the SIX counters kept their WORDS
and `fee_killed` joined them (SEVENTH — the sets stay a PARTITION, measured ADD-UP 44+8+1+122+36+0+4+35 = 250);
the rank machinery (profit DESC / spell id ASC over the WHOLE answer, bound after) moved ZERO byte — it now
ranks NET profit; the tab's PERMANENT truth PUT (`show_tab` 2/7/2 word-for-word).

**GROWN AT v0.25.0 ([ADR 0040](./0040-the-profit-feature-ships-its-three-deferred-items-all-names-the-whole-table-through-one-filter-law-icons-read-the-dbs-own-bytes-and-the-pin-machinery-is-generalized-once.md)):** the THREE words this ADR DEFERRED and
SAID SO are now SHIPPED, and its laws ride UNMOVED: the RANK machinery (profit DESC / spell id ASC over the WHOLE answer, bound
after) ranks the CROSS-JOB set through the SAME keys; the job word keeps the whole-tail rule; the tab's PERMANENT truth rode
PUT beside the new option/button (census word-for-word 8 nameplates · 17 attrs); the "any job" REFUSE survives as the MEASURE
the `--all` face now answers honestly (every row names its OWN job — the refusal's honest half kept).
