# Quillrun on Hugging Face: what to fix first

**Don't use "trusted by 52,000 developers."** The 52,000 is 30 days of downloads of one model. It doesn't count people, developers or trust. "Finch-3B-q4: 52,000 downloads in 30 days" is accurate, but I'd hold even that until fixes 1 and 2 are done.

## Verdict
A new developer would find an empty organization page and a top model whose command uses a removed flag, with 14 discussions we haven't answered. That command is the biggest blocker to using it, but the MIT label on a model whose original is research use only is the more urgent risk, so start both today.

## Top five fixes

| # | What | Evidence | Who it affects | Effort | Owner (suggested) |
|---|---|---|---|---|---|
| 1 | Send the license mismatch to a person who can decide on it, including whether Finch should stay up meanwhile. Then check the other 11 against their originals. | Our field says MIT; the original is research use only. The other 11 were not reported either way. | Anyone who downloaded Finch relying on "MIT", the original's authors, and us | Hours to escalate; days to check all 12 | Legal or a founder |
| 2 | Replace the `--fast` command with one tested on a clean laptop, with versions and hardware. Post a notice now and answer all 14 discussions. | `--fast` was removed in Quillrun 2.0; 9 of 14 open discussions say the command fails | Users of the most-downloaded model | Hours to days | Runtime engineer |
| 3 | Remove "4x faster with no quality loss" and add a limitations section. | No quality comparison was available to the audit; no limitations are stated. I saw no benchmark behind "4x". | Everyone deciding whether to trust Finch | Hours to remove; days to measure | Engineer |
| 4 | Add a tested run command to Wren-1B-q4. | No code to copy; 900 downloads | Wren users | Hours | Runtime engineer |
| 5 | Write the organization page: what Quillrun is, what to try first, and that our models are conversions of others' work. Point to Finch only once fixes 1 and 2 are done. | Page is empty | First-time visitors | Hours | Developer relations or marketing |

The order weighs how many are affected against how badly they're blocked, with the license first because of the risk it carries. Fixes 1 and 2 can run in parallel. The missing library tags on the other 10 models (under 60 downloads each) can wait for one batch.

**Holding reply for the Finch discussions** (check each thread first, since 5 may be about something else):

> The command on this card uses `--fast`, which was removed in Quillrun 2.0. We're sorry for the silence. We will post a tested replacement here.

## Rewritten card: quillrun/Finch-3B-q4

Not ready to publish until the bracketed items are filled. I left the license field for the reviewer to set; it should not stay MIT by default.

> # Finch-3B-q4
>
> A conversion of [CONFIRM FACT 1: original model name and link] for Quillrun, a runtime for small language models on ordinary laptops. We did not create the original model.
>
> ## License
> The original model's license is research use only. This repository was previously labeled MIT. [CONFIRM FACT 2: reviewed license wording for this conversion]
>
> ## Run it
> The earlier command used `--fast`, which was removed in Quillrun 2.0.
>
> [CONFIRM FACT 3: tested command and the Quillrun version it was tested with]
>
> [CONFIRM FACT 4: laptop hardware and memory it was tested on]
>
> ## Speed and quality
> We have removed our earlier claim of "4x faster with no quality loss." [CONFIRM FACT 5: any measured speed or quality comparison with the original, with its setup; if none, say "We have not published a comparison with the original model."]
>
> ## Limitations
> - The original model's license is research use only.
> - This card does not yet establish how output quality compares with the original.

## Questions, most important first
1. What is Finch's original model? (Fact 1)
2. What license terms apply to our conversion, and can it stay up? (Fact 2)
3. What command works today, on which Quillrun version? (Fact 3)
4. What hardware has it been tested on? (Fact 4)
5. Is there a benchmark behind "4x", or any quality comparison? (Fact 5)

## 90-day plan
I didn't have the playbook, so the role and moves below are my own proposals, not taken from it. Check them against its section 1.

**Role:** the dependable source of laptop-ready conversions for Quillrun users.

**Three moves:**
1. **Days 1-14:** fixes 1 to 3, and answer every Finch discussion.
2. **Days 15-45:** one card standard (original model, license, tested command, hardware, limitations), applied to Finch and Wren first. Archive any of the other 10 we won't support and bring the rest up to the standard.
3. **Days 46-90:** publish a reproducible speed and quality comparison for Finch, if the license review allows it to stay up (otherwise for Wren, subject to the same license check). Test every card command against each new Quillrun release.

**Measure:** open Finch discussions with no reply from us. **Today: 14.** Target: 0, and no new one waiting more than a few working days. If Finch comes down, carry the reply target over to its discussions wherever they remain, or to Wren.

## Don't do
- **The "52,000 developers" line.** We can't support it.
- **More conversions.** Twelve are up, and the most-used one has a broken command and a license mismatch.
- **A campaign to get others using our tag.** It stands at 0, but working, correctly labeled models come first.

## What this is based on
Only the audit summary you sent. I did not read the live pages, the discussion threads or the original licenses. Card contents, the other 5 discussions and quality against the originals are unchecked.

Draft ready for review—not published.
