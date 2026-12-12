# Things to verify

Facts in LLM Lab that came from memory or general references and still need a
check against the docs or real hardware. Tick an item when it's confirmed,
or tell Claude what's wrong and it will fix the tool (with a version bump) and
move the item to **Confirmed** at the bottom.

Each item says where it appears: tool → tab or page.

## Chat

- [ ] **llama-server `--path`:** serves the folder in place of the built-in web UI, including `index.html` for folder addresses like `/chat/`. *Chat → Settings → Set up a server*
- [ ] **llama-server CORS:** answers requests from a page served by a different address (needed for the Ollama-style setup and for testing from another port). *Chat → connecting*
- [ ] **llama-server `/props`:** gives `default_generation_settings.n_ctx`, `build_info`, `model_path` and `total_slots`. *Chat → Settings → Model info*
- [ ] **llama-server streaming:** the last chunk carries `timings` (`predicted_n`, `predicted_per_second`, `prompt_per_second`, `prompt_n`, `cache_n`). *Chat → reply stats*
- [ ] **llama-server logprobs:** `/v1/chat/completions` with `logprobs: true, top_logprobs: 5` streams `choices[0].logprobs.content[]`. *Chat → tokens view*
- [ ] **Qwen3 thinking:** with `--jinja`, llama.cpp sends the thinking as `reasoning_content` (not `<think>` in the content); both are handled. *Chat → Thought for… box*
- [ ] **Windows llama.cpp release:** the CUDA build on the llama.cpp releases page runs `llama-server` from the unzipped folder with no install. *Chat → Set up a server → Windows with llama.cpp*
- [ ] **Jetson build:** `cmake -B build -DGGML_CUDA=ON` builds on JetPack 6 (Orin, Ubuntu 22.04) and JetPack 5 (Xavier, Ubuntu 20.04) without extra flags, and the CMake that ships with 20.04 is new enough. *Chat → Set up a server → Jetson*
- [ ] **Xavier tops out at JetPack 5 / Ubuntu 20.04** (JetPack 6 and Ubuntu 22.04 are Orin only). *Chat → Set up a server → Jetson*
- [ ] **8B Q4_K_M fits easily in 16 GB.** *Chat → Set up a server → Windows (Ollama)*
- [ ] **Ollama on Windows:** `setx OLLAMA_HOST 0.0.0.0` and `setx OLLAMA_ORIGINS *`, then quitting and restarting from the tray, makes it reachable from a phone page. *Chat → Set up a server → Windows (Ollama)*
- [ ] **Ollama API:** `/v1/models` lists pulled models, `/v1/chat/completions` streams with `stream_options.include_usage`, supports `logprobs`/`top_logprobs`, and sends Qwen3 thinking as `delta.reasoning`. *Chat → stats, tokens view, Thought for… box*
- [ ] **Ollama model names:** `qwen3:8b` and `llama3.1:8b`. *Chat → Set up a server → Windows (Ollama)*
- [ ] **Python on the lab PCs:** `python -m http.server 8000` is available (Python installed and on the PATH). *Chat → Set up a server → Windows (Ollama)*

## Tokens

- [ ] **Vocabulary sizes:** Llama 3 about 128,000 tokens (128,256), Qwen about 152,000. *Tokens → Real models*
- [ ] **Numbers:** Llama 3 splits long numbers into groups of up to three digits; Qwen gives every digit its own token. *Tokens → What to notice → Numbers*
- [ ] **llama-server `/tokenize`:** accepts `with_pieces: true` and `add_special: false` and returns `[{id, piece}]`, with `piece` as a byte list when it isn’t whole UTF-8. *Tokens → server panels*
- [ ] **llama-server `/v1/models`:** gives `meta.n_vocab` and `meta.n_params`. *Tokens → server panel heading*
- [ ] **Ollama has no tokenize endpoint;** counting with a 1-token chat reply’s `usage.prompt_tokens` minus an empty message’s works. *Tokens → server panels (counts only)*

## Sampling

- [ ] **llama.cpp sampler order:** top-k, top-p, min-p, then temperature last. *Sampling → Order*
- [ ] **Ollama sampler order:** top-k, then temperature, then top-p and min-p. *Sampling → Order*
- [ ] **llama.cpp defaults:** temperature 0.8, top-k 40, top-p 0.95, min-p 0.05. *Sampling → presets*
- [ ] **Ollama defaults:** temperature 0.8, top-k 40, top-p 0.9, min-p 0. *Sampling → presets*
- [ ] **Setting names:** llama-server `--temp`, `--top-k`, `--top-p`, `--min-p`; Ollama `temperature`, `top_k`, `top_p`, `min_p` in a Modelfile `PARAMETER` line or a request’s `options`. *Sampling → Where these settings live*

## Confirmed

(none yet)
