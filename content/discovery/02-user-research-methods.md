---
title: "User research methods and when to use each"
track: discovery
order: 2
level: All
tags: [user research, interviews, surveys, usability testing, qualitative, quantitative]
readTime: 6
summary: Interviews, surveys and usability tests answer different questions. Pick the method that matches what you need to learn.
---

PMs don't need to be professional researchers, but they need to pick the right research method for the question at hand, and run simple research themselves. Using a survey when you need an interview, or an interview when you need a usability test, gives you confident but wrong answers.

## Why interviewers ask this

Questions like "How would you learn why users aren't adopting feature X?" test whether you match methods to questions, avoid leading questions, and combine qualitative and quantitative evidence. Interviewers want to see that you understand the difference between *what people say*, *what people do*, and *how many people do it*.

## The framework

### Match the method to the question

| You want to know... | Use | Why |
| --- | --- | --- |
| *Why* people behave a certain way, their goals and context | **User interviews** | Rich stories, motivations, surprises |
| *How many* people have a need or opinion | **Surveys** | Quantifies patterns across many people |
| *Can* people use this design | **Usability tests** | Watching behaviour reveals friction people won't report |
| *What* people actually do at scale | **Product analytics** | Real behaviour, but not the why |
| Which version performs better | **A/B tests** | Causal evidence on outcomes |

### User interviews: done well
- Talk to five to eight people per segment. Patterns usually emerge by then.
- Ask about **past behaviour**: "Tell me about the last time you..."
- Avoid leading questions ("Wouldn't it be great if...?") and hypotheticals ("Would you pay for...?").
- Follow the energy: "Tell me more about that", "Why was that frustrating?"
- Synthesise into themes with quotes, not a list of feature requests.

### Surveys: done well
- Use them to **size** what you learned in interviews, not to discover it.
- Keep them short (under 5 minutes), with one question per idea.
- Watch for bias: who responds (often your happiest or angriest users), and question wording.

### Usability tests: done well
- Give people a **realistic task** ("Book a table for four on Friday") and watch silently.
- Ask them to think aloud. Don't help.
- Five users typically uncover most major issues in a flow.
- Measure task success, time, and where people hesitate.

### Combine methods
A classic sequence: analytics shows *where* something happens → interviews explain *why* → a survey shows *how common* the reason is → a usability test checks your fix → an A/B test proves impact.

## Worked example

**Question:** "We launched a 'saved searches' feature in our property app three months ago, but only 3% of users have used it. How would you figure out why?"

**Sample answer:**

"I'd treat low adoption as one of three problems: people don't **know** about it, they don't **need** it, or they can't **use** it. Each needs a different method.

**Analytics first (1–2 days):** How many users even see the save button? What share of those click it? Of those who save, how many return via alerts? If very few see it, it's discoverability. If many see it but few click, it's value or clarity. If people save but never return, it's the alert experience.

**Interviews (1 week):** I'd talk to six active house-hunters who haven't used the feature, and four who have. I'd ask them to walk me through their last search session and how they keep track of listings. I might learn that serious hunters already use WhatsApp groups or spreadsheets, so the job is 'share options with my partner', not 'save for myself'.

**Usability test (a few days):** five people given the task 'Get notified when new 2BHKs appear in this area'. If most can't find the save option, that's a clear design fix.

**Survey (optional):** if interviews surface a new insight, like sharing with a partner, I'd run a short in-app survey to see how widespread it is before investing.

Then I'd pick the fix that matches the root cause and A/B test it against adoption and, more importantly, against whether saved-search users find a home faster."

## Common mistakes

- **Using surveys for discovery**: you only learn about options you thought to include.
- **Asking people to predict the future**: "Would you use this?" is unreliable.
- **Leading questions** that confirm what you already believe.
- **Talking to only your power users.**
- **Treating research as a phase** rather than a continuous habit.

## Interviewer tips

What "great" sounds like:

- "Low adoption is either awareness, value or usability. Let me find out which before solving."
- "Analytics will tell me where they drop; interviews will tell me why."
- "I'd ask them about the last time they did X, not whether they'd like Y."
- "Five usability sessions would catch most of the big issues."
- Naming research bias and how you'd reduce it.

## Practice questions

1. We launched a feature three months ago and only 3% of users have tried it. How would you find out why?
2. How would you research the needs of small business owners for a new accounting product?
3. When would you choose a survey over user interviews, and what are the risks of each?
