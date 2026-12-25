# Worked Example: From Paper to Public Post

**Marrow Hill Research, the paper, the dataset "CiteCheck-1k" and every number here are fictional.** They were made up to show the method. Don't cite them.

A small lab has a decent result and an excited first draft.

| Step | File | What to notice |
| --- | --- | --- |
| 1 | `1-source.md` | The results section is more careful than the draft post. |
| 2 | `2-claims-ledger.md` | "Without hurting accuracy" isn't what the data says. |
| 3 | `3-public-post.md` | The limit appears beside the result, and the post is still interesting. |
| 4 | `4-decisions.md` | What we gave up, and why it was worth it. |

`rejected-draft.md` is the version nobody published. `claims-register.csv` holds the claims that were approved.
{{#if setup:builder}}

## Watch the check catch it
```bash
python automation/claims-check.py 05-launch/example/rejected-draft.md --register 05-launch/example/claims-register.csv
python automation/claims-check.py 05-launch/example/3-public-post.md --register 05-launch/example/claims-register.csv
```
The first fails, with a reason for each claim. The second fails on one line only: the question the authors still have to answer.
{{/if}}
