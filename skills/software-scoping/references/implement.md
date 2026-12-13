# Coding mode (`implement US-n`, `fix action n`)

Read after SKILL.md, whose rules (language, approval stops) still apply.

1. Reread the US or action, its criteria, linked BRs, CLAUDE.md (root and folder), the docs it points to and the relevant code.
2. Show the plan in 5 to 10 lines (files touched, planned tests, assumptions) and wait for `ok`, except for S or after `go`. Changing a plan costs one line; changing written code costs a rewrite.
3. Write the tests first (one per criterion, one per BR) and check that they fail.
4. Implement the full slice until they pass, staying within the US scope. If the code shows that a BR, a US or a technical choice is wrong, stop and follow *Going back* in SKILL.md.
5. Run lint and tests.
6. Update the docs the change touched: backlog status, BRs, API, architecture, new commands or conventions in CLAUDE.md, an ADR for any structural choice. The US is done only then.
7. Summarize files changed, tests added, docs updated, what is left.
8. Offer "Next: `implement US-n+1`", or `review` when it was the last US of the iteration.
