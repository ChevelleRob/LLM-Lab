# 1. Start here

A **large language model** (LLM) is a program that has read an enormous amount of text and learned one skill very well: given some text, predict what comes next. Ask it a question, and it predicts an answer one small piece at a time. Everything else (chatting, writing code, explaining a wiring diagram, using tools as an "agent") is built on that one skill.

This book goes with the **LLM Lab** tools. Each chapter explains one idea, and each tool lets you see that idea happen. You will run real models, like Meta's **Llama** and Alibaba's **Qwen**, on computers in the lab instead of in someone else's data center.

## Why run a model yourself?

- **You can see inside it.** A local model shows you its tokens, its probabilities, its speed and its memory use. A cloud service hides most of that.
- **Your data stays here.** Nothing you type leaves the building.
- **It costs nothing per question.** Once the hardware is paid for, every question is free.
- **It's the job.** Companies are putting models on their own servers and on edge devices like the Nvidia Jetson. Someone has to install, size, tune and fix them.

## The lab hardware

| Hardware | Memory for the model | Used with |
|---|---|---|
| Windows 10 PC with an Nvidia GPU | 16 or 24 GB on the GPU | Ollama |
| Nvidia Jetson AGX Xavier | 32 GB, shared by the CPU and GPU | llama.cpp |
| Nvidia Jetson AGX Orin | 64 GB, shared by the CPU and GPU | llama.cpp |

Chapter 5 explains why the amount of memory decides which models you can run, and why its *speed* decides how fast they answer.

## The tools

| Tool | What it shows | Chapter |
|---|---|---|
| [Chat](../chat/) | Talk to a model on the lab network from your phone, and see its speed and probabilities | 2 |
| [Tokens](../tokens/) | How text is cut into the pieces a model reads | 3 |
| [Sampling](../sampling/) | How a model picks each next token, and what temperature does | 4 |
| [Memory & quantization](../memory/) | Whether a model fits on a GPU or Jetson, and how fast it will run | 5 |
| [Context window](../context/) | What a model can keep in mind, and what it forgets when the conversation is too long | 6 |
| [Prompting](../prompting/) | How the way you ask changes the answer: roles, examples, JSON, step by step, facts | 7 |
| [RAG](../rag/) | Answering from your own documents: chunks, keyword and meaning search, citations | 8 |
| [Tools & agents](../agents/) | A model that uses tools in a loop: PLC tags, alarms, the manual, work orders, and approvals | 9 |
| [Local vs. cloud](../local-cloud/) | Your own hardware or a cloud service: cost, speed, capacity, quality and privacy | 10 |

Every tool works on a phone. Sampling, Memory & quantization, Context window and part of Tokens work anywhere, even with no model running. Chat, and the real-model part of Tokens, need a model server on the lab network (Chapter 2).

Chapter 11 puts it all together with a team of agents built in Hermes Agent, and Chapter 12 is a capstone project where you build one.

## How to use this book

- Read a chapter, then open its tool and do the **Try it** activities.
- **Check yourself** questions at the end of each chapter are good review before a quiz.
- **Key terms** are in **bold** the first time they appear and are collected in the [Glossary](?c=99-glossary).
- Numbers in this book come from real models but are rounded. Your hardware may differ a little; measuring it is part of the fun.

## The big picture in five sentences

1. Text is cut into **tokens**, and each token becomes a number (Chapter 3).
2. The model turns those numbers into a **probability** for every possible next token (Chapter 4).
3. A **sampler** picks one, it's added to the text, and the whole thing repeats until the answer is done (Chapter 4).
4. The model's **weights**, billions of numbers learned in training, must fit in memory, and every token means reading all of them once (Chapter 5).
5. A **server** like Ollama or llama.cpp does all of this and answers requests over the network (Chapter 2).
