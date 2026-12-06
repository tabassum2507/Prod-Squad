---
title: "Tradeoff questions (\"Do we launch with a known bug?\")"
track: execution
order: 6
level: All
tags: [tradeoffs, decision making, launch decisions, risk, judgment]
readTime: 6
summary: A decision framework for high-pressure tradeoff questions, where the interviewer wants a clear call, not a list of considerations.
---

"We're launching tomorrow and found a bug. Do we ship?" Tradeoff questions put you in a realistic dilemma with no perfect answer. They test judgement under pressure, and the biggest mistake is refusing to decide.

## Why interviewers ask this

PMs make tradeoffs daily: speed vs. quality, revenue vs. user experience, one customer vs. many. Interviewers want to see a structured way of weighing options, an understanding of risk and reversibility, consideration of different stakeholders, and, above all, **a clear recommendation** with mitigations.

## The framework

### 1. Clarify the situation quickly
What's the bug or issue, exactly? Who's affected, and how many? How severe (data loss, security, money, or cosmetic)? What's the deadline pressure, and why?

### 2. Lay out the options
Rarely just "ship" or "don't ship". Usually there are middle paths: ship to a subset, ship with the affected feature disabled, delay a few days, ship with a workaround.

### 3. Evaluate against clear criteria
- **User impact:** severity × number affected.
- **Business impact:** revenue, commitments, competitive timing, reputation.
- **Reversibility:** can we fix it quickly after launch (a "two-way door") or not (a "one-way door")?
- **Risk categories that change everything:** security, privacy, data loss, legal, safety. These usually mean don't ship.
- **Team and trust:** what does this decision signal about our quality bar?

### 4. Decide and mitigate
Make a call, and reduce the downside: feature flags, monitoring, a fix timeline, support briefing, communication to affected users.

### 5. Communicate
Who needs to know, and what will you tell them? How will you know if you made the wrong call?

## Worked example

**Question:** "Your team is launching a redesigned checkout for an e-commerce app tomorrow, timed with a big marketing campaign. QA finds a bug: for about 3% of users on older Android versions, the 'apply coupon' button doesn't work. What do you do?"

**Sample answer:**

"Let me quickly clarify the impact. About 3% of users, on older Android versions. The coupon button fails, but can they still complete checkout? Let's assume yes, they can pay, but can't apply discounts. The campaign is promoting a coupon code, so that's significant for those users.

**Options:**
1. Launch as planned, fix later.
2. Delay the whole launch until it's fixed.
3. Launch the new checkout to everyone *except* affected Android versions, who keep the old checkout until the fix.
4. Launch to all with a workaround, like auto-applying the campaign discount at the cart level.

**Evaluate:** it's not a security, privacy or data-loss issue, so it isn't a one-way door. But users who can't apply the advertised coupon will feel misled: there's reputational risk and likely support tickets. Delaying the whole launch would hurt the campaign, which affects 100% of users and marketing spend.

**Recommendation: option 3**, if we can target by app version with our feature flag system, which is usually straightforward. The 97% get the new checkout and the campaign runs on time; affected users keep the old, working checkout with coupons. Engineering fixes the bug, and we roll it out to them within the week.

If targeting isn't possible, I'd go with option 4, auto-applying the campaign discount, so nobody misses out.

**Mitigations:** monitor coupon usage and checkout conversion by app version on launch day; brief support with a script; set an alert if checkout errors rise.

**Communication:** I'd tell marketing and leadership tonight what we found, what we're doing, and when the fix lands, so nobody's surprised."

## Common mistakes

- **Not making a decision.** "It depends" without landing anywhere.
- **Binary thinking:** only "ship" or "don't ship".
- **Ignoring severity categories**, treating a privacy bug like a cosmetic one.
- **Forgetting mitigation and communication.**
- **Deciding based on internal pressure alone** rather than user impact.

## Interviewer tips

What "great" sounds like:

- "Let me quickly size the impact: who, how many, how bad."
- "Is this a one-way door or a two-way door?"
- "There's a middle path: ship to most users, protect the affected group."
- "If this were a security or data issue, my answer would be a clear no."
- "My recommendation is X. Here's how I'd reduce the risk, and who I'd tell."

## Practice questions

1. We're launching a redesigned checkout tomorrow and QA found a coupon bug affecting 3% of users. What do you do?
2. A major customer wants a custom feature that would delay your roadmap by a month. Do you build it?
3. Should we launch a feature that improves engagement but increases page load time by 300ms?
