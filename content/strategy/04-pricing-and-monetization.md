---
title: "Pricing and monetization"
track: strategy
order: 4
level: PM
tags: [pricing, monetization, freemium, subscriptions, willingness to pay, business model]
readTime: 6
summary: How to choose a business model and set prices based on value, costs and competition, and how to test pricing safely.
---

Pricing is one of the highest-leverage decisions a product team makes, and one of the least practised. A small change in price or packaging can move revenue more than a quarter's worth of features.

## Why interviewers ask this

Questions like "How would you monetise X?", "Should we raise prices?" or "Should this feature be free or paid?" test whether you understand value, customers' willingness to pay, business models and the risks of pricing changes. Interviewers want structured thinking that balances revenue, growth and user trust.

## The framework

### 1. Understand the value created
What outcome does the product deliver, and for whom? Value differs by segment: a freelancer and an enterprise get different value from the same tool.

### 2. Choose a business model
- **Subscription** (Netflix, SaaS): predictable revenue, needs ongoing value.
- **Freemium** (Spotify, Notion): free tier drives adoption, paid tier unlocks more.
- **Usage-based** (AWS, AI APIs): pay for what you use; aligns cost with value.
- **Transaction fees / take rate** (Uber, Airbnb, Stripe): a percentage of each transaction.
- **Advertising** (Google, Instagram): free for users, paid by advertisers.
- **One-time purchase** (games, hardware).

### 3. Set the price using three anchors
- **Value-based:** what's it worth to the customer? (The ceiling.)
- **Cost-based:** what does it cost to serve? (The floor, especially important for AI products with real per-use costs.)
- **Competition-based:** what do alternatives cost? (The reference point.)

### 4. Design packaging
- **Tiers** (good / better / best) for different segments.
- **Value metric:** what you charge per (seats, usage, projects). It should grow as customers get more value.
- **Fences:** what separates free from paid (limits, advanced features, support, security).

### 5. Test and roll out safely
- Willingness-to-pay research (e.g. Van Westendorp questions) and interviews.
- Test on new users first, or in one market.
- Grandfather existing customers or give advance notice.
- Watch conversion, churn, revenue per user, and sentiment.

## Worked example

**Question:** "Our project management tool is free for teams of up to 10, and $8 per user per month beyond that. Leadership wants to introduce AI features. Should they be free or paid?"

**Sample answer:**

"I'd start with value and cost, because AI changes both.

**Value:** AI features (auto-generated task summaries, status reports, risk detection) save managers several hours a week. That value is concentrated in larger teams and managers, not in individual contributors.

**Cost:** unlike most features, AI has a real per-use cost from model calls. Heavy usage on the free tier could cost us money with no revenue.

**Options:**
1. **Free for everyone:** maximises adoption, but costs scale with free users and we leave money on the table.
2. **Paid add-on** ($10 per user per month for AI): captures value, but per-seat AI pricing feels expensive for teams where only managers use it.
3. **Included in a new higher tier**, with a **limited free taste**: free users get, say, 20 AI actions a month; a new 'Business' tier at $14 per user includes generous usage; heavy usage beyond fair limits is charged per use.

**Recommendation: option 3.** The free taste drives discovery and shows value, which is important because AI is new behaviour. The higher tier captures value from teams who rely on it, and the usage limits protect margins.

**Rollout:** test on new sign-ups in one region first. Primary metric: revenue per account. Guardrails: free-to-paid conversion, and churn of existing paid teams. Existing customers get the free allowance plus a three-month trial of the Business tier before any change, so we don't break trust.

**What I'd watch:** AI cost per active account (to protect margins) and whether teams using AI retain better, which would justify bundling more AI into the core tiers later."

## Common mistakes

- **Pricing on cost alone**, ignoring value.
- **Pricing by copying competitors** without understanding segments.
- **Ignoring serving costs**, which is critical for AI features.
- **Surprise price increases** for existing customers.
- **Too many tiers** that confuse buyers.

## Interviewer tips

What "great" sounds like:

- "Let me start with the value it creates, and for whom."
- "Price should sit between cost to serve and value delivered."
- "The value metric should grow as customers get more value."
- "AI features have real marginal costs, so unlimited free usage is risky."
- "I'd test on new users first and protect existing customers' trust."

## Practice questions

1. Should our project management tool's new AI features be free or paid?
2. How would you monetise a free, popular fitness tracking app?
3. Leadership wants to raise prices by 20%. How would you evaluate and roll it out?
