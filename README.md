# LLM Lab

Browser-based tools for learning how large language models (LLMs) work, using
open models like Llama and Qwen running on your own hardware: Windows PCs with
Nvidia GPUs and Nvidia Jetson AGX Xavier and Orin boards. Each tool runs right
in the browser, so students can use it on a phone or a laptop. New tools are
being developed and will be added soon.

**Live site:** https://chevellerob.github.io/LLM-Lab/

## Tools

| Tool | Folder | What it covers |
|------|--------|----------------|
| Tokens | [`tokens/`](tokens/) | Text split into tokens, with counts and IDs: a toy tokenizer that works anywhere, and real Llama and Qwen tokenizers side by side from llama.cpp servers |
| Sampling | [`sampling/`](sampling/) | Temperature, top-k, top-p and min-p on a chart of next-token chances, with single and 100-pick sampling, seeds, server presets and sentence building. Works offline |
| Memory & quantization | [`memory/`](memory/) | Will a model fit, and how fast will it run: weights, KV cache and working memory for Llama and Qwen models at every quantization and context length, on 16 and 24 GB GPUs and Jetson Xavier and Orin. Works offline |
| Context window | [`context/`](context/) | What happens when a conversation outgrows the context: a scripted technician’s chat in a tiny context, with error, sliding window, cut-from-start and summary strategies, and real context sizes. Works offline |
| Prompting | [`prompting/`](prompting/) | Six side-by-side prompt comparisons (specific, role, few-shot, JSON, step by step, facts) with example replies and automatic checks; run them on a llama.cpp or Ollama server |
| RAG | [`rag/`](rag/) | Retrieval-augmented generation step by step on a made-up maintenance binder (or your own documents): chunking, keyword (BM25) and meaning (embeddings) search, the grounded prompt with citations, and answers with and without the documents from a llama.cpp or Ollama server |
| Tools & agents | [`agents/`](agents/) | An agent troubleshooting a simulated Line 2 conveyor with five tools (alarms, PLC tag reads, manual search, work orders, and a guarded tag write that asks for approval), step by step; scripted examples anywhere, or a real model through tool calling on a llama.cpp or Ollama server |
| Local vs. cloud | [`local-cloud/`](local-cloud/) | Monthly cost of a job on your own hardware (machine, electricity, upkeep, extra machines when one can’t keep up) against cloud per-token prices, with a break-even chart, speed and busy estimates, a measured speed from your own server, and a checklist for privacy, offline use, quality and upkeep |
| Chat | [`chat/`](chat/) | Chat from a phone with a model served by llama.cpp or Ollama on a PC or Jetson on the same network. Shows tokens per second, time to first token, context used, token probabilities with the top alternatives, thinking from reasoning models, the raw JSON request and response, and setup steps for each kind of server |

## The book

[`book/`](book/) holds the LLM Lab book: one Markdown file per chapter, each
going with a tool, plus PDFs of each chapter and the whole book in
[`book/pdf/`](book/pdf/). On the site, the [book page](https://chevellerob.github.io/LLM-Lab/book/)
shows the chapters on a phone and has Print, PDF and Markdown buttons.

## Who it's for

Students learning what an LLM is and how to run one locally, and instructors
who want a quick demo on the projector.

## Using LLM Lab with your own servers

Browsers won't let a secure `https://` page (like the live site) talk to a plain
`http://` server on your network. So the server hosts its own copy of LLM Lab,
and the phone opens the server's address. Get the folder with **Code → Download
ZIP** or `git clone https://github.com/ChevelleRob/LLM-Lab`. Full steps are in
Chat under **Settings → Set up a server**. In short:

- **Windows PC (Ollama):** set `OLLAMA_HOST=0.0.0.0` and `OLLAMA_ORIGINS=*`,
  restart Ollama, then run `python -m http.server 8000` in the LLM Lab folder.
  The phone opens `http://<PC address>:8000`.
- **Jetson (llama.cpp):** run
  `llama-server -m model.gguf -ngl 99 -c 8192 --jinja --host 0.0.0.0 --port 8080 --path ~/LLM-Lab`.
  The phone opens `http://<Jetson address>:8080`.

Tools that talk to a server find it by themselves the first time they're opened this way.
Sampling, Memory & quantization, Context window and the toy tokenizer in Tokens work anywhere, including the live site.

## What's new

Each tool shows its version number in its header bar. See
[`CHANGELOG.md`](CHANGELOG.md) for what changed in each version.
