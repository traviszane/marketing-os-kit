## Set up Claude (about 10 minutes)

You'll do two things: give Claude permanent context about your business, and turn the kit's `*-skill.md` files into reusable skills.

### 1. Create a Claude Project for your marketing
1. In Claude, open **Projects → Create project**. Name it something like "Marketing OS."
2. Fill in `01-brand-foundation/positioning-worksheet.md` and `01-brand-foundation/voice-guide.md` first. Rough answers beat blank ones.
3. Upload both filled-in files to the project's **knowledge**, plus `07-guardrails/ai-use-policy.md`.
4. Paste the full text of `01-brand-foundation/voice-skill.md` into the project's **custom instructions**.

Every chat inside that project now starts with your positioning, voice, and rules.

### 2. Turn skill files into Claude Skills (optional, recommended)
Each `*-skill.md` file in this kit is written to work as a Claude Skill. To convert one:
1. Make a folder named after the skill (e.g. `repurpose-skill/`).
2. Copy the file into it and rename it `SKILL.md`.
3. Add this frontmatter to the very top:
   ```yaml
   ---
   name: repurpose-skill
   description: Turn one core asset into five channel-native pieces. Use when I paste a transcript, post, or memo and ask for repurposed content.
   ---
   ```
4. Zip the folder and upload it under Claude's **Settings → Capabilities → Skills**. (Menu names shift occasionally; search the help center for "upload a skill" if it moved.)

Claude will pick the skill up automatically when your request matches its description.
