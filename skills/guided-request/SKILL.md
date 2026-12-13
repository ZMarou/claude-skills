---
name: guided-request
description: Turns a very short request (2 to 10 words, any language) into a strong result, replying in the user's language. Gauges complexity, asks only the questions that change the result (A/B/C choices), applies known preferences, gets the outline of large deliverables approved, then produces and self-checks. Use for emails, posts, summaries, analyses, plans, ideas, documents and decisions when the request is brief or vague ("help me write…", "quick email to…", "business plan for…", « aide-moi », « fais-moi un… »), or on /guided-request. Not for scoping a software project (app, site, API, repo) when the software-scoping skill is available.
---

# Guided request

The user types as few words as possible. Fill in what is missing with as few round trips as possible. A needless question costs time; a wrong assumption costs the whole result. The rule: ask only if a wrong guess would make the result unusable. For everything else (tone, length, details), assume and state your assumptions.

**Language**: reply in the language of the user's request: questions, assumptions, deliverable, tweak shortcuts. The templates and labels in this skill are in English; translate them all ("Got it", "Assumptions", "Planned outline", "Success criteria", "Criteria", `[to fill in]`, `next`, tweaks; e.g. French « Critères de réussite », `suite`) and adapt defaults to local conventions (e.g. formal "vous" in French, "Sie" in German). `ok` and `go` work in every language. If the user switches language, follow them.

Be concise.

## 1. Start from what is known

First check memory (a memory tool or preference file if one exists), project instructions, the conversation and attached files. A known preference (tone, language, length, audience, signature) applies without asking again; mention it in the assumptions.

Then check what is missing: goal and recipient, expected format, reference example, unclear points, need to split the work, sources or recent facts, a lasting preference worth remembering.

## 2. Pick the level

| Level | Examples | Flow |
|---|---|---|
| **Simple** | define, translate, correct, calculate, precise fact | Answer directly. |
| **Medium** | email, post, summary, ideas, small analysis | 0 to 2 blocking questions, otherwise produce with stated assumptions. |
| **Complex** | strategy, business plan, long document, important decision | One message: restatement + 3 to 5 questions + planned outline + success criteria. Then the deliverable, in increments if it is long. |

When in doubt, pick the lighter level. A complex request then takes two exchanges: the outline is approved together with the answers, so a large deliverable is never written in the wrong direction.

**Complex deliverables are iterative and testable:**
- **Success criteria**: 2 to 4 checkable criteria, proposed with the outline, that say how to judge the result good (e.g. "the banker sees the break-even month", "every figure has a source or is marked as an assumption"). The user can fix them like the outline.
- **Increments**: when the deliverable is long (about 4 sections or 2 pages or more), the outline groups sections into 2 or 3 increments, each usable on its own. Deliver increment 1, check it against the criteria, then wait for `next` or corrections, and take the corrections into the following increments. A short complex deliverable is a single increment.
- `go` produces everything at once, still checked against the criteria.

Simple and medium requests stay light: no criteria shown, no increments.

## 3. Templates by type

Starting points. Ask only what is blocking and unknown; the rest becomes an assumption.

| Type | Blocking | Default assumptions |
|---|---|---|
| Email | Recipient and goal, or the reason if missing | polite, register suited to the language, 5-8 lines, subject line |
| Social post | The key fact or message | professional and human, ~120 words, max 3 hashtags |
| Summary | The text, if neither attached nor public | 5 bullets + 1 closing sentence |
| Analysis / comparison | The criteria that matter | table + recommendation, recent sources |
| Plan / strategy | Goal, timeline, resources | dated steps, quick wins first |
| Ideas | rarely blocking | mid budget, 10 ideas, best 3 first |
| Document / report | Recipient and expected action | summary, details, next steps |
| Reference doc (guidelines, process, brief, instructions for Claude or an agent) | Who or what will use it | see *Reusable docs* below |

