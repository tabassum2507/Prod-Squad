---
title: "Reliability: uptime, SLAs, monitoring, incidents, graceful degradation"
track: technical
order: 8
level: PM
tags: [reliability, uptime, sla, slo, monitoring, incidents, graceful degradation]
readTime: 6
summary: What reliability targets mean, how teams detect and handle incidents, and the PM's role when things break, especially mid-launch.
---

Every product breaks eventually: a bad deploy, a database failure, a third-party outage, a traffic spike. Reliability is about how rarely it happens, how quickly you notice, how much of the product keeps working, and how well you communicate. PMs play a central role in the last three.

## Why interviewers ask this

"A critical service went down during a launch. What do you do?" is a classic execution and technical question. Interviewers look for calm prioritisation (users first), clear roles, communication, decision-making under pressure, and learning afterwards. They also probe whether you understand reliability targets and how to trade reliability work against features.

## The framework

### 1. Reliability targets
- **SLA (Service Level Agreement):** a promise to customers, often contractual: "99.9% monthly uptime".
- **SLO (Service Level Objective):** the internal target, usually stricter, like "99.95% of checkout requests succeed in under 1 second".
- **Error budget:** the downtime your SLO allows. 99.9% uptime still allows about 43 minutes a month. If you burn the budget, the team prioritises reliability over features.

| Uptime | Downtime per month |
| --- | --- |
| 99% | about 7 hours |
| 99.9% | about 43 minutes |
| 99.99% | about 4 minutes |

Each extra nine costs much more. Choose targets based on what users and the business actually need.

### 2. Monitoring and alerting
Track the signals users feel: **traffic, errors, latency, and saturation** (how full the system is), plus business metrics like orders per minute. Alert on symptoms ("checkout errors above 2%") rather than every internal blip.

### 3. Incident response

```mermaid
flowchart LR
    D["Detect<br/>alert or user reports"] --> T["Triage<br/>severity and impact"]
    T --> M["Mitigate<br/>rollback, flag off, failover"]
    M --> C["Communicate<br/>status page, support, stakeholders"]
    C --> R["Resolve<br/>root cause fix"]
    R --> P["Post-mortem<br/>blameless, action items"]
```

- **Mitigate first, investigate later.** Roll back the deploy, turn off the feature flag, fail over. Restore service, then find the root cause.
- **Clear roles:** an incident commander coordinates; engineers fix; someone owns communication. The PM often owns user and stakeholder communication and product tradeoffs.
- **Blameless post-mortems:** what happened, impact, timeline, root causes, and action items with owners.

### 4. Graceful degradation
Design so that when one part fails, the core still works. If recommendations are down, show popular items. If the payment provider is down, switch to a backup or offer cash on delivery. If search is slow, show recent searches. Decide in advance which features are essential.

## Worked example

**Question:** "A critical service went down during a launch. Walk me through what you do."

**Sample answer:**

"Say we're launching a new loyalty programme with a big marketing push, and 20 minutes in, the payments service starts failing for 30% of orders.

**1. Confirm and size it (first minutes):** check dashboards: error rates, affected platforms and regions, and order volume. 30% of orders failing at peak is a severity-one incident, so we declare it and the on-call engineer becomes incident commander.

**2. Mitigate first:** is it linked to the launch deploy? If so, roll back or turn off the loyalty feature flag immediately. Revenue and trust matter more than the launch timeline. If it's the payment provider, fail over to the backup provider if we have one.

**3. Communicate (my main job):**
- Pause the marketing push so we don't drive more traffic into a broken flow.
- Brief support with a script and an ETA for updates.
- In-app message for affected users: 'Payments are having trouble. Your cart is saved, please try again in a few minutes.'
- Update leadership every 30 minutes: impact, actions, next update.

**4. Resolve and recover:** once stable, relaunch carefully with a staged rollout. Consider compensating affected users, such as bonus loyalty points.

**5. Learn:** a blameless post-mortem within a few days. Maybe load testing missed the launch traffic pattern, or the flag didn't isolate the new code path. Action items get owners and dates."

## Common mistakes

- **Debugging the root cause before restoring service.**
- **Silence:** users, support and leadership left guessing.
- **Keeping the launch running** to "save" the campaign.
- **Blame-focused post-mortems**, which make people hide problems.
- **Chasing 99.999% everywhere** when users don't need it.

## Interviewer tips

What "great" sounds like:

- "Mitigate first: roll back or flip the flag, then investigate."
- "I'd pause the marketing push so we stop sending traffic into a broken flow."
- "My job in an incident is communication and product tradeoffs, not typing commands."
- "We'd do a blameless post-mortem with owners for every action item."
- "Which features are essential? Those get graceful fallbacks designed in advance."

## Practice questions

1. A critical service went down during a launch. Walk me through what you do.
2. Should our product target 99.9% or 99.99% uptime? How would you decide?
3. How would you design a food delivery app to keep working when the recommendation service fails?
