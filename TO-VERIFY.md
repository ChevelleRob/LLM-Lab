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
- [ ] **Windows release:** the CUDA build on the llama.cpp releases page runs `llama-server` from the unzipped folder with no install. *Chat → Set up a server → Windows*
- [ ] **Jetson build:** `cmake -B build -DGGML_CUDA=ON` builds on JetPack 5 (Xavier) and JetPack 6 (Orin) without extra flags. *Chat → Set up a server → Jetson*
- [ ] **8B Q4_K_M fits easily in 16 GB** with an 8K context. *Chat → Set up a server → Windows*
- [ ] **Ollama:** `OLLAMA_HOST=0.0.0.0` and `OLLAMA_ORIGINS=*` let a phone page call it; `/v1/models` lists pulled models; it supports `logprobs`. *Chat → Set up a server → Ollama*
- [ ] **Ollama model names:** `llama3.1:8b` and `qwen3:8b`. *Chat → Set up a server → Ollama*

## Confirmed

(none yet)
