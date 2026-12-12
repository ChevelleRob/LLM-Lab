# 8. RAG: answering from your own documents

A model only knows what was in its training data. It has never seen your plant's manuals, fault guides or lockout procedures, so when you ask about them it either says it doesn't know or, worse, makes up an answer that sounds right (Chapter 7).

Chapter 7 showed the fix: paste the facts into the prompt and tell the model to answer only from them. That works for one page. It doesn't work for a whole binder, a shelf of drive manuals, or ten years of work orders: they won't fit in the context window (Chapter 6), and even if they did, every question would be slow.

**RAG**, retrieval-augmented generation, does it automatically:

1. **Retrieve**: search your documents for the few pieces that answer the question.
2. **Augment**: put only those pieces into the prompt.
3. **Generate**: the model writes the answer from them.

The model doesn't learn anything. It's still the same model; it just gets handed the right page each time, like a technician who doesn't memorize the manual but knows how to look things up.

## Step 1: cut the documents into chunks

Search works on small pieces, called **chunks**, not whole documents. A chunk is usually a paragraph or a few hundred tokens.

The chunk size is a trade-off:

- **Small chunks** match a question precisely, but can cut a fact off from the sentence that explains it.
- **Big chunks** keep the context together, but bring along text that doesn't matter and use up more of the prompt.

Chunks often **overlap**: the last sentence or two of one chunk is repeated at the start of the next, so a fact that falls on the boundary is still whole in one of them.

Each chunk keeps a note of where it came from (the document title and page), so the answer can point back to it.

## Step 2: search

There are two common ways to find the right chunks.

### Keyword search

Score each chunk by the words it shares with the question. A good scoring formula, called **BM25**, gives more weight to:

- rare words ("F0012" or "photo-eye" says more than "check"),
- words that appear several times in a chunk,
- short chunks (a match in a short chunk counts more than one buried in a long one).

Very common words like "the" and "what" are ignored. Keyword search is fast, needs no model, and is exact, which makes it great for part numbers, alarm codes and fault codes. Its weakness: it only finds the words you used. Ask "How long until it's safe to put my hands on the VFD?" and it misses the lockout sheet that says "wait 5 minutes for the drive DC bus to discharge", because "VFD", "safe" and "hands" aren't in it.

### Meaning search: embeddings

An **embedding model** turns a piece of text into a list of numbers, often 384 to 1,024 of them, called a **vector**. It's trained so that texts with similar meanings get similar lists, even when they use different words. "The drive is too hot" and "heat sink overtemperature" land close together.

To search by meaning:

1. Embed every chunk once and store the vectors.
2. Embed the question.
3. Find the chunks whose vectors are closest to the question's. Closeness is usually measured with **cosine similarity**: 1 means pointing the same way, 0 means unrelated.

An embedding model is a separate, small model (often under 1 GB), not the chat model. With Ollama, `ollama pull nomic-embed-text` gets one; llama.cpp runs one with `llama-server --embeddings`. Both answer at `/v1/embeddings`.

Real systems keep the stored vectors in a **vector database**, which can search millions of chunks in milliseconds. Many use both keyword and meaning search and combine the results (**hybrid search**), since each catches what the other misses.

## Step 3: build the prompt

The best few chunks, called the **top-k** (k is often 3 to 5; not the same as the sampler setting in Chapter 4), go into the prompt, numbered, with rules:

```
Answer the question using only the numbered documents below.
After each fact, cite the document number in brackets, like [2].
If the answer isn't in the documents, say "I can't find that
in the documents."

Documents:
[1] Infeed drive: fault guide: F0004, heat sink overtemperature...
[2] Motor troubleshooting: If a motor runs hot...
[3] Preventive maintenance schedule: Monthly: clean the drive...
```

Then the question goes in as the user's message. Each part matters:

- **"Only the documents"** keeps the model from mixing in guesses from memory.
- **Citations** let a person check each fact against the source. For torque values, lockout steps or PPE, that's not optional.
- **"I can't find that"** gives the model a way out. Without it, a question the documents don't answer gets a made-up answer.

The prompt is a few hundred tokens instead of the whole binder, so it's fast and fits easily in a 4,096-token context.

## When RAG gives a bad answer

Look at the chunks first. The model can only answer from what search handed it:

- **The right chunk wasn't retrieved.** Different words (try meaning search), the fact was split across chunks (try bigger chunks or more overlap), or k was too small.
- **Too many wrong chunks were retrieved.** The answer mixes in facts about the wrong machine. Try a smaller k or smaller chunks.
- **The documents are wrong or out of date.** RAG faithfully repeats whatever the documents say. Keep the source documents current.
- **The model ignored the rules.** Small models sometimes answer from memory anyway or forget the citations. Use a low temperature and a clear system prompt, or a bigger model.

## RAG, a longer context, or fine-tuning?

- **Paste it in** when the facts are one or two pages (Chapter 7).
- **RAG** when there's a lot of material, it changes often, or you need to know where each answer came from. Updating it is just updating the documents.
- **Fine-tuning** (training the model further on your data) changes how a model writes and behaves, but it's a poor way to teach it facts: it's slow, needs a GPU for hours, can't cite a source, and has to be redone when the facts change.

## Try it

Open [RAG](../rag/). It has a made-up Line 2 maintenance binder. Keyword search works with no server; meaning search and answers need a lab server.

1. Click each example question and look at which chunks are used. Are they the right ones?
2. Ask "What torque for the drive power terminals?". Move the chunk size to the smallest. Is the torque still in a used chunk?
3. Try the VFD question with keyword search. Which chunks win, and why? If you have an embedding model, switch to meaning search.
4. Connect a server and ask the motor question with and without the documents. Which answer could you check?
5. Ask the fuse question with the documents. Does the model say it can't find it, or guess?
6. Paste in a page of a real manual from your lab and ask it three questions.

## Check yourself

1. What do the R, A and G in RAG stand for?
2. Why not just put the whole manual in every prompt?
3. What's the trade-off between small and big chunks? What does overlap fix?
4. Give a question keyword search handles better than meaning search, and one it handles worse.
5. What is an embedding, and what does cosine similarity measure?
6. Why number the chunks and ask for citations?
7. RAG gave a wrong answer. What do you check first?
