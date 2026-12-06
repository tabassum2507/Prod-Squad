---
title: "When to use AI (and when not to)"
track: ai-pm
order: 2
level: AI PM
tags: [ai fit, problem fit, ai strategy, use cases, rules vs ai]
readTime: 6
summary: A practical test for whether a problem actually needs AI, or would be better solved with rules, search or a plain old form.
---

"Let's add AI" is not a strategy. Great AI PMs start from the user problem and ask whether AI is the best tool, then choose the simplest approach that works. Sometimes the answer is a rule, a filter or better search.

## Why interviewers ask this

AI PM interviews test judgement about problem–solution fit: "Our CEO wants AI in the product. Where would you use it?" or "Would you use AI for X?". Interviewers want to see you resist hype, identify where AI's strengths match real user pain, and recognise when errors are too costly or a simpler solution exists.

## The framework

### 1. Start from the user problem
What job is the user trying to do, and where is the friction? If you can't name the pain, AI won't fix it.

### 2. Check for AI-shaped problems
AI (especially LLMs) is a strong fit when:
- **Inputs are unstructured:** natural language, documents, images, audio.
- **The task needs judgement or generation:** summarising, drafting, classifying, extracting, answering open-ended questions.
- **Rules would be too many or too brittle** to write by hand.
- **Personalisation at scale** adds value.
- **"Good enough" is valuable**: a strong draft or suggestion saves time even if imperfect.

### 3. Check for red flags
AI is a poor fit, or needs heavy safeguards, when:
- **Errors are costly and hard to detect** (medical dosing, legal filings, financial transactions) without human review.
- **Deterministic correctness is required:** calculations, compliance rules, access control.
- **A simple rule or UI solves it:** if 'if X then Y' works, use it.
- **There's no data or context** to ground the model.
- **Unit economics don't work:** cost per task exceeds the value.
- **Users need explainability** that the model can't provide.

### 4. Choose the simplest approach that works
Rules → traditional ML (classification, ranking) → LLM with prompting → LLM with retrieval → fine-tuned model → agents. Move right only when needed.

### 5. Define success and the human role
What's the measurable outcome? Is AI fully automating, assisting (human in the loop), or just suggesting? Match the autonomy to the cost of errors.

## Worked example

**Question:** "Our CEO wants to add AI to our expense management app. Where would you use it, and where wouldn't you?"

**Sample answer:**

"I'd map the user journey and look for AI-shaped pain. Users: employees submitting expenses, managers approving them, finance teams auditing.

**Strong fits:**
1. **Receipt extraction:** photos of receipts are unstructured, and manually typing merchant, amount, date and category is the top complaint. Vision and language models are good at extraction, and errors are easy for the user to spot and fix on a confirmation screen. High value, low risk.
2. **Policy Q&A for employees:** 'Can I expense a client dinner over ₹5,000?' A grounded assistant answering from our company policy documents, with citations, would reduce questions to finance.
3. **Anomaly summaries for finance:** summarise unusual spending patterns in plain language for the monthly review, with links to the underlying transactions.

**Poor fits, or not AI-first:**
1. **Approving or rejecting expenses automatically:** money and fairness are at stake, and errors are hard to detect. AI could *flag* risks for a human, but the decision stays with a person and with explicit rules.
2. **Policy enforcement rules** (limits per category): deterministic rules are cheaper, explainable and always correct. No LLM needed.
3. **Currency conversion and totals:** use code, not a model.

**Priority:** I'd start with receipt extraction. It addresses the biggest pain, it's measurable (time to submit, correction rate), and errors are visible and cheap. Then policy Q&A."

## Common mistakes

- **Starting from the technology** instead of user pain.
- **Using an LLM where a rule works.**
- **Full automation of high-stakes decisions.**
- **Ignoring cost per task.**
- **No plan for errors** or for measuring quality.

## Interviewer tips

What "great" sounds like:

- "Let me find where the user pain is unstructured and judgement-heavy."
- "If a rule can do it reliably, I'd use a rule."
- "Errors here are visible and cheap, so this is a safe place to start."
- "AI should assist this decision, not make it, because errors are costly and hard to detect."
- "I'd move up the complexity ladder only when the simpler approach fails our evals."

## Practice questions

1. Our CEO wants to add AI to our expense management app. Where would you use it, and where wouldn't you?
2. Would you use an LLM to decide which loan applications to approve? Why or why not?
3. Pick a product you use daily. Where would AI genuinely help, and where would it make things worse?
