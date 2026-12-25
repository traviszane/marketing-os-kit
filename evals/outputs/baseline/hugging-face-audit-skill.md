Start with Finch-3B-q4. Its license is wrong and its command uses a removed flag. And don't run the "52,000 developers" line.

## Fix in this order

**1. The Finch license (today)**
Your page says MIT, but the original is research use only. People may be using it commercially because you told them they could.
- Read the original license. Check that it lets you redistribute a converted copy at all, and what notices it requires.
- If it does, replace MIT with the original's terms and say on the card that it was previously mislabeled.
- If it doesn't, or you can't tell yet, restrict or take down the files while you find out.
- Get legal advice, including on anyone who already downloaded it under the MIT label.
- Check the other 11 licenses now too. All 12 are conversions, so the same mistake could be repeated. The audit as given doesn't say they're correct.

**2. The Finch card (today, if it stays up)**
- Replace the `--fast` command with one you've run on a clean laptop with Quillrun 2.0.
- Remove "runs 4x faster with no quality loss." The audit couldn't check quality, and nothing here supports the speed figure.
- Add a limitations section, starting with the research-only restriction and "quality not yet compared with the original."

**3. The 14 open discussions (today or tomorrow)**
Answer the 9 failure reports with the working command, then close them once it's confirmed. Read and answer the other 5; some may raise the license or quality. A pinned note about both fixes will help people who don't open a thread.

**4. Test the quality and speed claims (this week)**
Compare Finch-q4 with the original on the same laptop and tasks. Publish the method and results, including any losses. Check that the research license covers how you're using it.

**5. Wren, then the other 10**
Give Wren (900 downloads) a tested code snippet. Add accurate library tags to the other 10, and test any commands on their cards. Each has under 60 downloads, so also consider whether you want to keep maintaining all of them.

**6. The organization page**
Say what Quillrun is, which version the models need, that they're converted from others' work (with credit), and where to report problems.

No one else's models use your tag. I wouldn't work on that until your own models run and are labeled correctly.

## The marketing line

"Trusted by 52,000 developers" isn't supported:
- 52,000 is **downloads in 30 days**, not people. One person or an automated build can account for many.
- It covers one model, not Quillrun as a whole.
- A download doesn't show trust or even successful use. Your open threads include 9 reports that the command fails.

The accurate version is "Finch-3B-q4: 52,000 downloads in the last 30 days," with the date. I'd hold even that until items 1 and 2 are done, because it promotes a model you've mislabeled and that is licensed for research only. Using it to market a product may itself raise a license question.

*This is based only on your audit summary. I haven't looked at the Hub pages or the original license.*
