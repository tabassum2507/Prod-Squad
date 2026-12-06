---
title: "Launch planning and go-to-market"
track: execution
order: 5
level: PM
tags: [launch, go-to-market, gtm, rollout, positioning, adoption]
readTime: 6
summary: Plan a launch that gets the right product to the right users safely, and makes sure they actually adopt it.
---

Shipping code is not the same as launching a product. A launch makes sure the right users know about the feature, understand its value, can use it, and that the company is ready to support it. Go-to-market (GTM) is the plan for how a product reaches and wins customers.

## Why interviewers ask this

"How would you launch X?" and "Walk me through a launch you led" test execution breadth. Interviewers look for structured planning across audiences, channels and teams; staged rollouts with risk management; clear success metrics; and post-launch follow-through. Many candidates stop at "we shipped it".

## The framework

### 1. Define the launch goal and audience
What should happen because of this launch: adoption, revenue, retention, press? Which segment is the primary audience? Not every feature needs a big launch; size the launch to the impact (tier 1, 2 or 3).

### 2. Positioning and messaging
- **Positioning:** for [target user] who [need], [product] is a [category] that [key benefit], unlike [alternative].
- **Messaging:** a clear headline, the main benefits, and proof points. Speak to outcomes, not features.

### 3. Readiness across teams
- **Engineering and quality:** monitoring, alerts, feature flags, rollback plan.
- **Support:** FAQs, help articles, training, escalation paths.
- **Sales and customer success:** demos, pitch decks, objection handling, pricing.
- **Marketing:** launch content, email, in-app messaging, press, social.
- **Legal and compliance:** privacy, terms, regulatory review.

### 4. Rollout plan
Internal dogfooding → beta with friendly customers → staged percentage rollout (1% → 10% → 50% → 100%) → general availability. Define go/no-go criteria for each stage.

### 5. Channels to drive adoption
In-app announcements, onboarding prompts, email, sales outreach, community, partnerships, PR. Match channels to the audience.

### 6. Measure and iterate
- **Launch metrics:** awareness (saw announcement), trial (used once), adoption (used repeatedly), and impact on the business goal.
- **Health metrics:** errors, latency, support tickets.
- Hold a review after 30 days: what worked, what didn't, and what's next.

## Worked example

**Question:** "You're launching an AI writing assistant inside a popular note-taking app. How would you plan the launch?"

**Sample answer:**

"**Goal:** drive adoption among existing users and convert some to the paid plan, where AI usage is generous. It's a tier-1 launch because it's strategically important and visible.

**Audience:** primary: active users who write a lot (students, writers, PMs). Secondary: teams on business plans.

**Positioning:** 'For people who think by writing, our AI assistant helps you get from blank page to clear draft, using your own notes as context, unlike generic chatbots that know nothing about your work.'

**Readiness:**
- Engineering: feature flags, cost and latency monitoring, rate limits, and a kill switch if quality or costs spike.
- Trust and safety: evals for harmful output, clear privacy messaging ('your notes aren't used to train models').
- Support: help articles on what the AI can and can't do, and how to report bad outputs.
- Sales: a demo script for business customers, including admin controls to turn AI off.

**Rollout:** two weeks of internal dogfooding, a four-week beta with 5,000 opted-in power users, then staged rollout to 10%, 50% and 100%. Go/no-go criteria: under 2% of outputs flagged as bad, p95 latency under 3 seconds, and cost per active user within budget.

**Channels:** an in-app 'Try AI' prompt shown on blank pages, a launch email with three short use cases, templates that showcase AI, and creators making content with it.

**Metrics:** trial rate (share of actives who use AI once in 14 days), repeat usage (3+ uses a week), paid conversion among AI users, and guardrails on cost per user and complaint rate. A 30-day review decides next investments."

## Common mistakes

- **Treating launch as a date**, not a process.
- **No staged rollout** or rollback plan.
- **Forgetting support and sales readiness.**
- **Feature-focused messaging** rather than benefits.
- **Measuring only awareness** (views), not adoption.
- **No post-launch review.**

## Interviewer tips

What "great" sounds like:

- "First I'd size the launch: is this tier 1 or a quiet release?"
- "Positioning: for whom, what benefit, versus what alternative."
- "Each rollout stage has go/no-go criteria agreed in advance."
- "Support and sales need to be ready before customers see it."
- "I'd measure repeat usage, not just trial."

## Practice questions

1. How would you plan the launch of an AI writing assistant inside a note-taking app?
2. Walk me through a launch you led. What would you do differently?
3. How would you launch a new product into a market where nobody knows your brand?
