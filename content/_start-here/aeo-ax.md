## AEO + AX: the baseline everyone needs

More people now ask an AI before they ask Google, and some send an AI agent to do the comparing for them. Two terms you'll see in this kit:

- **AEO (Answer Engine Optimization):** being the accurate, cited answer when someone asks ChatGPT, Perplexity, Claude, Gemini, or Google AI Overviews about your category.
- **AX (Agent Experience):** making your site easy for AI agents to read and act on: facts in plain text, structured data, labeled forms, and a direct link for your main action.

Everything for both lives in `03-get-found/`. Start with `03-get-found/README.md`. Even if it isn't your #1 bottleneck, do this baseline in your first month:

{{#if business:local}}
1. Make your Google Business Profile and other listings match your website exactly (`03-get-found/gbp-ai-search-checklist.md`).
2. Add `03-get-found/schema-local-business.json` to your homepage and put prices or "starting at" in plain text.
3. Ask ChatGPT and Perplexity "best [your service] in [your area]" once a month and log it in `03-get-found/ai-visibility-tracker.csv`.
{{/if}}

{{#if business:startup|scaleup|infra}}
1. Put pricing, docs, and security facts on public pages in plain text (`03-get-found/startup-aeo-ax-playbook.md`, sections 2–3).
2. Publish one fair comparison page for your most-mentioned competitor (`03-get-found/comparison-page-template.md`).
3. Ask the engines "best [category] for [use case]" monthly and log it in `03-get-found/ai-visibility-tracker.csv`. Update `llms.txt` with every launch.
{{/if}}

{{#if business:lab}}
1. Give every paper its own page, with the main result and main limitation as plain text (`03-get-found/lab-discoverability-checklist.md`).
2. Add `03-get-found/schema-research-article.json` to each paper page.
3. Ask the engines "what did [your paper] find, and what are its limits?" monthly and log it in `03-get-found/ai-visibility-tracker.csv`. Look for overstated answers, not only missing ones.
{{/if}}

{{#if business:creator}}
1. Make your name, photo, and bio identical everywhere, all linking to one About page with `03-get-found/schema-person.json`.
2. Turn your signature idea into a page with a quotable first paragraph (`03-get-found/aeo-answer-skill.md`).
3. Ask the engines "who should I follow for [your topic]?" quarterly and log it in `03-get-found/ai-visibility-tracker.csv`.
{{/if}}
