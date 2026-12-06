---
title: "Responsible AI and safety"
track: ai-pm
order: 8
level: AI PM
tags: [responsible ai, safety, bias, fairness, privacy, misuse, governance]
readTime: 6
summary: How PMs identify and reduce harms such as bias, privacy leaks and misuse, and build safety into the product process.
---

Responsible AI isn't a compliance checkbox at the end of a project. It's a product discipline: anticipating who could be harmed, designing to prevent it, measuring it, and having a plan when things go wrong. In AI PM interviews, it often separates strong candidates from great ones.

## Why interviewers ask this

Questions like "What could go wrong with this AI feature?", "How would you make sure this is fair?" or "Would you launch this?" test whether you think about impact beyond the happy path. Interviewers look for structured risk identification, concrete mitigations, measurement, and the judgement to delay or restrict a launch when risks are too high.

## The framework

### 1. Identify stakeholders and harms
Who's affected: users, non-users mentioned in content, vulnerable groups, the business, society? Common harm categories:
- **Bias and fairness:** unequal performance or outcomes across groups (language, gender, region, disability).
- **Privacy:** exposing personal data, training on data without consent, memorisation and leakage.
- **Misinformation:** confident wrong information in sensitive domains.
- **Harmful content:** toxic, dangerous or inappropriate outputs.
- **Misuse:** bad actors using the feature for fraud, harassment, spam or manipulation.
- **Over-reliance:** users trusting AI in situations where they shouldn't.
- **Security:** prompt injection, data exfiltration through tools.

### 2. Assess severity and likelihood
Prioritise by severity × likelihood × scale. High-stakes domains (health, finance, employment, legal, children) need a much higher bar.

### 3. Mitigate by design
- Restrict scope and capabilities to what's needed.
- Data minimisation, consent, and clear privacy controls.
- Safety filters on inputs and outputs, and refusal behaviour for harmful requests.
- Human review for consequential decisions.
- Transparency: label AI content, explain limitations.
- Rate limits and abuse detection.

### 4. Measure
- Safety and fairness evals: adversarial test sets ("red teaming"), and performance broken down by user group and language.
- Production monitoring: harmful-output reports, abuse patterns, complaint rates.

### 5. Govern and respond
- A launch review with clear criteria, and the right people involved (legal, privacy, trust and safety).
- A staged rollout and a kill switch.
- An incident response plan: who's on call, how to disable, how to communicate.
- Ongoing review as models, usage and regulation change.

## Worked example

**Question:** "We're building an AI feature that screens job applications and ranks candidates for recruiters. What risks do you see, and how would you handle them?"

**Sample answer:**

"This is high stakes. Employment decisions affect livelihoods, and many jurisdictions regulate automated hiring decisions. So I'd be cautious about the scope itself.

**Key risks:**
1. **Bias:** the model could learn historical biases, favouring certain names, schools, genders or regions, or penalising career gaps that correlate with caregiving.
2. **Over-reliance:** recruiters might reject candidates purely on the AI rank without reading applications.
3. **Lack of transparency:** candidates and recruiters can't understand why someone ranked low.
4. **Privacy:** CVs contain personal data, and we must handle it under data protection law.
5. **Gaming:** applicants could add hidden text to CVs to manipulate the AI (prompt injection).

**Mitigations:**
- **Scope:** reposition from 'ranking candidates' to 'summarising each application against the job's stated requirements', with evidence quotes. The recruiter makes every decision. No auto-rejection.
- **Fairness:** remove names, photos, ages and addresses before analysis; evaluate the system on test sets with matched candidates who differ only in demographic proxies, and require parity within a defined tolerance before launch; audit regularly.
- **Transparency:** show why each requirement was marked met or not met, with quotes from the CV; tell candidates AI assists the review, as many regulations require.
- **Security:** treat CV text as data, strip hidden text, and test against injection.
- **Governance:** legal review in each launch market, a staged rollout with willing customers, and a feedback channel for recruiters to flag unfair summaries.

**Launch decision:** I'd only launch once fairness evals pass and the product enforces human decisions. If we can't demonstrate parity, I'd ship a narrower tool, such as summarising applications without any scoring."

## Common mistakes

- **Treating safety as legal's job** at the end.
- **Only listing risks**, with no mitigations or measurement.
- **Ignoring non-users** who are affected (e.g. people mentioned in content).
- **One-time testing** instead of ongoing monitoring.
- **Never considering not launching**, or narrowing the scope.

## Interviewer tips

What "great" sounds like:

- "Let me start with who could be harmed, including people who aren't users."
- "In a high-stakes domain, I'd narrow the scope so humans make the decision."
- "I'd measure performance separately for different groups, not just on average."
- "We'd red-team it before launch and keep monitoring after."
- "If we can't pass the fairness bar, I'd ship a narrower version or not launch."

## Practice questions

1. We're building an AI tool that screens and ranks job applicants. What risks do you see, and how would you handle them?
2. How would you prevent an AI image generator in a social app from being used for harassment?
3. When would you decide not to launch an AI feature, even if it performs well on average?
