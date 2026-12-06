---
title: "Estimation and guesstimates"
track: analytics
order: 5
level: APM
tags: [estimation, guesstimates, market sizing, fermi, math]
readTime: 6
summary: Size anything with a clear equation, sensible assumptions and a sanity check, without needing the "right" number.
---

"How many cups of coffee are sold in London every day?" Nobody expects you to know. Estimation questions test whether you can break a fuzzy problem into parts, make reasonable assumptions, and do clean arithmetic out loud.

## Why interviewers ask this

PMs constantly make decisions with rough numbers: is this market big enough, how many servers do we need, how many users might adopt this? Estimation questions check structured thinking, comfort with numbers, and the ability to explain assumptions. They're especially common in APM interviews and at consulting-influenced companies.

## The framework

1. **Clarify the question.** What exactly are we counting? Which geography? Per day or per year? Units or revenue?
2. **Choose an approach.**
   - **Top-down:** start from a big population and narrow it down (population → users → frequency).
   - **Bottom-up:** start from supply or a unit and scale up (stores × cups per store).
   Say which you'll use and why. Use the other to sanity-check.
3. **Write the equation first.** Say it out loud before plugging in numbers. The interviewer can follow, and correct you early.
4. **Segment where behaviour differs.** Heavy vs. light users, urban vs. rural, weekday vs. weekend.
5. **Make explicit, reasonable assumptions.** Explain each in a sentence ("about 40%, since most office workers buy coffee out on some days").
6. **Use round numbers.** Precision isn't the point; clarity is.
7. **Sanity check.** Compare with something you know, or do the other approach.
8. **Summarise and name the biggest lever.** Which assumption matters most?

### Numbers worth memorising
You'll move faster with a few anchors in your head. Rough figures are fine; say they're approximate.
- World population: about 8 billion. India: about 1.4 billion. US: about 335 million. UK: about 68 million.
- Average household size: about 2.5 people in the US and UK, about 4.5 in India.
- Working days in a year: about 250. Hours in a year: about 8,800.
- Smartphone penetration: high in the US and UK (above 80% of adults), lower but large in India (roughly 50–60% of the population).

If you don't know a number, build it from something you do know. Household counts, for example, come from population ÷ household size.

## Worked example

**Question:** "Estimate the number of food delivery orders placed in Mumbai on a typical day."

**Sample answer:**

"**Clarify:** I'll count orders through delivery apps like Swiggy and Zomato, on a typical weekday, for restaurants only (not groceries).

**Approach:** top-down from population, segmented by how often people order, then a bottom-up sanity check from restaurants.

**Equation:** daily orders = Σ (people in segment × share who order × orders per week ÷ 7).

**Assumptions:**
- Mumbai metro population: about **20 million**. Not everyone orders individually, so I'll think in terms of people who place orders: roughly **12 million** adults.
- Smartphone users with delivery apps: about **50%** → 6 million.
- Segment them:
  - **Heavy users** (young professionals, students in hostels): 15% → 900,000 people × 4 orders/week = 3.6M orders/week.
  - **Regular users:** 35% → 2.1M × 1 order/week = 2.1M/week.
  - **Occasional users:** 50% → 3M × 1 order/month ≈ 0.25 orders/week = 0.75M/week.
- Total ≈ 3.6 + 2.1 + 0.75 = **6.45M orders/week** → about **920,000 orders/day**. Call it roughly **900,000**.

**Sanity check (bottom-up):** Mumbai might have around 25,000 restaurants on delivery apps. 900,000 ÷ 25,000 = **36 orders per restaurant per day**. Busy cloud kitchens do 100+, small restaurants do 5–10. An average of 36 seems plausible.

**Summary:** about 900,000 orders per day. The biggest lever is the heavy-user segment: if that group is 10% instead of 15%, the estimate drops by about 200,000."

## Common mistakes

- **Diving into numbers** before stating the equation.
- **Unexplained assumptions** ("let's say 50%", but why?).
- **Ignoring segments** that behave very differently.
- **Messy arithmetic.** Round aggressively and narrate.
- **No sanity check**, so absurd results go unnoticed.
- **Freezing** because you don't know a fact. State a reasonable assumption and move on.

## Interviewer tips

What "great" sounds like:

- "Let me write the equation first, then fill in each piece."
- "I'll segment, because heavy users behave very differently."
- "I'm assuming 40% here because..." (every number has a reason).
- "Let me sanity-check from the supply side."
- "The estimate is most sensitive to X. If I had to research one thing, it'd be that."

## Practice questions

1. Estimate the number of food delivery orders placed in Mumbai on a typical day.
2. How many electric vehicle charging stations would a city of 5 million people need?
3. Estimate the annual revenue of a popular coffee chain's single busy city-centre store.
