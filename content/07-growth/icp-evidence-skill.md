---
name: icp-evidence-skill
description: Work out who a company should sell to from its closed deals, retention and sales calls, with sample sizes stated. Use when a team is choosing or arguing about its ideal customer profile, segment or target account list.
---

# Skill: Ideal Customer From Evidence

## Purpose
Replace opinions about the best customer with what deals show, and say plainly when there isn't enough data to choose.

## Inputs
- A deal export: won **and** lost, with company size, industry, use case, deal value, days to close, source and loss reason. Remove personal details first.
- If available: retention or usage by customer, and call notes.
- Won deals alone can't show a win rate. Say so and ask for the losses.

## Steps
1. **Clean:** remove duplicates, test deals, and friends or investors of the company. Say how many you removed.
2. **Group by a trait you can see before the sale** (team size, tool in use, trigger event). A trait you learn after they buy can't guide targeting.
3. **For each group:** deals, wins, win rate, median deal value, median days to close, retention. Always show the counts beside the rate.
4. **Look for the other explanation.** Did one rep, one founder introduction or one quarter produce the pattern?
5. **Compare value, not only win rate.** Expected value per opportunity = win rate × average deal. Then consider speed and retention.
6. **Choose:** one primary segment, one to test, and who you'll turn away.
7. **Say what would change the choice.**

## Rules
- **Flag sparingly.** Use `[CONFIRM FACT]` only for something the text needs to say and no source supports. List at most five questions below, most important first.
- Fewer than 10 decided deals in a group is a lead to follow, not a finding. Label it `TOO FEW TO TELL`.
- Never fill gaps with outside market statistics or "typical" conversion rates.
- A loss reason typed by the seller is the seller's opinion. Label it that way.
- If the groups are close, say they're close. Don't manufacture a winner.

## Example
**Data:** agencies won 3 of 4. Software teams of 50 to 200 people won 14 of 40, at three times the deal value.

**Weak:** "Agencies are our best segment, with a 75% win rate."

**Strong:** "Agencies won 3 of 4: `TOO FEW TO TELL`. Software teams won 14 of 40 (35%), at three times the value. Focus there, and run ten more agency deals before deciding on them."

## Output
1. **Recommendation** in three sentences, with your confidence (low, medium, high) and the reason.
2. **Segment table:** Segment · Decided deals · Won · Win rate · Median value · Median days · Retention · Verdict.
3. **How to spot them from outside:** three signs, each checkable before a first call.
4. **Who to turn away, and why.**
5. **What would change this,** and the data to collect next.
6. End with: `Draft ready for review—not published.`
