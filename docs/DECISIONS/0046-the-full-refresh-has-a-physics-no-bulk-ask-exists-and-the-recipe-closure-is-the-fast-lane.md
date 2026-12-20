# ADR 0046 — the FULL refresh has a physics (burst 120, refill 2 req/s per IP, and NO batched ask exists — five bulk shapes measured 404); the honest fast lane is walking ONLY what the recipe table NAMES: the CLOSURE press

Decided 2026-12-20 (v0.28.0-on-the-new-base, the 26th ask: "the next step should be making the
full data refresh much faster. It's taking way too long"). Said so at the top: this era rides the
user's ROLLBACK base — main was force-rewound to `66dee41` (v0.28.0-era chain, schema 8) and the
abandoned milestones' tags (v0.28.0 old / v0.29.0 / v0.30.0) were DELETED by the user's own
decision; everything at and below v0.27.0 (tag -> 94e8993) stays PUT. Numbering note: the old
DECISIONS 0043-0045 were removed with their eras — this doc is **0046**, the GAP is kept honest
rather than re-using abandoned numbers.

## The physics, measured BEFORE any code moved

* The host states its OWN schedule (docs/API.md, and `RateBudget` already rides it): a burst of
  **120** requests refilled at **2 req/s PER IP**; beyond that, `429` + `Retry-After`.
* FIVE live bulk-shape probes ALL answered 404 (measured 2026-12-20): `forever/price/item/ID` ·
  `forever/prices/item/ID` · `forever/items?ids=774,818` (the echo names the kind grammar:
  `unknown_kind`, kinds = item,spell,quest,npc,zone,sound) · `item/?ids=` · a comma-id tooltip
  (`No item 22383,774`). **NO batched ask EXISTS to ride.**
* Therefore concurrency does NOT buy the API stages: the refill is the ceiling; parallel workers
  only storm 429s (the frame's own policy already caps at 2 workers/host). A "much faster FULL
  19 401-record crawl" is PHYSICALLY IMPOSSIBLE at ≈ 2/s ≈ 2.7 h per stage — said so instead of
  pretending.
* What actually costs hours TODAY: the profit layer (tooltip copies + price twins) is walked over
  WHOLE-catalogue queues — while its ONLY consumers are the 1 240 recipes: the closure of
  NAMED records (crafted ∪ materials) measured **1 406** live pending on the fresh user COPY.

## DECIDED

* **`--closure`** (bare flag) on the per-record stages (detail/icons/tooltip/price): the stage
  walks `recipe_closure_ids(conn) ∩ the stage's OWN pending queue` — BOTH ride `ORDER BY id ASC`
  so the intersection is a TWO-POINTER walk; `recipe_closure_ids` re-reads `reagents_json` through
  models.rs's OWN `Reagent` serde shape (one grammar, two doors, ADR 0014) — NULL crafted halves
  (the set states enchants as slot effects) name NOTHING, said so; broken reagents bytes are an
  ERR, never laundered into a smaller set (ADR 0025/0039's class).
* list/recipes REFUSE the word (rc 2 naming WHY — pages and whole files take no per-record
  targets; ADR 0004's contract re-rid).
* The closure is OPT-IN: without the word every stage keeps the frame's FULL-queue law (ADR 0017's
  ONCE-EVER stamps ride unchanged — an already-stamped record pays ZERO asks in EITHER walk).
* The UI buttons keep their full-layer press THIS era — a closure UI half is said so as FORWARD,
  never smuggled in behind the user's buttons.

## Witnesses (real numbers)

* Door faces on a FRESH user COPY (explicit WGT_DB): `sync --stage tooltip --closure` targets
  **1 406** (budget-1 press fetched 1); `--stage price --closure` targets **1** (the copy's other
  closure copies were ALREADY twin-stamped by the era's targeted fills — the pending law answers
  honestly); `--stage recipes --closure` and `--stage list --closure` both rc 2 naming the refusal.
* Mirror of the LANDED block (fresh fixture port): **69 commands rc 0, ZERO NONZERO** (67 step-lines
  + TWO plants); GETs 55 (detail 19 · icon 6 · tooltip 10 · live-search 3 · recipe-file 17); fixture
  closure ∩ live = **5**; the new plant asserts the closure arithmetic (recipe-named ids ∩ live >= 1).
* Era chain: `75535cc` feat(db,cli) · `c26733d` chore(ci) · chore (banner 0.27.0 → 0.28.0, toml 1 +
  lock 1) · this record + **tag v0.28.0 (fresh birth on this base — said so)**. `cargo build` rc 0
  naming ZERO at every commit (the Invocation-initializer + by-value `wanted` stumbles cleared INSIDE
  the feat commit before landing — intermediate states NEVER landed, said so).
* Operational closure fill (user DB, the app's OWN doors, explicit WGT_DB): tooltip+price over the
  closure = ≈ 2 × 1 400 asks ≈ 25 min, MEASURED at the fill's close and recorded at the FOLD.

## FORWARD words kept open (measured against this ADR before any land)

* The UI growing a closure press (select half or button word) — the buttons ride PUT today.
* `--stage detail --closure` as the FULL profit-data layer fast lane (copies+twins+details+icons)
  ≈ 4 stages over the closure — offered by the word already; a named `--jobs`-shaped shortcut stays
  FORWARD.
* Per-job closure (`--closure --profession NAME`): narrowing the closure to ONE job's recipes —
  said so FORWARD, today the closure spans ALL eight.
* The user's rollback stands: no name layer / no language doors on this base — the era NEVER
  resurrects abandoned laws without the user's word.

## FOLDED appendix — the closure fill MEASURED (v0.28.0-on-the-new-base, post-tag)

* Data action THROUGH THE APP'S OWN doors on the user's ORIGINAL (explicit `WGT_DB` — the 26th
  ask's fix, INTENDED, said so): tooltip `--closure` **787 targets → 787 copies, 348 s, complete
  true** · price `--closure` **787 targets → 705 written + 82 checked no-auction-price, 349 s,
  complete true** · icons `--closure` **0 pending → ZERO asks** (ADR 0017's ONCE-EVER law visible
  at the door). The closure's profit layer: **1 574 asks ≈ 11.6 min measured** vs ≈ 5.4 h whole.
* 8-job census after the fill: Alchemy 113/48 · Blacksmithing 250/60 · Cooking 81/38 · Enchanting
  152/2 · Engineering 161/60 · First Aid 15/4 · Leatherworking 232/89 · Tailoring 236/67 →
  **matching 1 240 · profitable 368 · shown 368** (the 25th ask's ranking answers with real rows;
  its emptiness was `skipped.cost_incomplete` gating named by the door — the fresh base held ZERO
  copies/twins, and the targeted fills beside this closure fill closed it, said so).
* DEFECT NAMED, NEVER laundered: `icon of item 252482 answered 403` — the asset host's 403 rides
  the stage's OWN never-asked-again third-state class (the 404-class counter); a fix needs a re-ask
  half and ADR 0006/0017's stamps say NONE exists — the ABSENCE is the honest shape, said so.
* The era's OWN chain+tag run: `50669025501` SUCCESS — CI #85, 8 m 23 s, head `9ae962c` = the tag's
  target (tag-obj `b125a88…` payload PUT, NEVER edited), FIVE jobs SUCCESS via `gh api` job records
  (the Actions page hides conclusions — said so), the test job's smoke step green on the GROWN
  67-block: the closure law is CI-TRUE on the PUSHED tree.
