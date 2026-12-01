# ADR 0036: a README Status paragraph must name the release its own ladder carries — a lagging headline is a MEASURED DEFECT CLASS, and the catch-up is ONE edit point at the head: front grows, skipped eras enter the `Before it` chain WORD-FOR-WORD, history never moves

**Era:** v0.21.0 (no ask — the era OPENS the record that CLOSED it: v0.20.0's fold
measured defect (2), "README's Status paragraph still opens THE v0.16.0 while its own
ladder carries v0.20.0 — the paragraph's growth lands FORWARD")

**Status:** ADOPTED — the paragraph's front now names the CURRENT release (v0.21.0) and
the FOUR eras it had skipped (v0.17.0 · v0.18.0 · v0.19.0 · v0.20.0) enter the `Before it`
chain in ONE edit point at the head of line 8; EVERY older chain entry rides word-for-word,
their numbers PUT; ZERO Rust, ZERO UI, ZERO ci.yml, ZERO schema, ZERO wire, ZERO money, ZERO
request, the banner PUT at `0.20.0` — a PATCH era.

## The decision

- **A headline that names an OLDER release than its own table is a defect CLASS, not a
  cosmetic lag.** "Status: **THE v0.16.0" measured against a ladder whose top row carries
  `v0.20.0` (measured at `d37866d` / `70d2f20` / `473a63f` / `026d311` by the four earlier
  records, and re-measured HERE at `0c2d5b4`: line 8 front `THE v0.16.0`, paragraph counts
  v0.17.0/v0.18.0/v0.19.0/v0.20.0 = **0/0/0/0**) is a LIE about the shipped app, four
  releases deep. Recorded at v0.20.0, FIXED HERE — ADR 0011's discipline: a measured defect
  lands FORWARD, never smuggled into the era that found it.
- **The catch-up is ONE edit point at the head.** The paragraph is ONE logical line (line 8,
  50 060 B BEFORE, md5 `849a6d1c`) carrying the front block + the `Before it` chain + the
  tail ("See the milestone list below…"). The fix PREPENDS the new front + the four missing
  chain entries and re-labels the old front as a chain entry ("Status: **THE v0.16.0" →
  "… Before it: **THE v0.16.0"); everything AFTER the insertion rides byte-for-byte —
  verified by assert-greps over the grown file (the v0.15.0/v0.14.0/v0.13.0 "BEFORE IT, THE"
  fold entries, the `GitHub's OWN verdict for the era's owed ladder row` sentences and the
  "the live card's note ended with an undefined identifier" v0.9.7 defect sentence ALL intact).
  History NEVER moves: a chain entry's numbers rode the window that measured them (ADR 0011's
  rule), so entries are ADDED, old ones are NOT rewritten.
- **The front names the CURRENT release, PATCH included.** Measured precedent via `git show`:
  the README front at `v0.9.1` reads `Status: **v0.9.1 — the scope door ANSWERS…`, at
  `v0.10.1` `**v0.10.1 — the paging doors…`, at `v0.11.1` `**v0.11.1 — the FOUR named build
  warnings…`, at `v0.12.1` `**v0.12.1 — the ONE clippy ERROR…` — patch eras took the front
  ON THEIR OWN RELEASE, so v0.21.0's front naming v0.21.0 rides that pattern (and the four
  skipped eras ride the chain in DESCENDING order, like `v0.12.1` sits between `v0.13.0` and
  `v0.12.0` today).
- **The new front carries the CURRENT frame truth, measured off the shipped tree** — SIX
  permanent nameplates (`Overview · Search · Sync · Writes · Recipes · Analytics`) + ONE
  CONDITIONAL `Pinned recipes` behind `.pin-off`, `data-tab=` 15 over SEVEN nameplate buttons
  / EIGHT `section[data-tab]` — because the paragraph's newest frame census (the v0.9.7 entry's
  `Overview · Search · Sync · Item card · Writes · Live look · Analytics`) names TWO nameplates
  that answer ZERO in `ui/index.html` today (`data-tab="item"` / `data-tab="live"` — the card
  became a WINDOW at v0.15.0, ADR 0029; LIVE LOOK died at v0.19.0, ADR 0034). The old entry
  stays PUT (it is history); the front grows so the paragraph as a whole is TRUE of the shipped
  frame. Witnesses are grep/parse ONLY — the DOM NEVER WITNESSED (the launch-audit rule).
