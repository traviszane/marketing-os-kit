# Daily Scout

Looks every morning for people working on, asking about or stuck on the problems you care about.

**Code finds. AI triages. You decide.** The script collects matches and explains each one. The scout skill in `06-signals/` judges them. Nothing contacts anyone.

## What it can check
| Source | What it finds | Best for |
| --- | --- | --- |
| GitHub issues | People hitting your problem in public projects | Companies |
| Hacker News | Stories and comments that use your phrases | Everyone |
| Hugging Face discussions | New threads on your repositories, and on any you watch | AI companies, labs |
| Hugging Face papers | Papers the community is sharing | AI companies, labs |
| arXiv | New preprints | Labs |
| OpenAlex | Journal papers, and preprints from other servers | Labs |
| Hugging Face models and datasets | New artifacts with your terms in their name | Labs |

The example config turns on the ones that suit your kit. It uses each site's public API, and it doesn't read X, LinkedIn, Reddit, Discord or paywalled text. For papers it sees titles and abstracts only.

## Set it up (about 20 minutes)
1. Run `python automation/kit.py setup`. It copies `scout.example.yaml` to `scout.yaml`.
2. Edit `scout.yaml`: replace the topics with yours and add your names under `mentions`.
3. Try it from the repo root:
   ```bash
   python automation/scout/scout.py
   ```
4. Open `digests/scout/`. If it's flooded, make your phrases longer or add `must_include` words. If it's empty, use the words people type when they're stuck, not the words in your pitch.
5. Push the kit to a **private** GitHub repo. `daily-scout.yml` then runs every morning and opens an issue, only when there's something new.

To start again from scratch, delete `digests/scout/seen.json`.

## Have AI read it every day
The script makes no AI calls. To add daily triage, schedule a task in an AI tool that can read the repo:

> Open the newest issue labeled daily-scout. Use the scout skill in 06-signals. Give me at most five things worth my time. Don't post or send anything.

## Limits
- It matches phrases, not meaning. Someone describing your problem in other words will be missed.
- An "unsolved problem" is a sentence that sounds like one. Some are already solved.
- From GitHub, it reports only issues where someone is stuck or asking for something. Most issues are a team's own to-do list.
- GitHub search without a token is slow. In GitHub Actions a token is provided automatically.
- OpenAlex shares a small free allowance between everyone on the same network. If it's often "not checked," get a free key and save it as a repository secret named `OPENALEX_API_KEY`.
- GitHub pauses scheduled workflows in public repos with no activity for 60 days.
