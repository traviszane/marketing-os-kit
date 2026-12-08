## Your first week: Product Launches

Goal: your next launch reads like a clear story about a real problem, not a changelog with exclamation points.

{{#if 04-launch-kit}}
**Day 1 — Fill the worksheet (20 min).** Pick your next feature, release, or offer. Complete `04-launch-kit/launch-narrative-worksheet.md`. If you can't fill in "Before vs. After," the launch isn't ready to announce.

**Day 2 — Dump the raw notes (10 min).** Paste the changelog, spec, or Slack thread into your AI tool with `04-launch-kit/announcement-rewrite-skill.md`. You'll get a social post, a customer email, and a site blurb.

**Day 3 — Proof pass (20 min).** Add one real proof point: a screenshot, a 15-second demo, or a customer quote from `05-customers/customer-proof-log.csv`. Run every draft past `07-guardrails/approval-checklist.md`.

**Day 4 — Make the long tail (15 min).** Run the approved email through `03-content-engine/repurpose-skill.md` for follow-up posts in the two weeks after launch.

**Day 5 — Ship, update the machine-readable layer, and log.** Publish, then run section 5 of `02-get-found/startup-aeo-ax-playbook.md`: dated changelog entry, docs page, pricing/JSON-LD if plans changed, and a launch FAQ linked from `llms.txt`. AI tools answer "does [you] do X?" from these pages. Log reactions and replies in the proof log; they're your next launch's opening line.
{{/if}}

{{#if !04-launch-kit}}
**Day 1 — Define the shift (20 min).** Write three lines: what changed, who feels it first, and what they can do now that they couldn't before. If you can't, the launch isn't ready.

**Day 2 — Draft from your notes (15 min).** Paste your notes into your AI tool with `03-content-engine/idea-to-draft-skill.md`. Lead with the customer's problem, never "We're excited to announce."

**Day 3 — Proof pass (20 min).** Add one real proof point: a before/after photo, a customer quote from `05-customers/customer-proof-log.csv`, or a clear price. Run it past `07-guardrails/approval-checklist.md`.

**Day 4 — Repurpose (15 min).** Run the approved draft through `03-content-engine/repurpose-skill.md` for a post, a newsletter note, and a direct message to warm customers.

**Day 5 — Launch, make it findable, and log.** Send the newsletter with `05-customers/newsletter-proof-template.md`. Give the launch its own page with a short FAQ ("what is it, who is it for, what does it cost") drafted with `02-get-found/aeo-answer-skill.md`, and link it from your `llms.txt`. Log every reply.
{{/if}}