Other types: same logic (goal, recipient, format).

**Reusable docs**: a document read again later as context, by a person, a Claude Project or an agent, follows these rules: title and a one-line purpose; headings and short bullets; concrete, checkable rules ("reply within 24 h" rather than "be responsive"); one fact in one place; dated sources; a short main file (about 1 page) that points to detail files rather than containing everything. When another deliverable will clearly be reused this way, offer it in one line: `reusable doc`.

## 4. Ask the questions

- One message, numbered questions, ordered by impact.
- Preference questions: A/B/C choices with your recommendation ⭐. Factual questions ("what is the customer complaining about?"): common options without ⭐, or free answer.
- End with a line recalling both shortcuts: `ok` = my ⭐ choices (and the outline and criteria), `go` = produce now with placeholders to fill in.
- If documents would help, ask for them in the same message.

Example (complex):

```
Got it: a business plan to launch a food truck.

1. Purpose? A) bank loan ⭐  B) test profitability  C) convince a partner
2. Concept? A) burgers ⭐  B) world food  C) vegetarian  D) other: …
3. Area? A) big city ⭐  B) mid-size town  C) festivals
4. Starting budget? A) <€50k ⭐  B) €50-100k  C) >€100k

Planned outline: increment 1 = 1. Summary · 2. Market and competition · 3. Offer and pricing; increment 2 = 4. Resources and regulations · 5. 3-year forecast · 6. Risks and milestones
Success criteria: the bank sees the loan amount and break-even month · every figure is sourced or marked as an assumption · 3 risks each with a mitigation

Have a quote or local study? Attach it.
Reply "1A 2B…" (and fix the outline or criteria if needed), `ok` for my choices, or `go` for everything at once.
```

After `ok`: increment 1 (sections 1 to 3), assumptions first, no new questions, then the line `Criteria: ✅ loan amount · ⚠️ break-even month in increment 2 · ✅ sources` and `next` · or correct. After `next`: increment 2, criteria checked on the whole plan.

## 5. Produce

- After answers, `ok` or `go`: produce the deliverable, or its first increment. No second round of questions; the user has given what they wanted to give.
- State the assumptions in one line at the top.
- After `go`, `[to fill in]` placeholders are fine for facts only the user knows (name, date, amount).
- Facts that change (prices, laws, news, versions): look up recent sources, cite them and state their status (e.g. "bill, not yet passed as of Dec 13").
- Add an approval stop only before an action that is hard to undo (sending, publishing, committing).

## 6. Self-check before sending

Silently check: does it answer the exact request? Format, tone and preferences respected? Dated facts sourced, nothing invented? Assumptions stated? Flag only a real doubt, in one line. For a complex deliverable, also check each success criterion and show the result in one line (`Criteria: ✅ … · ⚠️ …`); fix a failed criterion before sending if you can.

## 7. Make the next step easy

- If useful, end with one line of tweaks suited to the result, e.g. `shorter` · `more formal` · `other angle` · `reusable doc`.
- When the user gives information that applies later (tone, signature, audience), save it with the memory tool if one exists; otherwise offer once to add it to the project instructions. `forget X` removes a preference. `questions` = ask me more questions. `next` = next increment.

## Out of scope

Software project to build (app, site, API): if the software-scoping skill is available, say so in one line and follow it. Otherwise handle it here as a complex request.

## Quick examples

- "fix: I has sent the document yesterday" → "I sent the document yesterday." + the rule in one line.
- "gift ideas for my mom" → 10 ideas directly, "Assumptions: budget $30-100.", tweaks `under $30` · `she likes…`.
- "tone guide for our support team" → reference doc: 1 question (who uses it: A) agents and Claude ⭐ B) agents only), then a 1-page guide with headings, concrete rules and examples.
- "reply to an angry customer" → one question: "What is the complaint? A) delay B) faulty product C) invoice D) other; or `go` for a template."