- **The chain entries for skipped eras are ONE-line summaries that POINT at their records**
  (ADR 0035/0034/0033/0031+0032 by name); the full narratives with their witness tables live in
  CHANGELOG/DEVLOG — a README paragraph is a LADDER, not a second log. Their quoted numbers
  come FROM the records, said so, NOT re-measured off this era's windows (a v0.17.0 "0 pairing
  defects" quoted here is THAT era's measure).

## Measured (this era's own witnesses — fresh ports 10001 mirror / 10002 + 10021 map (DEAD 10003 / 10022) / 10011 pair (DEAD 10012), fresh processes/DBs, ZERO real-host, the user's file read read-only and NEVER opened by a binary)

- **BEFORE (tree at `0c2d5b4`, remote main):** line 8 = 50 060 B md5 `849a6d1c`, front `THE v0.16.0`,
  paragraph counts v0.17.0/v0.18.0/v0.19.0/v0.20.0 = `0/0/0/0`; ladder top row `v0.20.0`; tags 72
  ls-remote lines · 36 tags · ZERO moved.
- **AFTER (the fix commit's tree, re-measured after the final wording pass):** line 8 = 59 511 B md5
  `31c7ed6e`, front `Status: **v0.21.0`, paragraph counts v0.21.0 `2` / v0.20.0 `4` / v0.19.0 `5` /
  v0.18.0 `3` / v0.17.0 `3` / v0.16.0 `3`; README diff ONE line modified (2 +-); old chain sentences
  intact (assert-greps found the v0.15.0 fold sentence, the owed-row sentence and the v0.9.7 defect
  sentence VERBATIM).
- **The app did NOT move, measured TWICE:** the pinned v0.20.0 frame @ TAGGED `fd5e39f` (a rebuilt
  worktree, its OWN build green naming ZERO) vs the new binary over ONE fresh fixture process + ONE
  fresh DB answer **29/29 LOCAL doors BYTE-IDENTICAL + the FOUR PIN doors 4/4** (`pin list` 6 B md5
  `2e208c00` · `pin add 132` 35 B md5 `aef3cd07` — the SAME stamp-second both binaries ran in, said
  so · `recipes --pinned` 1 249 B md5 `bc755b3c` · `pin drop 132` 6 B — the v0.20.0 frame ALREADY
  answers the PIN, so the era's ZERO-delta proof is the PUT frame answering the SAME bytes, NOT a
  refusal — contrast the v0.20.0 era's own BEFORE witness at 44/49 B refusals) + **13/13 md5-equal**
  over fresh `cp` copies of the user's 44 MB file (`pin list` rc `0` 3 B `[]` + `recipes --pinned`
  rc `4` 103 B (`--profession Cooking` the SAME 103 B) answered IDENTICALLY on BOTH binaries — the
  pinned set is EMPTY TODAY); the ORIGINAL verified UNCHANGED (size 44 023 808 B + mtime-ns
  `1 795 566 381 543 858 680` before and after the pair). Mirror of the LANDED committed block at
  10001: **58 commands rc `0`, ZERO NONZERO** (57 step-lines + plant one, the driver's OWN parse,
  EXECs the ALREADY-BUILT binary per ADR 0006), pin steps rc `0` at 39 / 10 / 13 070 / 6 / 6 B,
  fixture tallies PUT at **51 GETs / 17 recipe-file GETs with ZERO GETs ADDED during the five LOCAL
  pin steps (ZERO access-log bytes in the pin window)**, category census detail 18 · icon-file 5 ·
  tooltip 8 · live-search 3 · recipe files 17 = 51 (the third live-search ask asks the WORD
  `tooltip` — a classifier that tests the WORD before the PATH mis-split that window 9/2, recorded
  honestly; total and PUT-against-the-era-windows stand); exit map at 10021 (fresh, TWO DBs — B born
  WITHOUT the recipes stage — DEAD port 10022 nothing binds): **67 doors at the SAME grown totals
  `0`×41 · `2`×9 · `4`×17** — PIN family 26 at `0`×16 · `2`×4 · `4`×6 (the two block-leftover
  clearance doors ride IN the PIN tally, said so; the driver's OWN label printed 24 while the
  tally counted 26 — a driver caption, not a door) over the base 41 riding PUT at `0`×25 · `2`×5 ·
  `4`×11 — through-rides BYTE-EQUAL at 4 394 / 188 / 1 543 / 1 106 / 2 122 / 764 B (this window
  answered the SAME sizes as the v0.20.0 era's post-tag map window at 9964 — bytes ride each
  window's OWN price seed, the identity and the rc totals do not, and an identical seed is a
  coincidence said so, never a claim).
- **CI parse on the pushed tree: 57 step-lines + plant one PUT** (ZERO ci.yml line — the era grew
  ZERO smoke step because ZERO door moved); clippy **0 errors / 843 advice (843 `-->` arrows, warm
  summaries 843 + 843)** — the SET STAYS 843 PUT, WHICH IS the claim of an era that moved ZERO Rust
  (contrast v0.20.0, where the SET MOVED 824 → 843 because the Rust GREW ~370 lines).
- **Gates:** `cargo build` rc `0` naming ZERO at every commit (the hard-link incremental-cache line is
  the FS-artifact class, NEVER a named warning); `Cargo.toml`/`Cargo.lock` an EMPTY diff (PATCH era,
  banner PUT at `0.20.0` — contrast the FEATURE eras that MOVED it in the SAME commit as the change).
- **User file UNCHANGED read-only (python `sqlite3` `mode=ro`/`immutable=1`, SQLite 3.54.1), FIVE days
  after the v0.20.0 windows:** size 44 023 808 B + mtime-ns `1 795 566 381 543 858 680` IDENTICAL to
  the v0.20.0 era's windows (the user has touched NOTHING since — a fact stated from the measurement,
  not assumed) · schema `8` · `meta` **588** rows, **ZERO** carrying `pin_recipe_` (the pinned set is
  still EMPTY today) · 1 240 recipe rows / 1 240 distinct spell ids · `watch` 149 · items 19 258 ·
  tombstones 0 · tooltip copies 4 602 · `price_min_now` 4 344 + `price_now_missing_at` 258 ·
  `vendor_buy` 0 · trend 0.
