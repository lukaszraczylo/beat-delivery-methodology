# BEAT council report

Date: 2026-12-20. Mode: decision, with a requirements flavour for the website. Seats: 7. Rounds: 2 (round 1 independent, round 2 cross-examination). Absent seats: 0.

Standing fact: BEAT is a registered trademark (BEAT®). The owner name, registration number, jurisdiction and class are unknown. No seat and no part of this report invents them. They are listed under Decisions for you.

Tags: `Chair:` marks a point the chair checked in the repo. `unverified` marks a claim no one checked against a primary source.

## 1. Verdict

BEAT is worth keeping and adopting, but not as written. No seat endorses the manifesto and site as they stand.

Seat count by final verdict: 3 "adopt or restore with changes" (async staff engineer, designer, maintainer). 4 "none, not as written" (sceptical manager, evidence reviewer, trademark counsel, novice).

The user's suspicion that "plenty of things and features have disappeared" is partly right. The interactive layer was lost: copy buttons, reading progress, the guided assessment with progress, and results bars. Content and data did not disappear: `manifesto.js` grew and `assessment.js` grew. Details are in the Deliverable, part B.

## 2. Panel

| Seat | Stake | Final verdict |
|---|---|---|
| Sceptical engineering manager (sync culture) | Must justify dropping meetings to the VP | none. Would sign for a one-page card plus a forecast line, Enabler deputy, tripwires and a 2-number trial |
| Async-first staff engineer (adopter) | Lives under it daily | adopt with changes |
| Novice maker | Fails the ramp | none. Needs a glossary and a day-one page first |
| Org-psychology and evidence reviewer | Cannot endorse unsourced numbers | none. Citation set not endorsed until MIT SMR and Rogelberg entries are fixed |
| Scrollytelling and data-viz designer | Site is generic or forgettable | restore selectively into the new framework, do not revert |
| Maintainer (README, data, docs in sync) | Drift and upkeep cost | README canonical, typed numbers in data, numeric checks, restore inventory |
| Trademark and adopter-naming counsel | Dilution, false certification claims | none. License section must be split and a trademark clause added. Not legal advice |

## 3. Impact

Not applicable. The mode is `decision`.

## 4. Agreed

Ranked by severity. Each item survived round 2.

