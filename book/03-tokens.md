# 3. Tokens: how a model reads text

A language model never sees letters or words. It sees **tokens**: pieces of text, each with an ID number. The first step of every request is the **tokenizer**, which cuts your text into tokens and turns them into a list of numbers. The model only ever works with those numbers.

```
"The motor tripped."   →   The | ·motor | ·tri | pped | .   →   five ID numbers
```

(The split here is an example; the Tokens tool shows real ones, with their IDs.)

## The vocabulary

Each model has a fixed list of tokens it knows, its **vocabulary**:

| Model | Vocabulary size |
|---|---|
| Llama 3 | about 128,000 tokens |
| Qwen 2.5 and Qwen3 | about 152,000 tokens |
| The toy tokenizer in the Tokens tool | about 1,500 tokens |

The vocabulary is built before training, from a huge sample of text. Pieces that show up often (common words, common word endings, spaces plus common words) get their own token. Rare things get built from smaller pieces. Any character that isn't in the vocabulary at all falls back to its raw **bytes**, one token per byte, so a tokenizer can handle *any* text, even if clumsily.

## What to notice

**Spaces belong to the next word.** Most tokenizers glue a space onto the *front* of a word, so `·motor` (with a space) and `motor` (at the start of a line) are two different tokens with different IDs.

**Common words are one token; rare words are several.** "motor" is one token. "Antidisestablishmentarianism" is many. A typo like "moter" turns one token into two or three, and the model has to work harder to understand it.

**Capitals change everything.** `hello`, `Hello` and `HELLO` are different tokens, or more than one. The model learned that they mean the same thing only by seeing them used.

**Numbers get chopped up.** Llama 3 splits long numbers into groups of up to three digits (`12345` → `123` | `45`). Qwen gives every digit its own token (`1` | `2` | `3` | `4` | `5`). Either way, the model doesn't see `480` as a quantity, just as pieces. This is one reason LLMs make arithmetic mistakes, and why agents hand math to a calculator tool.

**Emoji and other languages cost more.** An emoji is usually 4 bytes, and if it isn't in the vocabulary that's 4 tokens. Tokenizers trained mostly on English text use more tokens for other languages, so the same message costs more and fills the context faster.

## Why tokens matter

- **Speed** is measured in tokens per second, because the model writes one token at a time.
- **Memory**: the context window (how much text the model can keep in mind) is counted in tokens, not words (Chapter 5).
- **Cost**: cloud AI services charge per token, both for what you send and what you get back.
- **Rule of thumb**: in English, one token is about ¾ of a word, or about 4 characters. 100 tokens ≈ 75 words.

## Special tokens

Besides text, every vocabulary has a few **special tokens** that mark structure: the start of the text, the start and end of each message, and "end of answer". When Chat sends a conversation, the server wraps each message in these markers using the model's **chat template**. The model learned during training to stop writing when it produces its end-of-answer token. That's how it knows the answer is done.

## Try it

Open [Tokens](../tokens/).

1. Tap each example button. Which one has the most characters per token? Which has the fewest?
2. Turn on **Show spaces**. Find a word that is a different token with and without the space in front.
3. Type your name. How many tokens is it? Try it in all capitals.
4. Type a PLC address like `N7:0/5` or `%I0.0`. How does it split?
5. With a lab server running llama.cpp: connect to it as Server 1 and compare the real tokenizer with the toy. If you have one server running Llama and one running Qwen, connect both and compare their token counts for the **Numbers** example.

## Check yourself

1. What does a tokenizer do, and why does a model need one?
2. Why is "·motor" a different token from "motor"?
3. A paragraph has 300 words. About how many tokens is that?
4. Give one reason LLMs are bad at arithmetic, based on how they see numbers.
5. Why does the same message in Spanish usually use more tokens than in English?
6. How does a model know when to stop writing its answer?
