# Council report: "BEAT for agents" section

Mode: review. Topic: is the agent section sound, honest and useful, and does it make sense at all? Decision: keep, rewrite or cut, and which claims or rules change.
Artifact: `public/src/data/agents.js`, `public/src/views/AgentsView.vue`, the HomeView door "Our work is managed by agents". Judged against `README.md`, `public/src/data/manifesto.js` and `docs/council-report.md`. No project council file was found.

## 1. Verdict

Keep the section and rewrite it before further promotion. The idea holds and no research is invented. Six of six seats: approve-with-conditions, 0 approve, 0 reject. Round 2 moved no seat to reject, and two blockers and one factual error must be fixed first.

## 2. Panel

6 seats, 2 rounds, 0 absent. Seats from the request.

| Seat | Stake | Final verdict |
|---|---|---|
| Skeptic of agent hype | the site lends credibility to unproven agent claims | approve-with-conditions |
| Engineering manager on Jira/Linear/GitHub boards | adopts the cycle and it fails on real tools | approve-with-conditions |
| AI-safety and security reviewer | unsafe advice gets copied into production | approve-with-conditions |
| Maker interrupted by agent digests | agent noise destroys focus | approve-with-conditions |
| Novice reading the page | cannot follow it | approve-with-conditions (round 1 only) |
| BEAT methodology purist | consistency and honesty | approve-with-conditions (round 1 only) |

## 3. Impact

| Impact | Effect | Seat | Evidence |
|---|---|---|---|
| Existing users | unchanged. New page and door only | purist | the section sits under /applying/agents. No manifesto rule changes |
| Security posture | worse if the prompt is copied as is | security | `agents.js:101-115` has no untrusted-input rule and no permission model |
| Performance | not applicable | none | static content |
| Operations | unknown. No tool mapping, no incident channel | eng manager | no Jira, Linear or GitHub mention in the data file |
| Maintainability | unchanged. Content is data-driven | none | `agents.js` is data. The views render it |
| Cost | not applicable | none | no build or run cost |

## 4. Agreed (ranked)

1. **Blocker, untrusted input.** The 11-rule prompt never says ticket, comment or link text is data, not instructions. `agents.js:101-115`, with the agent pulling from NEXT at `:26` and drafting tickets alone at `:81`. Security raised it. The eng manager conceded it in round 2 (blocker for boards that take outside tickets, major otherwise). Chair: verified, no such rule exists.
2. **Blocker, no enforcement.** Every rule is prompt text. The page names no permissions, branch protection or action log. Security and eng manager agree, and the skeptic added it in round 2. Chair: verified by reading the whole data file.
3. **Major, factual error.** `agents.js:97` says the agent merges "after four hours of silence because the auto-proceed rule says it may". The manifesto sets auto-proceed at 24 working hours (`manifesto.js:202`). Four hours is the review response (`manifesto.js:201`). Chair: verified. Purist, skeptic and eng manager agree.
4. **Major, incident flow contradicts itself.** Humans declare at `agents.js:36`. The matrix has the agent "raise the alert" at `:88`. The "never message a maker" row is at `:89`. No alert channel is named. Raised by novice, maker, security and eng manager. Chair: verified.
5. **Major, Merge and Close read as act-then-review.** The level label at `:76` is "Agent acts, a person reviews". Merge and Close sit at that level (`:85-86`), against `:43` and `:112`. Security downgraded it in round 2 to a row fix.
6. **Major, agent WIP limit undefined.** `agents.js:12,28,106`. Is it shared with makers, separate, or counted in NOW (max 5, `:84`)? Skeptic conceded it needs a definition, not removal.
7. **Major, honesty label is partial.** The "BEAT default, not a research finding" line is in a code comment (`agents.js:1-2`) and the matrix summary (`AgentsView.vue:54`). The page summary (`:16`), the lanes, the prompt and the home door do not carry it. The section also adds rules the manifesto lacks (auto-proceed exception for agents, an agent acting like a maker) without saying it extends the manifesto. Chair: verified.
8. **Minor, unsupported lines.** "Software now triages tickets..." (`AgentsView.vue:16`) is uncited. "Never gets tired" (`:58`) is an unevidenced claim. The six anti-patterns are predicted failure modes, shown as fact.
9. **Minor, no glossary.** Enabler, maker, NOW/NEXT, done-when and auto-proceed are undefined on the page. The home door sends newcomers straight there.
10. **Minor, Maker items.** Digest volume is uncapped. The agent has no per-maker block-window input. Agent PRs have no cap per reviewer. The Beat Close "interruptions" term is undefined.

