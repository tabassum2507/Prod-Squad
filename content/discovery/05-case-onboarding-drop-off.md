---
title: "Worked case: discovering why users drop off during onboarding"
track: discovery
order: 5
level: All
tags: [worked case, onboarding, activation, funnel, drop-off, research]
readTime: 7
summary: An end-to-end discovery answer combining data, research and experiments to fix onboarding drop-off.
---

This case shows how the discovery tools fit together on one realistic problem. Notice the rhythm: **quantify → locate → understand → hypothesise → test**.

## Why interviewers ask this

Onboarding drop-off is a favourite interview scenario because almost every product has it, and it mixes analytics with qualitative research. Interviewers check whether you can find *where* users drop off, uncover *why*, and design fixes you can test, rather than guessing ("make onboarding shorter!").

## The framework

1. **Clarify the goal and define activation.** What does a successfully onboarded user look like?
2. **Map and measure the funnel.** Step-by-step conversion, segmented.
3. **Locate the biggest leak.** Where's the largest drop, and for whom?
4. **Understand why.** Session recordings, interviews, usability tests, support tickets.
5. **Form hypotheses.** Specific, testable explanations for the drop.
6. **Prioritise and test fixes.** Experiments with clear success metrics.
7. **Monitor and iterate.**

## Worked example

**Question:** "Only 30% of people who sign up for our budgeting app finish onboarding. How would you figure out why and fix it?"

**Sample answer:**

**Clarify (1 minute):** "First, what counts as 'finishing onboarding'? I'll assume it means connecting a bank account and seeing a first budget. I'd also define activation more meaningfully: a user who returns within seven days to check their budget, since that predicts long-term retention."

**Map the funnel (3 minutes):** "Our onboarding steps:
1. Sign up (100%)
2. Set a goal, like 'save for a trip' (85%)
3. Connect a bank account (38%)
4. Categorise first transactions (32%)
5. See your first budget (30%)

The obvious leak is **step 3: 85% → 38%**. Over half of users quit at bank connection."

**Segment (2 minutes):** "I'd cut that step by platform, acquisition channel and bank. Suppose Android users drop more than iOS users, and users of two particular banks fail at three times the rate of others. That suggests a technical issue on top of a trust issue."

**Understand why (5 minutes):** "Several sources:
- **Error logs:** are connections failing for certain banks? If 20% of attempts error out, that's a feasibility problem, not a motivation one.
- **Session recordings:** do people hesitate on the permissions screen, then close the app?
- **Interviews** with eight people who abandoned at this step: 'Tell me what was going through your mind.' I'd expect to hear trust concerns: 'Why does a new app need my bank login?'
- **Support tickets** mentioning 'bank' or 'security'.

Suppose we learn three things: two banks have a 40% connection failure rate; many users don't trust giving bank access to an app they've used for 90 seconds; and some users simply didn't have their banking password handy."

**Hypotheses (2 minutes):**
1. Connection failures for specific banks cause a third of the drop.
2. Users don't trust us yet: asking for bank access before showing value feels risky.
3. Users can't complete it right now, and we lose them because there's no easy way to come back later.

**Prioritise and test (5 minutes):**
- **H1 (fix failures):** work with engineering and our aggregator to fix the two banks. Not an experiment, just a bug. Highest impact for lowest ambiguity.
- **H2 (trust):** A/B test a **value-first flow**: let users enter a few expenses manually and see a sample budget *before* connecting their bank, plus a clear security explanation (read-only access, bank-level encryption). Success: bank connection rate within seven days.
- **H3 (not now):** add 'Remind me later' with a timed email and push, then measure the completion rate of returning users.

**Metrics (2 minutes):** "Primary: the share of sign-ups activated within seven days. Guardrails: data quality (manual entries are less accurate) and support tickets about security."

**Summary:** "The biggest leak is bank connection. It's a mix of technical failures, trust, and timing. I'd fix the failing banks immediately, test a value-first flow that earns trust before asking for access, and add a graceful 'later' path, measured by seven-day activation."

## Common mistakes

- **Guessing a cause without locating the leak first.**
- **Treating all drop-off as a UX problem**, when it may be technical errors.
- **Shortening onboarding blindly.** Fewer steps isn't better if you remove the value moment.
- **Measuring onboarding completion instead of activation.**
- **Ignoring segments**, where the real story often hides.

## Interviewer tips

What "great" sounds like:

- "Let me find the biggest leak before I explain it."
- "I'd check error logs before running interviews, because it could just be broken."
- "This looks like a trust problem: we're asking for a lot before giving any value."
- "Some fixes are bugs, not experiments. I'd just fix those."
- Measuring activation, not just completion.

## Practice questions

1. Only 30% of sign-ups finish onboarding for our budgeting app. How would you find out why and fix it?
2. How would you define "activation" for a project management tool, and why?
3. Users sign up for our fitness app but never log a workout. How would you investigate?
