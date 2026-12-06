---
title: "North star and input metrics"
track: analytics
order: 1
level: All
tags: [north star, input metrics, guardrails, success metrics, kpi]
readTime: 6
summary: Choose a north star that captures user value, break it into input metrics teams can move, and protect it with guardrails.
---

"How would you measure success for X?" is one of the most common PM interview questions. A great answer doesn't list ten metrics. It picks one north star that captures value, breaks it into inputs that teams can influence, and adds guardrails against unintended harm.

## Why interviewers ask this

Metrics are how PMs know whether they're winning. Interviewers check whether you understand what value the product creates, whether you can tell value metrics from vanity metrics, and whether you think about second-order effects. Choosing metrics well is also a proxy for product understanding: you can't measure success if you don't know what success is.

## The framework

### 1. Start with the product's value
What job does it do for users, and how does the business win? Spotify: people listen to audio they love; Spotify wins through subscriptions and ads.

### 2. Choose a north star metric
A good north star is:
- **Value-based:** it goes up when users get more value.
- **Leading:** it predicts long-term revenue and retention.
- **Actionable:** teams can influence it.
- **Understandable:** everyone can explain it.

Examples: Airbnb → nights booked. Spotify → time spent listening. Slack → messages sent within active teams. WhatsApp → messages sent. Uber → completed trips.

Avoid **vanity metrics** like total sign-ups, downloads or page views. They go up without users being better off.

### 3. Break it into input metrics
Inputs are the levers that drive the north star, usually following the formula behind it:

> Weekly listening time = active users × sessions per user × minutes per session

Each team can own an input: growth owns active users, the home team owns sessions, the recommendations team owns minutes per session.

### 4. Add guardrail metrics
Guardrails must not get worse while you optimise: churn, latency, crash rate, unsubscribes, support tickets, creator earnings, trust and safety reports. They stop you from winning the metric at the expense of the product.

### 5. Consider counter-metrics and time horizons
If you push notifications harder, sessions go up in the short term but uninstalls may follow. Pair short-term metrics with long-term ones like 90-day retention.

### 6. Define it precisely
Say exactly how it's calculated: who counts as active, over what time window, and what qualifies as a meaningful action. "Weekly listening time per weekly active user, excluding sessions under 30 seconds" is a metric a team can build a dashboard for; "engagement" isn't.

## Worked example

**Question:** "What should the north star metric be for Instagram Reels?"

**Sample answer:**

"Reels exists to give people entertaining short videos and to keep Instagram competitive with TikTok. The business wins through ad impressions, which grow with attention, and through retaining younger users.

**North star:** I'd choose **daily time spent watching Reels per daily active user, counting only views of more than three seconds**. It captures entertainment value, it leads ad revenue, and teams can move it. The three-second threshold filters out accidental scroll-throughs.

**Input metrics:**
- Reach: daily users who open Reels (entry points, notifications).
- Depth: Reels watched per session (ranking quality).
- Quality: completion rate and rewatches (content quality).
- Supply: Reels created per day by active creators (creator tools and incentives).

**Guardrails:**
- Time spent on Feed and Stories, so we're not just cannibalising other surfaces.
- 'Not interested' and report rates (content quality and safety).
- Creator retention, since if creators leave, supply dries up.
- Wellbeing signals, like late-night usage among teens, which matter for trust and regulation.

One caveat: time spent can reward addictive or low-quality content, so I'd also track a 'satisfaction' survey score on a sample of sessions, as a check on whether time spent reflects real value."

## Common mistakes

- **Listing ten metrics** with no hierarchy.
- **Choosing revenue as the north star.** It's an output, and lags.
- **Vanity metrics** like downloads or registered users.
- **No guardrails**, ignoring the harm optimisation can cause.
- **Metrics with no definition.** "Engagement" is not a metric; "weekly sessions per active user" is.

## Interviewer tips

What "great" sounds like:

- "Let me first say what value this product creates. The metric should follow from that."
- "My north star is X, defined precisely as..."
- "It breaks down into these inputs, each owned by a team."
- "The guardrail I'd watch most closely is Y, because optimising X could hurt it."
- Acknowledging the metric's weakness and how you'd compensate.

## Practice questions

1. What should the north star metric be for Instagram Reels?
2. How would you measure the success of Google Docs' commenting feature?
3. Choose a north star metric for a food delivery app and break it into input metrics.
