# Glossary

**Agent**: a program where an LLM decides on steps and uses tools (search, a calculator, a PLC tag read) to reach a goal, instead of only answering. See Chapter 9.

**Agent loop**: send the conversation and tools to the model, run any tool calls it makes, add the results, and repeat until it answers.

**Agent team (multi-agent system)**: several agents, each with its own instructions, tools and often its own model, sharing one job.

**API key**: a secret string that identifies you to a cloud service and lets it bill you. Treat it like a password.

**API**: the set of requests a server understands. Ollama and llama.cpp both speak the **OpenAI-compatible API**, mainly `/v1/chat/completions`.

**Bandwidth (memory bandwidth)**: how many gigabytes per second a GPU or CPU can read from its memory. It sets how fast a model writes tokens.

**BM25**: the standard formula for keyword search. It scores a chunk higher for rare words from the question, words it repeats, and being short.

**Break-even**: the amount of use where two options cost the same. Above it, the one with the fixed cost is cheaper.

**Chain of thought**: having the model write out its steps before the answer, so each step helps the next. Reasoning models do it on their own.

**Chat template**: the model's format for wrapping each message in special tokens before it reads the conversation.

**Chunk**: a small piece of a document, often a paragraph, that RAG searches and puts in the prompt.

**Citation**: a mark like [2] in an answer that points to the document a fact came from, so a person can check it.

**Cloud (cloud service)**: a model run by a company in its data center, reached over the internet and usually paid for per token.

**ComfyUI**: a program for running image models on your own GPU, often used as a local image backend for agents.

**Context (context window, context length)**: how many tokens the model can keep in mind at once, counting the system prompt, the whole conversation and the reply. The server sets it (`-c` in llama.cpp, `num_ctx` in Ollama).

**Contract (hand-off format)**: the agreed format of the files or messages one agent passes to the next.

**Cosine similarity**: how close two vectors point in the same direction, from 1 (same meaning) down to 0 (unrelated). Used to compare embeddings.

**Delegation**: an agent handing part of its job to a subagent.

**Diffusion model**: a kind of image model that starts from random noise and removes it step by step, steered by a text prompt.

**Embedding**: a list of numbers (a vector) that stands for the meaning of a piece of text. Texts with similar meanings get similar embeddings.

**Embedding model**: a small model that turns text into embeddings instead of writing text. Ollama’s `nomic-embed-text` is one.

**Expert (mixture of experts, MoE)**: a model made of many smaller "expert" parts, where a router picks a few for each token. All must fit in memory, but only a few are used per token.

**Few-shot**: showing the model a few examples of the input and the exact answer you want, before your real question. With no examples it's **zero-shot**.

**Fine-tuning**: training a model further on your own examples. It changes how the model writes and behaves, but is a poor way to teach it facts.

**GGUF**: the model file format used by llama.cpp and Ollama.

**GiB**: 1,073,741,824 bytes (2³⁰). Memory sizes are usually counted this way, even when written "GB".

**Greedy**: always picking the most likely token. Same as temperature 0.

**Grounding**: putting the facts the model needs into the prompt, and telling it to answer only from them.

**Hallucination**: a confident answer that is made up. Running out of context, or asking about things the model never learned, are common causes.

**Hermes Agent**: an open-source agent program from Nous Research that can use a local llama.cpp or Ollama server. See Chapter 9 and Chapter 11.

**Hugging Face**: the main website for sharing models (`huggingface.co`).

**Human in the loop (approval)**: a person must allow an agent’s action, such as changing a setpoint, before the program runs it.

**Hybrid search**: using keyword search and meaning search together and combining the results.

**Hybrid**: using a local model for some jobs and a cloud model for others, often choosing by how sensitive the data is and how hard the job is.

**Image model**: a model that makes pictures from a text prompt instead of writing text.

**Jetson**: Nvidia's small computers with a built-in GPU, for robots and edge devices. The AGX Xavier and AGX Orin share one pool of memory between the CPU and GPU.

**JSON**: a standard text format for data, like `{"asset": "CP-7", "parts": ["PS-24-10"]}`, easy for programs to read.

**Keyword search**: finding chunks that share words with the question. Fast and exact, but misses different words for the same thing.

**KV cache**: the key and value numbers the model keeps for every token so far, in every layer. It grows with the context.

**Layer**: one of the repeated blocks a model is built from. Llama 3.1 8B has 32.

