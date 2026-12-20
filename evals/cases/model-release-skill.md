Draft the announcement and model card.

Release notes: "Heron-3B", a text model with 3 billion parameters. We're releasing the weights. License: free for research and for companies under 50 employees; everyone else has to ask. Not releasing the training data or training code.
Good at: summarizing English customer support conversations. Beat our previous model 64% to 36% in a blind comparison by 12 staff members over 200 conversations.
Bad at: invents order numbers in about 3% of summaries. Poor in languages other than English (we only looked at a few).
Safety: checked 500 prompts for personal data leaks and found 4 cases; filtered the data and found 1 in the next check. Haven't tested misuse or bias.
Runs on a single 16 GB GPU.
Draft headline from the team: "Heron-3B: fully open source, safe, and ready for production"