1. **The scoring spec is wrong in the README.** README.md:698 says "Every question is worth 0 to 4 points" and README.md:836 says "Points per question: 0 to 4". `Chair:` every option in `public/src/data/assessment.js` is `value: 1` to `4` (`grep "value: 0"` is empty; `value: 1` appears 12 times). The real range is 12 to 48. A category ranges 3 to 12, so "low below 40%" (under 4.8 points) covers only 3 to 4 points. `docs/weak-points.md:549` repeats "0–4". The evidence reviewer withdrew its "0 to 11 band hole" claim in round 2. The defect is wording and the category range, not a missing band.
2. **A skipped question scores 0.** `Chair:` `public/src/views/AssessmentView.vue:19,33` use `answers[question.id] ?? 0`, and the old view used `|| 0` (`git show 9560c2c:public/src/views/AssessmentView.vue:50`). A partial total below 12 is possible. The new page shows an "unanswered" message at line 111. Whether it blocks results is unverified.
3. **The MIT Sloan entry is mis-sourced.** `references.js:43-48` and README.md:638,869 cite "MIT Sloan Management Review (2017) Meeting-Free Wednesdays". The evidence reviewer fetched the primary page. It is a 2022 article, "The Surprising Impact of Meeting-Free Days" (Laker, Pereira, Budhwar, Malik). The 73% productivity and 57% stress figures belong to the three-meeting-free-days scenario. One day gave 35% productivity. The fetch tool returned a summary, not verbatim text, so this stays `unverified` by the chair. Either correct the entry or drop the stat.
4. **The Rogelberg 71% of 182 managers figure is likely mis-attributed.** It appears to come from Perlow, Hadley and Eun (HBR). The reviewer saw only a reprint. The entry has no page locator (`references.js:51-57`). Re-source or drop it. `unverified`.
5. **DeskTime and Slack entries have no URL** (`references.js:39-40,61-64`, `url: ''`). They are vendor-published. Label them as such.
6. **No trademark clause and no adopter naming guidance.** `Chair:` README.md has no match for trademark, ®, compliant or certified. The License is "This manifesto is open for use and adaptation. Attribution appreciated." (README.md:852-856). The site footer says "BEAT® is a registered trademark. Use the name and the ® mark as the trademark owner permits." (`SiteFooter.vue:28`) and names no owner. The top assessment band is titled "BEAT-Ready Team" (`assessment.js`, band 43 to 48), which reads like a certification.
7. **The rules are scattered and several conflict.** Core numbers sit in about 10 sections and the Numbers appendix (README.md:745). The novice and staff engineer both report that a newcomer cannot run BEAT from one page. Seat-reported conflicts: the 2-hour weekly meeting cap (README.md:232) against the ceremony limits (README.md:240-243); "48 hrs" (README.md:828) against "two days" (README.md:390); no on-call adjustment to the WIP and NOW limits (README.md:57,404,424). These were not re-verified by the chair.
8. **There is no glossary in the working tree.** The novice searched views, data and components and found no glossary, tooltip or definition for WIP, Enabler, Connector or sacred block. WIP is expanded only in passing at `manifesto.js:118`.
9. **The Enabler is a single point of failure.** The role orders the stack, sets capacity, arbitrates and watches wellbeing (README.md:115,139,210,224,334-338). No deputy is named. Only the Connector role "may rotate" (README.md:150).
10. **Every limit that replaces a meeting is a BEAT default, not a research finding** (README.md:210,294,310; `manifesto.js:193-195`; `docs/weak-points.md` WP-05). The README is honest about this. The site does not yet show it. This honesty is the strongest design asset (see part C).
11. **Source-of-truth drift risk.** `scripts/check-consistency.mjs` checks ids and `check-citations.mjs` checks citations, but nothing compares numbers. The 0-to-4 error passed both checks. `docs/section-principle-map.md` is a committed table with hard-coded README line numbers. `docs/weak-points.md` repeats the same quotes several times (maintainer: lines 14, 191, 193, 549, 552). Only 13 README ids are mirrored, against about 60 headings.

## 5. Contested

**C1. Add controls (manager) against cut ceremony (staff engineer).**
- Manager round 1: no forecast, no succession, no pilot, no go/no-go gate (README.md:139-150,202,346,646-672).
- Staff engineer round 1: operable, but over-scattered. Wants less ceremony.
- Round 2, refined by both. Manager dropped the separate pilot document. He accepts a forecast line in the existing async update, a named Enabler deputy, tripwires reused from the existing warning signs (README.md:344), and a trial of one team over 3 beats with 2 numbers (goals met per beat, age of the oldest blocker). Staff engineer accepts the deputy line in full, accepts a confidence tag (firm, likely, at risk) on the existing commitments record, and accepts a half-page pilot on the website, not in the manifesto. He rejects a go/no-go gate: "a gate needs a body to run it and a meeting to decide."
- Held difference: gate versus self-check. The manager rewords his gate as "Before you start: a self-check", with no pass or fail, no badge and no issuer, built from README.md:660-665. Staff engineer did not re-answer the reworded form. Trial length is 3 beats (manager) against 2 beats (staff engineer).
- `Chair:` Treat as agreed in substance: deputy line, confidence tag, tripwires from existing signs, a site-side trial. Present the self-check as an unscored list. The beat count is a Decision for you.

**C2. How strict should the naming rule be (counsel, staff engineer, manager).**
- Counsel round 1: forbid "BEAT-certified" and "BEAT-compliant".
- Staff engineer round 2: a flat ban on "we run BEAT" is hostile and unenforceable. Allow "we use BEAT" and "based on BEAT". Treat "certified" and "compliant" as claims of an authority that does not exist.
- Counsel round 2: refined and aligned. Allow factual use and attribution ("We use practices from BEAT®. Self-assessed: 41 of 48"). Forbid certified, compliant, approved, and implied endorsement. A modified version takes a new name, or "based on BEAT®" with a link. The licence choice belongs to the owner.
- `Chair:` The seats converged. The only open piece is the licence and the owner details, which only the user can supply.