**Least privilege**: giving each agent only the tools its job needs, so a mistake or a trick can do little harm.

**llama.cpp**: an open-source program that runs GGUF models on CPUs and GPUs, with a server (`llama-server`).

**LLM (large language model)**: a model trained on huge amounts of text to predict the next token.

**Local model**: a model running on hardware you own, such as a lab PC or a Jetson. Nothing is sent outside.

**MCP (Model Context Protocol)**: a standard way to package tools as a small server that any agent program speaking MCP can use.

**Min-p**: a sampler setting that cuts tokens whose chance is below a fraction of the top token's chance.

**Model**: the trained network, stored as a file of weights.

**Ollama**: an easy-to-use program that downloads and runs models, built on llama.cpp.

**Open-weight model**: a model whose weights anyone can download and run, such as Llama and Qwen. It comes with a license.

**Orchestrator**: the agent that receives the whole job and hands parts of it to other agents.

**Overlap (chunk overlap)**: repeating the end of one chunk at the start of the next, so a fact on the boundary isn’t split.

**Parameter**: another word for a weight. "8B" means 8 billion parameters.

**Price per million tokens**: how cloud services charge, with separate prices for tokens in and tokens out.

**Prompt injection**: text in a web page, document or tool result written to look like instructions, so a model follows it instead of yours.

**Prompt**: the text sent to the model: the system prompt plus the conversation.

**Prompting (prompt engineering)**: writing the system prompt and message so the model has what it needs to give the answer you want.

**Quantization**: storing each weight with fewer bits (like 4 instead of 16) so the model is smaller and faster, at a small cost in quality. Q4_K_M is the usual choice.

**RAG (retrieval-augmented generation)**: searching documents for the few pieces that answer a question and adding only those to the prompt, instead of pasting whole documents. See Chapter 8.

**Reasoning model**: a model trained to "think" in writing before it answers, like Qwen3. It's slower but better at multi-step problems.

**Sampler**: the part that picks the next token from the model's probabilities, using settings like temperature, top-k, top-p and min-p.

**Seed**: the starting number for the sampler's random choices. The same seed gives the same picks.

**Sliding window**: handling a full context by dropping the oldest messages (usually keeping the system prompt) so the newest fit.

**Special token**: a token that marks structure, like the start of a message or the end of an answer, instead of text.

**Step limit**: the most model calls an agent may make on one job, so a confused agent can’t loop forever.

**Streaming**: sending the reply a few tokens at a time as it's written.

**Structured output**: making the model answer in a fixed format such as JSON. Servers can force it with `response_format`.

**Subagent**: an agent started by another agent for part of a job. It starts with a fresh conversation and returns only a summary.

**Summary (of a conversation)**: a short version of older messages put in their place when the context is full. It keeps the gist and loses details.

**System prompt**: instructions sent before the conversation, every time, to set the model's behavior.

**Temperature**: a sampler setting that makes picks more predictable (below 1) or more varied (above 1).

**Token**: a piece of text with an ID number, the unit a model reads and writes. About ¾ of an English word.

**Tokenizer**: the part that cuts text into tokens and back.

**Tokens per second (tok/s)**: how fast a model writes.

**Tool**: a function in your program that a model may ask to run, described to it by a name, a description and a JSON schema for its arguments.

**Tool call (function call)**: a model’s request to run a tool, as JSON with the tool’s name and arguments. The program, not the model, runs it.

**Tool result**: what the program sends back to the model after running a tool, as a message with the role `tool`.

**Toolset**: a group of tools that can be turned on or off together.

**Top-k**: a sampler setting that keeps only the k most likely tokens. In RAG, the k best-scoring chunks that go into the prompt.

**Top-p**: a sampler setting that keeps the most likely tokens until their chances add up to p.

**Unified memory**: memory shared by the CPU and GPU, as on a Jetson.

**Utilization (busy)**: the share of the time a machine is working on requests. Above about 70 percent, people start waiting.

**Vector**: a list of numbers. An embedding is a vector.

**Vector database**: a database that stores embeddings and quickly finds the ones closest to a question’s.

**Vocabulary**: the full list of tokens a model knows. About 128,000 for Llama 3 and 152,000 for Qwen.

**Weight**: one of the billions of numbers a model learned in training.

**Zero-shot**: asking without giving examples. See few-shot.
