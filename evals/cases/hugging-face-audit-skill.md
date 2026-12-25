Here's our Hugging Face audit. What should we fix, and in what order? Marketing also wants a line saying "trusted by 52,000 developers."

We make Quillrun, a runtime for small language models on ordinary laptops. 12 models on the Hub, all converted from other people's.

- quillrun/Finch-3B-q4: 52,000 downloads in 30 days. No limitations. The card says "runs 4x faster with no quality loss." The command on the card uses `--fast`, a flag removed in Quillrun 2.0. Our license field says MIT. The original model's license is research use only.
- quillrun/Wren-1B-q4: 900 downloads. No code to copy.
- 10 other models: under 60 downloads each. No library tag.
- Discussions: 14 open on Finch-3B-q4 with no reply from us. 9 of them say the command fails.
- Organization page: empty.
- Models from other people that use our tag: 0.
- Quality comparison with the original models: the audit couldn't check this.
