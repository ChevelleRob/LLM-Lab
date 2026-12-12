# Things to verify

Facts in LLM Lab that came from memory or general references and still need a
check against the docs or real hardware. Tick an item when it's confirmed,
or tell Claude what's wrong and it will fix the tool (with a version bump) and
move the item to **Confirmed** at the bottom.

Each item says where it appears: tool → tab or page.

## Chat

- [ ] **llama-server `--path`:** serves `index.html` from that folder at `/` in place of the built-in web UI. *Chat → Settings → Set up a server*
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

## Confirmed

(none yet)
