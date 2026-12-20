Review our quickstart. New signups aren't getting to a first successful call.

# Quickstart
1. Install the SDK: `pip install parcelml`
2. Create a file `app.py`:
```
client = Client(api_key=KEY)
result = client.embed("hello world", model="parcel-embed-2")
print(result)
```
3. Run it: `python app.py`
4. That's it! You should see your embeddings.

Note: parcel-embed-2 requires approval. Request access in the dashboard.
Free accounts get 1,000 calls a month.

(It worked if: it prints a list of 1024 numbers. The package needs Python 3.10 or newer.)
