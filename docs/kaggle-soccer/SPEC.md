# Kaggle Soccer Feature Design Hackathon: high-level plan

Public plan for Adam's entry. This file is the plan only. Precise feature definitions, exact column names, and code stay in Adam's private repository `adamtpang/worldcupelo-elo`, in `kaggle-soccer/FEATURE-CATALOG.md`. That repository is private. This document does not link to it.

Facts below were checked on 29 Nov 2026 against the competition overview, the competition rules, the template notebook, and the host replies linked in Sources. Numbers and cutoffs marked as our choice are planning choices, not host rules. The sidebar team count is a snapshot.

## 1. Goal and eligibility

Win the Feature Design track by shipping a private notebook and a public writeup that judges can score highly on the published rubric. The track has no leaderboard and no prediction task. The sponsor is a private sports analytics team in the United Kingdom. The winner licence type in the competition-specific terms is a non-exclusive licence.

### What the host is running

- Prize pool: $10,000. Places: $4,000, $2,500, $1,500, $1,000, $1,000. The competition does not award Kaggle points or medals.
- Start: 10 Nov 2026. Final submission deadline: 17 Feb 2027, 11:59 PM UTC. Judging starts after the deadline. Winners are announced in the forum. A potential winner who does not reply within one week of the first Kaggle notification does not receive a prize.
- Top participants may be invited to a follow-up conversation with the host team.
- Field snapshot from the overview sidebar on 29 Nov 2026: 290 entrants, 50 participants, 50 teams, 51 submissions. The brief's "about 48 teams on 28 Nov 2026" matches that snapshot within a day. Treat both figures as dated snapshots.
- Maximum team size is five. Team mergers follow Kaggle's merger rules. Assumption: Adam competes solo unless he later forms one Kaggle team. Anyone with access to the private catalog is on that team, and nobody else is.

### What to build

Between 25 and 50 features. Each feature is one number per team per match: 2,000 rows, two rows for each of the 1,000 matches. A feature may cover the whole match or one phase of play. The host describes four kinds:

1. Opta only.
2. Wyscout only.
3. The same logic on both providers. At least 15 features must be this kind. Each one is two columns with the same stem, one prefixed `opta_` and one prefixed `wy_`, and it counts as one feature. The two values may differ. The logic is the same.
4. Both providers together: one value that needs both files for that match.

The published template run reports 1,000 matches in `index.csv` and 1,093 teams in `teams.csv`, with 1,000 Opta files and 1,000 Wyscout files found. `index.csv` lists each match, its two teams, and its two files. `teams.csv` links each provider team id to one competition team id. `features.csv` uses `match_id` and `team_id` from `index.csv`.

Allowed values are raw counts, totals, sums, distances, and durations. The host has also allowed, in forum replies: a sum of a provider field that is already in the file (including a provider model output), a filter that keeps events only while a score state holds if that score is rebuilt from goal events in the file, a sum of distance beyond a fixed constant, a duration measured between two events, sequence counts, and conversion of the 0 to 100 coordinates into metres with one fixed pitch size stated in the writeup.

Disallowed: percentages, ratios, per-X rates (per minute, per possession, and similar), normalized or scaled values, differences between two totals (including one team minus the other, and one provider minus the other), minimum or maximum as the feature value, and any model, clustering, or embedding trained for the entry. External data and internet downloads are disallowed. Obvious box-score repeats, small variations of one idea, highly correlated features, noisy features, and features that cannot be reproduced are not rewarded. The two columns of the same pair are expected to correlate, and the host says that correlation is fine.

### How to submit

The submission is one private notebook plus one writeup. Each team has one final submission. The notebook starts from the host template (Apache 2.0). Copy and edit it, keep the copy private, and rename it. Feature code goes in section 3. Section 5, the automatic check, stays unchanged. Save and run all on Kaggle so the notebook writes `features.csv` under the working directory and the last cell prints `RESULT: READY` and `All checks passed`. Share that notebook with `oguzozturk1` at Can view. Paste the notebook link into the writeup. Submit the writeup before the deadline. A writeup that is still a draft is not judged.

