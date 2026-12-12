# Glossary

**Agent**: a program where an LLM decides on steps and uses tools (search, a calculator, a PLC tag read) to reach a goal, instead of only answering.

**API**: the set of requests a server understands. Ollama and llama.cpp both speak the **OpenAI-compatible API**, mainly `/v1/chat/completions`.

**Bandwidth (memory bandwidth)**: how many gigabytes per second a GPU or CPU can read from its memory. It sets how fast a model writes tokens.

**Chain of thought**: having the model write out its steps before the answer, so each step helps the next. Reasoning models do it on their own.

**Chat template**: the model's format for wrapping each message in special tokens before it reads the conversation.

**Context (context window, context length)**: how many tokens the model can keep in mind at once, counting the system prompt, the whole conversation and the reply. The server sets it (`-c` in llama.cpp, `num_ctx` in Ollama).

**Expert (mixture of experts, MoE)**: a model made of many smaller "expert" parts, where a router picks a few for each token. All must fit in memory, but only a few are used per token.

**Few-shot**: showing the model a few examples of the input and the exact answer you want, before your real question. With no examples it's **zero-shot**.

**GGUF**: the model file format used by llama.cpp and Ollama.

**GiB**: 1,073,741,824 bytes (2³⁰). Memory sizes are usually counted this way, even when written "GB".

**Greedy**: always picking the most likely token. Same as temperature 0.

**Grounding**: putting the facts the model needs into the prompt, and telling it to answer only from them.

**Hallucination**: a confident answer that is made up. Running out of context, or asking about things the model never learned, are common causes.

**Hugging Face**: the main website for sharing models (`huggingface.co`).

**Jetson**: Nvidia's small computers with a built-in GPU, for robots and edge devices. The AGX Xavier and AGX Orin share one pool of memory between the CPU and GPU.

**JSON**: a standard text format for data, like `{"asset": "CP-7", "parts": ["PS-24-10"]}`, easy for programs to read.

**KV cache**: the key and value numbers the model keeps for every token so far, in every layer. It grows with the context.

**Layer**: one of the repeated blocks a model is built from. Llama 3.1 8B has 32.

**llama.cpp**: an open-source program that runs GGUF models on CPUs and GPUs, with a server (`llama-server`).

**LLM (large language model)**: a model trained on huge amounts of text to predict the next token.

**Min-p**: a sampler setting that cuts tokens whose chance is below a fraction of the top token's chance.

**Model**: the trained network, stored as a file of weights.

**Ollama**: an easy-to-use program that downloads and runs models, built on llama.cpp.

**Parameter**: another word for a weight. "8B" means 8 billion parameters.

**Prompt**: the text sent to the model: the system prompt plus the conversation.

**Prompting (prompt engineering)**: writing the system prompt and message so the model has what it needs to give the answer you want.

**Quantization**: storing each weight with fewer bits (like 4 instead of 16) so the model is smaller and faster, at a small cost in quality. Q4_K_M is the usual choice.

**RAG (retrieval-augmented generation)**: searching documents for the few pieces that answer a question and adding only those to the prompt, instead of pasting whole documents.

**Reasoning model**: a model trained to "think" in writing before it answers, like Qwen3. It's slower but better at multi-step problems.

**Sampler**: the part that picks the next token from the model's probabilities, using settings like temperature, top-k, top-p and min-p.

**Seed**: the starting number for the sampler's random choices. The same seed gives the same picks.

**Sliding window**: handling a full context by dropping the oldest messages (usually keeping the system prompt) so the newest fit.

**Special token**: a token that marks structure, like the start of a message or the end of an answer, instead of text.

**Streaming**: sending the reply a few tokens at a time as it's written.

**Structured output**: making the model answer in a fixed format such as JSON. Servers can force it with `response_format`.

**Summary (of a conversation)**: a short version of older messages put in their place when the context is full. It keeps the gist and loses details.

**System prompt**: instructions sent before the conversation, every time, to set the model's behavior.

**Temperature**: a sampler setting that makes picks more predictable (below 1) or more varied (above 1).

**Token**: a piece of text with an ID number, the unit a model reads and writes. About ¾ of an English word.

**Tokenizer**: the part that cuts text into tokens and back.

**Tokens per second (tok/s)**: how fast a model writes.

**Top-k**: a sampler setting that keeps only the k most likely tokens.

**Top-p**: a sampler setting that keeps the most likely tokens until their chances add up to p.

**Unified memory**: memory shared by the CPU and GPU, as on a Jetson.

**Vocabulary**: the full list of tokens a model knows. About 128,000 for Llama 3 and 152,000 for Qwen.

**Weight**: one of the billions of numbers a model learned in training.

**Zero-shot**: asking without giving examples. See few-shot.
