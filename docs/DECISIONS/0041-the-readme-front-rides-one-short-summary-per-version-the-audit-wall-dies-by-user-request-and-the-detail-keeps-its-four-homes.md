# ADR 0041: the README front rides ONE short summary per version — the audit wall dies BY USER REQUEST and the detail keeps its four homes

**Era:** v0.26.0 (the user's eighteenth ask: "clean up the front of the github page … one short summary of change per each version number … a total of 24")

**Status:** ADOPTED — README.md ONLY: **231 877 B → 11 161 B** (md5 `d0d933ff`, 211 → 129 lines): the 76 440 B `Status:` chain paragraph (physical lines 8–91, 84 427 B measured including its "Before it:" history, md5 `52fd0e56` before) and the 41-row ladder table (its recent cells 10–14 KB each — v0.25.0 row 10 372 B, v0.24.0 14 613 B) became ONE compact front block + a **24-row table, one short summary per release** (longest row 280 B). ZERO code line, ZERO ci.yml line, ZERO schema line, ZERO new request — the era moves NOTHING that answers: `cargo build` rc `0` naming ZERO, the binary is the v0.25.0 binary byte-for-byte (its `USER_AGENT` still reads `wow-goldtool 0.25.0;` — a PATCH-class era LEAVES the banner PUT, v0.21.0's precedent: docs eras never move it).

## The decision

- **The front is what EVERY reader sees; audit detail belongs to its homes.** The chain paragraph
  and the fat ladder cells are presentation lies for a visitor: no reader skims 230 KB on the repo
  page. Each release keeps ONE short sentence on the front; every measurement, commit anchor and
  decision still rides WORD-FOR-WORD in its four homes — [CHANGELOG.md](../CHANGELOG.md), the dated
  narrative in docs/DEVLOG.md, the measurement ladder in docs/DEVELOPMENT.md, the ADRs in
  docs/DECISIONS — and the front POINTS there. The cleanup is PRESENTATION ONLY: git history, tags,
  payloads and the older CHANGELOG/DEVLOG sections are UNTOUCHED (the chain commit's diff is
  README.md ONLY, 45/127 — said so at the commit).
- **The user's "24" is the releases that CHANGED behavior:** the 24 majors `v0.2.0 … v0.25.0`.
  `v0.1.0` is the SCAFFOLD (named in prose, not a change — "repository scaffold, docs, licence, CI
  templates"), and the 16 PATCH releases (`v0.5.1`–`v0.5.3`, `v0.8.1`, `v0.9.1`–`v0.9.9`,
  `v0.10.1`, `v0.11.1`, `v0.12.1`) keep their names and their full records in the CHANGELOG.
  Said so honestly: 41 version tags exist; 24 rows is the ask's OWN number, read as majors-minus-
  scaffold — the census printed both lists before one line moved.
- **The front names the CURRENT release** (ADR 0036's front half KEPT: `Status: **v0.26.0` beside a
  table whose top row is `v0.25.0` — paragraph and table AGREE). **The "Before it:" chain half DIES
  BY REQUEST** — ADR 0036 keeps its other halves (the record still grows the ladder the same breath,
  and docs/DEVELOPMENT.md keeps the FULL chain word-for-word); the README chain is the file the
  user named, and their ask named its replacement. The ADR records which half died.
- **One row is the era's OWN CHANGELOG heading at pointer-level** — the measured claim survives
  (no number lost, no number invented); the row is ONE sentence, the detail lives behind it.
  The `done` state column stays (the roadmap's honest word).
- **v0.26.0 gets prose, NOT a 25th row** (ADR 0036's front names it; the table keeps the ask's 24).

## Measured (this era's own witnesses — fresh ports 10171 mirror / 10172 map with recipes-less B crawl 10173 / 10174 pair vs a REBUILT worktree @ TAGGED `9392fff` (the v0.25.0 record — its tag's OWN target; its build green naming ZERO); fresh processes/DBs; ZERO real-host; the user's file read read-ONLY via a COPY with EXPLICIT `WGT_DB` — the INVOCATION lesson kept CLEAN; filled at the record, the fold adds the post-tag pass)

- **The README surgery, measured both ways:** BEFORE 231 877 B / 211 lines / front paragraph 84 427 B (lines 8–91) / 41 ladder rows; AFTER 11 161 B / 129 lines / 24 distinct rows / longest 280 B; `v0.26.0` named ONCE in the front; `v0.2.0`…`v0.25.0` named once each in the table.
- **The audits LANDED (this record's own, ports 10171–10174):** mirror of the LANDED 61-step block **62 rc 0 ZERO NONZERO**, tallies PUT **51 GETs / 17 recipe GETs**, category census PUT 18/5/8/3/17; map **CRAFT FOURTEEN rc totals PUT `0`×9 · `2`×3 · `4`×2** word-for-word from the v0.25.0 era (fixture faces: `--all` rc `0` 240 B `ecdd7ec0` `matching 12` · `--all --icons` BYTE-EQUAL at 240 B · `--icons` 247 B `2900bbcf` · conflict rc `2` 112 B · bare rc `2` 101 B · `--bogus` rc `2` 49 B · join_tail `First Aid` 246 B `a80e9b60`) + **PIN FOUR rc `0`×4 PUT** + through-rides BYTE-EQUAL at 4 399 / 188 / 1 543 / 1 129 / 2 127 / 764 B; map crawls A 62 steps 51 GETs / **crawl B 59 steps 34 GETs = 51 − 17 exactly**; pinned pair on the user COPY vs the REBUILT frame @ TAGGED `9392fff`: **14/14 EQUAL, ZERO DELTas** — both binaries answer the SAME md5s (`Blacksmithing --limit 3` 1 627 B `51379894` BOTH, `--all --icons --limit 1` 4 167 B `290ebae5` BOTH, bare rc `2` 101 B BOTH, `Nope` rc `4` 104 B BOTH) — the docs era's ZERO-delta proof at the era's OWN door family (the driver's OWN caption still prints the v0.25.0-era note "craft DELTAS expected: the fee moved the ANSWER" — a driver LABEL artifact class said so, the TALLY answers 14/14 EQUAL); user ORIGINAL verified UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL since v0.20.0 — the user touched NOTHING).

## REJECTED alternatives (with their measures)

| rejected | why (measured the same day) |
| -------- | ------------------------- |
| deleting the history from the repo | the CHANGELOG/DEVLOG ARE the release narrative — 127 DELETED README lines lose NOTHING because every word of every older era already rides its own CHANGELOG section and DEVLOG section (census: older sections UNTOUCHED by the chain diff, README.md ONLY) |
| a 41-row short table (every tag incl. patches) | the ask named "a total of 24" — 25 majors + 16 patches = 41; majors-minus-scaffold = 24 EXACTLY; the patches keep their names in the CHANGELOG pointer line |
| keeping the chain paragraph, trimmed | any trimmed chain still overflows the page front AND duplicates the CHANGELOG; the user named ONE line per version — the chain dies, its facts live in its ADRs and records |
| trimming the CHANGELOG to match | the CHANGELOG is where measurements survive (ADR 0011's records) — shrinking it would be a lie of history; only the FRONT changed |
| moving tag payloads to carry the short summary | tags NEVER move and payloads are never edited (v0.25.0's own record says so); the front is a README line, not a tag |
| a new HISTORY.md file | the four homes EXIST and every doc pointer already names them — a fifth file would launder the frame's doc discipline |
| dropping the `done` column | the roadmap's state is the honest word the frame has ridden since v0.1.0 |
| giving v0.26.0 a 25th table row | ADR 0036's front half names the CURRENT release IN the paragraph — a row beside it would double-name the SAME release |
| rewriting the 24 summaries from memory | the rows ride the eras' OWN CHANGELOG headings (measured one-liners) — a rewrite from memory could drift from what each era claimed |

## Pointers

- **ADR 0036 GROWN (its README-chain half DIES BY REQUEST, said so):** front-names-CURRENT kept (the
  front block); ladder-grows-in-the-record kept FOR docs/DEVELOPMENT.md (its v0.26.0 line lands at
  this record word-for-word style); the "Before it:" chain of the README paragraph class is superseded
  by this ADR at the user's own ask — the historical measurements it carried survive in the CHANGELOG
  sections and ADRs it pointed at.
- **ADR 0011 RIDDEN:** the front states only claims its era measured; every row is a pointer sentence,
  never an invented fact.
- **ADR 0014 RIDDEN (chain rule):** the era's ONE logical change (the README front) is ONE commit;
  record/pointers land in the NEXT.
- **ADR 0037/0039/0040 UNMOVED:** the profit feature is the CURRENT truth the front block names —
  their doors, fee law and faces rode PUT through this docs era (the pair proves it).
- **ADR 0035 UNMOVED:** the pin machinery the CURRENT block mentions rode PUT.

## FOLDED appendix (post-tag on the PUSHED tree at `6b2ccab` — the era's OWN run MEASURED, and the v0.25.0 frame answers the SAME doors a SECOND time on FRESH ports)

**The era's OWN run, measured at fold time (ADR 0011's ladder):** `46689185527` **SUCCESS — CI #72**, 2026-12-01 **16:16:35Z**, **11 m 34 s**, head `6b2ccab` = the record = the tag's target — ONE run id watched INPROGRESS→CLOSED (no CANCELLED sibling); the annotated tag's payload NEVER edited (obj `731714919c…` 4 296 B, `^{}` → `6b2ccab` PUT); **the fold WAITED until the run CLOSED before pushing** (the ordering rule — never push while one flies); the fold's OWN push starts the run v0.27.0 measures.

**Post-tag witnesses on the PUSHED tree (FRESH ports 10181 mirror · 10182 map + recipes-less B crawl 10183 · 10184 pair vs the REBUILT worktree @ TAGGED `9392fff`; fresh processes/DBs; ZERO real-host; user file read read-ONLY via a COPY with EXPLICIT `WGT_DB` — the INVOCATION lesson kept CLEAN, ZERO slips):** the provisional Measured half of this ADR CLOSES EXACTLY as written — mirror **62 rc 0 ZERO NONZERO** with tallies PUT **51 GETs / 17 recipe GETs ZERO ADDED** and category census PUT 18/5/8/3/17; map **CRAFT FOURTEEN rc totals PUT `0`×9 · `2`×3 · `4`×2 WORD-FOR-WORD** from the v0.25.0 era (every face PUT: `--all` 240 B `ecdd7ec0` · `--all --icons` BYTE-EQUAL at 240 B · `--icons` 247 B `2900bbcf` · conflict rc `2` 112 B · bare rc `2` 101 B · `--bogus` rc `2` 49 B — the driver's OWN label prints the older family caption, driver-artifact class said so, the TALLY answers FOURTEEN) + **PIN FOUR rc `0`×4 PUT** + through-rides BYTE-EQUAL at 4 399 / 188 / 1 543 / 1 129 / 2 127 / 764 B (the IDENTITY and the rc totals are the claim, said so both ways); crawl B born WITHOUT the recipes stage **34 GETs = 51 − 17 exactly** (a docs era cannot move the access census — and the tally IS the proof, restated); pinned pair on the user COPY vs the TAGGED v0.25.0 frame: **14/14 EQUAL — ZERO DELTas**, the era's OWN door family re-rode IDENTICAL (BOTH binaries answer the SAME md5s — `Blacksmithing --limit 3` 1 627 B `51379894` BOTH, `--all --icons --limit 1` 4 167 B `290ebae5` BOTH, bare rc `2` 101 B BOTH, `Nope` rc `4` 104 B BOTH) — the docs era's ZERO-delta proof (v0.21.0's class) held at the NEWEST faces this time; user ORIGINAL UNCHANGED (44 023 808 B + mtime-ns `1 795 566 381 543 858 680`, IDENTICAL since v0.20.0). **Pushed-tree greps PUT:** README ON THE REMOTE 11 161 B / 129 lines md5 `d0d933ff` — front `**v0.26.0` ONCE beside a ladder whose top row is `v0.25.0` (paragraph and table AGREE — ADR 0036's front half alive), **24 rows / 24 DISTINCT versions / longest row 280 B** — the ask's target VERIFIED WHERE IT SHIPPED (the GitHub front IS this file on the remote); CI **61 step-lines + plant one** PUT (64 raw); UI PARSE-OK · 405/1 728/520 · 8 nameplates · 17 attrs PUT — DOM NEVER WITNESSED (the launch-audit rule); banner PUT `0.25.0`; clippy **0 errors / 882 PUT** across the era AND the fold — the SET not moving IS the ZERO-code claim (honest contrast: v0.25.0 MOVED it 870 → 882 with ~85 grown Rust lines); **remote tags 84 ls-remote lines · 42 tags · ZERO moved** (`v0.26.0^{}` → `6b2ccab` PUT on the record · `v0.25.0^{}` → `9392fff` · `v0.24.0^{}` → `57df232` · older anchors PUT — the fold push moved `main` ONLY). The fold's diff is **docs ONLY — FOUR files** (CHANGELOG · DEVLOG · DEVELOPMENT · this appendix): **README UNMOVED at the fold — said so: the CLEAN front keeps its shape; fold numbers belong to the RECORD docs, and a fold sentence back in the front would RE-FATTEN the very thing the ask cleaned — the ask's own rule visible FORWARD**. ZERO new code defects (the era moved ZERO code — the pair's ZERO DELTas IS the claim).

**GROWN AT v0.29.0 ([ADR 0044](./0044-a-german-item-name-is-a-stamped-local-copy-the-ask-paces-by-construction-and-the-switch-translates-only-authored-words.md)):** one short summary per version (the ladder row), the audit wall stays dead, and the detail keeps its FOUR homes (CHANGELOG / DEVLOG / DEVELOPMENT / DECISIONS). The era’s OWN cleanup half re-rides inside the app: identity word pairs were PRUNED from the vocabulary (a word whose “german half” IS english carries no pair), so the settings note counts the UN-authored labels as a NAMED gap instead of laundering them as translated words.
