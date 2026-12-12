# 5. Memory & quantization: will it fit?

To run, a model needs memory for three things:

1. **Weights**: the billions of numbers learned in training. By far the biggest part.
2. **KV cache**: the model's working notes on every token in the conversation so far.
3. **Working buffers**: scratch space for the math, usually under a gigabyte or two.

All three must fit in the GPU's memory. If they do, the model runs fast. If not, it runs slowly or not at all.

## Weights and quantization

A model is trained with each weight stored as a 16-bit number (2 bytes). So:

**weights in bytes = number of weights × bits per weight ÷ 8**

Llama 3.1 8B has 8.03 billion weights. At 16 bits that's 8.03 × 16 ÷ 8 ≈ 16 billion bytes. That doesn't fit on a 16 GB GPU with anything else.

**Quantization** stores each weight with fewer bits. It works like an analog-to-digital converter: an 8-bit ADC has 256 levels, a 4-bit one only 16, so each value is rounded further from the real one. Real quantization is smarter than a plain ADC: it splits the weights into small blocks and stores a scale for each block, so even 4 bits keeps most of the model's skill.

| Quantization | Bits per weight | Llama 3.1 8B size | Quality |
|---|---|---|---|
| F16 | 16 | 16.1 billion bytes | Original |
| Q8_0 | 8.5 | 8.5 billion bytes | Practically the same |
| Q6_K | 6.6 | 6.6 billion bytes | Very close |
| Q5_K_M | 5.7 | 5.7 billion bytes | Very good |
| Q4_K_M | 4.9 | 4.9 billion bytes | Good: the usual choice |
| Q3_K_M | 3.9 | 3.9 billion bytes | Noticeably worse |
| Q2_K | about 3 | 3.0 billion bytes | Poor; small models fall apart |

The "bits per weight" are averages for the whole file: the K versions store some parts of the model with more bits than others. **Q4_K_M** is what Ollama downloads unless you ask for something else.

**A gigabyte, or a GiB?** Memory is counted in powers of 2. One GiB is 1,073,741,824 bytes, about 7% more than a billion. So Q4_K_M Llama 8B, 4.9 billion bytes, shows as **4.6 GB** in the Memory tool, `ollama ps` and Windows Task Manager. This book uses "GB" the same way for memory sizes.

**Which to choose?** Q4_K_M if you're short on memory; Q5_K_M, Q6_K or Q8_0 if it fits. A bigger model at Q4 usually beats a smaller model at Q8 of the same file size.

## The KV cache

For every token in the conversation, every layer of the model stores two lists of numbers, a **key** and a **value**, so it doesn't have to recompute them for each new token. That's the **KV cache**:

**KV cache = 2 × layers × KV heads × head size × bytes per number × tokens**

For Llama 3.1 8B (32 layers, 8 KV heads, head size 128) at 16 bits (2 bytes):

2 × 32 × 8 × 128 × 2 = **131,072 bytes = 128 KB per token**

At a context of 8,192 tokens: 128 KB × 8,192 = **1 GB**. At 131,072 tokens (128K), it's **16 GB**, as much as the whole model at F16. That's why servers don't give you the model's full context unless you ask: you set it with `-c` in llama.cpp or `OLLAMA_CONTEXT_LENGTH` / `num_ctx` in Ollama.

The KV cache can be stored at 8 bits (`q8_0`) to halve it, with very little loss. In llama.cpp: `-fa on -ctk q8_0 -ctv q8_0`. In Ollama: `OLLAMA_FLASH_ATTENTION=1` and `OLLAMA_KV_CACHE_TYPE=q8_0`.

## Speed comes from memory bandwidth

To write one token, the GPU must read every weight once. A GPU can do math much faster than it can read memory, so the limit is the **memory bandwidth**: how many gigabytes per second it can read.

**tokens per second ≈ memory bandwidth ÷ model size**

Real runs get about 60–70% of the bandwidth. Example, Llama 3.1 8B Q4_K_M (about 5 GB including the KV cache it reads) on an RTX 4060 Ti (288 GB/s):

288 × 0.65 ÷ 5 ≈ **37 tokens per second**

| Hardware | Memory | Bandwidth | 8B Q4 speed (estimate) |
|---|---|---|---|
| RTX 4060 Ti 16 GB | 16 GB | 288 GB/s | about 37 tok/s |
| RTX 3090 24 GB | 24 GB | 936 GB/s | about 115 tok/s |
| Jetson AGX Xavier | 32 GB shared | 137 GB/s | about 17 tok/s |
| Jetson AGX Orin 64 GB | 64 GB shared | 205 GB/s | about 25 tok/s |

So halving the model with quantization roughly doubles its speed. And a Jetson Orin, with lots of memory but about a fifth of a desktop GPU's bandwidth, fits big models but runs them slowly: Llama 3.3 70B at Q4 fits on the 64 GB Orin but writes only about 3 tokens per second.

## When it doesn't fit

**On a PC**, Ollama and llama.cpp put the layers that don't fit in the computer's main memory and run them on the CPU. Main memory is about 50 GB/s, many times slower than the GPU's, so even a little spill-over slows everything a lot. `ollama ps` shows how much of a model is on the GPU, like `100% GPU` or `23%/77% CPU/GPU`.

**On a Jetson**, there's no separate GPU memory: the CPU and GPU share one pool (**unified memory**), and the operating system uses a few GB of it. If the model doesn't fit there, it doesn't run.

## Mixture of experts

**Qwen3 30B-A3B** has 30.5 billion weights, but for each token a small "router" picks a few **experts** and uses only about 3.3 billion of them. All 30.5 billion must fit in memory, but each token only reads about a tenth of them, so it runs far faster than a normal 30B model. It's a very good fit for the 64 GB Orin.

## Try it

Open [Memory & quantization](../memory/).

1. Pick Llama 8B on the RTX 4060 Ti. Step through the quantizations from Q2_K to F16. At which one does it stop fitting? What happens to the speed?
2. Leave the quantization at Q4_K_M and drag the context from 2K to 256K. When does the KV cache become bigger than the weights?
3. Switch the KV cache to 8-bit at 128K context. How much memory did that save?
4. Compare Qwen3 32B and Qwen3 30B-A3B on the Orin 64 GB. Similar memory, very different speed. Why?
5. Find the biggest model that runs at a comfortable reading speed (15 tok/s or more) on each kind of lab hardware.
6. Real hardware: run the same model in [Chat](../chat/) and compare the tok/s with the estimate. Use `ollama ps` to see the real memory used.

## Check yourself

1. Name the three things that use memory when a model runs.
2. How big is a 14-billion-weight model at Q8_0 (8.5 bits per weight)?
3. Why does Q4_K_M run much faster than Q8_0 on the same GPU?
4. Why does a longer context need more memory?
5. A model is 10% too big for a PC's GPU. Why does it get so much slower, not just 10% slower?
6. Why can a 64 GB Jetson Orin run a 70B model that a 24 GB desktop GPU can't, and why is it so slow?
