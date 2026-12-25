# Worked Example: One Launch, Start to Finish

**Tidewell, its model "Brook-8B" and every number here are fictional.** They were made up to show the method. Don't cite them.

Tidewell sells an inference server. Version 2.4 adds prefix caching. Marketing has a changelog, a benchmark and an excited Slack message.

| Step | File | What to notice |
| --- | --- | --- |
| 1 | `1-raw-notes.md` | The best detail and the worst claim are in the same thread. |
| 2 | `2-claims-check.md` | "3x faster" doesn't survive the arithmetic. A better claim does. |
| 3 | `3-launch-post.md` | The regression is in the results table, not hidden. |
| 4 | `4-decisions.md` | Why the less exciting version is the stronger one. |

`rejected-draft.md` is the version nobody published. `claims-register.csv` holds the claims that were approved.
{{#if setup:builder}}

## Watch the check catch it
```bash
python automation/claims-check.py 05-launch/example/rejected-draft.md --register 05-launch/example/claims-register.csv
python automation/claims-check.py 05-launch/example/3-launch-post.md --register 05-launch/example/claims-register.csv
```
The first fails, with a reason for each claim. The second passes.
{{/if}}