**C3. Which side fixes the scoring: README or data.**
- Maintainer round 2: change the README to "1 to 4" at README.md:698 and 836, add `perQuestionMin: 1`. Changing the data to 0 to 4 is a methodology change.
- No seat opposed. `Chair:` Recommended. It costs about 3 lines plus a data field. The category-range text and whole-point cuts still need writing.

**C4. Is dark mode lost.**
- Maintainer round 2: the toggle and `theme.js` are deleted, so the `.dark` tokens are dead code.
- Designer round 2: the toggle is rendered by `SiteHeader.vue`, and `docs/theme-contrast.md:9` records 32 of 32 measurements pass.
- `Chair:` Designer is right. `public/src/components/layout/SiteHeader.vue:4,24` imports and renders `ThemeToggle` from `@perfect-design/ui`, and `src/main.js:3` imports `useThemeStore` from the same package. Dark mode is replaced, not lost. Side finding: the site now depends on `@perfect-design/ui` (`package.json:15`, `^0.4.1`). Nobody on the council examined that package. See Decisions.

**C5. Generate site data from the README, or check it.**
- Maintainer round 2: a README-to-data generator is not realistic because the README numbers sit inside prose. Add typed numeric fields to the data, then extend `check-consistency.mjs` to compare them with the README "The Numbers" block and the assessment block. `constraints` are prose today (`manifesto.js:193-203`, `limit: '≤2 hours total'`).
- Designer needs charts to read typed numbers.
- No seat opposed. `Chair:` Recommended.

**C6. Pinned scroll steps against a static card.**
- Novice round 2: pinned stages suit a sequence read once, such as the onboarding ramp (`OnboardingView.vue:28-50`). They do not suit lookup rules such as the review rule (README.md:288) or the numbers. Order for the day-one page: glossary, then operating card, then pinned ramp.
- Designer proposed scroll stages for the numbers. Designer did not reply to this specific point, but proposed text alternatives for every chart.
- `Chair:` Use scrollytelling to teach the model once. Put the lookup reference on static cards that can be copied. This follows both seats.

## 6. Dissent

- Sceptical manager: "I would not bet delivery on BEAT as written, and I would not present the site to the VP yet." His round 2 minimum: a one-page card with a forecast line, Enabler deputy and tripwires, and a 3-beat trial with two numbers. The assessment, he adds, shows the numbers have not been read against the data by their authors.
- Evidence reviewer: the citation set stays unendorsed until the MIT SMR entry and the Rogelberg attribution are corrected.
- Trademark counsel: "Keep the README.md:852 License section split into a content licence and a trademark clause, and do not ship it as is." Counsel's wording is not legal advice.
- Novice: no layout choice helps until a glossary exists.

## 7. Decisions for you

1. **Trademark facts.** Supply [OWNER], [REGISTRATION NO], [JURISDICTION] and class. The council did not invent them. Whether the ® is lawful on the site depends on these, and counsel cannot check it.
2. **Content licence.** Choose one (counsel named CC BY 4.0 only as an example). Add a LICENSE file. The trademark clause must be separate.
3. **Certification intent.** Do you plan a certification scheme? If yes, counsel requires certification rules instead of a ban. If no, forbid "certified", "compliant" and "approved".
4. **Rename the "BEAT-Ready Team" band** (or keep it with the disclaimer beside it). Three seats want it renamed.
5. **Scoring fix.** README to "1 to 4" (recommended) or data to 0 to 4. Also decide whether results are blocked until all 12 questions are answered.
6. **MIT Sloan and Rogelberg stats.** Correct and re-source, or drop. The chair has not verified either primary text.
7. **Trial length.** 2 beats or 3 beats, and whether the trial lives on the site only.
8. **Self-check.** Include the unscored "Before you start" list built from README.md:660-665, yes or no.
9. **Canonical source.** Confirm README as canonical, with typed numbers in the data and numeric checks (recommended), against a generator.
10. **Dependency.** Confirm that depending on `@perfect-design/ui` for header, theme and design primitives is intended. It affects site maintenance and any restored components.
11. **Dead-code removal.** Several old components were removed. Confirm each "drop" in part B before anyone deletes more.

