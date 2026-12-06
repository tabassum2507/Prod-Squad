---
title: "How to approach a system design question as a PM"
track: technical
order: 16
level: PM
tags: [system design, interview framework, requirements, scale, tradeoffs, technical interview]
readTime: 7
summary: A six-step framework for PM system design rounds, from requirements to metrics, and what interviewers expect from a PM versus an engineer.
---

PM system design rounds are not engineering interviews. Nobody expects you to choose a database engine or write code. They test whether you can turn a product need into a sensible technical design, make tradeoffs out loud, and communicate with engineers and executives alike.

## Why interviewers ask this

Technical PM roles, platform teams, AI products and many big-tech loops include a system design round. Interviewers look for structure, clear requirements, reasonable components, awareness of scale and failure, explicit tradeoffs, and product judgement throughout. A PM who designs a technically elegant system that ignores users fails this round.

## The framework

```mermaid
flowchart LR
    A["1 Clarify<br/>requirements"] --> B["2 Users<br/>and scale"]
    B --> C["3 Core<br/>components"]
    C --> D["4 Data<br/>flow"]
    D --> E["5 Tradeoffs<br/>and failures"]
    E --> F["6 Metrics"]
```

### 1. Clarify requirements (5 minutes)
- **Functional:** what must the system do? List the core use cases, then pick the two or three most important.
- **Non-functional:** how fast, how reliable, how secure, how consistent? ("Payments must never double-charge" is a requirement; "feeds can be a few seconds stale" is too.)
- **Out of scope:** say what you won't cover.

### 2. Users and scale (3 minutes)
Rough numbers drive the design: daily active users, requests per second at peak, read vs write ratio, and data size. Back-of-envelope is fine: 10 million daily users × 5 actions ÷ 86,400 seconds ≈ 600 requests per second on average, with peaks 3–5x higher.

### 3. Core components (10 minutes)
Sketch the main boxes: clients (web, mobile), API layer, the key services, data stores, caches, queues, third parties. Name each box's job in one line. Keep it simple, then add complexity only when a requirement demands it.

### 4. Data flow (8 minutes)
Walk through the most important user journey end to end. What happens synchronously while the user waits, and what happens in the background? What data is stored, and where?

### 5. Tradeoffs and failures (8 minutes)
This is where PMs shine. Discuss:
- Consistency vs speed ("Can the like count be slightly behind?").
- Build vs buy (payments, maps, notifications, AI models).
- Cost vs latency vs quality.
- What happens when each dependency fails, and how the product degrades.
- Security and privacy.

### 6. Metrics (3 minutes)
System health (latency, error rate, uptime) and product success (the user outcome), plus how you'd launch and iterate.

**Throughout:** draw or narrate clearly, check in with the interviewer, and explain jargon as if a non-technical stakeholder were listening.

## Worked example

**Question:** "Design a system for a ride-hailing app to show users their driver's live location."

**Sample answer (condensed):**

"**Requirements:** riders see the driver's position updating smoothly after a match, until pickup. Updates within a few seconds are fine; exact real time isn't needed. Privacy: location is only visible during an active trip. Out of scope: matching and pricing.

**Scale:** say 500,000 trips in progress at peak. If drivers send location every 4 seconds, that's about 125,000 location updates per second. That's write-heavy, so we shouldn't store every point in our main database.

**Components:** driver app (sends GPS), a location service that receives updates, an in-memory store holding each driver's latest position, a connection service that pushes updates to riders (WebSockets), the trip service (who's matched with whom), and a cheap storage pipeline for trip history.

**Data flow:** the driver app sends a position → the location service validates it and updates the in-memory store → the trip service knows rider R is matched to driver D → the connection service pushes D's location to R's app → the app animates the car smoothly between points.

**Tradeoffs and failures:**
- Update frequency vs battery and cost: every 4 seconds is a reasonable balance; slow it down when the driver is stationary.
- Push vs polling: pushing is efficient at this scale; polling as a fallback if the connection drops.
- If updates stop (tunnel, bad network), show the last known position with 'updated 30s ago' instead of a frozen car.
- Privacy: stop sharing at trip end, and keep detailed history only as long as needed for safety and disputes.

**Metrics:** update latency (p95 under 3 seconds), share of trips with gaps longer than 30 seconds, and the product metric: fewer 'Where's my driver?' calls and cancellations."

## Common mistakes

- **Drawing boxes before clarifying requirements.**
- **No numbers**, so design choices aren't grounded.
- **Over-engineering** with every buzzword (Kafka, microservices) without reasons.
- **Ignoring failure modes** and degraded experiences.
- **Forgetting the user** and product metrics.

## Interviewer tips

What "great" sounds like:

- "Before designing, let me pin down the core use cases and what 'fast' means here."
- "Rough numbers: about 125,000 writes a second, so this is write-heavy."
- "This part happens while the user waits; this part can happen later."
- "The tradeoff is freshness versus battery and cost, and I'd pick..."
- "If this component fails, the user sees... instead of an error."

## Practice questions

1. Design a system to show riders their driver's live location.
2. How would you approach a system design question in a PM interview? Walk me through your framework.
3. Design the backend for a simple polling feature in a messaging app.
