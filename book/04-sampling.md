# 4. Sampling: how a model picks the next token

For every token it writes, a model gives a score to *every* token in its vocabulary, more than 100,000 of them. Those scores are turned into **probabilities** that add up to 100%. Then a **sampler** picks one token, adds it to the text, and the whole process repeats for the next token.

```
"The motor would not start because the ___"

 breaker    21%
 fuse       17%
 overload   14%
 power      11%
 switch      8%
 …          (100,000+ more, mostly tiny)
```

The sampler's settings decide how much of a gamble each pick is.

## Greedy: always take the top token

The simplest sampler always picks the most likely token. This is called **greedy** sampling, or temperature 0. It gives the same answer every time, which is good for facts, code and settings. But it's dull for writing, and it can get stuck repeating itself.

## Temperature

**Temperature** reshapes the probabilities before the pick.

| Temperature | Effect |
|---|---|
| 0 | Greedy: always the top token |
| Below 1 (like 0.3) | Likely tokens get even more likely: focused, predictable |
| 1 | The model's own probabilities, unchanged |
| Above 1 (like 1.5) | Chances are flattened, so unlikely tokens get picked more: varied, then wild |

How it works: each token's score is divided by the temperature before the scores are turned into probabilities. Dividing by a small number spreads the scores apart, so the top token wins more. Dividing by a big number squeezes them together, so the chances even out.

## Cutting off the unlikely tokens

A real model has over 100,000 tokens, each with a tiny chance. Together those tiny chances add up, so without a cut-off, a strange token gets picked now and then and the answer goes off the rails. Three settings remove the junk while keeping some variety:

| Setting | What it keeps | Off when |
|---|---|---|
| **Top-k** | Only the k most likely tokens | 0 |
| **Top-p** | The most likely tokens until their chances add up to p (like 0.95) | 1 |
| **Min-p** | Tokens with at least this fraction of the top token's chance (0.05 = 5% of the top one's) | 0 |

Top-p adapts to the situation: when the model is sure, a few tokens reach 95% and the rest are cut; when it's unsure, many tokens are kept. Min-p does something similar in a different way.

## The order matters

Servers apply these settings one after another, and they don't all use the same order:

- **llama.cpp**: top-k, top-p and min-p cut on the model's own probabilities first, then temperature reshapes what's left. Temperature can't bring back a cut token.
- **Ollama**: top-k, then temperature, then top-p and min-p on the new probabilities. A high temperature flattens the chances first, so top-p keeps more tokens.

## Default settings

| | Temperature | Top-k | Top-p | Min-p |
|---|---|---|---|---|
| llama.cpp | 0.8 | 40 | 0.95 | 0.05 |
| Ollama | 0.8 | 40 | 0.9 | 0 |

Model makers often recommend their own settings. Check the model's page on Hugging Face or Ollama.

## Seeds

A sampler's "random" pick comes from a random number generator. Give it the same **seed** (starting number) and it makes the same picks, so the same prompt with the same settings and seed gives the same answer. That's useful for testing.

## Confident or unsure: the model decides first

For "2 + 2 =" the model puts almost all its chance on one token, so the settings barely matter. For "Once upon a time, there was a" the chances are spread out, and the settings change a lot. Sampling can't make a model know something it doesn't; it only decides how adventurous to be with what it has.

## Where the settings live

- **Chat in LLM Lab**: temperature and top-p are in Settings.
- **llama.cpp**: `--temp`, `--top-k`, `--top-p`, `--min-p` when starting `llama-server`, or the same names in each request.
- **Ollama**: `temperature`, `top_k`, `top_p`, `min_p` in a Modelfile (`PARAMETER temperature 0.7`) or in each request's `options`.

## Try it

Open [Sampling](../sampling/).

1. Pick **2 + 2**, set the temperature to 1.6 and tap **Pick 100 times**. How often did it not say 4? Now do the same with **Story**.
2. Tap **Greedy**, then **Pick 100 times**. What happens and why?
3. Tap **llama.cpp defaults** and look at which tokens are cut and by which setting. Switch the order to **Ollama** with temperature 1.5. Do more or fewer tokens survive?
4. Turn on **Fixed seed** and pick 100 times twice. Are the counts the same? Change the seed.
5. In **Write a whole sentence**, finish a sentence five times at temperature 0.3 and five times at 1.6. Compare.
6. Real model: in [Chat](../chat/), turn on **Get token probabilities**, ask a question, and tap **tokens** under the reply. Find a token where the model was unsure. What else might it have said?

## Check yourself

1. What does a sampler do?
2. What does temperature 0 mean, and when would you want it?
3. Why do servers cut off unlikely tokens instead of allowing all of them?
4. Top-p is 0.9. The top three tokens have 60%, 25% and 10%. Which tokens are kept?
5. Why might the same prompt give a different answer each time? How could you make it give the same answer?
6. Why does temperature matter more for a story than for "2 + 2 ="?