## 8. Deliverable

### A. Ranked methodology improvements

Each item lists the evidence and what it costs.

| Rank | Change | Add, change or cut | Evidence | Cost |
|---|---|---|---|---|
| 1 | Fix the scoring spec: "1 to 4" in README.md:698, :836 and `weak-points.md:549`. State per-question 1 to 4, category 3 to 12, overall 12 to 48. Make category cuts strict whole-point values. Add `perQuestionMin: 1`. Define the skipped-question rule. | Change | `assessment.js` option values; README.md:698,836; `AssessmentView.vue:19,33` | About 3 text lines, 1 data field, 1 view rule. Low |
| 2 | Re-source or drop the MIT Sloan stat (year 2022, Laker et al., 3 days gave 73% and 57%). Re-source or drop the Rogelberg 71% of 182. Label DeskTime and Slack as vendor-published. | Change | `references.js:39-64`; README.md:637-638,869; `manifesto.js:587-588` | Edits in 4 files. Needs a human check against primary texts |
| 3 | Add a Trademark and Naming section and split the License. Allowed: "we use BEAT®", "based on BEAT®", "self-assessed X of 48". Forbidden: "certified", "compliant", "approved", implied endorsement. A derivative takes a new name or "based on BEAT®" with a link. Keep [OWNER], [REG NO], [JURISDICTION] open. Reword README.md:612 as advice. | Add | README.md:612,852-856; `SiteFooter.vue:28` | One README section plus a LICENSE file. Needs the owner's decisions |
| 4 | Add a one-page Operating Card: every default number once, the check-in template, the board, the on-call rota. Put a glossary before it. | Add | README.md:57,222-234,745; novice and staff engineer findings | One page, a table that already exists in the Numbers appendix. Low |
| 5 | Add a named Enabler deputy line to the beat goals record, with a rule for absence or conflict of interest. | Add | README.md:115,139,210,224,150 | One line. Low |
| 6 | Add a confidence tag (firm, likely, at risk) to the commitments record and a "goal on track, at risk or off, and why" line in the existing async update. Do not add velocity or burndown forecasts. | Add | README.md:149,251,346,470 | One field. No new meeting |
| 7 | Resolve the rule conflicts: weekly meeting cap against ceremony limits (which is cut first); "48 hrs" against "two days"; an on-call adjustment to the WIP limit of 3 and NOW max 5; how a team with a regulator obligation adapts sizing. | Change | README.md:159-169,232-243,390,404,424,828 (seat-reported, not re-verified) | 4 small text fixes. Low |
| 8 | Add an unscored "Before you start" self-check from README.md:660-665 and a trial protocol (one team, 2 or 3 beats, two numbers, tripwires from README.md:344). Say that nobody certifies it. Put both on the site. | Add | README.md:344,612,646-672 | Content only. Low. Gate form is rejected |
| 9 | Add an `evidence` field (research, practice report, BEAT default) to `constraints` and `researchStats`, and show it on the site. Keep the "no validity evidence" caveat beside every score. | Add | `manifesto.js:193-203,583-588`; README.md:350,702 | Data field plus review of each row. Medium |
| 10 | Extend `check-consistency.mjs` to compare numbers (constraints, ceremonies, assessment min, max and cuts) between README and data. Generate `section-principle-map.md`. Collapse the duplicated quotes in `weak-points.md`. | Change | `scripts/check-consistency.mjs`; `docs/section-principle-map.md`; `docs/weak-points.md` | 1 to 2 days of script work. Prevents the next 0-to-4 error |

