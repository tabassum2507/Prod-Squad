---
title: "Problem framing and Jobs To Be Done"
track: discovery
order: 1
level: All
tags: [jobs to be done, jtbd, problem framing, discovery, user needs]
readTime: 6
summary: Frame the right problem before solving it, using Jobs To Be Done to see what users are really hiring your product for.
---

The most expensive mistake in product is solving the wrong problem well. Problem framing is the discipline of getting the problem right first, and Jobs To Be Done (JTBD) is one of the most useful lenses for doing it.

## Why interviewers ask this

Discovery questions ("A stakeholder wants feature X, what do you do?", "How would you figure out what to build for Y?") test whether you jump to solutions or dig for the underlying problem. Strong PMs reframe requests into problems, separate symptoms from causes, and understand the progress users are trying to make. Interviewers listen for curiosity, structured problem statements and the ability to push back constructively.

## The framework

### 1. Separate the request from the problem
A request ("add an export button") is a solution someone has already chosen. Ask "What are you trying to do when you need this?" and "What happens today instead?" until you reach the underlying need.

### 2. Use the Jobs To Be Done lens
People "hire" products to make progress in a specific situation. A job statement has three parts:

> **When** [situation], **I want to** [motivation], **so I can** [expected outcome].

Example: "When I'm presenting quarterly results to my VP, I want to pull the numbers into my own slides, so I can tell the story my way." Now "export button" is one of several possible solutions: an integration with slides, a shareable live dashboard, or presentation mode.

Jobs have three dimensions:
- **Functional:** the practical task.
- **Emotional:** how they want to feel (confident, not embarrassed).
- **Social:** how they want to be seen (competent in front of their VP).

### 3. Write a crisp problem statement
"[User] struggles to [job] because [obstacle], which causes [impact]. We'll know we've solved it when [measurable outcome]."

### 4. Size and prioritise the problem
How many users have this job? How often? How painful is the current workaround? What's the business impact of solving it?

### 5. Check your framing with evidence
Problem framing is a hypothesis. Validate it with interviews, data and support tickets before committing to a solution.

## Worked example

**Question:** "Your sales team says customers keep asking for an 'export to Excel' feature in our analytics dashboard. What do you do?"

**Sample answer:**

"I wouldn't build it straight away. 'Export to Excel' is a solution. I'd want to understand the job behind it.

First, I'd look at the evidence: how many deals mention it, which customer segments, and whether usage data shows people copying tables manually. Then I'd talk to five or six customers who asked for it, and ask them to walk me through the last time they needed it: what were they doing, who was it for, and what happened next?

Suppose I hear the same story repeatedly: 'Every Monday I put our numbers into a deck for my leadership meeting.' The job is: **when preparing a leadership update, I want to present our numbers in my own narrative, so I look on top of my business.** There's a functional part (getting data into slides), an emotional part (confidence), and a social part (looking competent to leadership).

Problem statement: 'Team leads struggle to get dashboard data into leadership updates because our charts can't be reused outside the product, which costs them about an hour a week and makes our product invisible to executives. We'll know we've solved it when weekly reports include our charts.'

Now I can compare solutions: Excel export is the simplest; a 'copy chart to slides' button may be better; a scheduled executive summary email might solve it best *and* put our brand in front of buyers. I'd probably ship a quick CSV export to unblock deals, while prototyping the executive summary as the bigger bet."

## Common mistakes

- **Taking requests literally** and building exactly what was asked.
- **Asking hypothetical questions** ("Would you use X?") instead of asking about past behaviour.
- **Writing vague jobs** like "I want a better experience".
- **Ignoring emotional and social dimensions**, which often drive adoption more than features do.
- **Refusing every request.** Sometimes a quick fix is right while you solve the deeper job.

## Interviewer tips

What "great" sounds like:

- "That's a solution. Let me understand the problem behind it."
- "Tell me about the last time you needed this," rather than "Would you like this?"
- A crisp job statement using when / I want to / so I can.
- "There's a functional job here, but the emotional job is what makes this urgent."
- Pragmatism: "I'd ship a small fix now to unblock sales, and pursue the bigger solution in parallel."

## Practice questions

1. Your sales team keeps asking for an "export to Excel" feature. What do you do?
2. Users say they want a dark mode. How would you decide whether it's the right problem to solve?
3. Describe the job that people hire a food delivery app to do. How does that change what you'd build?
