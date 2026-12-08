# Creator Entity & Citation Checklist

When someone asks an AI tool *"who's good on [your topic]?"* or *"what does [your name] teach?"*, the engine has to be sure that **you** are one consistent person with a clear focus, and it needs something specific of yours worth citing. This checklist covers both.

## 1. Be one clear entity (AEO + AX)
- [ ] Pick one canonical name and use it everywhere (site, newsletter, YouTube, podcast, socials). Same spelling, same photo, same one-line bio.
- [ ] Your **About page** is the source of truth: who you are, what you make, who it's for, where to find you, how to work with you. Short declarative sentences, in text. Date it.
- [ ] Add `Person` JSON-LD to the About page (`schema-person.json`) with `sameAs` links to every profile you control.
- [ ] Every profile bio links back to your site and says the same thing in the same words as the first line of your About page.
- [ ] Your #1 action (subscribe, buy, book, hire) has a stable URL you can put in every bio.

## 2. Give engines something to cite (AEO)
AI answers cite specific, original material, not general takes.
- [ ] Name your recurring ideas or frameworks and give each its own page with a direct definition in the first paragraph.
- [ ] Publish your own numbers when you have them: audience survey results, experiments, before/after results (with permission).
- [ ] For each video or podcast episode, publish a text page with a summary, key points, and a transcript. Engines can't quote what they can't read.
- [ ] Turn your 5 most-asked audience questions into answer pages with `aeo-answer-skill.md`.
- [ ] YouTube: write real descriptions, add chapters, and upload accurate captions.

## 3. Make your offers agent-ready (AX)
- [ ] Products, courses, or services each have their own page with price, format, length, and who it's for, in plain text.
- [ ] Checkout or booking works without a pop-up covering it, and the button says exactly what happens next.
- [ ] Sponsorship or speaking info is on a public page (rates or "starting at," audience size you can verify, past partners with permission).
- [ ] `llms.txt` at your site root linking About, your best evergreen pieces, and your offers (`llms.txt.example`).

## 4. Get corroborated
- [ ] Guest on podcasts, newsletters, or panels where the host's page describes you in words close to your positioning.
- [ ] Ask collaborators to link to your About page (not just your social handle).
- [ ] Log testimonials in `05-customers/customer-proof-log.csv` and publish the specific ones (with permission).

Re-check quarterly: ask 3 engines "who is [your name]?" and "who should I follow for [your topic]?" Log results in `ai-visibility-tracker.csv`.