The notebook Submit button is not the submission. There is no leaderboard. The host judges the last notebook version saved before the deadline, and reads `features.csv` only from that saved output. Leave the notebook and `features.csv` off the writeup, off Kaggle datasets, off the forum, and off GitHub, including this repository. Running the notebook again must produce the same file. The notebook finds files through `index.csv` and does not hard-code match ids.

A submission is ineligible if the notebook is not shared with the host or the link is missing, if the notebook or `features.csv` is public before the winners are announced, if it was not run on Kaggle or does not finish, if `features.csv` is missing or fails the automatic check, if the features break the feature rules, if any data other than the competition data is used, if the work is copied fully or largely from another team, or if the writeup is still a draft.

Kaggle's foundational eligibility rules (account, age, and sanctions lists) also apply. Confirm those personally before relying on a prize. This plan does not assert that they are already satisfied.

### What stays out of this repository

This public repository holds the plan. It does not hold the catalog, the notebook, `features.csv`, competition files, or sample rows. World Cup Elo ratings, APIs, and pages on worldcupelo.com are external data for this competition and stay out of the notebook.

## 2. Winning strategy, by rubric weight

Judges score three criteria. Tie-breakers are novelty, practical usability, and clarity of explanation. The automatic check cannot test the feature-rule bans (the template says the judges do that). `RESULT: READY` is the entry ticket. The points below are how the work earns the rubric.

### Methodology and rigor, 40 percent

This is the largest share, so the private catalog is a definition sheet, not a pile of column ideas.

- Every shipped feature has a precise definition: the aggregate type, the phase filter in words, the fixed constants, the provider kind, and the assumptions (pitch size, sequence start and end, any fixed time window).
- Unit tests live in the private repo. Each shipped theme has a tiny hand-built event sequence and an expected raw total. A failing test blocks that theme from the ship set.
- The same sequence and phase rules run on both providers after the taxonomy and coordinate steps. Parity is a correlation per pair, used to find mapping bugs. Equal values are not the goal. The template prints a note when a pair is identical on every row, and that note means "check that each column used its own provider."
- The local rubric checker covers the bans the automatic check skips, plus the mechanical rules the check does enforce.
- Two full runs produce the same file hash. The template check already prints a SHA-256 of `features.csv`.

### Concept and relevance, 30 percent

The host wants features that add different information, with low correlation between them, and a clear reading. Obvious match-stat repeats score nothing useful.

- Work in phases so the set describes how a team plays in different moments, rather than five versions of "how many events happened."
- Draft about 40 candidate themes and ship about 30. The cut is the concept score: drop box-score echoes, near-duplicates, and anything the cluster report ties to another shipped theme.
- Aim for 18 to 20 same-logic pairs, above the minimum of 15, so provider rigor is visible without filling the file with twins of one idea.
- Each shipped theme has a one-sentence reading: what a high value means on the pitch. If that sentence fits a standard match-stat page, the theme is a cut candidate.

These counts are our targets. The rules allow any total from 25 to 50, with at least 15 pairs. Quality matters more than quantity, in the host's words.

### Execution and quality, 30 percent

- The notebook stays on the template path: setup, readers, feature functions, the full compute, then the unchanged check.
- The published template loop over all 1,000 matches, with one example feature, finished in about 220 seconds, and the saved version logged a runtime of 4 minutes 9 seconds (the version failed the check, which is the expected first run). Our choice: if a full loop exceeds 20 minutes, cut themes before the February commit. Twenty minutes is our budget, not a limit published on the pages fetched here.
- Names follow the template: lowercase letters, digits, and underscores, at most 60 characters, each name once. Pair stems match across providers. The template adds the `opta_` and `wy_` prefixes in the compute section.
- The writeup is submitted, specific, and free of attached files. The notebook link is pasted as text.

## 3. Phase-of-play framework

A phase is a filter on which events enter the aggregate. The value is still a count, total, sum, distance, or duration. The host allows whole-match features and phase features. The overview's illustrations already point at build-up, transition, pressure, set pieces, and territory. The five-phase split and the counts below are ours. Those illustrations are not our column list.

