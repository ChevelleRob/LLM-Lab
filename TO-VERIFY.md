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

## Memory & quantization

- [ ] **Your lab’s GPUs:** which cards the PCs have. The list and the default table columns (RTX 4060 Ti 16 GB, RTX 3090 24 GB) are guesses. *Memory → Hardware and table*
- [ ] **Model shapes** (parameters, layers, KV heads, head size): Llama 3.2 1B 1.24B/16/8/64; 3.2 3B 3.21B/28/8/128; 3.1 8B 8.03B/32/8/128; 3.3 70B 70.6B/80/8/128; Qwen3 0.6B/1.7B 28/8/128; 4B 36/8/128; 8B 8.2B/36/8/128; 14B 14.8B/40/8/128; 32B 32.8B/64/8/128; 30B-A3B 30.5B, 3.3B active, 48/4/128. *Memory → Model*
- [ ] **Bits per weight:** Q8_0 8.5, Q6_K 6.6, Q5_K_M 5.7, Q4_K_M 4.9, Q3_K_M 3.9, Q2_K about 3.0. *Memory → Quantization*
- [ ] **Bandwidths (GB/s):** 4060 Ti 288, 5060 Ti 448, A4000 448, 4070 Ti Super 672, 4080 717, 5080 960, A5000 768, 3090 936, 4090 1008, Xavier 137, Orin 205. *Memory → Hardware*
- [ ] **Usable memory:** GPU about 0.6 GB less than its size (driver, display); Jetson about 4 GB less (operating system). *Memory → Hardware note*
- [ ] **Working memory:** about 0.5 GB plus 0.25 GB per 8K of context. *Memory → bar*
- [ ] **Speed formula:** 65% of the memory bandwidth ÷ GB read per token; PC main memory 50 GB/s when layers spill to the CPU; mixture of experts at 60% of that. Check against Chat’s tok/s on real hardware. *Memory → speed and table*
- [ ] **Ollama’s default download is Q4_K_M.** *Memory → Quantization*
- [ ] **Settings:** llama.cpp `-fa on -ctk q8_0 -ctv q8_0`; Ollama `OLLAMA_CONTEXT_LENGTH`, `num_ctx`, `OLLAMA_FLASH_ATTENTION=1`, `OLLAMA_KV_CACHE_TYPE=q8_0`; `ollama ps` shows size and GPU share. *Memory → What to notice*

## Context window

- [ ] **Ollama** drops the oldest messages but keeps the system prompt when a conversation is longer than its context. *Book ch. 6 → When the context is full*
- [ ] **Ollama’s default context** is only a few thousand tokens unless `OLLAMA_CONTEXT_LENGTH` or `num_ctx` is set. *Book ch. 6 → How big is a context?*
- [ ] **llama-server** returns an error when a request is longer than its context, and `--parallel N` splits `-c` between N conversations. *Book ch. 6*
- [ ] **Trained context:** Llama 3.1 128K; Qwen3 32K to 128K. *Book ch. 6*
- [ ] **A manual page is about 400–600 tokens.** *Book ch. 6 → What fills the context*

## Prompting

- [ ] **`response_format: {"type": "json_object"}`** is accepted by llama-server and Ollama’s `/v1/chat/completions` and makes them return only valid JSON; both also accept a JSON schema. *Prompting → lesson 4; Book ch. 7*
- [ ] **The example replies** look like what an 8B Llama or Qwen model really gives. Run each lesson on a lab server and replace any that don’t. *Prompting → all lessons*
- [ ] **Non-streaming replies** carry `usage.prompt_tokens` and `usage.completion_tokens` on both servers, and Qwen3 thinking comes back as `reasoning_content` (llama.cpp) or `reasoning` (Ollama) or inside `<think>` tags. *Prompting → live replies*

## RAG

- [ ] **`/v1/embeddings`** works on Ollama with `nomic-embed-text` (accepts a list in `input`, returns `data[].embedding` with `index`), and on llama-server started with `--embeddings` and an embedding model. Whether one llama-server can serve chat and embeddings at once, or needs a second instance. *RAG → meaning search; Book ch. 8*
- [ ] **Embedding sizes** of 384 to 1,024 numbers, and embedding models under 1 GB (nomic-embed-text is 768 numbers, about 270 MB). *Book ch. 8*
- [ ] **Meaning search finds the lockout sheet** for the VFD question with a real embedding model, and an 8B model answers the binder questions with citations and says “I can’t find that” for the fuse question. *RAG → step 3 and 5; Book ch. 8 → Try it*

## Tools & agents

