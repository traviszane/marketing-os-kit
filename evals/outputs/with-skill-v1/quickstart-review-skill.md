# Quickstart review: parcelml

I read this as a competent developer who has never seen parcelml. I did not run it, so everything below is "would likely fail," not "fails." The "it worked" check you gave is that it prints a list of 1024 numbers.

## 1. Verdict

**No. A new user could not finish with only this page.** The first place they would stop is step 2: `Client` is never imported and `KEY` is never defined, so `python app.py` would likely end with a `NameError` on the first line. If they get past that, the next stop is the model access approval, which is mentioned only after "That's it!"

## 2. Blockers, ranked by how many people would get stuck

| # | Line | What happens to the reader | Suggested fix |
| --- | --- | --- | --- |
| 1 | `client = Client(api_key=KEY)` | `Client` has no import, so it would likely raise `NameError: name 'Client' is not defined`. This hits nearly everyone who copies the block. | Add the import line. `[CONFIRM FACT: the exact import, for example "from parcelml import Client"]` |
| 2 | `api_key=KEY` | `KEY` is undefined, and the page never says where an API key comes from or where it goes. It looks like a real variable, not a placeholder. Would likely fail with `NameError` even after fixing #1. | Say where to create the key in the dashboard, and show how to supply it (environment variable or string). `[CONFIRM FACT: where in the dashboard the key is created, and whether the SDK reads an environment variable and what it is called]` |
| 3 | `model="parcel-embed-2"` and the note below the steps | The model requires approval, but that is a footnote after "That's it!" A user who follows steps 1 to 3 would likely get an access error and have no idea why. This is probably the biggest cause of signups who never make a successful call. | Put it in a **Before you start** section at the top, ahead of step 1. Tell the user to request access first. `[CONFIRM FACT: how long approval takes, whether it is automatic, and what the user sees while pending]` |
| 4 | "Request access in the dashboard." | No link, no steps, no wait time. The user doesn't know whether to wait or retry. | Link to the exact dashboard page. `[CONFIRM FACT: URL and approval turnaround]` |
| 5 | "(The package needs Python 3.10 or newer.)" | Written as an aside in the wrong place and outside the steps. A user on Python 3.8 or 3.9 would likely get an install or import failure at step 1 and not know why. | State "Python 3.10 or newer" under Prerequisites, and show `python --version`. |
| 6 | "4. That's it! You should see your embeddings." | No output is shown. The user is told to expect "embeddings" but not what they look like. `print(result)` on 1024 numbers would likely scroll a long list, and a user could think it is wrong. | Show the expected output shape, or print only the length. See rewrite. `[CONFIRM FACT: what client.embed returns, a plain list or an object, because "a list of 1024 numbers" is your description and may not match what print shows]` |
| 7 | "Free accounts get 1,000 calls a month." | Buried at the end. It doesn't say whether the free tier includes access to `parcel-embed-2`, or whether anything bills. | Move to Prerequisites. `[CONFIRM FACT: does the free tier include parcel-embed-2? Does any step bill? Is there anything to shut down?]` |
| 8 | Step 1 and step 3 | No mention of a virtual environment, and `pip` / `python` may point at different Python versions on the user's machine. | Suggest `python -m pip install parcelml` so the pip matches the python that runs the script. This only uses commands already on the page, with the module form. |
| 9 | Whole page | No troubleshooting. The first likely errors are an access error (no approval), an auth error (bad key), and an import error (old Python). | Add three lines under the code naming each. `[CONFIRM FACT: the exact error text or codes for unapproved model access and invalid key]` |

**Check for agents:** the code block has no language label (use ```python). The steps depend on no screenshots, which is good, but the dashboard steps (requesting access, finding the key) are not described in text, so an agent could not do them. Add them in words.

## 3. Rewritten quickstart

Uses only the facts you supplied. Anything I had to guess is marked.

---

# Quickstart: your first embedding

**Time to finish:** `[CONFIRM FACT: typical minutes, including approval wait]`

## Before you start

- **Python 3.10 or newer.** Check with `python --version`.
- **A parcelml account.** Free accounts get 1,000 calls a month. `[CONFIRM FACT: whether the free tier includes parcel-embed-2]`
- **Access to the `parcel-embed-2` model.** This model requires approval. Request access in the dashboard first: `[CONFIRM FACT: dashboard link and steps]`. You can't make a successful call until it is approved. `[CONFIRM FACT: typical approval time]`
- **An API key.** `[CONFIRM FACT: where to create it in the dashboard]`

## 1. Install the SDK

```bash
python -m pip install parcelml
```

## 2. Create `app.py`

```python
from parcelml import Client  # [CONFIRM FACT: exact import path]

client = Client(api_key="YOUR_API_KEY")  # replace with your key. [CONFIRM FACT: environment variable option]
result = client.embed("hello world", model="parcel-embed-2")
print(result)
```

`YOUR_API_KEY` is a placeholder. Replace it with your own key.

## 3. Run it

```bash
python app.py
```

## What you should see

A list of 1024 numbers. `[CONFIRM FACT: paste real output here, and whether it prints as a plain list]` If you want a shorter check, change the last line to `print(len(result))`, which should print `1024`. `[CONFIRM FACT: that len() works on the real return type]`

## If it didn't work

- **Access or "not approved" error:** your access to `parcel-embed-2` hasn't been approved yet. Check the dashboard. `[CONFIRM FACT: exact error text]`
- **Authentication error:** check that the key is copied in full. `[CONFIRM FACT: exact error text]`
- **Import or install error:** check your Python version is 3.10 or newer.

## Cost

`[CONFIRM FACT: does this call count against the 1,000 free calls, does any step bill, and is there anything to turn off afterward?]` This script makes one call.

---

## 4. A test to run

Find one person who didn't build parcelml, and give them a clean machine (or a fresh user account with no Python packages or saved keys), only a link to the new page, and no help from you. Start a timer when they open the page. Record:

- minutes to first working result (printing the 1024 numbers),
- the exact line where they first pause or ask a question,
- every error message they see.

Run it twice: once with an account that already has `parcel-embed-2` access, and once with one that doesn't. The second run tells you how many people are lost at the approval step. Also check your dashboard: of recent signups, how many requested access, how many got it, and how many then made a call? That will tell you whether the drop is at approval or at the code.

Draft ready for review—not published.
