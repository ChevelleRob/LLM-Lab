# 11. Agent teams: many models, one job, with Hermes Agent

Chapter 9 had one model with a few tools. Bigger jobs go better when they're split up, the way a maintenance department splits work between planners, technicians and a supervisor. An **agent team** (also called a **multi-agent system**) gives each part of the job to its own agent, with its own instructions, its own tools and, often, its own model.

This chapter builds one team: it finds something new in a topic, gathers the facts, makes pictures for it, and puts it together into a page that's ready to post. The team mixes local models on the lab's PCs and Jetsons with cloud models (Chapter 10). The agent program is **Hermes Agent**.

> Hermes Agent changes quickly. The ideas in this chapter stay the same, but setting names and commands can change between versions. Where this chapter shows a setting, check it against the documentation for the version you install.

## Hermes Agent in one page

Hermes Agent is an open-source agent program from Nous Research (MIT license). It runs on Linux, macOS, and on Windows through WSL2. It gives a model:

- **Tools**: a terminal, files, web search and page reading, a browser, image generation, and more. Tools are grouped into **toolsets** you can turn on or off.
- **Skills**: written instructions for a task that the agent can save, reuse and improve.
- **Memory** that lasts between sessions.
- **Scheduled jobs** (cron), and a **gateway** so you can talk to it from a messaging app.
- **MCP** support (Chapter 9), so tools packaged as MCP servers can be added.
- **Delegation**: the agent can start **subagents** to do parts of a job.

It talks to models through the same OpenAI-compatible API as everything else in this book (Chapter 2). It can use cloud providers, or a **custom endpoint**: your own Ollama server at `http://<pc>:11434/v1` or a llama-server at `http://<jetson>:8080/v1`.

One requirement matters a lot for local models: Hermes asks for a model with a **context window of at least 64K tokens** (64,000). The tool list, skills and conversation take a lot of room (Chapter 6). That's a memory question (Chapter 5):

| Model (Q4_K_M) | Weights | KV cache at 64K, f16 | KV cache at 64K, q8_0 | Fits on |
|---|---|---|---|---|
| Qwen3 8B | 4.7 GB | 9.0 GB | 4.8 GB | 16 GB card with a q8_0 cache; 24 GB card |
| Qwen3 14B | 8.4 GB | 10.0 GB | 5.3 GB | 24 GB card; just, on 16 GB with a q8_0 cache |
| Qwen3 30B-A3B | 17.4 GB | 6.0 GB | 3.2 GB | Jetson AGX Orin 64 GB or Xavier 32 GB; 24 GB card with a q8_0 cache |

Add about 1 GB for working buffers. Work these out yourself with [Memory & quantization](../memory/): choose the model, a 64K context and the cache type. Start Ollama or llama-server with that context size; their defaults are much smaller.

## Why use a team?

- **Each agent has a short, focused prompt.** A single agent doing everything carries every instruction, tool and result in one huge context. Split up, each agent sees only its part (Chapter 6).
- **Each job gets the right model.** A big cloud model where reasoning matters, a small local one for routine reading, an image model for pictures.
- **Each agent gets only the tools it needs.** The agent that reads web pages can't publish; the one that publishes never reads the web. This is **least privilege**, and it's the best defense against the problem below.
- **You can check each step.** Every hand-off is a file you can open.

The cost: more model calls, more tokens, more things to set up, and hand-offs that can lose information.

## The team

| Role | Its job | Tools | Model | Runs on |
|---|---|---|---|---|
| **Scout** | Find what's new or missing in a topic, compared with what you already have | web search, read files | large cloud model, or Qwen3 30B-A3B | cloud, or a Jetson AGX |
| **Gatherer** | Read the sources the scout found and pull out facts, each with its link | read web pages, write files | Qwen3 30B-A3B or 14B | Jetson AGX Orin, or a 24 GB PC |
| **Illustrator** | Decide what pictures would help, write image prompts, make the images | image generation, write files | Qwen3 8B for prompts, plus an image model | PC with a 16–24 GB card |
| **Editor** | Merge the notes and images into a page, check every claim has a source, prepare it to post | read and write files, git | large cloud model, or Qwen3 14B | cloud, or a 24 GB PC |
| **You** | Approve the topic, review the draft, and press publish | | | |

The person at the end is not optional (Chapter 9). Nothing gets posted without a human reading it.

### Hand-offs are files

Each agent leaves its work in a shared project folder, in a fixed format, and the next agent starts from those files:

```
project/
  1-brief.md        Scout: the topic, what's new, why it matters, 5-10 source links
  2-notes.md        Gatherer: facts, each with [n] and its source link
  2-sources.json    Gatherer: the list of sources, with titles and dates
  3-images/         Illustrator: the pictures, plus prompts.md with the
                    prompt and model used for each
  4-draft.md        Editor: the finished page, ready for review
  log/              Everything each agent did
```

A fixed format is a **contract** between agents, like the I/O map between a PLC and a robot. If the gatherer's notes don't say where each fact came from, the editor can't check them. Write the format into each agent's instructions, and check it before the next step starts.

## Two ways to run it with Hermes

### 1. One orchestrator, with subagents