- [ ] **llama-server needs `--jinja`** to return `tool_calls` (or whether newer builds turn it on by default), and returns them for Llama 3.1+ and Qwen3 GGUFs. *Tools & agents → server note; Book ch. 9*
- [ ] **Ollama’s `/v1/chat/completions` accepts `tools`** and returns `tool_calls` with `arguments` as a JSON string, and accepts `role: "tool"` messages with `tool_call_id` for models tagged with tool support. *Tools & agents → live mode*
- [ ] **Qwen3 and Llama 3.x tool calls as plain text** look like `<tool_call>{...}</tool_call>` (Qwen, Hermes format) or a bare JSON object with `name` and `parameters` (Llama), when the server doesn’t parse them. *Tools & agents → text-call fallback*
- [ ] **An 8B model** follows the examples’ steps roughly, honors denied approvals and range errors, and refuses to start the conveyor. *Tools & agents → all situations; Book ch. 9 → Try it*
- [ ] **Hermes Agent** (Nous Research): open source, runs on your own hardware, and works with a local llama.cpp or Ollama server through the OpenAI-compatible API; supports MCP (web search, December 2026: yes, as client and server). *Book ch. 9 → MCP and agent programs*

## Local vs. cloud

- [ ] **Example cloud prices** per million tokens (small $0.15 in / $0.60 out, mid $1 / $4, large $3 / $15) are in the right range today, and output costs 3 to 5 times input. *Local vs. cloud → cloud tiers; Book ch. 10*
- [ ] **Machine prices and power** (PC with RTX 4060 Ti $1,200, 250 W busy / 60 W idle; RTX 3090 $1,800, 450 / 90 W; RTX 4090 $3,200, 550 / 90 W; Jetson AGX Xavier 32 GB $1,000, 30 / 10 W; AGX Orin 64 GB $2,000, 60 / 15 W). *Local vs. cloud → hardware*
- [ ] **Prompt reading is 20–60 times faster than writing** (the tool uses 50× for the 4060 Ti and 3090, 60× for the 4090, 20× for Xavier and 25× for Orin). Measure with the tool’s Measure button on llama.cpp, which reports `timings.prompt_per_second`. *Local vs. cloud → speed; Book ch. 10*
- [ ] **Q4_K_M file sizes**: Llama 3.1 8B 4.9 GB, Qwen3 14B 9.0 GB, Qwen3 32B 19.8 GB, Llama 3.3 70B 42.5 GB. *Local vs. cloud → models*
- [ ] **Licenses**: Llama’s community license and Qwen3’s Apache 2.0 allow business use, with conditions (Llama’s for very large companies and naming). *Book ch. 10 → Reliability and control*
- [ ] **`/no_think`** in the measuring prompt turns off Qwen3 thinking on both servers. *Local vs. cloud → Measure*

## Agent teams and capstone (book ch. 11–12)

Found by web search in December 2026; the official docs site couldn’t be read from the build machine, so check each against the docs for the version you install.

- [ ] **Hermes Agent basics**: MIT license; Linux, macOS and Windows through WSL2; installed with the `install.sh` script from the Hermes site, then `hermes setup`; tools, toolsets, skills, memory, cron, a messaging gateway and MCP. *Ch. 11 → Hermes Agent in one page*
- [ ] **64K context minimum** for the model Hermes uses. *Ch. 11*
- [ ] **Custom endpoint settings**: `model.provider: custom`, `model.base_url`, and `model.default` (some examples use `model.model`); Ollama also offers `ollama launch hermes`. *Ch. 11 → settings sketch*
- [ ] **Delegation**: `delegate_task`; subagents start fresh and return only a summary; `delegation.model` / `delegation.provider` (and a base URL) set one model for all subagents; per-task model overrides in newer versions; `max_concurrent_children` (sources say 3 or 10 by default) and `max_spawn_depth` (default 1). *Ch. 11 → One orchestrator, with subagents*
- [ ] **Image generation**: the built-in tool uses FAL (a key or a Nous subscription); local ComfyUI only through community plugins, selected with `image_gen.provider`. *Ch. 11 → Making pictures*
- [ ] **Image model memory and licenses**: SDXL about 8 GB; FLUX.1 schnell/dev about 12–16 GB at 8-bit; FLUX.1 schnell Apache 2.0; FLUX.1 dev non-commercial. *Ch. 11 → Making pictures*
- [ ] **Web search backends**: Firecrawl by default, also Tavily, Exa and Parallel; each needs its own key. *Ch. 11–12*
- [ ] **An eight-week plan is realistic** for a team of four. Adjust after the first run of the course. *Ch. 12*

## Confirmed

(none yet)