Our split, labeled as our choice and adjustable in the private catalog:

| Phase | What a feature in this phase measures | Candidates | Ship | Same-logic pairs |
| --- | --- | --- | --- | --- |
| Build-up | How the team constructs possession from its own half into more advanced areas | 8 | 6 | 4 |
| Transition | What the team does in the short window after possession changes hands | 8 | 6 | 4 |
| Pressing | How the team tries to recover the ball and disrupt the opponent's possession | 8 | 6 | 4 |
| Set pieces | Dead-ball events and the open-play actions attached to them | 8 | 6 | 3 |
| Territory | Where the team's events sit and how far play travels, as counts and distances | 8 | 6 | 4 |
| Total | | 40 | 30 | 19 |

Themes, not definitions:

- Build-up themes describe progression through a possession: early circulation, carrying the ball forward, and entries into advanced areas. They stay off raw pass totals.
- Transition themes describe the first actions after a change of possession, on both the team that won the ball and the team that lost it. The window length is one fixed constant, shared by both providers, recorded only in the private catalog.
- Pressing themes describe disruption and ball recovery: actions that break the opponent's possession, and recoveries that are followed by a possession change inside a fixed window. The host has allowed that pattern as a count.
- Set-piece themes describe corners, free kicks, throw-ins, and the actions that follow them, separated from open play. The value is still an aggregate of events, distances, or durations.
- Territory themes describe field location and distance covered by events, after both providers sit in one coordinate frame. They are counts and distances, not shares of possession.

Candidate themes that fail the ban scan never enter the 40. The ship step is a cut, not a rename.

## 4. Cross-provider mapping

The two providers record the same matches with different event names, codes, and fields. The host says the same logic can yield different numbers, and that trying to make the numbers equal is wasted time. Mapping makes the logic the same. It does not make the tables identical.

1. Event taxonomy. Build a private map from each provider's event names and codes onto one shared list of actions. The dataset has no data dictionary. The Data tab links to Wyscout's public glossary and to an unofficial open-source list of Opta event codes. Check a code on the files before relying on it. The template's Opta reader drops one record type by default and points at "Good to know" on the Data tab. Read that note and record, in the private catalog, whether the ship set uses the default reader.
2. Coordinates and direction. The template states that in both providers x runs from the team's own goal (0) to the opponent's goal (100), and that y runs the other way: the same spot is y in Opta and 100 minus y in Wyscout. The readers do not change coordinates. Our normalization applies one shared attacking direction and, if a distance is reported in metres, one fixed pitch length and width. Those two numbers are chosen in the private catalog and stated in the writeup. They are not chosen in this file. Assumption: still unset on 29 Nov 2026.
3. Team join. Use `teams.csv` through the template readers, which already attach the competition team id on both event tables. `features.csv` rows are the home team and the away team from `index.csv`. Club-name matching is out of scope.
4. One possession-sequence definition. What starts a sequence, what ends it, and which phase an event belongs to is written once and applied to both providers after the taxonomy and the coordinate step. The host has allowed maximal runs of controlled events, recoveries checked by a possession change inside a fixed number of seconds, and counts inside a fixed window after a trigger. Any such constant is fixed in advance, not fit from the data, and it lives in the private catalog.
5. Parity check. For each same-logic pair, correlate the two provider columns across the matches. A low correlation is a mapping review. A perfect match on every row is the template's warning to check that each column used its own file. The review edits the map or the sequence rule. It does not add a fudge factor to pull the columns together.

## 5. Validation and the session score

Long unscored stretches are the failure mode. Every 90-minute session ends by running one local loop on the private feature file and reading one number. The loop lives in the private repo. This section specifies its outputs.

The official check remains the authority for `RESULT: READY`. The local loop adds the semantic bans and the feedback Adam reads during the session.

### Outputs

