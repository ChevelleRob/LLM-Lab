# Changelog

Every change gets a version bump and an entry here, newest first.
Each tool has its own version number, shown in its header bar.

## Home page (`index.html`)

- **v1.10** Book card: v1.6
- **v1.9** Added the Local vs. cloud card; book card: v1.5
- **v1.8** Added the Tools & agents card; book card: v1.4
- **v1.7** Added the RAG card; book card: v1.3
- **v1.6** Added the Prompting card; book card: v1.2
- **v1.5** Added the Context window card; book card: v1.1
- **v1.4** New “The book” section with a card for the LLM Lab book; Chat, Tokens, Sampling and Memory & quantization cards updated to their new versions
- **v1.3** Added the Memory & quantization card
- **v1.2** Added the Tokens and Sampling cards; Chat card: v1.2
- **v1.1** Chat card: v1.1
- **v1.0** First version: home page with the Chat card, and More labs cards for PLC Lab and Electronics Lab

## Chat (`chat/`)

- **v1.3** Settings links to the “Running a model on your network” chapter of the book
- **v1.2** Setup steps now host the whole LLM Lab folder on the server (download or clone it), so every tool works from the phone, not just Chat
- **v1.1** Setup steps: Windows PCs now use Ollama (with Python hosting the page), Jetsons use llama.cpp, and Windows with llama.cpp is kept as an option. Opened from a server for the first time, the page finds the server by itself: the one that sent the page, or Ollama on the same computer. “Can’t connect?” covers Ollama too
- **v1.0** First version: chat with a llama.cpp or Ollama server on your network. Settings for server address, model, system prompt, temperature, top-p and max tokens. Each reply shows tokens, tokens per second, time to first token, prompt speed and context used. Optional token probabilities: tap a token to see the model’s top 5 choices. Thinking from reasoning models (like Qwen3) folds into a “Thought for…” box. Under the hood: the last JSON request and response. Setup steps for a Windows PC, a Jetson and Ollama, a warning when the page is opened from the secure website, and a “Can’t connect?” checklist

## Tokens (`tokens/`)

- **v1.1** Link at the bottom to the Tokens chapter of the book
- **v1.0** First version: type text, or tap an example (rare words, typos, capitals, numbers, a PLC instruction, code, Spanish, emoji), and see it split into tokens with counts of tokens, characters, words and characters per token. A toy tokenizer built into the page works anywhere; connect one or two llama.cpp servers to see a real model’s tokens and IDs side by side (Ollama gives counts only). Tap a token for its ID. Notes on spaces, rare words, capitals, numbers, emoji and why tokens matter

## Sampling (`sampling/`)

- **v1.1** Link at the bottom to the Sampling chapter of the book
- **v1.0** First version: four sentences to finish with example next-token chances, from confident (“2 + 2 =”) to wide open (“Once upon a time”). Temperature, top-k, top-p and min-p sliders show which tokens are cut and how the chances change, with presets (Greedy, llama.cpp defaults, Ollama defaults, Focused, Wild) and the order each server applies them in. Pick one token or 100 at a time, with an optional fixed seed. Build a whole sentence token by token

## Memory & quantization (`memory/`)

- **v1.1** Link at the bottom to the Memory & quantization chapter of the book
- **v1.0** First version: pick a Llama or Qwen model (1B to 70B, including the Qwen3 30B-A3B mixture of experts, or your own numbers), a quantization from F16 to Q2_K, a context length from 2K to 256K and a KV cache type, then a GPU or Jetson. A bar shows weights, KV cache and working memory against what’s available, with an estimated speed and how it feels; a bar at the bottom of the screen keeps the result in view while you scroll. A table shows every quantization on your lab’s hardware (choose which). An analog-to-digital style picture shows what fewer bits does. Notes on bandwidth and speed, spilling to the CPU, unified memory on Jetsons, picking a quantization, mixture of experts, and setting the context in llama.cpp and Ollama

## Book (`book/`)

