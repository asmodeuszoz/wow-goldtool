# ADR 0039: the profit table HONORS the AH's 5% selling cut — fee is INTEGER copper floor of the sell, profit answers the NET you ACTUALLY GET, the fee rides its OWN column fed by the DOOR, and rows the cut KILLS ride a `fee_killed` counter so the 5% is NEVER silent

**Era:** v0.24.0 (the user's sixteenth ask, verbatim: "make sure in the profit we also honor the 5% auction house cut. Otherwise the profit figure will not be reflective of real sales conditions. Make a new column showing how much money the 5% auction house cut is for each entry.")

**Status:** ADOPTED — `craft-profit` computes `fee = sell * 5 / 100` in INTEGER copper (division truncates = floor — the frame's OWN integer law, floats NEVER ride money), the answer's rows carry `fee_copper` + `fee_money`, `profit` is NET (`sell − fee − cost`), the cut's KILLS ride the NEW seventh `skipped` counter `fee_killed`, and the tab paints a SIXTH column `AH cut (5%)` — door DATA first (commit 1), UI paint SAME era (commit 2), never one without the other (ADR 0034's born-complete word kept). ZERO schema line, ZERO DB column (a stored fee would rot the moment the stamped twin refreshes — same law as ADR 0037's stored-nothing profit), ZERO new flag (the fee is the game's LAW, not a knob), ZERO new request (the door stays LOCAL — ADR 0017's once-EVER pull owns the twin the fee rides).

## The decision

- **The ask's OWN words decide the math:** "reflective of real sales conditions" = the gold you
  ACTUALLY GET when you post a sale: the client charges the 5% auction house cut on your buyout, so
  the honest profit is `sell − fee − cost`, and the ask's cut moves WITH the fee — a row answers ONLY
  when the NET sell beats the materials cost (not the raw one).
- **Integer law, named rounding class:** `fee = sell * 5 / 100` (floor). The ±1-copper rounding class
  is MEASURED, not hidden: rows sit where floor ≠ ceil of the 5% whenever `sell * 5 % 100 != 0` — a
  majority of computable rows today (515 of 877, 207 of them raw-profitable): the frame answers the
  OPTIMISTIC edge, never more than ONE copper from the other rule, and the law is said so in the
  door's comment beside the number it ships.
- **The fee is money-shaped, its OWN column:** `fee_copper` + `fee_money` (the DB's ONE formatter) →
  the tab paints `money_cell` (money in the cell, exact copper in the hover) — money beside EVERY
  copper (ADR 0015/0032 kept for the FOURTH money cell); the `fee_killed` COUNTER beside it answers
  WORDS only (never money beside a count).
- **The 5% is NEVER silent:** rows that look profitable on the RAW sell but die by the cut are NOT
  listed and NOT lost — `fee_killed` names them, and the sets stay a PARTITION: `profitable + fee_killed
  + sell_equal_cost + sell_below_cost + cost_incomplete + no_crafted_item + crafted_no_auction +
  crafted_not_fetched = matching` (measured probe: 44 + 8 + 1 + 122 + 36 + 0 + 4 + 35 = 250 = matching
  for Blacksmithing — the v0.22.0 RAW census said 52 profitable, and 52 − 8 = 44 is the cut's work,
  visible not assumed).
- **`sell_copper`/`sell_money` KEEP their v0.22.0 meaning** (the RAW min the AH offered) — the fee is
  SHOWN beside it, not smuggled INTO the sell cell; `profit_*` fields change MEANING (now NET) and the
  column header SAYS so: `profit (live, after cut)` — a table that shows net numbers under a raw header
  (or the reverse) is a LIE, the header and the math move in ONE commit.
- **The fee is a LAW, not a knob:** ZERO new flag; a `--no-fee` half is REJECTED and SAID SO — the ask
  named HONORING it; two tabulations of one table is ADR 0014's refusal class (the raw-vs-net pair
  would mean the tab answers two questions at once).

## Measured (this era's own witnesses — fresh ports 10111 mirror / 10112 map DEAD 10113 / 10114 pair DEAD 10115 vs a REBUILT worktree @ TAGGED `ab3f042` (banner `0.23.0`, its OWN build green naming ZERO); fresh processes/DBs; ZERO real-host; the user's file read read-only and NEVER opened by an audit binary — the ONE frame-probe INVOCATION slip of THIS era (a `craft-profit` probe ran without the `WGT_DB` override during the BEFORE-frame build check, harm measured ZERO: the door is all-SELECT, the file verified UNCHANGED right there — 44 023 808 B + mtime-ns `1 795 566 381 543 858 680` IDENTICAL) — filled at the record once the audits land)

- **The door law, probe on a fresh byte-COPY (explicit WGT_DB, the v0.23.0 lesson kept):** `craft-profit
  Blacksmithing --limit 3` rc `0`: `matching 250 / profitable 44 / shown 3` + `skipped` cost_incomplete
  36 · no_crafted_item 0 · crafted_no_auction 4 · crafted_not_fetched 35 · sell_below_cost 122 ·
  sell_equal_cost 1 · **fee_killed 8**; the partition ADDS UP to 250; rows carry fee + NET profit:
  Sageblade sell 10 006 500 fee 500 325 (`50g 3s 25c`) profit 3 837 703 (`383g 77s 3c`) · Lionheart Helm
  6 400 000 / 320 000 (`32g`) / 1 137 122 (`113g 71s 22c`) · Masterwork Stormhammer 1 054 500 / 52 725
  (`5g 27s 25c`) / 418 463 (`41g 84s 63c`). The v0.22.0 RAW census said 52 profitable for Blacksmithing —
  **52 − 8 fee_killed = 44** EXACTLY, the cut's work visible.
- **Census (read-only python over the user's file, same day):** raw `gt 356 · eq 2 · lt 519` → after
  fee **`gt_net 333 · fee_killed 23 · eq 2 · lt 519`** (the two raw-equal rows stay equal — a raw-equal
  sell with fee 0 answers net-equal; fee ≥ 1c on a row with sell ≥ 20c keeps raw-equal rows LOSING-or-equal,
  never LISTED); per-job profitable after the fee: LW 88 · Tailoring 67 · Engineering 53 · BS 44 ·
  Cooking 40 · Alchemy 32 · First Aid 7 · Enchanting 2 (raw 92/71/55/52/42/35/7/2 — the fee bit into the
  thin-margin jobs: LW lost 4, BS lost 8, Alch lost 3, Cook lost 2; First Aid and Enchanting UNCHANGED
  — tiny margins but the AH-min sells there sit at fee-0 or still clear); rounding class 515 of 877
  computable rows (207 raw-profitable); top net profit today 3 837 703 c = 383 g (Sageblade).
- (audits fill the rest at the record: mirror/map/pair + fixture craft-step shape growth — rows now
  carry fee fields, `skipped` now SEVEN keys — fixture windows answer the honest EMPTY halves, counters
  PUT, rc totals PUT, bytes MOVE where the fee rides — said so at the map's landing)

## REJECTED alternatives (with their measures)

| rejected | why (measured the same day) |
| -------- | ------------------------- |
| FLOAT 0.95 for the fee (`sell * 0.95`) | floats NEVER ride money (ADR 0015's contract): a f64 multiply launders the copper lattice (0.95 is not exact in binary — `10 006 500 * 0.95` lands at 9 506 174.9999… and a naive cast would ANSWER 9 506 174, ONE copper SHORT of the integer floor law); integer `sell - sell*5/100` answers 9 506 175 — measured on Sageblade's OWN sell, the ±1c class the frame NAMED |
| a `--no-fee` flag (raw profit still available) | the fee is the game's LAW, not a knob — the ask said HONOR; two tabulations make "profit" mean TWO things by tab (ADR 0014's refusal class); the raw sell STILL rides visibly (its OWN cell) so the cut's effect is RECOMPUTABLE by the shell at ZERO cost — a flag would be a second answer for ONE table |
| REPLACING the sell cell with the NET sell (fee hidden in it) | the ask named a NEW COLUMN for the fee ("how much money the cut is for each entry") — and `sell_copper` keeps its v0.22.0 meaning (the RAW min the AH offered); smuggling the fee INTO the sell cell would move an established field's meaning WITHOUT moving its name — the map/pair would lie about which value the field answers |
| ceil fee (`(sell*5 + 99)/100`) | the client charges 5% OF THE BUYOUT in copper, the frame's integer law truncates — and the class is NAMED either way: 515 of 877 computable rows sit in the ±1c gap (207 profitable), so the choice is AT MOST one copper; floor (the smallest defensible fee) keeps the PROFIT honest at its OPTIMISTIC edge, said so in the door's comment; the alternative would silently move EVERY one of those 515 rows' profit by one copper AGAINST the game's own truncation |
| storing fee/sold-net columns in the DB | same law as ADR 0037's stored-nothing profit: the fee is a COMPUTED function of the STAMPED twin — a stored fee freezes what the AH said at one ask and rots the moment the twin refreshes; ZERO schema line |
| re-deriving fee in the painter (`one.sell_copper * 5 / 100` in JS) | the painter NEVER recomputes (ADR 0014's one code path — the profit_row comment says so since v0.22.0): JS number math would be a SECOND fee law to keep in step with Rust's floor; the door ships fee_copper + fee_money and the cell rides money_cell |
| listing fee-killed rows with a NEGATIVE profit | the ask's cut moved WITH the fee: a row whose NET does not beat the cost is NOT gold you make — the `fee_killed` counter (with its WORDS in the note) keeps them named, NEVER silent, NEVER listed |
| showing fee as a PERCENT chip ("5%") only | the ask named "how much MONEY the cut is" — the fee's money words + exact copper ride `money_cell`; a bare `5%` chip would make the READER multiply (the table does the math, the frame's own money-contract class) |
| a `net sell` cell ADDED to the row (five money values) | the sell cell + fee cell already ANSWER net (sell − fee, exact copper in the hovers); a THIRD cell per sale is noise in a six-column table; net is where the profit math USES it, not where it is displayed again |
| applying the 5% to COST too ("cut on buying") | the AH cut is on what you POST FOR SALE; buying materials at the AH has no such fee in the set's facts (vendor buys ride their OWN `vendor_buy` field, untouched since v0.13.0) — the ask's words: "the profit … auction house cut" is the SELLER's side (measured: costs answered UNCHANGED at the probe — Blacksmithing 5 668 472 c before AND after the fee era) |

## Pointers

- **ADR 0037 RIDDEN (grown):** the profit door's law moves — cost half UNMOVED (the ONE `craft_cost`
  tally), sell half gains the fee rider; the SIX counters keep their WORDS (the ask's cut now reads
  NET) and `fee_killed` is the NEW seventh; the rank (profit DESC / spell id ASC over the WHOLE answer)
  rides PUT — the rank sees the NET profit, its machinery moved ZERO byte.
- **ADR 0015 / 0032 RIDDEN (FOURTH money cell):** fee money beside fee copper, exact copper in the
  hover, NEVER money beside the `fee_killed` count — the contract UNMOVED, one cell more.
- **ADR 0017 RIDDEN:** the fee rides the SAME stamped twin (once-EVER fetched); the door asked ZERO
  requests BEFORE the fee and asks ZERO AFTER — the fee is arithmetic over a fact the stage owns.
- **ADR 0031 RIDDEN:** `th.col-fee` JOINS the ONE header rule the profit table owns (app.css ONE line
  moved IN PLACE, 519 PUT) — a sixth column never copies a rule.
- **ADR 0036 RIDDEN:** the README Status front GREW in this record the same breath the ladder grew
  (front `v0.24.0`, `v0.23.0` demoted word-for-word).
- **ADR 0034 RIDDEN (born-complete):** the fee landed DATA-first (door commit) then PAINT (UI commit)
  — a column painted from air, or a fee answered but hidden, is the same lie both ways; the profit
  tab's PERMANENT truth PUT (`show_tab` 2/7/2 word-for-word).
- **ADR 0011 RIDDEN:** profit CONTENT (fee and all) rides the window's price seed — CI asserts rc +
  shape, NEVER a number; the smoke block stayed PUT at 59 step-lines + plant one.
- **ADR 0023 / 0006 RIDDEN:** the sell side is the SAME live twin + stamps; the fee NEVER touches
  which rows are computable (the TWO NULLs' counters moved ZERO key).

**FOLDED at v0.24.0 (this era's OWN fold, post-tag on the PUSHED tree at `57df232`):** the era's OWN chain+tag run
measured **`46567551362` SUCCESS — CI #68**, 2026-12-01T03:18:30Z, **8 m 11 s** — ONE run id at head `57df232` = the
record = the tag's target (remote `v0.24.0^{}` → `57df232`, tag-obj `1a8ae8ad…` 4 575 B payload NEVER edited), NO
CANCELLED sibling (GitHub's OWN Actions page; per-job closes need an `actions:read` scope the CLI token lacks — said
so); the fold WAITED until the run CLOSED (the ordering rule). The era's audit drivers were LOST when the session
restarted — **REBUILT this session**, keeping the INVOCATION lesson BY CONSTRUCTION (explicit `WGT_DB` every call);
TWO rebuild stumbles RECORDED honestly, never laundered into the tree's claims: (a) the BEFORE-frame rebuild probe ran
`craft-profit` WITHOUT the override and OPENED the ORIGINAL — harm ZERO (all-SELECT door), verified UNCHANGED in the
SAME breath (the lesson's THIRD instance in this span, recorded again); (b) the rebuilt driver's first mirror pass broke
`add-item`'s quoting under naive `split()` — a DRIVER artifact class, fixed by bash-replay like the committed block,
second pass fully green. Fresh post-tag witnesses (ports 10141 mirror / 10142+10143 map / 10144 pair vs a REBUILT worktree
@ TAGGED `ab3f042`): mirror of the LANDED 59-step block **60 rc `0` ZERO NONZERO**, tallies PUT **51 GETs / 17 recipe
GETs**, category census PUT 18/5/8/3/17; map (rebuilt families): crawl B WITHOUT the recipes stage answers **34 GETs =
51 − 17 exactly** (the locality arithmetic visible), **CRAFT TEN rc totals PUT `0`×6 · `2`×2 · `4`×2** with the SHAPE
grown ONLY where the fee rides (`Blacksmithing --limit 3` 250 B `96ba9925` · `Enchanting` 247 B `2900bbcf` · `First Aid`
246 B `a80e9b60` — empty-ranked windows, seed-stable bytes said so), `--limit 0`/`-1` BYTE-IDENTICAL at 250 B (bounds
STILL launder NOTHING, re-confirmed WITH the fee), `Nope` rc `4` 103 B PUT (**the fee CANNOT launder a refusal**),
`--bogus` rc `2` 49 B, PIN FOUR rc `0`×4, through-rides BYTE-EQUAL 4 399 / 188 / 1 454 / 1 129 / 2 127 / 497 B (bytes
ride the window — identity the claim; the FULL 77-door map + 29-base pair cited from the PRE-tag windows — the record
moved ZERO code line, said so both ways); **pinned pair 12/13 EQUAL — the ONE DELTA EXACTLY at the fee's door**: `craft-profit
Blacksmithing --limit 3` NEW rc `0` 1 393 B md5 `05a20c48` answering `profitable 44` WITH fee fields vs the frame rc `0`
1 250 B md5 `0e6d04e7` answering RAW `profitable 52` — the era's OWN BEFORE/AFTER witness ON REAL DATA, the frame's src
answering ZERO `fee_killed` keys (shape absent BEFORE, present AFTER, named); bare rc `2` 71 B BOTH + `Nope` rc `4` 104
B BOTH (the fee never touches a refusal); PIN half EQUAL on the COPY (`pin add 132` rc `4` 109 B BOTH — spell 132 NOT
in the user's recipe table, the row-guard refusal honest both sides, said so), ORIGINAL UNCHANGED (44 023 808 B + mtime-ns,
IDENTICAL to the v0.20.0–v0.23.0 windows). Pushed-tree greps PUT (README line 8 70 807 B md5 `5659e1bc` front `**v0.24.0`
beside a ladder top row `v0.24.0` — ADR 0036's class kept closed the FIFTH time; CI 59+1 PUT, 62 raw, ZERO line moved;
UI PARSE-OK · 8/17 · 397/1 706/519 · `fee_killed` 0/1/0 GREP line-count said so · `col-fee` 2/1/1 · `skillchip` 0/6/4 PUT
· `show_tab` 2/7/2 PUT word-for-word, DOM NEVER WITNESSED); clippy **0 errors / 870 PUT** across the fold (the SET not
moving IS the fold's ZERO-code claim); **remote tags 80 ls-remote lines · 40 tags · ZERO moved** (`v0.24.0^{}` → `57df232`
· `v0.23.0^{}` → `ab3f042` · older PUT). The fold's diff is **docs ONLY** — FIVE files (CHANGELOG, README, DEVLOG, DEVELOPMENT,
this ADR's OWN appendix; ZERO Rust/UI/CI/schema/SQL/money). The tag stays PUT on `57df232`, payload never edited; the
fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder), never chased here — and the fee law this era
shipped (NET profit, `fee_killed` named, floor's ±1c class) is what EVERY NEXT profit question must ride, never re-litigated.

**RIDDEN AT v0.25.0 ([ADR 0040](./0040-the-profit-feature-ships-its-three-deferred-items-all-names-the-whole-table-through-one-filter-law-icons-read-the-dbs-own-bytes-and-the-pin-machinery-is-generalized-once.md)):** the NET law this ADR shipped rode
UNCHANGED across ALL THREE new faces — probes answer the SAME fee money (`50g 3s 25c` Sageblade) on per-job AND `--all` answers,
the SEVEN-counter partition (with `fee_killed`) STILL adds up cross-job (333+23+4+540+94+133+136 = 1 240 measured on a fresh
COPY); icons are NOT money and ride their OWN machinery (ADR 0015/0032 UNMOVED — the fee cells byte-stable); this ADR's forward
words kept the class open: every NEXT profit question rides the NET law, never re-litigated.

**RIDDEN AT v0.27.0 ([ADR 0042](./0042-the-fishing-family-on-the-profit-table.md)):** the fee law rode UNMOVED across the SECOND family: fishing probes answer the SAME INTEGER floor (398c → fee 19c → NET 3s 79c); the cut-kills half became the NAMED `no_live_sell`+`zone_orphan` counters of the fish tally (the counter class re-rid); and the ask's OWN law visible again: cost ZERO for CAUGHT rows rides as a WORD in the UI, never a 0c laundered past this ADR's money law.

**GROWN AT v0.29.0 ([ADR 0044](./0044-a-german-item-name-is-a-stamped-local-copy-the-ask-paces-by-construction-and-the-switch-translates-only-authored-words.md)):** the named-counter class re-rides as a FIVE-state PARTITION at the name census — `de_copies` (the source answered `nameLocale: deDE`) + `fallback` (a stamp whose locale word is NOT `deDE`: the ask happened and named NO German half, so calling it `never` would launder an unasked record as the reason english rides) + `gone` (the corpus holds no record — asked ONCE, NEVER again) + `never` (never asked AND askable) + `unaskable` (a live row this DB MADE ITSELF, which the stage will NEVER ask about), measured `2 + 1 + 1 + 2 + 1 = 7 live rows` on a fresh mirror; and the era's OWN silent `stated 0` (a 9-char key read with 8-char offsets) is the SAME refusal class this ADR names — recorded, fixed FORWARD, never laundered into a quiet zero.
