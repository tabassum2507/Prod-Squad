---
title: "Funnels and AARRR"
track: analytics
order: 2
level: All
tags: [funnels, aarrr, pirate metrics, conversion, retention, growth]
readTime: 6
summary: Use funnels and the AARRR "pirate metrics" to structure metric questions and find where growth is leaking.
---

Funnels are the simplest powerful tool in product analytics. They break a user journey into steps and show where people drop off. AARRR, the "pirate metrics" (Acquisition, Activation, Retention, Referral, Revenue), applies the same idea to the entire user lifecycle.

## Why interviewers ask this

When you're asked to define metrics for a product, diagnose slow growth, or pick where to invest, funnels give you instant structure. Interviewers want to see you walk through a journey methodically, find the biggest leak, and pick metrics at each stage, rather than throwing out disconnected numbers.

## The framework

### Funnels
1. **Define the journey** as discrete steps: visit → sign up → complete profile → first key action → return.
2. **Measure step conversion**, each step relative to the previous one, and overall conversion.
3. **Find the biggest leak**: the largest drop, weighted by how many users it affects and how fixable it is.
4. **Segment the funnel** by platform, channel, country, device and new vs. returning. Leaks often hide in one segment.
5. **Watch time windows.** "Converted within 7 days" vs. "ever" changes the picture.

### AARRR (pirate metrics)

| Stage | Question | Example metrics |
| --- | --- | --- |
| **Acquisition** | How do people find us? | Visitors by channel, cost per acquisition |
| **Activation** | Do they have a great first experience? | % reaching the "aha moment" within N days |
| **Retention** | Do they come back? | Day-1/7/30 retention, cohort curves |
| **Referral** | Do they tell others? | Invites sent, viral coefficient |
| **Revenue** | Do we make money? | Conversion to paid, ARPU, LTV |

### Key ideas
- **Activation is defined by the "aha moment"**, the action that predicts retention (e.g. Slack: a team sending 2,000 messages; Facebook's early "7 friends in 10 days").
- **Retention is the foundation.** Pouring users into a leaky bucket is wasteful. Fix retention before scaling acquisition.
- **Cohort curves** show whether retention flattens (a healthy product) or keeps declining towards zero.
- **LTV must exceed CAC** (lifetime value vs. customer acquisition cost) for growth to be sustainable.

## Worked example

**Question:** "Our language-learning app's growth has stalled. How would you figure out where to focus?"

**Sample answer:**

"I'd walk through AARRR to find the weakest stage, rather than guessing.

**Acquisition:** Are new installs flat or falling? By channel? Suppose installs are steady at 50,000 per week, so acquisition isn't the obvious problem.

**Activation:** I'd define activation as 'completed three lessons in the first three days', assuming data shows that predicts retention. Suppose 40% of installs activate.

**Retention:** Day-30 retention is 8%, and the cohort curves keep sliding without flattening. That's the red flag: we're acquiring users and losing them.

**Referral:** Invites per active user are low, but that's expected if retention is weak.

**Revenue:** Conversion to paid is 3% of activated users, roughly in line with similar apps.

So the biggest leak is **retention**, particularly between day 7 and day 30. Next, I'd segment the retention curve: users who set a daily goal versus those who didn't, users with notifications on versus off, and users by language. Suppose users who set a goal retain at twice the rate. That suggests making goal-setting a stronger part of activation, and adding a reason to return in weeks two to four, such as unlocking conversations or a weekly progress summary.

I wouldn't spend more on acquisition until the curve flattens, because each new user currently has a low lifetime value."

## Common mistakes

- **Jumping straight to acquisition** when retention is the real problem.
- **Using overall conversion only**, hiding which step is broken.
- **Defining activation as sign-up** rather than a value moment.
- **Ignoring cohorts.** Averages mix new and old users.
- **Not segmenting**, so you miss leaks concentrated in one group.

## Interviewer tips

What "great" sounds like:

- "Let me walk through the funnel stage by stage and find the biggest leak."
- "I'd define activation as the action that predicts retention, which for this product is X."
- "The retention curve isn't flattening, so I'd fix that before buying more users."
- "Let me segment this, because averages can hide the story."
- Linking the leak to a concrete next step and metric.

## Practice questions

1. Our language-learning app's growth has stalled. How would you figure out where to focus?
2. Define the funnel and key metrics for an online course marketplace.
3. What would you define as the "aha moment" for a team chat product, and how would you validate it?
