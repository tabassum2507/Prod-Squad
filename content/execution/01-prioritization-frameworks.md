---
title: "Prioritization frameworks (RICE, MoSCoW, Kano) and when to use them"
track: execution
order: 1
level: All
tags: [prioritization, rice, moscow, kano, roadmap, tradeoffs]
readTime: 6
summary: Three popular frameworks, what each is good for, and how to use them without hiding behind a spreadsheet.
---

Every PM has more ideas than capacity. Prioritisation frameworks give structure to hard choices, but they are tools for thinking and communicating, not machines that make decisions for you.

## Why interviewers ask this

"You have ten features and capacity for three. How do you prioritise?" is a staple execution question. Interviewers want to see that you anchor decisions in goals, use a sensible method, make tradeoffs explicit, and can defend your choices to stakeholders. Name-dropping RICE without judgement is a red flag.

## The framework

### Step 0: Anchor on the goal
Prioritisation is meaningless without a goal. "Increase activation this quarter" ranks ideas very differently from "reduce churn among enterprise accounts".

### RICE: for ranking a long list of ideas
**Score = (Reach × Impact × Confidence) ÷ Effort**
- **Reach:** how many users affected per period (e.g. 5,000 users/quarter).
- **Impact:** how much it moves the goal per user (3 = massive, 2 = high, 1 = medium, 0.5 = low, 0.25 = minimal).
- **Confidence:** how sure you are (100% / 80% / 50%).
- **Effort:** person-months.
*Use when* you need to compare many ideas fairly, and to reduce the influence of the loudest voice.

### MoSCoW: for scoping a release
**Must have, Should have, Could have, Won't have (this time).**
*Use when* you have a fixed deadline or launch, and need to agree what's essential. "Must" means the release fails without it.

### Kano: for understanding customer delight
- **Basic needs:** expected; absence causes dissatisfaction, presence goes unnoticed (login works).
- **Performance needs:** more is better (speed, storage).
- **Delighters:** unexpected features that create joy (but become basic over time).
*Use when* you're deciding the mix of a product: fix basics before chasing delighters.

### Other useful lenses
- **Impact vs. effort 2×2:** quick and visual.
- **Cost of delay:** what do we lose each week we don't ship this?
- **Strategic fit and dependencies:** some items unlock others.

### Then apply judgement
Sense-check the ranking: does it fit the strategy? Any must-do items (legal, security, key customer commitments)? Then communicate the decision and what's *not* happening.

## Worked example

**Question:** "You're the PM for a fitness app. Your goal this quarter is to improve 30-day retention. You have five ideas and room for two. How do you prioritise?"

Ideas: social challenges with friends; Apple Watch integration; personalised weekly plans; dark mode; a bug that crashes the app on some Android devices.

**Sample answer:**

"First, the Android crash. If it affects a meaningful share of users, it's a basic need in Kano terms. It's hurting retention and trust, so I'd fix it regardless of scoring. Let's say engineering estimates it at one week; it goes in.

For the remaining capacity, I'd use RICE, anchored on retention:

| Idea | Reach (users/qtr) | Impact | Confidence | Effort (person-months) | Score |
| --- | --- | --- | --- | --- | --- |
| Personalised weekly plans | 40,000 | 2 | 80% | 3 | 21,333 |
| Social challenges | 15,000 | 3 | 50% | 4 | 5,625 |
| Watch integration | 8,000 | 1 | 80% | 2 | 3,200 |
| Dark mode | 30,000 | 0.25 | 80% | 1 | 6,000 |

Personalised plans win clearly: they reach every active user, and research shows 'not knowing what to do next' is a top churn reason, which gives us high confidence.

Social challenges have the highest potential impact but low confidence. Rather than building them fully, I'd run a cheap test (a fake door, or a manual challenge in a community) to raise confidence for next quarter.

Dark mode scores well on reach but barely affects retention, so it stays in the backlog. I'd tell stakeholders explicitly that it's not happening this quarter, and why.

So: fix the crash, build personalised plans, test challenges cheaply."

## Common mistakes

- **No goal**, so priorities are arbitrary.
- **False precision.** RICE numbers are estimates; don't argue over decimals.
- **Letting the framework decide** without judgement.
- **Ignoring must-dos** like critical bugs or compliance.
- **Not communicating what's cut.**

## Interviewer tips

What "great" sounds like:

- "Let me anchor on this quarter's goal first."
- "This bug is a basic need. It goes in regardless of score."
- "RICE helps compare fairly, but I'd sanity-check against strategy."
- "Low confidence? Let's run a cheap test to learn before committing."
- "I'd make the 'not now' list explicit so stakeholders aren't surprised."

## Practice questions

1. Your goal is to improve 30-day retention for a fitness app. You have five ideas and room for two. How do you prioritise?
2. Sales, support and engineering each want different things on the roadmap. How do you decide?
3. When would you use MoSCoW instead of RICE?
