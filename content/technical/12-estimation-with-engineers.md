---
title: "Estimation with engineers: story points, breaking down work, hidden complexity"
track: technical
order: 12
level: All
tags: [estimation, story points, planning, scoping, hidden complexity, engineering]
readTime: 6
summary: How estimates work, why they're often wrong, and how PMs get better timelines by shrinking scope and surfacing complexity early.
---

"How long will it take?" is the question every stakeholder asks a PM, and the one engineers find hardest to answer. Good PMs don't pressure engineers for optimistic numbers. They reduce uncertainty: by breaking work down, surfacing hidden complexity early, and adjusting scope to fit the time.

## Why interviewers ask this

"Engineering says a feature will take three months. How do you respond?" is a common execution question. Interviewers want to see respect for estimates, curiosity about what drives them, smart scoping, and honest communication with stakeholders. Haggling over numbers is a red flag.

## The framework

### 1. How teams estimate
- **Story points:** relative size (1, 2, 3, 5, 8, 13) reflecting effort, complexity and uncertainty, not hours. Teams learn their **velocity**: points completed per sprint.
- **T-shirt sizes** (S/M/L/XL) for early, rough planning.
- **Time ranges** with confidence ("4–6 weeks, 70% confident") for stakeholder communication.

### 2. Break the work down
Big estimates hide unknowns. Break features into smaller pieces, ideally each deliverable in days. Estimating ten small pieces is far more accurate than estimating one big one.

```mermaid
flowchart TB
    F["Feature: group ordering<br/>estimate 3 months?"] --> A["Shared cart<br/>3 weeks"]
    F --> B["Invite and join flow<br/>1 week"]
    F --> C["Split payments<br/>5 weeks, payments provider work"]
    F --> D["Order tracking for all members<br/>2 weeks"]
    C --> H["Hidden complexity:<br/>refunds, partial failures, compliance"]
```

### 3. Spot hidden complexity
Ask about the things that make "simple" features slow:
- **Integrations** with third parties (APIs, contracts, sandboxes).
- **Data migrations** and backward compatibility.
- **Edge cases:** failures, refunds, cancellations, permissions, offline.
- **Multiple platforms:** web, iOS, Android, admin tools.
- **Non-functional needs:** performance, security review, accessibility, localisation.
- **Unknown code areas** or tech debt.
- **Dependencies** on other teams.

### 4. Shape the scope
Once you know the cost drivers, trade scope for time: cut or defer the expensive pieces, find simpler versions (manual processes, third-party tools), and sequence so value ships early.

### 5. Communicate honestly
Give ranges, explain the key risks, update as you learn, and add buffer for unknowns. Commit firmly only to what's well understood. A short spike (a few days of investigation on the riskiest piece) is often the fastest way to turn a vague estimate into a confident one.

## Worked example

**Question:** "Engineering says a feature will take three months. How do you respond?"

**Sample answer:**

"First, I'd thank them for the estimate and get curious rather than push back. My goal is to understand what's driving three months and whether there's a smaller version that delivers most of the value sooner.

**Understand the drivers:** I'd sit with the tech lead and break it down together. Suppose the feature is group ordering, and the breakdown is: shared cart (3 weeks), invite flow (1 week), split payments (5 weeks), and tracking for everyone (2 weeks), plus testing and buffer. The big driver is split payments: it needs new work with our payment provider, handling of partial failures and refunds, and compliance review.

**Look for options:**
1. **MVP without split payments:** one person pays, and we show each person's share so they can settle up themselves. That's about 6–7 weeks.
2. Partner with the payment provider's ready-made split feature, if it exists, which might cut the payments work in half.
3. Do the full thing in three months.

**Check with users and data:** do groups actually want to split payments in the app, or is a shared cart the main pain? If interviews suggest the shared cart is the core value, option 1 is a great first release.

**Communicate:** I'd tell stakeholders: 'We can ship group ordering with a shared cart in about 7 weeks, and add split payments in a second phase if usage justifies it.' I'd share the risks, like dependencies on the restaurant app, and update the range as we go."

## Common mistakes

- **Negotiating the number down** instead of reducing the scope.
- **Single-point dates** for uncertain work.
- **Ignoring edge cases** and non-functional work when scoping.
- **Comparing story points across teams** or treating them as hours.
- **Not re-estimating** as you learn.

## Interviewer tips

What "great" sounds like:

- "I'd get curious about what's driving the estimate, not push back on it."
- "Let's break it down: the big unknowns usually hide in one or two pieces."
- "Integrations, migrations and edge cases are where the time goes."
- "We can hit the date by changing scope, not by asking people to work faster."
- "I'd give stakeholders a range with confidence, and update it as we learn."

## Practice questions

1. Engineering says a feature will take three months. How do you respond?
2. What makes features take longer than expected, and how do you surface that early?
3. A stakeholder needs a firm date for a feature that hasn't been scoped. What do you tell them?
