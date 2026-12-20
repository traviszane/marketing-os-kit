# Quickstart review: ParcelML

I read the page as a competent developer who has never seen ParcelML. I did not run it, so every failure below is "would likely fail."

## 1. Verdict

**No. A new user can't finish with only this page.** The first place they'd stop is step 2: `Client` and `KEY` are never defined or imported, so `python app.py` would likely end in a `NameError` before any request is made. Even with that fixed, a new account would likely hit an access error on `parcel-embed-2`, because the approval note sits at the bottom, after "That's it!"

## 2. Blockers, ranked by how many people would get stuck

| # | Line | What happens to the reader | Suggested fix |
| --- | --- | --- | --- |
| 1 | `Note: parcel-embed-2 requires approval. Request access in the dashboard.` (placed after the steps) | Every new signup follows steps 1-3 first and would likely get an access error from the model, then find the note. The note also doesn't say how long approval takes, so a user may wait with no idea if it's working. | Move it to a "Before you start" section at the top. State how long approval usually takes: `[CONFIRM FACT: typical approval time]`. |
| 2 | `client = Client(api_key=KEY)` | `Client` is used with no import, so this would likely raise `NameError: name 'Client' is not defined`. | Add the import. The package is `parcelml`; the import path isn't given: `[CONFIRM FACT: exact import statement]`. |
| 3 | `client = Client(api_key=KEY)` | `KEY` is undefined, and the page never says where an API key comes from or where it goes. `KEY` reads like a real variable, not a placeholder. | Say where to create the key in the dashboard (`[CONFIRM FACT: dashboard path]`), and show it set in an environment variable (`[CONFIRM FACT: variable name the SDK reads, if any]`). Use an obvious placeholder such as `YOUR_API_KEY`. |
| 4 | `python app.py` / "That's it!" | No prerequisites are stated. The Python 3.10+ requirement appears only in a parenthetical below the page. On an older Python the install or import would likely fail with an error that doesn't mention the version. | Put "Python 3.10 or newer" at the top, with a version check: `python --version`. |
| 5 | `4. That's it! You should see your embeddings.` | The page says "embeddings" but not what that looks like. The real output is a list of 1024 numbers (from your note), which scrolls off the screen. A user can't tell success from a partial result. | Show the expected output and tell them to check the length: `print(len(result))` should print `1024`. See the rewrite. |
| 6 | `Free accounts get 1,000 calls a month.` | Cost is buried at the end. The page doesn't say whether calls beyond 1,000 are billed or refused, whether a card is needed, or whether approval is needed on the free tier. | `[CONFIRM FACT: what happens after 1,000 calls on a free account, and whether a card is required]`. |
| 7 | Whole page | No first-error guidance. The likely first errors are the access error (blocker 1), a bad key, and an old Python version. None is mentioned. | Add a short "If it fails" list. Error text isn't supplied: `[CONFIRM FACT: the exact message and fix for an unapproved-model error and for an invalid key]`. |
| 8 | Step 1, `pip install parcelml` | No virtual environment guidance, and the user isn't told how long the install takes or what success looks like. | Add a short note on expected output, for example "ends with `Successfully installed parcelml-...`" (confirm what the output shows). Low priority. |
| 9 | Agent readability | The steps are text, which is good. The code block has no language label (a bare triple-backtick), and the model-access step depends on the dashboard, which an agent can't act on. | Label blocks `bash` and `python`. Tell agents plainly that a human must request model access in the dashboard. |

## 3. Rewritten quickstart

Uses only facts you supplied. Items in square brackets are things only your team knows.

---

# Get your first embedding

**Time:** about 5 minutes once your account has access to the model. Access approval takes `[CONFIRM FACT: approval time]`.

## Before you start

- **Python 3.10 or newer.** Check with `python --version`.
- **A ParcelML account.** Free accounts get 1,000 calls a month. `[CONFIRM FACT: what happens after 1,000 calls, and whether a card is required]`
- **Access to `parcel-embed-2`.** This model requires approval. Request access in the dashboard first. You can't make a successful call to it until it's approved.
- **An API key.** Create one in the dashboard at `[CONFIRM FACT: where]`.

## 1. Install the SDK

```bash
pip install parcelml
```

## 2. Set your API key

```bash
export PARCELML_API_KEY="YOUR_API_KEY"
```

`[CONFIRM FACT: environment variable name the SDK reads, if any. If there is none, show the key passed directly in the code instead.]`

## 3. Create `app.py`

```python
import os
from parcelml import Client  # [CONFIRM FACT: exact import path]

client = Client(api_key=os.environ["PARCELML_API_KEY"])
result = client.embed("hello world", model="parcel-embed-2")
print(len(result))
print(result[:5])
```

## 4. Run it

```bash
python app.py
```

**It worked if** the first line printed is `1024` and the second is a list of numbers. The embedding is a list of 1024 numbers; the first line confirms the length.

## If it fails

- **An error saying you don't have access to the model:** your approval for `parcel-embed-2` isn't through yet. `[CONFIRM FACT: exact error text]`
- **An error about the key:** check that the variable is set in the same terminal you run Python from. `[CONFIRM FACT: exact error text]`
- **A syntax or install error:** run `python --version`. You need 3.10 or newer.

## Cost and shutdown

You can't leave anything running with this script. `[CONFIRM FACT: whether anything else bills or needs shutting down]`

---

Open questions for your team, most important first:

1. What is the exact import statement, and does the SDK read the key from an environment variable?
2. Where in the dashboard does a user create a key and request model access, and how long does approval take?
3. What happens after the 1,000 free calls, and is a card required?
4. What are the exact error messages for an unapproved model and an invalid key?
5. Does `client.embed` return a plain list, or an object? I assumed a list of 1024 numbers because your note says it prints one. If it is an object, `len(result)` and `result[:5]` need changing.

## 4. A test to run

Find one person who didn't build this, with a clean machine (no ParcelML installed, a fresh Python 3.10+ environment). Give them only the page, no help, and start a timer. Have them request model access first. Record two numbers: minutes to a first working result once access is approved, and the minutes spent waiting on approval. Note every point where they stop or ask a question. If they can't finish in 10 minutes, the page isn't ready.

Draft ready for review—not published.
