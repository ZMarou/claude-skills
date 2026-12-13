# Evaluations

- `software-scoping.json`, `guided-request.json`: one case per entry, in Anthropic's format (`query`, `files`, `expected_behavior`), plus `follow_up` for the user's next turns. `skills: []` means no skill should trigger.
- `fixtures/padel/`: a small repo with planted issues (fake plaintext key, SQL interpolation, unverified identity, stale CLAUDE.md). Copy it before use; the cases never modify it.

How to run: give each model (Haiku, Sonnet, Opus) both skills and each query in a fresh conversation, then check every expected behavior. There is no built-in runner.
