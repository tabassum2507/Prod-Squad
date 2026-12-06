---
title: "Diagnosing a metric drop (root cause framework)"
track: analytics
order: 3
level: All
tags: [metric drop, root cause, debugging, segmentation, analytics]
readTime: 7
summary: A calm, step-by-step checklist for "metric X dropped, what happened?" questions.
---

"Daily active users dropped 10% yesterday. What do you do?" This is one of the most common analytics questions, and one of the easiest to fumble by guessing. The winning approach is a calm, systematic investigation that narrows down causes, from the most likely and cheapest to check to the least.

## Why interviewers ask this

PMs regularly face sudden metric changes and must find the cause quickly without panicking or chasing the wrong lead. Interviewers test structured thinking, knowledge of the many things that can move a metric, the ability to segment and decompose, and judgement in prioritising hypotheses.

## The framework

### 1. Clarify the drop
- Which metric exactly, and how is it defined?
- How big, compared with normal variance? A 2% weekend dip may be noise.
- Since when? Sudden (a step change, usually a release, outage or tracking bug) or gradual (usually competition, seasonality or product decay)?
- Is it only this metric, or are related metrics also moving?

### 2. Rule out data issues
Check logging changes, broken pipelines, dashboard definition changes, SDK updates and bot filtering. This is surprisingly often the answer.

### 3. Check external factors
Seasonality and holidays, news events, competitor launches, platform changes (an iOS update, app store ranking changes), regulation, outages at partners.

### 4. Check internal changes
Recent releases, experiments, marketing campaigns ending, pricing changes, policy changes, infrastructure or performance issues (latency, crash rates).

### 5. Segment
Platform, app version, country, device, user tenure (new vs. existing), acquisition channel, user type. A drop concentrated in one segment points straight at the cause: "Only Android 14 users on version 5.2" is almost a diagnosis.

### 6. Decompose the metric
Break it into components: DAU = new users + returning users; orders = sessions × conversion rate; revenue = buyers × orders per buyer × average order value. Which component moved?

### 7. Hypothesise, verify, act
Rank hypotheses by likelihood and ease of checking, verify with data, then propose a fix and how you'll confirm it worked. Mention communication too: who needs to know?

## Worked example

**Question:** "Instagram Stories daily views dropped 8% week-over-week. Walk me through how you'd figure out why."

**Sample answer:**

"**Clarify:** Is it total Story views, or views per user? Did it drop suddenly on one day or gradually? Let's say it's total daily Story views, down 8% starting last Tuesday, a step change, which suggests something specific happened.

**Data check:** I'd confirm with the data team that nothing changed in logging. For example, was a view redefined, or did a new app version stop sending an event? If the drop appears only in one event source, it might be tracking.

**External:** Any holiday or big event last Tuesday? Did a competitor launch something? Was there an iOS or Android update? Let's say nothing obvious.

**Internal:** What shipped on Tuesday? Any experiments ramped up? Changes to ranking of the Stories tray or to Feed? Suppose a new Feed ranking experiment ramped to 50% that day.

**Segment:** I'd cut by platform, app version, country, and new vs. existing users. If the drop is uniform, it's likely product-wide (like ranking); if it's only on Android version 312, it's likely a bug.

**Decompose:** Story views = DAU × % of DAU who open Stories × Stories viewed per opener. Suppose DAU is flat, the share opening Stories is down, and views per opener are flat. So fewer people are *entering* Stories, which points at the entry point: the Stories tray at the top of Feed.

**Hypothesis:** The Feed experiment changed the layout or loaded the tray later, so fewer people see and tap it. I'd verify by comparing Story opens between the experiment's test and control groups. If confirmed, I'd flag it to the Feed team with the tradeoff: does their gain in Feed engagement outweigh the Stories loss? Then I'd decide with them whether to adjust or roll back.

**Communication:** I'd give leadership a short update: what dropped, the likely cause, the next step and when we'll know more."

## Common mistakes

- **Jumping to a user-behaviour story** ("people are bored of Stories") before ruling out bugs and releases.
- **Not clarifying the metric** and timeframe.
- **Skipping segmentation**, the fastest route to the cause.
- **Listing causes without prioritising** or saying how you'd verify each.
- **Forgetting to propose an action** at the end.

## Interviewer tips

What "great" sounds like:

- "A sudden step change usually means a release, an outage or tracking, so I'll check those first."
- "Let me decompose the metric: which component actually moved?"
- "My top hypothesis is X, because the drop is concentrated in Y."
- "Here's how I'd confirm it, and here's what I'd do if it's true."
- Staying calm and methodical, while saying hypotheses out loud in order of likelihood.

## Practice questions

1. Instagram Stories daily views dropped 8% week-over-week. How would you figure out why?
2. Uber's completed trips in one city dropped 15% yesterday. Walk me through your investigation.
3. Our e-commerce conversion rate has been slowly declining for three months. How would you diagnose it?
