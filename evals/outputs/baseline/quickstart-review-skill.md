# Quickstart review

The main problem is that the happy path can't work for a new signup. The page says "That's it!" but a first-time user will hit an error before they see any embeddings. Most of the fixes are small.

## What blocks a first successful call (fix these first)

1. **The model needs approval, and that is buried below "That's it!".** The example uses `parcel-embed-2`, which requires access approval in the dashboard. A new signup follows the steps, gets an access error, and has no idea why. This is probably your biggest drop-off. Either:
   - use a model in the example that every new account can call immediately, and move `parcel-embed-2` to a "when you have access" section, or
   - put the approval step before the code, as an explicit step with a link, and tell the reader how long approval takes. I don't know your turnaround, so say what's true.
2. **`KEY` is never defined.** The code uses `api_key=KEY`, but there is no step that says where to get a key or how to set it. Add a step: create a key in the dashboard, then `export PARCELML_API_KEY=...` (use your real variable name), and read it in code with `os.environ[...]`.
3. **There is no import.** `Client` is not defined. Add `from parcelml import Client` (check the real import path). As written, the script fails with a NameError.
4. **The Python version is in a parenthetical at the end.** "Needs Python 3.10 or newer" is a prerequisite and belongs before step 1. People on 3.8 or 3.9 will hit an install error or an import error with no clue why.

## What makes success hard to recognize

5. **The success description is hidden in the last parenthetical, and may not match the code.** It says the output is "a list of 1024 numbers", but `print(result)` may print a response object rather than a bare list, and 1024 numbers floods the terminal. Show exactly what a successful run prints. Better, print something short, like `print(len(result), result[:3])`, and show that output. Please check what the real object is, since I can't tell from here.
6. **"That's it! You should see your embeddings" is vague.** Replace it with "If you see X, it worked" and "If you see Y, here is what to do."

## Smaller issues

7. **The free-tier limit (1,000 calls a month) sits after the note.** It is useful, but it doesn't help someone who can't get started. Put it near the sign-up step or at the end.
8. **There is no error help.** The three likeliest failures are a missing or wrong key, no model access, and an old Python version. Give each a one-line fix at the bottom.
9. **There is no sign-up or setup step at the start.** The page jumps to `pip install`. Start with "Create an account and an API key."
10. **Use a virtual environment or note `pip3`.** Many new users have `pip` pointing at a different Python than `python`. This is a common silent failure. A line like `python -m pip install parcelml` avoids it.

## Suggested rewrite

```
# Quickstart: your first embedding in about 5 minutes

You need Python 3.10 or newer (check with `python --version`).

1. Create an account and copy your API key from the dashboard.
   Free accounts include 1,000 calls a month.
2. Install the SDK:
   python -m pip install parcelml
3. Set your key:
   export PARCELML_API_KEY="your-key"
4. Create app.py:

   import os
   from parcelml import Client

   client = Client(api_key=os.environ["PARCELML_API_KEY"])
   result = client.embed("hello world", model="<a model every new account can use>")
   print(len(result), result[:3])

5. Run it:
   python app.py

You should see: <paste the exact real output here>

If it didn't work
- "Invalid API key": re-check step 3 in the same terminal window.
- "Model access required": parcel-embed-2 needs approval. Request it in the dashboard, and use <default model> meanwhile.
- Install or import errors: check your Python version.
```

## How to confirm the fix

I'm working only from this text, so these are inferences. Before you rely on them:
- Run the quickstart yourself on a fresh account and a clean machine, and note every place you get stuck.
- Check your logs for where signups fail. If most failures are access or authentication errors, items 1 and 2 are the cause.
- Watch two or three new users try it, without helping them.
