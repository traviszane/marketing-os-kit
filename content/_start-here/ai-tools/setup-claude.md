## Set up Claude (about 10 minutes)

You'll do two things: give Claude permanent context about your business, and install the kit's skills so Claude uses them when they fit.

### 1. Create a Claude Project for your marketing
1. In Claude, open **Projects → Create project**. Name it something like "Marketing OS."
2. Fill in `01-foundation/positioning-worksheet.md` and `01-foundation/voice-guide.md` first. Rough answers beat blank ones.
3. Upload both filled-in files to the project's **knowledge**, plus `01-foundation/ai-use-policy.md`.
4. Paste the full text of `01-foundation/voice-skill.md` into the project's **custom instructions**.

Every chat inside that project now starts with your positioning, voice, and rules.

### 2. Install the skills (recommended)
Every folder in this kit that ends in `-skill` is a finished Claude Skill: a `SKILL.md` with its name and description already filled in. Nothing to rename.

{{#if setup:builder}}
**In Claude Code:** from the kit's root folder, run:

```bash
python -m pip install -r automation/requirements.txt
python automation/kit.py setup
```

That installs the skills in `.claude/skills` and copies the example configs into place. Start a new session in the folder and ask for what you need. If you edit a skill later, run the command again.

{{/if}}
**In the Claude app:** zip one `-skill` folder at a time and upload it in Claude's skills settings. (Menu names shift; search the help center for "upload a skill" if you can't find it.)

Claude picks a skill up automatically when your request matches its description. You can also name it: *"Use repurpose-skill on this transcript."*
