# 2. Running a model on your network

To use a model you need three things: the **model file**, a **server program** that loads it and answers requests, and a **client** that sends questions. In the lab the server runs on a PC or Jetson, and the client is the Chat tool on your phone.

## The model file

A model is a file of **weights**: billions of numbers learned during training. For llama.cpp and Ollama the file format is **GGUF**. The name of a model file tells you a lot:

`Qwen3-8B-Q4_K_M.gguf`

- **Qwen3**: the model family and version.
- **8B**: 8 billion weights (parameters).
- **Q4_K_M**: the **quantization**, how many bits store each weight. Q4 is about 4 bits (Chapter 5).

Models are downloaded from Hugging Face (`huggingface.co`), or with Ollama's own `ollama pull` command.

## The two servers we use

| | Ollama | llama.cpp |
|---|---|---|
| Used on | Windows PCs | Jetsons |
| Install | One installer, runs in the background | Built from source code |
| Get a model | `ollama pull qwen3:8b` | Download a `.gguf` file |
| API port | 11434 | 8080 (you choose) |
| Hosts web pages | No | Yes, with `--path` |
| Shows tokens | No | Yes |

**Ollama** is built on top of llama.cpp. It's easier to set up and manage, and it handles downloading and switching models for you. **llama.cpp** is the engine underneath: more work to build, but it gives you every setting and more information.

## Setting up a Windows PC (Ollama)

1. Install Ollama for Windows from `ollama.com/download`. It runs in the background with an icon in the system tray.
2. Let other devices reach it. In PowerShell:

```
setx OLLAMA_HOST 0.0.0.0
setx OLLAMA_ORIGINS *
```

`OLLAMA_HOST=0.0.0.0` makes Ollama listen on the network, not just on the PC itself. `OLLAMA_ORIGINS=*` lets a web page from another address call it. Quit Ollama from the tray icon and start it again so it reads the new settings.

3. Get a model:

```
ollama pull qwen3:8b
ollama pull llama3.1:8b
```

4. Host LLM Lab. Ollama doesn't serve web pages, so Python does. Download the LLM Lab folder (on GitHub: **Code → Download ZIP**), unzip it to `C:\LLM-Lab`, and in that folder run:

```
python -m http.server 8000
```

5. Allow Python and Ollama through Windows Firewall when Windows asks (Private networks).
6. Find the PC's address with `ipconfig` (the IPv4 Address, like `192.168.1.50`). On your phone, open `http://192.168.1.50:8000` and tap **Chat**.

## Setting up a Jetson (llama.cpp)

1. Build llama.cpp with CUDA, so it uses the GPU:

```
git clone https://github.com/ggml-org/llama.cpp
cd llama.cpp
cmake -B build -DGGML_CUDA=ON
cmake --build build --config Release -j
```

2. Put a model file in `~/models`, and get LLM Lab:

```
git clone https://github.com/ChevelleRob/LLM-Lab ~/LLM-Lab
```

3. Start the server:

```
./build/bin/llama-server -m ~/models/model.gguf -ngl 99 -c 8192 \
  --jinja --host 0.0.0.0 --port 8080 --path ~/LLM-Lab
```

What each part means:

| Setting | Meaning |
|---|---|
| `-m` | The model file to load |
| `-ngl 99` | Put up to 99 layers on the GPU (in practice, all of them) |
| `-c 8192` | Context length: the model can keep 8,192 tokens in mind |
| `--jinja` | Use the chat format stored in the model file |
| `--host 0.0.0.0` | Answer requests from the network, not just from the Jetson |
| `--port 8080` | The port to listen on |
| `--path ~/LLM-Lab` | Also serve the LLM Lab web pages |

4. Find the Jetson's address with `hostname -I` and open `http://that-address:8080` on your phone.

## Why the phone must open the server's address

The public LLM Lab website uses `https://`, a secure connection. Your lab server uses plain `http://`. Browsers **block** a secure page from talking to a plain `http://` address, to protect you from a page quietly reaching into your home or office network. So the tools that talk to a model must be opened *from the server itself*, over `http://`. That's why each server also hosts a copy of LLM Lab.

## The API: how Chat talks to the server

Both servers speak the same language, the **OpenAI-compatible API**, so one client works with both. Chat sends an HTTP POST request to `/v1/chat/completions` with a JSON body like this:

```
{
  "model": "qwen3:8b",
  "messages": [
    { "role": "system", "content": "Answer in short, plain sentences." },
    { "role": "user", "content": "What does a contactor do?" }
  ],
  "temperature": 0.7,
  "stream": true
}
```

- The **system** message is instructions the model sees first, every time.
- Each **user** and **assistant** message is a turn of the conversation. The model has no memory between requests: Chat sends the *whole* conversation every time.
- With `"stream": true` the reply comes back a few tokens at a time, which is why you see it being typed.

In Chat, open **Settings → Under the hood** to see the exact request and response.

## What Chat's numbers mean

Under each reply Chat shows a line like:

`212 tokens · 38.5 tok/s · first token 0.31 s · prompt 820 tok/s · context 1,034 / 8,192`

| Number | Meaning |
|---|---|
| tokens | How many tokens the reply used |
| tok/s | Generation speed: tokens written per second |
| first token | Time before the first token arrived: reading your prompt plus network delay |
| prompt tok/s | How fast it read your prompt (much faster than writing) |
| context | Tokens used so far out of the context size |

Reading the prompt is fast because the GPU handles all its tokens at once. Writing is slower because each new token depends on the one before it, so they must be made one at a time.

## When it won't connect

- Is the phone on the same Wi-Fi as the server, not on mobile data? Some guest and school networks keep devices apart.
- Does it work on the server itself? Try `http://localhost:11434/v1/models` (Ollama) or `http://localhost:8080` (llama.cpp) in a browser there.
- Is the server listening on the network? Ollama needs `OLLAMA_HOST=0.0.0.0` and a restart; llama.cpp needs `--host 0.0.0.0`.
- Is the firewall letting the port in (8000 and 11434 for Ollama, 8080 for llama.cpp)?
- Did you type `http://`, not `https://`?

## Try it

Open [Chat](../chat/) on your phone, connected to a lab server.

1. Ask the same question three times. Are the answers the same? (Chapter 4 explains why not.)
2. Write down the tok/s for a short reply and a long reply. Is the speed about the same?
3. Open **Settings → Under the hood** and find your question inside the JSON request.
4. Set the system prompt to "Answer like a pirate." and ask a question. Then clear it and click **New chat**.
5. If a Qwen3 model is loaded, ask a math question and open the **Thought for…** box. That's the model "thinking out loud" before it answers.

## Check yourself

1. What three things do you need to use a model?
2. What does `0.0.0.0` mean in `OLLAMA_HOST=0.0.0.0` or `--host 0.0.0.0`?
3. Why can't you use Chat from the public `https://` LLM Lab website with a lab server?
4. The model doesn't remember your last message between requests. How does it seem to remember the conversation?
5. Why is "prompt tok/s" much higher than the generation tok/s?
