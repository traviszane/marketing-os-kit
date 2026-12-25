# AX Readiness Checklist (Agent Experience)

AI agents increasingly visit sites for people: "find me a colorist near Condesa open Saturday," "compare these three invoicing tools on price," "book the earliest slot." Agents read pages the way a screen reader does, mostly through text, links, labels, and structured data. If a human with a screen reader would struggle, an agent will too.

Do this once (about 60 minutes), then re-check whenever you redesign.

## 1. Can machines reach the page?
- [ ] Key pages (home, pricing/services, about, contact/booking, FAQ) return real text without needing JavaScript to render it. Test: view the page source and confirm your main copy is in it.
- [ ] `robots.txt` doesn't accidentally block the AI search crawlers you want citing you. Common ones: `OAI-SearchBot` and `ChatGPT-User` (ChatGPT), `Claude-SearchBot` and `Claude-User` (Claude), `PerplexityBot` and `Perplexity-User` (Perplexity), and `Googlebot` (Google AI Overviews uses normal Search crawling).
- [ ] Decide separately about **training** crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`). Blocking them is a business choice; it doesn't remove you from AI search answers. Write your decision down so it stays consistent.
- [ ] You have an XML sitemap, and it's listed in `robots.txt`.
- [ ] Your site is verified in Google Search Console **and** Bing Webmaster Tools. Several AI search products draw on Bing's index.

## 2. Can machines understand the facts?
- [ ] Every important fact is in plain text, not only in an image, PDF, or video: prices or "starting at," hours, location or service area, what's included, who it's for, how to start.
- [ ] One canonical **facts page** (often "About" or "Pricing") states the basics in short declarative sentences. AI answers love quoting these.
- [ ] Structured data (JSON-LD) on the right pages. Use the schema template in this folder for your business type, plus `FAQPage` on FAQ sections.
- [ ] Each page has one clear `<h1>`, a descriptive `<title>`, and a meta description that states the actual takeaway.
- [ ] Facts match everywhere: website, Google Business Profile / app store / marketplace listings, social bios, directories. Conflicting facts make engines hedge or skip you.
- [ ] Pages that change (pricing, policies, schedules) show a visible "last updated" date.
- [ ] `llms.txt` at your site root (see `llms.txt.example`).

## 3. Can an agent finish the task?
Pick your #1 action (book, buy, request a quote, start a trial, subscribe) and test it.
- [ ] The action has a direct, stable URL (e.g. `/book`, `/pricing`, `/signup`), linked in plain text from the homepage.
- [ ] Buttons and links say what they do ("Book a 60-min consultation," not "Click here").
- [ ] Every form field has a visible label. No placeholder-only fields.
- [ ] No pop-up, cookie wall, or chat widget covers the main action on load.
- [ ] Prices and availability are visible **before** login or email capture where possible.
- [ ] Ask an AI tool with browsing to do the task: *"Go to [site] and find the price for [service] and how to book it."* Note where it got confused. Fix that page first.

## 4. Is the outside world corroborating you?
Answer engines trust facts that other sites repeat.
- [ ] Listed accurately on the 2–3 directories or marketplaces that matter in your category.
- [ ] Recent reviews or testimonials that mention specific services/outcomes (not just "great!").
- [ ] At least one third-party page (press, podcast, partner, community thread) describes what you do in words close to your positioning statement.

---
Log fixes and re-checks in `ai-visibility-tracker.csv` so you can see what moved the needle.
