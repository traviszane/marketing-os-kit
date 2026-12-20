# Research Scout

A daily agent that looks for people working on, asking about or pointing out gaps in your research area.

**Code finds. AI triages. You decide.** The script collects and explains matches. `../research-scout-skill.md` judges them against your research agenda. Nothing contacts anyone.

## What it checks
| Source | What it finds |
| --- | --- |
| arXiv | New preprints that match your phrases |
| OpenAlex | Journal and conference papers, and preprints from other servers |
| Hugging Face Papers | Papers the community is sharing |
| Hugging Face models and datasets | New artifacts with your terms in their name |
| Hugging Face discussions | New threads on your repositories, and on any you choose to watch |
| Hacker News | Stories and comments that use your phrases |

It uses each site's public API. It doesn't read X, LinkedIn, Reddit, Discord or paywalled text, and for papers it sees titles and abstracts only. **Gaps described deep inside a paper won't show up.**

## Set it up (about 20 minutes)
1. Copy `scout.example.yaml` to `scout.yaml`. Replace the topics with yours, and add your lab's name and paper titles under `mentions`.
2. Run it from the repo root:
   ```bash
   pip install -r 06-trend-radar/requirements.txt
   python 08-research-lab/research-scout/scout.py
   ```
3. Open `digests/scout/`. If it's flooded, make your phrases longer, or add `must_include` words. If it's empty, add the words your field uses, not the words in your pitch.
4. Follow `builder-kit/README.md` to put the kit in a **private** GitHub repo. `daily-research-scout.yml` then runs every morning and opens an issue, only when there's something new.

To try a run again from scratch, delete `digests/scout/seen.json`.

## Have AI read it every day
The script makes no AI calls. To add daily triage, fill in `../research-agenda-template.md`, then schedule a daily task in an AI tool that can read the repo:

> Open the newest issue labeled research-scout. Use the research scout skill with our research agenda. Give me at most five things worth my time. Don't post or send anything.

## Limits
- It matches phrases, not meaning. Someone describing your problem in other words will be missed.
- A "possible gap" is a sentence that sounds like one. Some are already solved, and some are only a paper's introduction.
- OpenAlex shares a small free allowance between everyone on the same network. If it's often listed as "not checked," get a free key and save it as a repository secret named `OPENALEX_API_KEY`.
- GitHub pauses scheduled workflows in repos with no activity for 60 days.
