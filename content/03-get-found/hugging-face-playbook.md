# Hugging Face Playbook for AI Infrastructure

Developers often meet infrastructure through a model: they find one on Hugging Face, then look for a way to run, tune, evaluate or store it. If your name and a working command are on that page, you're part of the decision. If not, someone else is.

Features and partner programs change. Check Hugging Face's current documentation before you commit engineering time.

## 1. Pick your role
Choose one first. Trying all four gets you four thin pages.

| You are | Your job on the Hub | Start with |
| --- | --- | --- |
| **Serving or inference** | Make popular models run well with you | Tested configs and benchmark cards for the 5 models your users ask for |
| **Training or tuning** | Be the tool named in the model cards | Recipes, plus a tag added automatically when users upload |
| **Data, vector or retrieval** | Own a useful dataset or embedding workflow | One maintained dataset with a real card |
| **Evaluation or observability** | Be how people compare | A transparent leaderboard or evaluation dataset others can rerun |

**Our role:** [one]  **The models our users ask for most:** [five]

## 2. Fix the foundation (week 1)
Use `hugging-face-audit-skill.md`.
- [ ] The organization page says what you do, who it's for and the first thing to try.
- [ ] Every repository has a license, task tag, library tag, runnable code and stated limits.
- [ ] Cards link to the matching docs page, not to your homepage.
- [ ] Abandoned repositories say they're abandoned, and link to the replacement.
- [ ] One named person answers discussions within two working days.

## 3. Be where the model is (weeks 2–6)
In rough order of effort:
1. **Publish something tested.** A quantized or optimized version of a popular model, with a benchmark card, quality check, exact command and the original license respected. Don't upload dozens of untested variants.
2. **Offer a fix upstream.** If a popular model's card lacks a working command for your tool, open one small pull request on that card. Ask first if the maintainers haven't accepted similar ones. Never mass-post.
3. **Tag what your tool makes.** If your library saves or uploads models, have it write the `library_name` and a minimal card. Every upload then helps the next person find you. Tell users, and let them turn it off.
4. **Get your library recognized.** Hugging Face documents how libraries integrate with the Hub, including code snippets on model pages and download counting.
5. **Ship one demo (Space)** that shows your difference in under a minute. Put its limits on the page, and watch the running cost.
6. **Look at inference providers and deployment integrations** if you host models. This is a partnership and an engineering project, not a marketing task.

## 4. Model launch days
When a major open model is released, people search for how to run it within hours.
- [ ] Keep a watch list of model families, and a person on call for launches.
- [ ] Have a page template ready: model, version tested, hardware, command, known problems, benchmark card.
- [ ] Publish **only** after it has run. "We're testing it, here's what fails so far" is also useful.
- [ ] Update the same page as support improves, and date each change.

## 5. Take part without being a pest
- Answer the question before mentioning your product, and say where you work.
- If another tool fits better, say so.
- Never ask for likes, trade them or use second accounts.
- Report benchmark problems in someone else's repository privately or politely, with steps to reproduce.

## 6. Measure what matters
| Measure | Why | Watch out |
| --- | --- | --- |
| Models published **by others** with your tag | Shows real adoption | Count distinct publishers, not only models |
| Median time to first reply | You control it | Closing isn't answering |
| Visits from Hugging Face to docs, then a first successful call | Shows the page worked | Use your own analytics |
| Downloads | Rough reach | Automated jobs inflate them. They aren't users |
| Likes and trending | Attention | Fades in days |

**Baseline, [date]:** models by others [ ] · median reply time [ ] · referred first calls per month [ ]

## 7. Stop if
After 90 days: no models by others, no referred first calls and no useful discussions. Keep the foundation from section 2 and put the rest of the time elsewhere.
