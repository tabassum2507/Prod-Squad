---
title: "Writing a good PRD"
track: execution
order: 3
level: All
tags: [prd, product requirements, documentation, specs, communication]
readTime: 6
summary: What goes into a clear product requirements document, and how to keep it focused on problems, not just features.
---

A Product Requirements Document (PRD) aligns the team on what you're building, for whom, and why. A great PRD makes the problem crystal clear and leaves room for engineers and designers to find the best solution. A bad one is a feature wishlist nobody reads.

## Why interviewers ask this

"Walk me through how you'd write a spec for X" or "What goes into a good PRD?" test clarity of thinking and communication. Some companies give a take-home where you write a short PRD. Interviewers look for problem framing, user focus, clear success metrics, scoped requirements, and awareness of risks and open questions.

## The framework

A strong PRD typically has these sections:

1. **Title, owner, status, last updated.** Small, but signals a living document.
2. **Problem statement.** Who has the problem, what it is, evidence (data, quotes), and why it matters now.
3. **Goals and non-goals.** What success looks like, and explicitly what this project is *not* trying to do. Non-goals prevent scope creep.
4. **Success metrics.** Primary metric with a target, plus guardrails.
5. **Users and use cases.** Target users and the key scenarios (user stories or jobs).
6. **Requirements.** Prioritised (must / should / could), describing *what* the user needs to be able to do, not *how* to implement it. Include edge cases and acceptance criteria for the important ones.
7. **User experience.** Links to designs, flows or rough sketches.
8. **Technical considerations.** Dependencies, data, performance, privacy and security, and for AI features, model behaviour and evals.
9. **Launch plan.** Rollout stages, experiment design, communication, support readiness.
10. **Risks and open questions.** What could go wrong, and what's still undecided, with owners.
11. **Timeline and milestones** (at the level of confidence you actually have).

### Principles
- **Problem first.** If the problem section is weak, the rest won't save it.
- **Concise.** Two to five pages for most features. Link out to details.
- **Collaborative.** Write it with design and engineering, not for them.
- **Living.** Update it as decisions are made, with a decision log.

## Worked example

**Question:** "Write the key sections of a PRD for adding 'scheduled send' to an email app."

**Sample answer (condensed PRD):**

**Problem:** Professionals often write emails outside working hours but don't want to send them then, to respect colleagues' time or to time messages for impact. Today 18% of users in our survey say they save drafts and set reminders to send later, and 'send later' is our third most requested feature. Competitors offer it, so its absence is a reason enterprise trials cite for choosing others.

**Goals:** let users schedule an email in under 10 seconds; build trust that scheduled emails go out reliably.

**Non-goals:** recurring emails, send-time optimisation using AI, scheduling in shared inboxes (v2).

**Success metrics:** primary: 15% of weekly active users schedule at least one email within 60 days. Guardrails: delivery reliability of 99.9% on time, and no increase in 'email sent by mistake' support tickets.

**Use cases:** schedule a reply for tomorrow at 9am in the recipient's timezone; see and edit all scheduled emails; cancel a scheduled email.

**Requirements:**
- **Must:** schedule from the send button with presets (tomorrow morning, Monday 9am) and a custom time; a 'Scheduled' folder; edit or cancel before send; work if the device is offline (scheduling server-side).
- **Should:** show the recipient's local time when known.
- **Could:** 'Send if no reply' follow-ups.
- **Acceptance criteria:** a scheduled email sends within 1 minute of its time; cancelled emails never send.

**Risks and open questions:** timezone handling for travellers (owner: engineering lead); how scheduled emails interact with undo-send (owner: design).

**Launch:** internal dogfood → 5% of users → 50% → 100%, watching reliability and support tickets.

## Common mistakes

- **Solution-first PRDs** with no problem or evidence.
- **No non-goals**, inviting endless scope creep.
- **Vague metrics** ("improve engagement").
- **Specifying implementation** details engineers should decide.
- **Writing it alone** and "handing it over".
- **Never updating it** after kickoff.

## Interviewer tips

What "great" sounds like:

- "The most important section is the problem statement, with evidence."
- "Non-goals are as important as goals: they protect the team's focus."
- "I'd describe what the user needs to do, and let engineering propose how."
- "Acceptance criteria for the risky parts, like timezones, prevent surprises."
- "I'd keep a decision log so the PRD stays the source of truth."

## Practice questions

1. Write the key sections of a PRD for adding scheduled send to an email app.
2. What makes a PRD bad, and how would you fix one you inherited?
3. How would a PRD for an AI feature differ from one for a traditional feature?
