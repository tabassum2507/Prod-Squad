---
title: "Designing UX for AI products"
track: ai-pm
order: 7
level: AI PM
tags: [ai ux, uncertainty, feedback loops, human in the loop, design, trust]
readTime: 6
summary: Patterns for designing AI experiences that handle uncertainty, learn from feedback and keep humans appropriately in control.
---

AI products break a core assumption of traditional UX: that the system behaves the same way every time. Outputs vary, can be wrong, and improve with feedback. Great AI UX sets the right expectations, makes errors cheap, and keeps the human appropriately in control.

## Why interviewers ask this

"How would you design the experience for an AI feature?" is a common AI PM product sense question. Interviewers look for awareness of AI-specific design challenges: communicating uncertainty, choosing the right level of automation, capturing feedback, handling failures gracefully, and onboarding users to a new interaction model.

## The framework

### 1. Choose the right level of automation
A spectrum, matched to the cost of errors and user trust:
- **Suggest:** the AI offers options; the user decides (autocomplete, suggested replies).
- **Draft:** the AI creates; the user reviews and edits (email drafts, summaries).
- **Act with confirmation:** the AI prepares an action; the user approves (sending, booking, paying).
- **Act autonomously:** the AI acts, with logs and undo (low-risk, high-volume tasks).
Start lower on the spectrum and increase autonomy as quality is proven.

### 2. Set expectations
- Explain what the AI can and can't do, in the moment, not in a help article.
- Show examples of good prompts or use cases (empty states matter enormously).
- Label AI-generated content clearly.

### 3. Communicate uncertainty
- Show sources and citations.
- Use language that reflects confidence ("Based on your last three invoices...").
- Highlight parts that need checking (numbers, names, dates).
- Offer alternatives instead of one confident answer when appropriate.

### 4. Make errors cheap
- Easy editing, regenerating and undo.
- Previews before applying changes.
- Graceful fallbacks: "I couldn't find that. Here's how to reach support."

### 5. Build feedback loops
- **Explicit feedback:** thumbs up/down, "What went wrong?" options.
- **Implicit signals:** edits, acceptance rate, regenerations, abandonment, copy actions.
- Close the loop: use feedback for evals and improvement, and tell users their feedback matters.

### 6. Human in the loop by design
For high-stakes decisions, design clear review steps, show what the AI did and why, and make escalation to a human easy.

### 7. Handle latency
Stream outputs, show progress for multi-step tasks ("Searching your docs... Drafting..."), and let users keep working while the AI runs.

## Worked example

**Question:** "Design the experience for an AI feature that drafts replies to customer emails for small business owners."

**Sample answer:**

"**User:** a small business owner (say, a bakery) handling 30–50 customer emails a day about orders, custom cakes and complaints. Their goal: respond quickly and well, without sounding robotic.

**Automation level:** **draft**, not auto-send. Customer relationships are their business, and errors (a wrong price or a promise they can't keep) are costly. Later, we might offer auto-send for simple categories like 'Thanks for your order', after users opt in.

**Flow:**
1. When they open an email, a draft reply appears in the reply box, labelled 'AI draft. Review before sending', plus a one-line summary of the customer's request.
2. **Grounding:** the draft uses their price list, order history and FAQ. Facts pulled from these are subtly highlighted, and hovering shows the source ('From your price list'). Prices and dates are highlighted for checking.
3. **Control:** quick buttons: 'Shorter', 'Warmer', 'More formal', 'Regenerate'. They can edit inline.
4. **Uncertainty:** if the AI lacks information (a custom cake price not in the list), it leaves a clear placeholder, '[Add price for 3-tier cake]', instead of guessing.
5. **Sensitive emails:** for complaints, the draft opens with empathy and suggests options, but never offers refunds unless the owner has set a policy.

**Onboarding:** in setup, users upload their price list and FAQs, and choose a tone by picking from three sample replies.

**Feedback loops:** track how much users edit drafts (edit distance), send rate without edits, and regenerations; ask 'What was wrong?' on thumbs-down. Learn the owner's style from their edits over time.

**Success metrics:** median time to reply, share of drafts sent with minor edits, and customer satisfaction. Guardrail: complaints about incorrect information."

## Common mistakes

- **Full automation too early** for high-stakes actions.
- **A blank chat box with no guidance.**
- **Hiding AI involvement** from users.
- **Expressing everything with the same confidence.**
- **No feedback mechanism**, or collecting feedback and never using it.
- **Ignoring latency** in the experience.

## Interviewer tips

What "great" sounds like:

- "I'd start with drafts, not auto-send, because errors here are costly."
- "When the AI doesn't know, it leaves a placeholder rather than guessing."
- "Edit distance tells us more about quality than thumbs up."
- "Empty states and examples teach users what the AI is good at."
- "We'd raise autonomy category by category, as quality is proven."

## Practice questions

1. Design the experience for an AI feature that drafts replies to customer emails for small business owners.
2. How would you communicate uncertainty in an AI feature that predicts delivery times?
3. What feedback signals would you collect from an AI writing assistant, and how would you use them?