- **v1.6** New chapter 11, Agent teams (a scout, gatherer, illustrator and editor in Hermes Agent on local and cloud models, hand-off files, image models, prompt injection) and chapter 12, Capstone (an eight-week team project with rules, safety tests, measuring and grading); chapter 1 and chapter 9 point to them; Glossary adds agent team, ComfyUI, contract, delegation, diffusion model, image model, least privilege, orchestrator, prompt injection, subagent and toolset; PDFs rebuilt
- **v1.5** New chapter 10, Local vs. cloud; chapter 1 lists the new tool; Glossary adds API key, break-even, cloud, hybrid, local model, open-weight model, price per million tokens and utilization; PDFs rebuilt
- **v1.4** New chapter 9, Tools & agents; chapter 1 lists the new tool; Glossary adds agent loop, Hermes Agent, human in the loop, MCP, step limit, tool, tool call and tool result; PDFs rebuilt
- **v1.3** New chapter 8, RAG; chapter 1 lists the new tool; Glossary adds BM25, chunk, citation, cosine similarity, embedding, embedding model, fine-tuning, hybrid search, keyword search, overlap, vector and vector database, and a RAG meaning for top-k; PDFs rebuilt
- **v1.2** New chapter 7, Prompting; chapter 1 lists the new tool; Glossary adds chain of thought, few-shot, zero-shot, grounding, JSON, prompting, reasoning model and structured output; PDFs rebuilt
- **v1.1** New chapter 6, Context window; chapter 1 lists the new tool; Glossary adds hallucination, RAG, sliding window and summary; PDFs rebuilt
- **v1.0** First version: chapters 1–5 (Start here; Running a model on your network; Tokens; Sampling; Memory & quantization) and a Glossary, as Markdown files, with a reader page for phones (contents, chapter pages with Print, PDF and Markdown buttons, and the whole book on one page), and PDFs of each chapter and the whole book in `book/pdf/`

## Context window (`context/`)

- **v1.0** First version: a scripted conversation (a technician gives their name, motor size and drive fault code, pastes manual pages, then asks what the assistant remembers) in a tiny 512, 1,024 or 2,048-token context, with a bar showing what the model sees. Choose what happens when it’s full: stop with an error, drop the oldest messages keeping the system prompt, cut from the very start, or summarize. Answers show remembered, forgot or made up, and the assistant stops following its rules when the system prompt is cut. Table of real context sizes in words, pages and KV cache memory

## Prompting (`prompting/`)

- **v1.0** First version: six lessons, each comparing prompt A with prompt B: be specific, give it a role (system prompt), show examples (few-shot), ask for JSON, step by step, and give it the facts. Example replies work anywhere; connect to a llama.cpp or Ollama server to run both prompts on a real model (editable, with tokens and time, thinking shown separately, and `response_format` for JSON). Every reply, example or live, gets an automatic check: length, lockout/tagout, exact label, valid JSON with the right keys, the right answer, or the value from the document

## RAG (`rag/`)

- **v1.0** First version: a made-up Line 2 maintenance binder of nine short documents (add your own by pasting or loading .txt files). Cut it into chunks with adjustable size and overlap, search with BM25 keywords (matched words highlighted) or by meaning with an embedding model on a llama.cpp or Ollama server, choose how many chunks to use, and see the prompt it builds with numbered sources and its size against the whole binder. Ask a chat model with and without the documents; answers are checked for citations or “I can’t find that”

## Tools & agents (`agents/`)

- **v1.0** First version: a simulated Line 2 infeed conveyor (tags and alarms) in five situations: infeed stopped on a drive fault, won’t restart, check the motor current, change the speed, and a request with no tool for it. Five tools (get_alarms, read_tag, search_manual, create_work_order, write_tag) that can be turned off, with their JSON definitions shown; write_tag only allows two tags and checks ranges. Scripted example runs work anywhere, with real tool results; connect a llama.cpp or Ollama server to run a real model through tool calling, with tokens per step, thinking, the raw request, and calls sent as plain text recognized. Changes wait for Allow or Deny; a step limit stops runaway agents; answers are flagged when they claim a work order that wasn’t created

## Local vs. cloud (`local-cloud/`)

- **v1.0** First version: four example jobs (class lab chat, RAG maintenance assistant, troubleshooting agent, nightly summaries) or your own requests and tokens; local hardware (RTX 4060 Ti, 3090, 4090, Jetson AGX Xavier 32 GB and Orin 64 GB) and model (Llama 3.1 8B to Llama 3.3 70B) with price, years, electricity, hours on and upkeep; cloud prices for a small, mid-size or large model, or your own. Shows speed, seconds per answer, how busy the machine is (adding machines past 70 percent), and the monthly cost of each, with a log-log break-even chart (tap for values) and a table. Measure a llama.cpp or Ollama server to replace the speed estimate. A checklist (data on site, offline, teaching, repeatability, best quality, bursty use, no upkeep, many users) gives a leaning with reasons, and an example shows what a cloud prompt would send out
