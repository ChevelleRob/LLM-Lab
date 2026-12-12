# Changelog

Every change gets a version bump and an entry here, newest first.
Each tool has its own version number, shown in its header bar.

## Home page (`index.html`)

- **v1.1** Chat card: v1.1
- **v1.0** First version: home page with the Chat card, and More labs cards for PLC Lab and Electronics Lab

## Chat (`chat/`)

- **v1.1** Setup steps: Windows PCs now use Ollama (with Python hosting the page), Jetsons use llama.cpp, and Windows with llama.cpp is kept as an option. Opened from a server for the first time, the page finds the server by itself: the one that sent the page, or Ollama on the same computer. “Can’t connect?” covers Ollama too
- **v1.0** First version: chat with a llama.cpp or Ollama server on your network. Settings for server address, model, system prompt, temperature, top-p and max tokens. Each reply shows tokens, tokens per second, time to first token, prompt speed and context used. Optional token probabilities: tap a token to see the model’s top 5 choices. Thinking from reasoning models (like Qwen3) folds into a “Thought for…” box. Under the hood: the last JSON request and response. Setup steps for a Windows PC, a Jetson and Ollama, a warning when the page is opened from the secure website, and a “Can’t connect?” checklist
