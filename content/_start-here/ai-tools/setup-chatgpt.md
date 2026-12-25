## Set up ChatGPT (about 10 minutes)

You'll build one Custom GPT that already knows your business, your voice, and your rules.

### 1. Fill in the foundation first
Complete `01-foundation/positioning-worksheet.md` and `01-foundation/voice-guide.md`. Rough answers beat blank ones.

### 2. Create a Custom GPT
1. In ChatGPT, open **GPTs → Create**, then switch to the **Configure** tab (skip the chat builder).
2. **Name:** "Marketing OS — [Your Business]."
3. **Instructions:** paste the full text of `01-foundation/voice-skill.md`, then add this line at the end:
   > Before any draft, read the knowledge files. Follow ai-use-policy.md. Mark any missing fact as [CONFIRM FACT].
4. **Knowledge:** upload your filled-in positioning worksheet and voice guide, `01-foundation/ai-use-policy.md`, and every `*-skill.md` file in this kit.
5. Add **conversation starters** that name the skills, e.g. "Use repurpose-skill on this transcript:"
6. Save it as **Only me** (or your workspace) unless you want it public.

### 3. Using skills
Custom GPTs don't load skills automatically. Call them by name: *"Run idea-to-draft-skill on these notes."* Because the skill files are in Knowledge, the GPT follows them.

Prefer Projects? ChatGPT **Projects** work too: put the same files in project files and the voice skill in project instructions.

{{#if setup:builder}}
### 4. Set up the repo
Run `python -m pip install -r automation/requirements.txt`, then `python automation/kit.py setup`. `README.md` covers the rest. Coding assistants that read `AGENTS.md` get the kit's rules automatically.
{{/if}}
