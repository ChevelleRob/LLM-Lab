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
| Chat | [`chat/`](chat/) | Chat from a phone with a model served by llama.cpp or Ollama on a PC or Jetson on the same network. Shows tokens per second, time to first token, context used, token probabilities with the top alternatives, thinking from reasoning models, the raw JSON request and response, and setup steps for each kind of server |

## Who it's for

Students learning what an LLM is and how to run one locally, and instructors
who want a quick demo on the projector.

## Using Chat on a phone

Browsers won't let a secure `https://` page (like the live site) talk to a plain
`http://` server on your network. So a copy of the Chat page is hosted on the
server, and the phone opens the server's address. Full steps are in the page
under **Settings → Set up a server**. In short:

- **Windows PC (Ollama):** set `OLLAMA_HOST=0.0.0.0` and `OLLAMA_ORIGINS=*`,
  restart Ollama, then in a folder holding `chat/index.html` run
  `python -m http.server 8000`. The phone opens `http://<PC address>:8000`.
- **Jetson (llama.cpp):** save `chat/index.html` as `~/www/index.html` and run
  `llama-server -m model.gguf -ngl 99 -c 8192 --jinja --host 0.0.0.0 --port 8080 --path ~/www`.
  The phone opens `http://<Jetson address>:8080`.

The page finds the server by itself the first time it's opened this way.

## What's new

Each tool shows its version number in its header bar. See
[`CHANGELOG.md`](CHANGELOG.md) for what changed in each version.