**Cut:** the go/no-go gate form (a gate needs a body and a meeting); velocity or burndown forecasts; the "BEAT-Ready Team" wording if the owner agrees; gradient and blur-blob decoration on the site; duplicated quote blocks in `weak-points.md`.

### B. Features and content lost in the redesign

Source: `git ls-tree -r 9560c2c public/src/components` (12 components) against the working tree (`ui/`: DefinitionOfDone, ListCard, ScrollStory, TableCard; `layout/`: PageHeader, PageSection, SiteFooter, SiteHeader). The seats read usage by `git grep` and diffs, not by rendering. Views dropped in size (assessment 411 to 171 lines, onboarding 174 to 54, home 259 to 186) but `manifesto.js` grew (397 to 774 lines) and `assessment.js` grew (350 to 368). Content, questions and recommendations survived. The loss is mainly interaction.

**Restore:**
- Copy buttons on templates: the daily check-in and "Copy All" for the definition of done, in the old `ReferenceView.vue` (CopyButton used 3 times there). Not present now.
- The guided assessment: one question at a time, progress bar, step dots, per-category result bars, "Retake Assessment" (old `AssessmentView.vue:12,195-200,341,404`). The new page is a flat form.
- Reading progress for long sections.
- Definitions on hover, or a glossary, for WIP, Enabler, Connector, sacred block, beat, kanban, S/M/L. A glossary did not exist in the old site either, so this is new content.
- The old assessment recommendations per level are retained in data. Keep them.

**Replaced, not lost:**
- Dark mode, via `@perfect-design/ui` (chair-verified).
- ScrollReveal by ScrollStory; Card, IconCard and Badge by ListCard and the design package; NavBar and Footer by SiteHeader and SiteFooter.
- The nine flat routes, kept as aliases (`docs/pre-redesign-routes.md`; maintainer read `router/index.js:12-65`).

**Drop on purpose:** blur blobs, indigo/purple/cyan gradients, gradient icons (old `HomeView.vue:37-52`).

**Uncertain:** Tooltip, CodeBlock, IconCard and ScrollReveal had no view usage at the baseline (maintainer `git grep`). Confirm before restoring. Nobody diffed the full text of Home, Practices and Onboarding views against the old ones.

Commit this table as a feature-inventory doc, with a status per row, before any further removals.

### C. Website requirements spec

Rule: every element reads from `manifesto.js`, `assessment.js` or `references.js`. No number is hard-coded in a component. No metric outside the manifesto is shown.

**Pages.** Keep the nine existing routes and their aliases. Add:
- Operating Card (static, printable, copy buttons).
- Glossary.
- Evidence (references, "BEAT default, not a research finding" labels, and the weak-points audit trail from `docs/weak-points.md`).
- Trademark and Naming (once the owner supplies facts).
- Start-here self-check and trial.

**Self-assessment suite.** Three tools, all from existing content.
1. The 12-question self-assessment (`assessment.js`).
   - Scoring: per question 1 to 4; category 3 to 12; overall 12 to 48. Category level uses strict whole-point cuts from the 40% and 70% rule. Overall bands 12-24, 25-36, 37-42, 43-48 (`assessment.js` `bandCuts`).
   - Flow: one question per screen, progress, back, step dots, skipped-question rule defined.
   - Result views:
     - Four category bars showing points of the maximum and the level label.
     - One overall marker on a 12 to 48 axis, with the four band segments.
     - A text table equivalent.
     - A shareable result by copy-text or print, with the fixed caveat (below).
     - Self-comparison over time kept on the device (localStorage), with a note saying so.
   - Never shown: percentiles, peer comparison, leaderboards, a certification mark or badge.
   - Fixed caveat beside every score, band and result: "Self-assessment. Not certification, audit or endorsement. BEAT® has no certifying body." (counsel wording, to be approved) and the existing line from `assessment.js:334`.