1. Rubric report. Ten checks, one line each, pass or fail, with a short reason. The file-rubric component is 20 times the fraction of these ten that pass.
   - Row set: 2,000 rows, the home team and the away team of every match in `index.csv`, no repeated key, no extra key.
   - Feature count from 25 to 50, with a pair counted once.
   - At least 15 same-logic pairs. The report also prints our ship target of 18 to 20 beside that line.
   - No empty values.
   - Numbers only, and no infinities.
   - No column with a single distinct value.
   - Names: lowercase letters, digits, underscores, length 1 to 60, unique.
   - Pair columns share a stem and use the `opta_` and `wy_` prefixes.
   - Type whitelist: the private catalog tags every shipped feature as count, total, sum, distance, or duration.
   - Ban scan: percentages, ratios, per-X rates, normalized or scaled values, a difference of two totals, a minimum or a maximum used as the value, and any trained model. The scan reads the catalog text. Our choice, in addition: flag a numeric column that is exactly one other column divided by another.
2. Correlation pack. A matrix summary across shipped features, plus a cluster report. Pearson correlation. Our choice of cutoff: flag pairs with absolute correlation above 0.7. The host asks for low correlation and does not publish a cutoff. Exclude the two columns of the same pair from this test. The cluster report is a table: cluster id, member themes, maximum absolute correlation inside the cluster, and which theme to keep.
3. Parity table. One row per same-logic pair: correlation, number of rows used, and a review flag. Our choice: flag a pair below 0.4. The flag means "open the mapping," not "force the columns together."
4. Sanity sheet. A few matches from `index.csv` where the public story of the match makes a direction obvious (a team that spent the match camped in the opponent's half should sit above its opponent on a territory theme). Match identities stay on the private sheet. This file names none. Columns: phase theme, expected direction, observed direction, pass or fail. If the direction is not obvious after reading the match, drop that row. The submitted notebook does not hard-code match ids. Selection for the sheet happens outside the notebook, by reading `index.csv`.
5. Session score file. The 0 to 100 score, the component breakdown, and the delta against the previous session.

### Session score (our weighting)

| Component | Points | Rule |
| --- | --- | --- |
| Loop harness | 10 | 2 when the rubric report runs, 2 when the correlation pack runs, 2 when the parity table runs, 2 when the sanity sheet exists (it may be empty), 2 when the score file records a delta |
| Mapping checklist | 10 | 2 each for: taxonomy drafted, coordinate rule written, team join confirmed, one sequence definition written, parity flag rule recorded |
| Catalog ban scan | 10 | 10 times (candidate themes that pass the ban scan) / 40, capped at 10 |
| File rubric | 20 | 20 times the fraction of the ten rubric checks that pass. A missing file scores 0 |
| Coverage | 10 | 10 times min(shipped features that pass the whitelist, 30) / 30. Scores 0 if any shipped feature fails the ban scan |
| Correlation | 15 | 0 until at least 25 shipped features, the rules minimum. Then 15 times the share of cross-feature pairs under the 0.7 cutoff |
| Parity | 15 | 0 until at least five pairs. Then 15 times the mean of per-pair correlations, each clipped to 0 through 1 |
| Sanity | 5 | 0 until the sheet has at least three matches. Then 5 times the pass rate |
| Writeup | 5 | 0 with no draft, 3 with a complete private draft, 5 when the Kaggle writeup is submitted and is not a draft |

The session is done when the score, after that session's pruning, is at or above the target in section 7. Adding a correlated theme can drop the number. Pruning is part of the session, not a later chore.

A perfect 100 is the wrong target. Full parity points need an average correlation of 1, and the host says the providers will disagree. The planned submit floor is 91. One sketch that lands there, labeled as our sketch: harness 10, mapping 10, catalog 10, file rubric 20, coverage 10, correlation 12 (about 80 percent of cross-feature pairs under 0.7), parity 9 (mean correlation about 0.6), sanity 5, writeup 5. The session targets in section 7 are floors under a slower version of that sketch, so a messy correlation matrix has to be pruned before the session ends. They are not a forecast of the judges' marks.

## 6. Writeup outline

On 29 Nov 2026 the Writeups tab showed a New Writeup button and, without joining, no section outline. The overview says to use the writeup template and to explain what each feature measures and why it matters, how it is defined and computed, which provider or providers were used, how to read it, and its limits. The template notebook repeats that instruction and says to paste the notebook link and to attach neither the notebook nor `features.csv`.

The outline below is our structure for that required content. On the first writeup session, open the in-competition template while joined and follow it if its headings differ.

1. Motivation. Why these five phases, and how raw aggregates can still separate teams when ratios are disallowed. State the low-correlation goal in a sentence.
2. Data and mapping. The 1,000 matches, the two providers, `index.csv`, `teams.csv`, the taxonomy, the coordinate frame, the y-axis flip, the fixed pitch size, and the single sequence definition. No competition rows.
3. Definitions by phase. One short block per shipped feature: what it measures, the aggregate type, the phase filter in words, the provider kind, how to read a high or low value, and the limit of the measure. This block is public because the writeup is public and the host requires it. It is written only in the Kaggle writeup, after a same-day read of rule 7 and the latest host posts. It is not copied into this repository, and it is not a public notebook. Rule 7, as fetched, forbids publishing the notebook and `features.csv`. It does not forbid explaining features in the writeup. If a later host post narrows the writeup, follow that post.
4. Validation. The rubric-report result, the cluster table after the cut, the parity summary with an explicit statement that values were not forced equal, the sanity pass rate without naming a story the sheet could not support, and the automatic-check line `RESULT: READY`.
5. Limitations. Provider disagreement, the missing data dictionary, phase filters that are ours rather than a provider label, fixed constants another analyst might set differently, and themes the sanity sheet could not support.

The notebook link sits in the writeup as text. The writeup is submitted on the date in section 7, not left as a draft.

## 7. Session timeline

Assumption: income comes first, so the plan is about three 90-minute sessions a week, on Sunday, Tuesday, and Thursday, starting Sunday 29 Nov 2026. Thursday 24 Dec 2026 and Thursday 31 Dec 2026 are skipped (holiday assumption). A missed session slides to the next slot. The 10 Feb submit date does not slide. If two sessions are missed in a row, drop the newest candidate themes before dropping a validation session.

The score column is the session-score target from section 5, after pruning. It is not a predicted judge score.

| Session | Date | Goal | Score target |
| --- | --- | --- | --- |
| 1 | Sun 29 Nov 2026 | Read the overview, rules, and template. Private copy of the template. Confirm the copy is private. Rubric report runs and prints its ten checks. Score file records a baseline. Read host thread 758551 in full, including replies that were collapsed on the public fetch. Open the two host posts named in Sources. | 4 |
| 2 | Tue 1 Dec 2026 | Correlation pack runs, including an empty or tiny cluster report. | 6 |
| 3 | Thu 3 Dec 2026 | Parity table runs. Sanity sheet file exists. Score file records a delta. Harness is complete. | 10 |
| 4 | Sun 6 Dec 2026 | Confirm the team join through the template readers. Record it on the mapping checklist. | 12 |
| 5 | Tue 8 Dec 2026 | Write the coordinate rule, including the y-axis flip. Choose the fixed pitch size in the private catalog only. | 14 |
| 6 | Thu 10 Dec 2026 | First-pass event taxonomy for both providers, checked against the files and the Data tab links. | 16 |
| 7 | Sun 13 Dec 2026 | One possession-sequence definition, shared by both providers. | 18 |
| 8 | Tue 15 Dec 2026 | Record the parity flag rule (correlation below 0.4, our choice). Mapping checklist is complete. | 20 |
| 9 | Thu 17 Dec 2026 | Eight build-up candidate themes pass the ban scan. No column names leave the private catalog. | 22 |
| 10 | Sun 20 Dec 2026 | Ship the build-up slice on a 2,000-row file. Row set, types, names, and empty-value checks pass. Feature-count and pair-count checks may still fail. | 38 |
| 11 | Tue 22 Dec 2026 | Build-up pairs in place (about four). Prune any pair of themes over the 0.7 cutoff. The correlation component stays at 0 until 25 features are shipped, and the table is still read. | 40 |
| 12 | Sun 27 Dec 2026 | Eight transition candidates pass the ban scan. Ship the first transition slice. | 44 |
| 13 | Tue 29 Dec 2026 | Transition pairs. The parity component turns on once five pairs exist. Prune. | 50 |
| 14 | Sun 3 Jan 2027 | Eight pressing candidates pass the ban scan. Ship the first pressing slice. | 54 |
| 15 | Tue 5 Jan 2027 | Pressing pairs. Prune. | 56 |
| 16 | Thu 7 Jan 2027 | Eight set-piece candidates pass the ban scan. Ship the first set-piece slice. | 60 |
| 17 | Sun 10 Jan 2027 | Set-piece pairs. The pair-count check (at least 15) passes. | 64 |
| 18 | Tue 12 Jan 2027 | Eight territory candidates pass the ban scan. Ship the first territory slice. Feature-count check passes. Correlation component turns on. | 70 |
| 19 | Thu 14 Jan 2027 | Territory pairs. Candidate pool is about 40, all clean on the ban scan. | 72 |
| 20 | Sun 17 Jan 2027 | Cut to about 30 shipped themes. Drop box-score echoes and cluster duplicates. | 76 |
| 21 | Tue 19 Jan 2027 | Same-logic pairs land in the 18 to 20 band. File rubric is all ten checks green. Constant columns are cut in this session. | 78 |
| 22 | Thu 21 Jan 2027 | Full 1,000-match run, twice. Hashes match. If the loop exceeds the 20-minute budget, cut themes in this session. | 78 |
| 23 | Sun 24 Jan 2027 | Parity review. Fix mapping bugs. Leave provider disagreement in place. | 80 |
| 24 | Tue 26 Jan 2027 | Fill the sanity sheet with at least three matches whose direction is obvious. Names stay private. Sanity component turns on. | 82 |
| 25 | Thu 28 Jan 2027 | Fix or cut every sanity failure. | 84 |
| 26 | Sun 31 Jan 2027 | Second correlation pass on the ship set. Empty the clusters or cut down to one theme per cluster. | 86 |
| 27 | Tue 2 Feb 2027 | Complete private writeup draft, following section 6 or the host template if it differs. Writeup component moves to 3. | 89 |
| 28 | Thu 4 Feb 2027 | Edit the draft for precise definitions, provider kind, and limits. Re-read rule 7 the same day. Hold the score. | 89 |
| 29 | Sun 7 Feb 2027 | Kaggle Save and Run All on the private notebook. Last cell prints `RESULT: READY` and `All checks passed`. | 89 |
| 30 | Tue 9 Feb 2027 | Share only with `oguzozturk1` at Can view. Paste the link into the writeup. Attach no file. | 89 |
| 31 | Wed 10 Feb 2027 | Submit the writeup so it is not a draft. This is the planned final submission, one week before the deadline. Writeup component moves to 5. | 91 |
| 32 | Thu 11 Feb 2027 | Slack. Open the host forum. Change the notebook only if a host post changed a rule or the check is not READY. | 91 |
| 33 | Sun 14 Feb 2027 | Slack. Re-read the rules and thread 758551. Patch only for a real rule change. | 91 |
| 34 | Tue 16 Feb 2027 | Slack. One private rerun only if something changed since session 31. The deadline the next evening stays empty. | 91 |

Deadline: Wednesday 17 Feb 2027, 11:59 PM UTC. No planned build that day. The last saved notebook before that instant is the one judged. Confirm on 10 Feb, from the writeup screen, whether a submitted writeup can still be edited. If it can, sessions 32 to 34 may edit prose. If it cannot, session 31 is the last writeup edit.

## 8. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| This public repo, or a GitHub commit, picks up a definition, a column name, the notebook, or `features.csv`. Rule 7 makes a public notebook or csv ineligible, and it forbids posting either file on GitHub. | This file stays thematic. The catalog and the notebook stay in the private repo. Competition files and sample rows stay out of git. |
| Kaggle foundational rule 6.b permits public sharing of competition code on the Kaggle forum, and the foundational rules say they control if they conflict with competition-specific rules. Competition rule 7 forbids a public notebook. | Publish no code. Ask the host in the forum before any public share. Until the host answers, follow rule 7. |
| Foundational rule 5.d forbids private sharing of code outside the team. | Solo assumption. Grant the private repo only to people who are on the Kaggle team. |
| Worldcupelo ratings or another outside source leak into the notebook. That is external data, and it makes the entry ineligible. | The notebook reads only the competition input. It does not call this site, and it does not import this repository. |
| Time spent forcing Opta and Wyscout columns to match. The host says the values may differ. | The parity flag opens a mapping review. Identical columns are a warning, not a win. |
| The ship set collapses into box-score counts or one correlated cluster. Those are not rewarded. | Draft 40, ship 30, and let the 0.7 cluster report force the cut in sessions 20 and 26. |
| The automatic check passes while a ratio or a difference is still in the file. The template says the check cannot test those rules. | The local ban scan is part of every session. Judges still read the writeup, so the definition blocks state the aggregate type in words. |
| A sanity check hard-codes match ids into the notebook. The rules forbid hard-coded match ids. | The sheet lives outside the notebook. The notebook discovers files only through `index.csv`. |
| The writeup is still a draft at the deadline, or the notebook Submit button is treated as the entry. | Session 31 submits the writeup. The FAQ says the notebook button is not judged. |
| The full loop gets slow and the February commit fails. | Session 22 is the timed full run, against our 20-minute budget, with a week of slack after the planned submit and a hard deadline a week after that. |
| A wrong event code, or the record type the default Opta reader drops, shifts every count. There is no data dictionary in the dataset. | Session 6 checks codes on the files and reads "Good to know" on the Data tab. The private catalog records the reader decision. |
| Income or the holidays delete a week of sessions, and the only feedback arrives in February. | Three sessions a week, a score every session, and submit on 10 Feb. Missed sessions slide. The deadline evening is empty on purpose. |
| Definitions in the public writeup get pasted back into this repo, or the host later narrows what a writeup may contain. | Definitions are typed into the Kaggle writeup only, after a same-day rules read. They are never committed here. |
| Thread 758551 had further replies collapsed on the 29 Nov 2026 fetch, so some host rulings may be missing from section 1. | Session 1 reads the thread while signed in. The ban scan gains any extra ban before candidate themes are drafted. |
| The non-exclusive winner licence lets the sponsor use the submission. | Assumption: entering accepts that term. This plan is not legal advice. Read the licence line in the competition-specific terms before submitting. |
| The team count on the sidebar changes, and a plan that assumed a small field is stale. | The 50-team figure is a 29 Nov 2026 snapshot. The work does not depend on the size of the field. |

## Sources

Checked 29 Nov 2026.

- Overview, including prizes, timeline, feature rules, evaluation, and the participation sidebar: https://www.kaggle.com/competitions/soccer-feature-design-hackathon/overview
- Competition-specific rules, including privacy, eligibility, and data limits: https://www.kaggle.com/competitions/soccer-feature-design-hackathon/rules
- Template notebook (sections, automatic check, coordinate note, published run counts, Apache 2.0): https://www.kaggle.com/code/oguzozturk1/soccer-feature-design-template
- Writeups tab, which did not show a section outline without joining: https://www.kaggle.com/competitions/soccer-feature-design-hackathon/writeups
- Host reply on feature count, differences, min/max, metres conversion, fixed thresholds, and durations between events: https://www.kaggle.com/competitions/soccer-feature-design-hackathon/discussion/758551
- Host reply on provider fields and score-state filters: https://www.kaggle.com/competitions/soccer-feature-design-hackathon/discussion/761657
- Host reply on counting pairs versus columns, and on sequence features: https://www.kaggle.com/competitions/soccer-feature-design-hackathon/discussion/762220

The discussion index also lists two host posts that were not opened as full threads on this fetch: "Reminder: keep your notebook private" and "Before you submit: a short checklist." Session 1 opens both. Their titles match rules already cited above. Any extra instruction in them updates the private catalog, not this file, unless it changes a fact stated here.
