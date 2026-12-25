## Set up Gemini (about 10 minutes)

You'll build a Gemini **Gem**: a saved assistant with your instructions and files baked in.

### 1. Fill in the foundation first
Complete `01-foundation/positioning-worksheet.md` and `01-foundation/voice-guide.md`. Rough answers beat blank ones.

**No-Code tip:** paste them into Google Docs. Gems can read files from Drive, so you can keep editing the Doc and the Gem stays current.

### 2. Create a Gem
1. In Gemini, open **Gems → New Gem** (in the Gem manager).
2. **Name:** "Marketing OS — [Your Business]."
3. **Instructions:** paste the full text of `01-foundation/voice-skill.md`, then add:
   > Before any draft, read the attached files. Follow ai-use-policy.md. Mark any missing fact as [CONFIRM FACT].
4. **Knowledge:** add your positioning worksheet and voice guide, `01-foundation/ai-use-policy.md`, and every `*-skill.md` file in this kit.
5. Save, then test it with: *"Run idea-to-draft-skill on: [paste a rough idea]."*

### 3. Using skills
Call skills by file name in your prompt. If you want one Gem per job, make a second Gem whose instructions are a single skill file (e.g. a "Repurposer" Gem).

{{#if setup:builder}}
### 4. Set up the repo
Run `python -m pip install -r automation/requirements.txt`, then `python automation/kit.py setup`. `README.md` covers the rest. Coding assistants that read `AGENTS.md` get the kit's rules automatically.
{{/if}}
