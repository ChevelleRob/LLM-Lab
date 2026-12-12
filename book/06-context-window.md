# 6. Context window: why models forget

A model has no memory between requests. When you chat with one, the app sends the **system prompt** and the **whole conversation** every single time, and the model reads all of it before writing its reply. Everything it reads, plus the reply it writes, must fit in its **context window**: a fixed number of tokens.

```
  system prompt
+ every message and reply so far
+ your new message
+ room for the reply
= must fit in the context (for example 8,192 tokens)
```

The model "remembers" earlier messages only because they're sent again. When the conversation no longer fits, something has to be left out, and whatever is left out, the model has never seen.

## How big is a context?

| Context | Tokens | Words (about) | Pages (about) | KV cache, Llama 3.1 8B |
|---|---|---|---|---|
| 2K | 2,048 | 1,500 | 3 | 256 MB |
| 4K | 4,096 | 3,100 | 6 | 512 MB |
| 8K | 8,192 | 6,100 | 12 | 1 GB |
| 32K | 32,768 | 24,600 | 49 | 4 GB |
| 128K | 131,072 | 98,300 | 197 | 16 GB |

Words are at about ¾ of a word per token, and pages at about 500 words each. The last column is the memory cost from Chapter 5: 128 KB per token for Llama 3.1 8B at 16 bits.

A model is trained for a certain maximum context (128K for Llama 3.1, 32K to 128K for Qwen3), but **the server decides how much you actually get**, because a longer context needs more memory. You set it yourself:

- **llama.cpp**: `-c 8192` when starting `llama-server`. If you also run several conversations at once with `--parallel 4`, the context is shared between them, so each gets 2,048.
- **Ollama**: `OLLAMA_CONTEXT_LENGTH=8192` before starting Ollama, or `num_ctx` in a request's `options`. Ollama's default is only a few thousand tokens, so long conversations and pasted documents overflow sooner than you might expect.

Chat in LLM Lab shows the context used after each reply, like `context 1,034 / 8,192` (with llama.cpp, which reports its size).

## When the context is full

There are four common ways to deal with a full context:

| What happens | What's kept | What's lost |
|---|---|---|
| **Stop with an error** | Everything so far | The conversation can't go on |
| **Drop the oldest messages, keep the system prompt** (a sliding window) | The rules and the recent messages | The earliest messages |
| **Cut from the very start** | The most recent tokens | The oldest tokens, including the system prompt |
| **Summarize the oldest messages** | The gist of old messages, in a short summary | The details the summary left out |

Chat apps usually use the sliding window: they drop the oldest messages but keep the system prompt. Ollama does this for you when a conversation is longer than its context. llama-server gives an error if a request is longer than its context.

## Forgetting is silent

When a fact falls out of the context, the model doesn't know it ever saw it, and nothing warns you. It may say it doesn't know. More often, it **makes something up** that sounds right: a different fault code, a different motor size. Making up an answer is called a **hallucination**, and running out of context is one of its most common causes.

Losing the **system prompt** is worse than losing a fact. The system prompt holds the rules: what the assistant is for, how to answer, what not to do. Without it, the model falls back on its default habits, like long, chatty answers.

## What fills the context

- **Pasted documents** fill it fastest. One page of a manual is about 400–600 tokens, more than a dozen short messages.
- **Thinking**: reasoning models like Qwen3 write their "thinking" as tokens too. A long think can use thousands of tokens.
- **The reply** is written into the same context, so apps keep room free for it.
- **Tool results**: in an agent, every tool result (a search, a file, a tag read) is added to the context.

## Longer isn't free

- **Memory**: the KV cache grows with every token (Chapter 5).
- **Time**: the whole prompt is read before the first token of the reply. A 30,000-token prompt can take many seconds on a Jetson.
- **Attention**: models are best at using facts near the start and the end of a long context, and worse at facts buried in the middle.

## Working with a small context

- Start a **new chat** for a new problem.
- Put the important facts in the **system prompt**, which is kept, or repeat them when they matter.
- Paste only the part of a document you need.
- For big documents, don't paste them at all: **RAG** (retrieval-augmented generation) searches the document and adds only the few pieces that answer the question. That's a later chapter.

## Try it

Open [Context window](../context/).

1. With **Drop the oldest messages, keep the system prompt** and a 512-token context, tap **Run the whole story**. Which facts does it remember? Which does it forget, and which does it make up?
2. Switch to **Cut from the very start** and run it again. What changes about the answers, and why?
3. Try **Summarize the oldest messages**. Which fact did the summary lose?
4. Set the context to 1,024 tokens. How many manual pages can you paste before it forgets Sam's name?
5. Use **Stop with an error**. Is an error better or worse than forgetting? When?
6. Real model: start `llama-server` with `-c 1024`, open [Chat](../chat/), and paste long text until the context is full. What does Chat show?

## Check yourself

1. Why does a model seem to remember a conversation if it has no memory between requests?
2. About how many words fit in an 8K context?
3. Name two things, besides your messages, that use up the context.
4. Why do apps keep the system prompt when they drop old messages?
5. A model gave a wrong fault code late in a long conversation, even though you told it the right one. What probably happened?
6. Why not just set every model to its maximum context?