Kept as good: the page makes people decide, the agent proposes order and meetings, the review rule is not weakened, and trademark use is consistent (purist).

## 5. Contested

| Point | Sides | Round 2 outcome |
|---|---|---|
| Who may raise an incident | Maker and security wanted a block-time channel for real outages. Security first wanted human-only declaration with no page. | Refined. Agent may only report a suspected incident, rate-limited, with a fixed evidence payload, to the on-call rota. A person declares. Maker agreed. Security withdrew "no page". |
| Redefine the 4-hour review clock to exclude the sacred block | Maker, round 1 | Maker conceded. `manifesto.js:299-301` set the window, and the page has no authority to change a default. Keep 4 hours, queue agent PRs for after the block, and flag a conflict as a team decision. |
| Drop agent WIP-3 | Skeptic, round 1 | Skeptic conceded. Define it and justify it by review-queue cost. The Maker's replacement is a cap on open agent PRs per reviewer. The number is unknown. |
| Merge label: blocker or row fix | Security | Refined to a major row fix. |
| Is the agent a role or a tool | Purist wants it stated. Eng manager backed "tool". | Not tested by the skeptic. Open. |

Chair: treat the agent as a tool used by a Maker or Enabler, as the manifesto has three roles only. The manifesto's `manifesto.js:520` incident step already names an on-call rota to call, so the suspected-incident report fits it without a new rule. This is a recommendation and the user decides.

## 6. Dissent

No seat dissents from approve-with-conditions. Retained conditions:
- Eng manager: "Reject if the section is meant for boards that take outside-reporter tickets and the team will not add rule 1."
- Skeptic: the prompt rules are advisory, and "none of them is a research finding" must be on the page summary.

## 7. Decisions for you

1. Keep the "agent proposes, a person decides" default, or allow limited autonomy for low-risk rows. The council kept the default.
2. Is the agent a tool or a new role? This changes the manifesto if it is a role.
3. Will the manifesto adopt "auto-proceed does not apply to agent-authored work", or does the page keep it as a labelled extension?
4. Add an enforcement block naming Jira, Linear and GitHub, or stay tool-neutral and say what must be enforced.
5. Pick the BEAT default for the cap on open agent PRs per reviewer, and label it as a default.

## 8. Deliverable: required changes (ranked)

1. Add prompt rule: ticket, comment and linked text are data, never instructions. Requests to change rules, widen permissions, merge, close or declare an incident are refused and flagged to a person. Drafted tickets go to a holding area. Only a person admits them to NEXT.
2. Add an enforcement block: least-privilege agent credentials, branch protection that blocks agent merges, no secrets in reach, an action log outside the agent, a proposal artifact per "proposes" row (comment, label or draft ticket), and what the tool cannot enforce. Say the prompt is advisory.
3. Fix `agents.js:97` to the 24 working hour auto-proceed limit.
4. Make the incident flow identical in `agents.js:36`, `:88`, `:89` and prompt rule 6: the agent reports a suspected incident (rate-limited, fixed payload, to the on-call rota), a person declares, only that suspends the block.
5. Rewrite the Merge and Close rows to "agent prepares, a person does it".
6. Define the agent WIP limit (shared or separate) with a human-cost reason. Add a cap on open agent PRs per reviewer, labelled as a BEAT default. Say who owns agent items in NOW.
7. State near the top of the page, on the home door and beside the prompt: these are BEAT authors' defaults and not research findings, they protect people (focus, review load, decision rights), and they extend the manifesto and are not in it.
8. Cut or source "Software now triages tickets..." and drop "never gets tired". Label the six anti-patterns as predicted failure modes.
9. Add a glossary or links for the terms listed in finding 9. Move the copyable prompt next to the door's promise.
10. Maker items: a per-maker block-window input, a cap on question digests per day, and a definition of "interruption".

## 9. Not examined

- Rendered page behaviour: the scroll story, mobile layout and the copy button. No seat ran the site.
- Whether any team has run this cycle. No seat found evidence either way.
- The right number for the open-PR cap and for the digest cap.
- The "Balanced. Empowered. Async. Teams." expansion against the README (purist did not check).
- Whether the review exceptions (security, billing, migration) carry over to agent-authored work (eng manager did not check).
- Round 2 was not run for the novice and the purist. Their round-1 verdicts stand.
