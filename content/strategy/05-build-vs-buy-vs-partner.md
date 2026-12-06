---
title: "Build vs buy vs partner"
track: strategy
order: 5
level: PM
tags: [build vs buy, partnerships, acquisitions, strategy, core competency]
readTime: 6
summary: Decide whether to build a capability, buy it, or partner for it, based on strategic importance, speed, cost and control.
---

Every product team eventually faces the question: should we build this ourselves, buy a company or tool that does it, or partner with someone? The right answer depends on how core the capability is to your strategy, and how fast you need it.

## Why interviewers ask this

"Should we build our own payments system?", "Should we acquire this startup?", "Should we build our own AI model?" These test strategic judgement and practicality. Interviewers want to see that you consider strategic differentiation, time to market, total cost of ownership, risk and control, not just which option sounds coolest.

## The framework

### 1. Is it core or context?
- **Core:** a capability that differentiates you and drives your competitive advantage. Usually build (or buy and own).
- **Context:** necessary but not differentiating (authentication, email delivery, payroll). Usually buy or partner.

### 2. Compare the options

| | Build | Buy (tool or company) | Partner |
| --- | --- | --- | --- |
| Speed | Slowest | Fast (tool) / medium (acquisition) | Fast |
| Control | Full | High (acquisition) / low (tool) | Shared |
| Upfront cost | Engineering time | License or purchase price | Revenue share |
| Ongoing cost | Maintenance forever | Fees / integration | Dependency |
| Differentiation | Highest | Medium | Lowest |
| Risk | Execution risk | Integration risk | Partner risk |

### 3. Consider total cost of ownership
Building isn't free after launch. Maintenance, security, compliance and opportunity cost (what else the team could build) often exceed the initial build.

### 4. Assess capability and timing
Do you have the expertise? How quickly does the market need it? Is there a window you'd miss by building?

### 5. Consider lock-in and exit paths
Buying or partnering creates dependency. Can you switch later? Can you start with buy and build later if it becomes core?

### 6. Recommend, often as a sequence
Common pattern: **buy or partner now to move fast, build later once it's proven to be core** and you understand the requirements.

## Worked example

**Question:** "We're a fast-growing e-commerce marketplace. Should we build our own payment processing, or keep using a payment provider like Stripe or Razorpay?"

**Sample answer:**

"**Core or context?** Payments are necessary, but for most marketplaces they're context: customers don't choose us because of how payments are processed. However, payments can become core at scale: they affect conversion (checkout success rates), costs (fees on every transaction), and can unlock new revenue (lending to sellers, wallet, buy-now-pay-later).

**Current state:** we're paying about 2% per transaction. At our volume, that's significant but not existential, and our provider handles compliance, fraud and bank integrations.

**Options:**
- **Build** our own processing: full control and lower fees at scale, but it requires licences, compliance (PCI DSS), fraud systems and bank relationships. That's 12–24 months and a specialised team, with serious risk if we get it wrong.
- **Stay with a provider:** fast, reliable, compliant; costs grow with volume.
- **Partner deeper / multi-provider:** negotiate volume pricing, add a second provider for redundancy and routing, and build our own *orchestration layer* on top.

**Recommendation:** don't build processing now. Instead:
1. Negotiate lower rates using our volume.
2. Add a second provider and build a thin routing layer we own, which improves success rates and gives us negotiating leverage and resilience.
3. Build differentiated features on top, like seller payouts and a wallet, where we create real value.
4. Revisit full in-house processing when payment volume makes the fee savings exceed the cost of a payments team and compliance, roughly when fees become a top-three cost line.

**Metrics:** payment success rate, effective fee rate, and revenue from payment-adjacent products."

## Common mistakes

- **Building everything** because engineers want to, or because it "gives control".
- **Ignoring maintenance and opportunity cost.**
- **Buying without considering integration costs** and lock-in.
- **Treating the decision as permanent** rather than sequenced.
- **No clear definition of core** for your strategy.

## Interviewer tips

What "great" sounds like:

- "First question: is this core to how we win, or necessary context?"
- "Building has a hidden cost: we maintain it forever, and the team can't work on other things."
- "I'd buy now and build later if it proves core."
- "Owning a thin layer on top gives us leverage without the full cost."
- Quantifying the tipping point where the decision would flip.

## Practice questions

1. Should our e-commerce marketplace build its own payment processing?
2. Should a customer support software company build its own AI model or use a third-party API?
3. A competitor is up for acquisition. How would you decide whether we should buy it?
