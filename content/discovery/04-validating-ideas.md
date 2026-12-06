---
title: "Validating ideas: MVPs, fake doors, prototypes, experiments"
track: discovery
order: 4
level: All
tags: [validation, mvp, fake door, prototype, experiments, assumptions]
readTime: 6
summary: How to test whether an idea is worth building, cheaply and quickly, by targeting its riskiest assumption.
---

Most ideas fail, and the best PMs find out cheaply. Validation means testing the riskiest assumptions behind an idea before committing months of engineering time. The skill is choosing the right test for the right risk.

## Why interviewers ask this

Questions like "How would you validate this idea before building it?" or "What's the MVP?" test whether you think in assumptions and evidence. Interviewers want to see that you can identify what must be true for an idea to succeed, pick the cheapest test that gives a real signal, set success criteria in advance, and avoid over-building v1.

## The framework

### 1. List the assumptions
For any idea, ask what must be true for it to work, across four risks:
- **Desirability:** do users want it?
- **Viability:** will it work for the business (willingness to pay, unit economics)?
- **Feasibility:** can we build it?
- **Usability:** can users figure it out?

### 2. Find the riskiest one
Plot assumptions by **importance** (if wrong, the idea dies) and **evidence** (how much we already know). Test the important, low-evidence ones first.

### 3. Pick the cheapest test that gives a real signal

| Test | What it validates | Example |
| --- | --- | --- |
| **Customer interviews** | Problem exists and matters | 8 interviews about how people handle X today |
| **Fake door** | Demand / desirability | A button for a feature that doesn't exist yet, leading to "coming soon" |
| **Landing page / waitlist** | Demand from new users | An ad driving to a sign-up page |
| **Concierge MVP** | Value, delivered manually | You personally do the service for 10 customers |
| **Wizard of Oz** | Value, with fake automation | It looks automated, humans do it behind the scenes |
| **Clickable prototype** | Usability | A Figma flow tested with 5 users |
| **A/B test** | Impact on real behaviour | Ship to 10% and compare metrics |

### 4. Set success criteria before running the test
"If more than 8% of people who see the fake door click it, we'll invest in a prototype." Deciding upfront prevents you from rationalising any result.

### 5. Decide: persevere, pivot or stop
Treat results as evidence for a decision, not as a report.

**Ethics note:** fake doors should be honest when clicked ("We're exploring this, want early access?") and used sparingly, so you don't erode trust.

## Worked example

**Question:** "We're a food delivery app considering a 'meal subscription' where users get five healthy lunches a week at a discount. How would you validate it before building?"

**Sample answer:**

"Let me list the assumptions first:
- **Desirability:** office workers want to pre-commit to five lunches a week.
- **Viability:** we can offer a discount and still make margin, because predictable volume lowers costs.
- **Feasibility:** restaurant partners can prepare predictable bulk orders.
- **Usability:** users can manage skips and preferences easily.

The riskiest is **desirability**. People like flexibility at lunch, and commitment might put them off. Viability is second.

**Test 1, fake door (1 week):** show a 'Lunch Plan: 5 healthy lunches for ₹999/week' banner to 5% of users in one city who order lunch at least twice a week. Clicking leads to 'Launching soon. Join the waitlist.' Success: over 5% click-through and over 40% of clickers join the waitlist.

**Test 2, concierge MVP (3 weeks):** if test 1 passes, take 50 waitlisted users and run the subscription manually with two partner restaurants: a spreadsheet, WhatsApp messages for menus, and existing delivery. Measure week-three retention (target over 60%) and skip rate. Also measure real cost per meal to check viability.

**Only then** would I build the product: a subscription flow, skip management and partner tooling. Even then, I'd A/B test it in one city with a guardrail on regular order frequency, to make sure we're not just cannibalising existing lunch orders at a lower margin."

## Common mistakes

- **Building a full v1 as the "MVP".** If it takes three months, it isn't minimal.
- **Testing what's easy** rather than what's risky.
- **No success criteria**, so every result looks like success.
- **Over-trusting stated intent.** Waitlist sign-ups are weaker than payments.
- **Ignoring cannibalisation** when testing new offerings.

## Interviewer tips

What "great" sounds like:

- "The riskiest assumption is X, so that's what I'll test first."
- "Before running it, I'd agree that we proceed if more than Y% do Z."
- "A concierge MVP lets us learn about value before writing code."
- "Signing up is a weak signal; paying is a strong one."
- Ending with the decision the test informs: "If it fails, we've saved a quarter of engineering time."

## Practice questions

1. How would you validate a meal subscription idea for a food delivery app before building it?
2. What would an MVP look like for a peer-to-peer tool rental marketplace?
3. Tell me about a time you tested an idea cheaply before committing to it.