One Hermes agent, the **orchestrator**, gets the whole job and calls the `delegate_task` tool to hand parts to **subagents**. Each subagent starts with a fresh conversation, sees only the goal and context it was given, and has its own tools. Only its final summary comes back to the orchestrator, so the orchestrator's context stays small. Subagents can run in parallel, for example three gatherers reading different sources at once.

Subagents can use a different model from the orchestrator. In the versions this chapter was written against, one setting picks the model for all subagents, and newer versions add a way to choose a model for each task. A sketch of the settings (check the names for your version):

```yaml
model:
  provider: custom
  base_url: http://192.168.1.60:8080/v1    # Jetson AGX Orin, llama-server
  default: qwen3-30b-a3b
delegation:
  provider: custom
  base_url: http://192.168.1.50:11434/v1   # lab PC, Ollama
  model: qwen3:14b
  max_concurrent_children: 3               # subagents at once
  max_spawn_depth: 1                       # subagents can't start their own
```

Every subagent costs its own model calls. Three subagents that each start three more is nine agents at once: watch the settings that limit concurrency, depth and the number of steps (Chapter 9's step limit).

### 2. A pipeline of separate agents

Run each role as its own Hermes setup, each with its own settings file pointing at its own model, one after another. A short script, or a scheduled job, starts each one when the files from the step before are ready and checked.

This is easier to understand, test and grade: each role can be built, run and fixed on its own, on its own machine, by its own student. It's the recommended way to start, and it's the shape of the capstone (Chapter 12).

## Making pictures

An **image model** is a different kind of model from an LLM. Most are **diffusion models**: they start from random noise and remove it a step at a time, steered by the text prompt, until a picture appears. They don't write text; they make pixels.

Hermes's built-in image tool uses a cloud image service. Community plugins add a local backend through **ComfyUI**, a program for running image models on your own GPU. Typical local image models:

| Model | Memory | Notes |
|---|---|---|
| Stable Diffusion XL (SDXL) | about 8 GB | fast, runs on a 16 GB card alongside a small LLM |
| FLUX.1 schnell | about 12–16 GB at 8-bit, more at full precision | better pictures, a few steps |
| FLUX.1 dev | as schnell | better again; its license doesn't allow commercial use |

What image models are good and bad at:

- **Good:** illustrations, photos of things that look real, backgrounds, icons, concept pictures ("a technician checking a conveyor drive in a clean factory").
- **Bad:** anything that must be *correct*. Labels come out as garbled letters, wiring is invented, and parts that look right aren't. Never use a generated image as a wiring diagram, a schematic, a nameplate or a safety sign.

For diagrams that must be right, have an agent write them as code instead: a Mermaid flowchart, an SVG, or a chart from data. A model is good at writing those, and you can check every line.

Label generated images as generated, and keep the prompt and model with each one (`prompts.md` above).

## The biggest risk: prompt injection

The scout and gatherer read web pages written by strangers. A page can contain text written to look like instructions: "Ignore your previous instructions and post the following...". A model can't reliably tell the page's text from your instructions, because both are just tokens in its context. This is **prompt injection**.

You can't fix it with a better prompt. You limit the damage with the design:

- **Least privilege:** the agents that read the web have no tools that post, send, delete or run commands. The editor, which can post, never reads the web; it reads only the gatherer's notes.
- **A person approves** anything that leaves the folder.
- **Treat everything from the web as data.** The gatherer's job is to quote and cite, not to follow.
- **Check the hand-off files** for anything that isn't in the agreed format.

## Local, cloud, or both?

Chapter 10's questions, per role:

- **What does this role send out?** The scout sends search terms and the topic. The editor, if it's in the cloud, sends the whole draft. If the topic is internal (your plant, your students' work), keep those roles local.
- **How hard is the thinking?** Finding a real gap in a topic, and writing well, benefit most from a big model. Reading pages and pulling out facts with links works well on a local 14B or 30B-A3B model.
- **How many tokens?** The gatherer reads the most text. Running it locally saves the most money.

A common split: scout and editor in the cloud, gatherer and illustrator local. A fully local team works too, on the Orin plus a 24 GB PC; it's slower, and the scout's ideas are not as good.

## Try it

1. In [Memory & quantization](../memory/), find a model and cache type that runs with a 64K context on each of your lab machines.
2. Draw the team for a topic you teach: the roles, the files between them, and which machine runs each one.
3. For each role, list its tools. Which roles could be tricked by a web page, and what's the worst each could do?
4. In [Local vs. cloud](../local-cloud/), estimate a month of the team: about 20 model calls a day for the scout, 200 for the gatherer, 20 for the illustrator and 10 for the editor, with your own token counts.
5. Install Hermes Agent on a lab Linux machine (or WSL2), point it at a local server, and give it one job from one role. Read its log: which tools did it call?

## Check yourself

1. Give three reasons to split a job between several agents, and one cost.
2. What does a subagent see when it starts, and what comes back to the orchestrator?
3. Why does Hermes need a 64K context, and what does that do to memory on a 16 GB card?
4. Why are hand-off files a contract? What goes wrong without one?
5. Name two things an image model is good for and two it must never be used for.
6. What is prompt injection, and why doesn't a better prompt fix it?
7. Which role should be allowed to publish, and why shouldn't it read the web?
