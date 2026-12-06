---
title: "Working with engineering and design"
track: execution
order: 4
level: All
tags: [collaboration, engineering, design, trio, stakeholders, teamwork]
readTime: 6
summary: How great PMs partner with engineers and designers, so the team owns the problem together instead of taking orders.
---

The PM, the designer and the tech lead are often called the "product trio". Strong trios share ownership of the problem and make better decisions than any one of them alone. Weak ones turn into a relay race: PM writes specs, designer draws screens, engineers build what they're told.

## Why interviewers ask this

"How do you work with engineers?", "Tell me about a disagreement with a designer" and "Engineering says your feature will take six months, what do you do?" are common. Interviewers want evidence that you earn respect without authority, involve partners early, understand constraints, and resolve disagreements with evidence rather than seniority.

## The framework

### 1. Involve partners in the problem, not just the solution
Bring engineers and designers into discovery: customer interviews, data reviews, brainstorming. People who understand the problem make better decisions and feel ownership.

### 2. Respect each discipline's expertise
- **PM** owns the *why* and *what*: the problem, goals, priorities and success metrics.
- **Design** owns the user experience: flows, interaction, visual design, usability.
- **Engineering** owns the *how*: architecture, technical approach, estimates, quality.
Ask, don't dictate: "What's the simplest way to test this?" beats "Build exactly this."

### 3. Make tradeoffs together
Scope, time and quality are linked. When estimates are bigger than expected, explore together: what's the 80/20 version? What can we cut? What technical shortcut is acceptable, and what debt would we take on?

### 4. Communicate context relentlessly
Share why priorities change, what customers said, and how the work connects to company goals. Engineers make hundreds of small decisions a week; context makes them better ones.

### 5. Protect the team
Shield them from churn and random requests, batch stakeholder asks, and make priorities stable enough to finish things.

### 6. Resolve disagreements with evidence
Separate opinions from data. Agree on the goal first, then on how you'd decide (a test, user research, a prototype). Disagree and commit once a decision is made.

### 7. Invest in technical understanding
Learn the architecture well enough to have informed conversations about complexity, tech debt and risk. Value engineering's non-feature work: reliability, performance and paying down debt.

## Worked example

**Question:** "Engineering estimates your highest-priority feature at six months, but leadership expects it this quarter. What do you do?"

**Sample answer:**

"First, I'd understand the estimate rather than push back on it. I'd sit with the tech lead and ask what's driving the six months. Usually it's a few big pieces: perhaps a new data pipeline, a migration, and the UI.

Then we'd look for options together:
1. **Scope down to the core problem.** If the feature is 'automated reporting for managers', what's the smallest version that solves the main pain? Maybe weekly email summaries using existing data, without custom dashboards. That might be six weeks.
2. **Sequence the risky parts.** Can we build the data pipeline in a way that ships value early and extends later?
3. **Temporary shortcuts.** Could we use a third-party tool or a manual process for v1, accepting some tech debt we've agreed to pay down?
4. **Add capacity:** borrowing an engineer from another team, but only if it doesn't just add coordination cost.

I'd bring leadership a clear set of options: 'We can deliver the core value, weekly summaries, this quarter. The full dashboard would follow in Q2. Here's what we'd give up and the risks.' I'd frame it around the goal, not the feature.

Finally, I'd make sure engineering's estimate is respected. If I pressure them to cut quality silently, we pay for it later in bugs and morale."

## Common mistakes

- **Treating engineers as a feature factory.**
- **Haggling over estimates** instead of understanding them.
- **Handing designers a solution** instead of a problem.
- **Ignoring tech debt** and reliability work.
- **Hiding stakeholder pressure**, or passing it on unfiltered.
- **Making decisions in meetings where partners aren't present.**

## Interviewer tips

What "great" sounds like:

- "I'd bring engineers into customer calls early, so they understand the problem."
- "Let me understand what's driving the estimate before negotiating scope."
- "What's the 80/20 version of this that solves the core problem?"
- "We disagreed, so we agreed to let a quick prototype test decide."
- "I reserve about 20% of capacity for tech debt and reliability, because that keeps us fast long-term."

## Practice questions

1. Engineering estimates your top feature at six months, but leadership expects it this quarter. What do you do?
2. Tell me about a time you disagreed with a designer. How did you resolve it?
3. How do you decide how much time the team should spend on tech debt?