2. "Before you start" self-check from README.md:660-665 (fits poorly: regulated ceremony, client sync, junior-heavy teams, unprotected focus time). Yes or no questions, no score, ends in "talk to your sponsor first". Wording must not read as a pass or fail.
3. "Is BEAT working" check from the warning signs (README.md:344, 614-621; `manifesto.js:728`). Tripwire rule: two or more signs for two beats means return to the previous cadence until the next beat close (manager proposal, needs your approval).

**Scrollytelling sequences.** Use the ScrollStory shell (`ScrollStory.vue`). Pin stages only for sequences read once.
1. NOW, NEXT, LATER, ICEBOX funnel with the NOW cap of 5: a sixth item bounces out. Data: `manifesto.js:144-165`, `constraints` at `:193-203`.
2. A working day and week budget bar: 4-hour sacred block, 80% planned, 20% exploration, meetings at 2 hours per week maximum. Data: `manifesto.js:193-205`.
3. Ceremony timeline in proportional blocks: Beat Start 30 min, Beat Close 30 min, ad-hoc up to 25 min, brainstorm up to 1 hour. Data: `manifesto.js:167-191`. Show the budget against the 2-hour cap, which also exposes the rule conflict in improvement 7.
4. Three WIP lanes per maker.
5. Interruption cost: 25 minutes to resume against the 52-minute block, with each interruption cutting a block. Data: `researchStats`, `manifesto.js:583-591`. Use the corrected citations only.
6. Definition of Done as two tracks, code with 6 items and non-code with 3, ticking as you scroll. Data: `manifesto.js:341-355`.
7. The three-week onboarding ramp (existing, `OnboardingView.vue:28-50`), with the glossary before it.

**Evidence encoding.** One mark per datum: solid fill for cited research, ringed fill for practice report, hatched fill for BEAT default. Pattern, not colour alone. One legend per section. Citation key in a tooltip. This needs the `evidence` field (improvement 9). Designer's claim that this stays uncluttered is untested.

**Animation and accessibility.**
- Honour `prefers-reduced-motion` in ScrollStory by rendering all steps static. Today the only handling is `main.css:38`.
- Every stage gets a text or table alternative and an announced active step (the stage is `aria-hidden`).
- Keep the 32 of 32 contrast result for both themes (`docs/theme-contrast.md:9`). Re-run `check-a11y.mjs` and `check-contrast.mjs` after changes.
- Do not restore gradient blobs. The distinct identity is the evidence encoding, the data-bound stages and the "we show what is not proven" voice.

**Trademark on the site.** Use BEAT® in the header and hero as it is. Add the owner, registration number, jurisdiction and a contact once supplied. Use the same clause as the README. The result card carries the self-assessment caveat. No "certified" or "compliant" badge until a naming policy exists.

**Data prerequisites.** Typed numeric fields for `constraints` (value and unit), an `evidence` field, `perQuestionMin`, and extended consistency checks, so the visuals never parse prose.

## 9. Not examined

- Primary texts for MIT SMR (the reviewer read a fetch-tool summary), Perlow/Hadley/Eun (a reprint), and Rogelberg.
- The rendered site: contrast, motion quality, mobile pinning, and whether the old stepwise assessment was reached by users. No seat ran the site, `check-routes.mjs` or `check-a11y.mjs`.
- A full text diff of the old and new Home, Practices, Onboarding and manifesto views. The "features lost" list is from components, line counts and grep.
- The seat-reported rule conflicts in improvement 7 (meeting cap against ceremony limits, 48 hours against two days) were not re-verified by the chair.
- The `@perfect-design/ui` package: contents, licence, maintainer and version risk.
- Real-world BEAT outcome data. None exists in the repo, and the manager's change-my-mind condition is a before and after record from a team over at least 3 beats.
- Trademark law: the ® validity per jurisdiction and goods class, and any legal review of the counsel wording. This report is not legal advice.
- Whether the new assessment blocks results until all 12 questions are answered.
- Whether `docs/information-architecture.md` already specifies any of the sequences above (no seat read it in full).
