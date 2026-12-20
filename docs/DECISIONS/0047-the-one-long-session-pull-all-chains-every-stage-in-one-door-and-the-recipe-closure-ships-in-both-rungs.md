# ADR 0047 — the ONE-LONG-SESSION law: `pull-all` chains EVERY stage inside ONE door, and the chain is idempotent because the ONCE-EVER stamps make a re-run pay ZERO asks

Decided 2026-12-20 (v0.29.0-on-the-new-base, the 27th ask: "how about we change it so it syncs
everything in one long session instead of having to manually start three or so sync sessions").
The era rides the user's ROLLBACK base: main force-rewound to `66dee41` (schema 8), the old
v0.28.0/v0.29.0/v0.30.0 milestone tags DELETED by the user's own decision — the number `0.29.0`
RE-BIRTHS here as a FRESH birth (said so, NOT a move); everything at and below `v0.27.0`
(tag -> `94e8993`) stays PUT, and the abandoned eras' laws are NEVER resurrected without the
user's word. Numbering kept honest: ADR 0046 shipped with the v0.28.0-on-the-new-base era; this
doc is 0047, no abandoned number re-used.

## The ask's SHAPE, censused BEFORE any code moved

* `btn-pull` chained FOUR stages CLIENT-side (list -> detail -> icons -> tooltip): every stage
  hop re-entered the tab, so "sync everything" meant starting three or four sessions, and the
  price stage never joined the chain at all (the v0.9.8 era kept it out as that era's discipline).
* There was NO single-session door: `sync --stage X` answers ONE stage per process.

## DECIDED

* **`pull-all [--closure] [--budget N]` is BORN** (`cmd_pull_all`): ONE door runs
  list -> (recipes, closure presses ONLY — a closure can name NOTHING before the recipe rows
  exist, said so) -> detail -> icons -> tooltip -> price. The full chain mirrors the stage order
  the pending queues already imply (records before files before copies before live asks).
* **Per-stage FRESH `RateBudget`** — said so honestly: stages ride DIFFERENT ask SHAPES
  (pages / whole files / per-record), and smuggling ONE burst schedule across them would claim
  a wire the doors do not share. The host's ceiling (burst 120, refill 2 req/s per IP, ADR 0046's
  physics) is what makes a long session honest: the session walks, it never storms.
* **A stage that does not finish STOPS the chain** and the report NAMES which stage and why
  (a bounded press, a cancel, a resumed queue): `complete:false` + `stopped after N <stage>
  because of the budget` — never a silent jump ahead.
* **The chain is IDEMPOTENT because ADR 0017's ONCE-EVER stamps ride**: every stage's queue
  RESUMES where it stopped, and already-stamped records pay ZERO asks — re-clicking `pull-all`
  costs the stamp reads, never double asks. That law is what makes ONE long session safe to
  restart, said so at the door's own message.
* **`--ids`/`--watch` REFUSE on the chain (rc 2 naming WHY)**: targeted/watched presses belong to
  the single-stage `sync` door (ADR 0004's refusal contract re-rid).
* **The UI mirrors the door** (`7afe9be`): `btn-pull` grows the FIFTH stage (price joins the
  chain, and the v0.9.8 discipline that kept it out is RE-RECORDED as history — ADR 0017's ONCE-EVER
  rule is what makes a price leg chain-SAFE); `btn-pull-fast` is BORN running the CLOSURE chain
  (list -> recipes -> closure detail/icons/tooltip/price). `runSync(stage, extra)` grows the
  `extra` argv half so the `--closure` word rides the ONE chunk/cancel loop — PUT call-sites pass
  nothing and their argv stays BYTE-IDENTICAL (ADR 0014: one code path, no second loop).

## Witnesses (real numbers)

* Bounded chain face (FRESH user COPY, explicit `WGT_DB`, `pull-all --closure --budget 2`): rc 0,
  `"chain": true · "closure": true · "complete": false`, the list stage walked TWO pages and STOPPED
  the chain naming its OWN reason ("stopped after 2 list pages because of the budget") — the resume
  law rides; refusal face `pull-all --ids 25` answers rc 2 naming the chain-vs-targeted law.
* Mirror of the LANDED 69-step block (FRESH fixture port 10271, fresh DB, explicit `WGT_DB` every
  call): **71 commands rc 0, ZERO NONZERO** (69 step-lines + TWO plants); GETs 55 -> **65** with the
  chain arithmetic VISIBLE: +8 recipe-file (the closure chain's whole-files leg) +2 detail (the
  bounded legs' page/queue asks); fixture closure ∩ live stays 5 (the v0.28.0 plant rides PUT).
* The ONE-SESSION full faces ride at the era's FOLD (the user file through the app's OWN doors,
  explicit `WGT_DB` — INTENDED data actions, said so beside the numbers).
* Record-citation defect NAMED, NEVER laundered (found by the era's OWN post-record census): the pushed
  record's chain line cites `7afe9be` — the feat(ui) SHA — beside the banner words; the banner rides
  **`9584b4b`** (chore, Cargo.toml 1 + Cargo.lock 1). A PUSHED commit message is its payload and NEVER
  moves (same law as tags) — so the truth re-states HERE, said so, and the docs' own chain lines keep
  the correct SHA.
* Chain: `e6532f7` feat(cli) (the door, 131 ins; the era's OWN compile stumbles — String+String
  concat, match-arm `&str` halves, use-after-move on the stage report (read `complete` BEFORE the
  `json_report` move), `unused_mut` per-stage budget — cleared INSIDE the change, intermediate
  states NEVER landed, said so) · `7afe9be` feat(ui) (five-stage chain + closure twin + the
  `extra` argv half; `node --check` PARSE-OK, DOM NEVER WITNESSED — parse/grep only) · `2b45ec8`
  chore(ci) (67 -> 69 step-lines, plant TWO kept) · `9584b4b` chore (banner JUMPS 0.28.0 -> 0.29.0, toml 1 +
  lock 1, binary string x2) · this record + tag `v0.29.0` (fresh birth).

## FORWARD words kept open (measured against this ADR before any land)

* Chunk-level progress INSIDE a chain stage (the UI's tick rides per chunk already; the CLI's
  long session prints one line per stage — a per-stage ETA is said so FORWARD).
* `pull-all` WITHOUT a fresh DB: the chain's first stage decides honestly whether the queue is
  empty (0 asks, rc 0) — a "nothing to do" summary line stays FORWARD.
* A `--jobs N` shape that names BOTH rungs (chain + closure in one word) — refused today (physics
  says one process, one schedule; ADR 0046's class), the combination stays named, not smuggled.

## FOLDED appendix — the era's OWN faces MEASURED (v0.29.0-on-the-new-base, post-tag)

* **The ONE-session law OPERATED** (user's file, app's OWN doors, explicit `WGT_DB`, intended data
  actions said so): face A rc 0 `failed ["tooltip","price"]` — two TRANSPORT-class stage failures
  (error sending request at `tooltip/forever/item/2795` and `…/item/25`) NAMED, chain CONTINUED;
  face B (fixed tree) rc 0 **complete true / failed []** — list 195 pages (110 s), recipes 8 files
  (8/8 same copy → 304s), detail/icons/tooltip/price **ZERO asks** (closure whole): ONE session
  end-to-end. MY copy's chain session: **53 s**, six stages complete, `failed []`.
* **The wanted-empty TRAP measured and killed** (`d9eca6f`): `SQL_PENDING_TOOLTIP` = 15 954 and
  `SQL_PENDING_PRICE` = 2 021 on the user's file — a closure press with an EMPTY intersection used
  to walk those WHOLE queues (and burned 861 non-closure tooltip copies). `closure_empty_report`
  answers `complete true / 0 requests / 0 asks` naming the law, at all FIVE per-record faces
  (four in `cmd_sync` + the chain's `_` arm): single-stage and chain presses stay ONE shape (ADR 0014).
* **The stage-failure class stays an ERR at the DOOR and is NAMED at the CHAIN** (ADR 0008 KEPT
  word-for-word: `403 AccessDenied` states no fact about an icon → NOTHING marked, the queue stays
  pending and resumable; docs/API.md's re-measured fact: `render.worldofwarcraft.com` answers 403/263 B
  HOST-wide today while `thewowdb.com/assets` answers 200/1 936 B). The era's OWN first answer wrote
  the stamp — it lives **REVERTED** (`46e8c6e` → `82505c7`, both LOCAL at the revert, ZERO pushed
  payload moved) and the DATA it left (87 `render.* icon_missing_at` stamps, 0 `thewowdb.*`, 0 double,
  0 closure members) is recorded as a measured artifact whose meaning asserts a state upstream never
  stated; NO un-stamp door exists today (said so FORWARD), and the ranking's numbers (1 240 / 368 / 368)
  ride UNAFFECTED because none of the 87 is a closure member — said so, not assumed.
* CI: **#86 `50671964207` SUCCESS** (10 m 40 s, head `5150cd2` = the tag's target, tag-obj `0308714…`
  PUT) and **#87 `50674366572` SUCCESS** (9 m 37 s, head `4e7d497`, the test job's smoke step GREEN on
  the GROWN 69-step block). clippy **0 errors / 926** (honest set history 923 → 928 → 926). Tag `v0.29.0`
  PUT on `5150cd2`, payload never edited; `main` after the fix-chain push `4e7d497`; **45** remote tags;
  ≤ `v0.27.0` (→ `94e8993`) PUT; the user's rollback (main force-rewound to `66dee41`, the old 0.28/0.29/0.30
  tags DELETED) keeps its record — the numbers RE-BIRTH here, nothing abandoned is resurrected.
* Record-citation defect kept NAMED (the pushed record's chain line cites `7afe9be` beside the banner
  words; the banner rides **`9584b4b`**, and the push-chain order is `e6532f7` → `7afe9be` → `2b45ec8`
  → `9584b4b` → `5150cd2` → `46e8c6e`(reverted) → `82505c7` → `d229523` → `5a8f93d` → `4e7d497` →
  `d9eca6f` → this fold): a pushed message is its payload and NEVER moves, so the truth re-states HERE.
