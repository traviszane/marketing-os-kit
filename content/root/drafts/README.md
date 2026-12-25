# Drafts

Put posts here as Markdown and open a pull request. The claims check runs on every file except this one:

```bash
python automation/claims-check.py
```

It fails when a number or a superlative ("fastest," "best-in-class") isn't an approved claim in `02-proof/claims-register.csv`, when the claim has expired, or when a draft leaves out a condition listed under `must_say`.

- **Fix the draft or the evidence, not the check.** If the claim is real, add it to the register with a source, an owner and an expiry date.
- **Not a claim about you?** End the line with `<!-- claims-ok: the reason -->`. The reason shows up in the check's output.
- It only checks numbers with a unit or a currency, and a list of common superlatives. It doesn't judge whether a sentence is true.