- **Owed ladder rows:** the v0.20.0 FOLD push's own run MEASURED at record time: **45550295865 SUCCESS**
  — CI **#61**, 2026-11-25T04:57:58Z, **10 m 35 s**, head `0c2d5b4` = that fold commit, ONE run id, no
  CANCELLED sibling (GitHub's OWN Actions page; per-job closes need an `actions:read` scope the CLI
  lacks — said so). The era's OWN chain+tag run is measured POST-TAG in the fold (ADR 0011's ladder);
  the fold's OWN push starts the run the NEXT era measures.

## REJECTED alternatives (with their measures)

| rejected | why (measured the same day) |
| -------- | ------------------------- |
| leave the paragraph PUT, grow only the ladder row | the paragraph is part of the README's FIRST screen — a front "THE v0.16.0" beside a table top `v0.20.0` is a LIE about the shipped app (four releases stale; its frame census names TWO dead nameplates — `data-tab="item"`/`data-tab="live"` answer ZERO in `ui/index.html`); ADR 0034's word applies to DOCS: a HALF-true paragraph is a lie |
| rewrite the chain entries to the CURRENT frame | history MOVES: those numbers rode the windows that measured them (ADR 0011's rule), and "fixed forward" is not "erased"; measured: the fix's diff is ONE line at the HEAD, everything after the insertion point rides byte-for-byte (three assert-greps found the v0.15.0 fold sentence, the owed-row sentence and the v0.9.7 defect sentence INTACT) |
| front = v0.20.0 (the last FEATURE era) with v0.21.0 nowhere | the ladder's top row is v0.21.0 — a front FOUR-BEHIND-its-own-table is the defect class itself; and the measured pattern at `v0.9.1`/`v0.10.1`/`v0.11.1`/`v0.12.1` is that a patch front names ITS release |
| front = v0.20.0 + v0.21.0 as a chain entry BEHIND it | breaks the chain's DESCENDING order (v0.21.0 newer than v0.20.0 sitting after it) — the ladder and the chain then disagree about what is newest |
| grow the paragraph in the RECORD commit | ADR 0014's chain rule inverted: the FIX is the era's ONE logical change and lands as the fix commit; the record carries the WITNESS (the fix commit's diff: README ONE line, ZERO Rust/UI/CI); putting the app-fix in the record would make the record's diff TWO logical changes |
| also re-census the v0.9.x frame claims INLINE (edit the v0.9.7 entry) | moving history — same refusal as row 2; the front grows the CURRENT truth beside the historical entries instead |
| a new top-level README section ("Current shape") instead of growing the front | a SECOND place that claims the frame — two truths for ONE surface (ADR 0014's rule, the frame already rides the table + the paragraph); measured: the paragraph front is the README's live headline and the table is the ladder — a third shape would drift the moment an era grew one and forgot the other |
| name the four skipped eras in the front ONLY (no chain entries) | the chain is the paragraph's OWN enumeration — front + no entries leaves the paragraph still skipping four releases (the defect was "paragraph names them ZERO"); entries cost ONE line each and point at the records |

## Pointers

- **ADR 0011 RIDDEN (this era):** the ladder discipline — the fix lands where the defect was
  recorded FORWARD (v0.20.0 recorded, v0.21.0 fixes), measured numbers name their window, and
  the owed rows (#60/#61 at record time, the era's OWN run at the fold) ride with their heads.
- **ADR 0034 RIDDEN (this era, the word):** a HALF-true paragraph is a LIE — the fix grew the
  front AND the chain together, never the front alone.
- **ADR 0014 RIDDEN (this era):** ONE logical change per commit — the fix commit is the catch-up
  (README ONE line), the record commit is docs witnesses; and the paragraph points at the records
  (the era's ONE narrative for the frame, never a second source).
- **ADR 0035 RIDDEN (this era):** the PIN era's shipped facts quoted into the chain (the conditional
  nameplate, the `pin_recipe_` keys, the EMPTY pinned set on the user's file) are THAT era's measures
  — said so; this era moved ZERO code, so the app's truth stayed PUT and the pinned pair PROVED it
  28/28.
- **ADR 0029 / 0031 / 0034 (the frame truth the new front states):** windows, JOINED lists and the
  tab death are recorded where they shipped; the front names their CURRENT consequence.

**FOLDED at v0.21.0 (this era's OWN fold, post-tag on the PUSHED tree at `1b70829`):** the era's OWN
chain+tag run measured **`46534546156` SUCCESS — CI #62, 2026-11-30T23:12:54Z, 10 m 40 s**, head `1b70829`
= this record = the tag's target (remote `v0.21.0^{}` → `1b70829`, tag-obj `067665eb…` 972 B, payload NEVER
edited), ONE run id at that head, NO CANCELLED sibling (GitHub's OWN Actions page; per-job closes need an
`actions:read` scope the CLI token lacks — said so). The push started it; the fold waited until it CLOSED
before pushing (the observed ordering rule: a fresh push cancels a branch's in-flight run — never push while
one flies). Fresh post-tag witnesses on the PUSHED tree (local `rev-parse HEAD` == remote `refs/heads/main`,
the audits rode the pushed tree itself): README line 8 = 59 511 B md5 `31c7ed6e` front `**v0.21.0` beside a
ladder whose top row carries `v0.21.0` — **the front and its own table now AGREE, defect (2) CLOSED with its
AFTER witness on the pushed tree**; CI parse 57 step-lines + plant one PUT (ZERO ci.yml line moved by the
era OR the fold); UI grep PARSE-OK · 7 nameplates · `data-tab=` 15 · `pin-off` 5/6/2 · `show_tab` 2/7/2 PUT —
defect (1) re-confirmed honest; mirror (10031) **58 rc 0, ZERO NONZERO**, pin steps at 39 / 10 / 13 070 / 6
/ 6 B, tallies PUT **51 GETs / 17 recipe GETs ZERO ADDED** (census PUT 18/5/8/3/17 — the rebuilt driver's
WORD-before-PATH classifier split the `live-search tooltip` ask 9/2 in BOTH this era's mirror windows, recorded
AND corrected in prose, total PUT, said so); exit map (10032, DEAD 10033) at **67 doors `0`×41 · `2`×9 ·
`4`×17 — the SAME grown totals** (PIN 26 = `0`×16 · `2`×4 · `4`×6 with the block's two clearance doors riding
the tally — a driver caption printed 65/24, said so — over the base 41 PUT), through-rides BYTE-EQUAL at 4 394
/ 188 / 1 543 / 1 106 / 2 122 / 764 B (matched the pre-tag 10021 and the v0.20.0 fold's 9964 window; 10002
differed at 4 386 — bytes ride each window's OWN seed, no cross-window equality claimed, said so); pinned pair
(10041, DEAD 10042) vs a REBUILT worktree @ TAGGED `fd5e39f` (its OWN build green naming ZERO): **29/29 LOCAL
doors BYTE-IDENTICAL + PIN doors 4/4 (`pin list` 6 B md5 `2e208c00` · `pin add 132` 35 B md5 `699ba372` — both
binaries stamped the SAME second, the md5 equality rides that stamp, said so · `recipes --pinned` 1 249 B md5
`21f1a8d3` · `pin drop 132` 6 B) + 13/13 md5-equal** over fresh `cp` copies (user-copy `pin list` rc `0` 3 B
`[]` / `recipes --pinned` rc `4` 103 B / Cooking 103 B IDENTICAL on BOTH binaries — the pinned set is STILL EMPTY
today, the conditional tab shows NOTHING; PUT md5s `bbc17f2d` 4 293 B + `c1fe9d13` 21 090 B both sides); the
ORIGINAL UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`); clippy **0 errors / 843 advice PUT**
across the docs fold — the SET not moving IS the ZERO-Rust claim. **Remote tags 74 ls-remote lines · 37 tags ·
ZERO moved** (`v0.21.0^{}` → `1b70829` · `v0.20.0^{}` → `fd5e39f` · older anchors PUT). The fold's diff is docs
ONLY — FIVE files (CHANGELOG, README, DEVLOG, DEVELOPMENT, this ADR's OWN appendix). The tag stays PUT on
`1b70829`; the fold's OWN push starts the run the NEXT era measures (ADR 0011's ladder), never chased here —
and ADR 0036's own rule keeps the paragraph class CLOSED from this era FORWARD: the NEXT era's record grows the
Status front the same breath it grows the ladder table.

**RIDDEN AT v0.22.0 ([ADR 0037](./0037-the-craft-profit-door-reads-the-dbs-own-live-layer-ranks-by-profit-and-the-tab-is-born-complete.md)):** the rule this ADR locked kept ITSELF closed — the README Status front GREW in the
RECORD commit the same breath the ladder table grew (front `v0.21.0` demoted into the `Before it` chain, `v0.22.0` named, the
CRAFT-profit frame census grown EIGHT nameplates / NINE sections / 17 attrs re-measured by grep off the shipped tree in
the SAME commit that moved the DOM), and every older chain entry rode WORD-FOR-WORD (the v0.20.0 PIN era's entry and its
measured 28/28 pair numbers, its fold verdict — PUT: history never moves, numbers ride the window they rode).

**RIDDEN AT v0.23.0 ([ADR 0038](./0038-a-ranked-list-grows-its-own-look-by-riding-a-field-the-door-already-answers-the-skill-chip-is-beside-the-name-per-job-and-not-money.md)):** the rule kept itself closed the THIRD time: the record
commit grew the Status FRONT (front `v0.23.0` — a DISPLAY era still names the release the ladder carries) and
demoted the whole v0.22.0 front WORD-FOR-WORD into the `Before it` chain, ONE edit point at the head; the frame
census grew in the SAME commit that moved the DOM-adjacent painter (app.js 1 688 → 1 701, `skillchip` 4 → 6,
index.html PUT — the census numbers ride the window, not the guess).

**RIDDEN AT v0.24.0 ([ADR 0039](./0039-the-profit-table-honors-the-ah-5-percent-selling-cut-fee-is-integer-copper-floor-net-profit-is-listed-and-the-cut-kills-ride-a-named-counter.md)):** the rule kept itself closed the FOURTH time: the record
commit grew the Status FRONT (front `v0.24.0` — a math-change era still names the release its ladder row carries)
and demoted the whole v0.23.0 front WORD-FOR-WORD into the `Before it` chain, ONE edit point at the head; the
frame census rode honest (index.html 392→397 because the profit table GREW a column — the census numbers ride the
window, not the guess, and the profit header `profit (live, after cut)` says WHICH table the net numbers belong to).

**GROWN AT v0.29.0 ([ADR 0044](./0044-a-german-item-name-is-a-stamped-local-copy-the-ask-paces-by-construction-and-the-switch-translates-only-authored-words.md)):** the front names **v0.29.0** ONCE beside a ladder whose TOP row is `v0.29.0` (AGREE — this ADR’s front half alive the EIGHTH time), the front grew the SAME breath the ladder row did, and the VOICE law was measured WHERE it ships: **ZERO “user” words file-wide** (136 lines / 27 rows).
