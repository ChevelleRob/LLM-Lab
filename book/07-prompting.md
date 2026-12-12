# 7. Prompting: getting the answer you need

A model can only work with what you send it: the system prompt, the conversation and your message. It can't see your plant, doesn't know who's asking, and doesn't know what you'll do with the answer. **Prompting** is writing that input so the model has what it needs. The same question, asked two ways, can get a vague answer or exactly the right one.

There's nothing magic about it. Most good prompting is the same as giving clear instructions to a new coworker.

## 1. Be specific

"Explain a VFD." gets a textbook page: correct, long, and pitched at nobody in particular.

"Explain what a VFD does to a first-year maintenance apprentice. Use 3 short bullet points and no math." gets three plain sentences the apprentice can use.

Say:

- **who it's for** (an apprentice, an engineer, a customer),
- **how long** (three bullet points, under 100 words, one sentence),
- **what format** (a list, a table, steps, an email).

## 2. Give it a role and rules: the system prompt

The **system prompt** is sent before the conversation with every request (Chapter 2), so it's the place for standing rules: who the assistant is, its tone, safety rules, and the output format.

```
You are a maintenance trainer at a manufacturing plant. Safety comes first:
whenever a task involves opening a panel, start with lockout/tagout and
verifying zero energy. Keep answers under 120 words.
```

With no system prompt, "How do I replace a worn contactor?" gets reasonable steps that skip lockout/tagout. With this one, every answer starts with it, and nobody has to remember to ask.

## 3. Show examples: few-shot prompting

Describing a format in words often isn't enough. Asked to classify a work order as Electrical, Mechanical, Hydraulic or Controls, a model will often answer "This work order would most likely be classified as **Hydraulic**, because…". Right, but a program counting work orders can't use it.

Instead, show it two or three examples of the input and the exact output, as earlier turns of the conversation:

| Role | Message |
|---|---|
| user | Work order: Conveyor 2 motor trips its overload every morning. |
| assistant | Electrical |
| user | Work order: Gearbox on mixer 1 makes a grinding noise. |
| assistant | Mechanical |
| user | Work order: Press 4 ram drifts down slowly when stopped, oil under the valve block. |

Now the model answers just `Hydraulic`. This is **few-shot** prompting; asking with no examples is **zero-shot**. Pick examples that cover the different answers, and keep them short: they use up context (Chapter 6).

## 4. Ask for structured output (JSON)

When a program will read the answer, ask for **JSON**, a standard text format for data. "Turn this note into JSON" usually gets JSON wrapped in a friendly sentence, with key names the model made up, and different ones each time.

Name every key and its type, and ask for nothing else:

```
Reply with only a JSON object and no other text, with exactly these keys:
asset (string), problem (string), action (string),
parts (array of strings), downtime_minutes (number).
```

```
{"asset": "Line 2 panel CP-7 24 VDC power supply",
 "problem": "Power supply failed on overtemperature",
 "action": "Replaced the power supply with a spare",
 "parts": ["PS-24-10"], "downtime_minutes": 40}
```

Servers can also **force** valid JSON. Add `"response_format": {"type": "json_object"}` to the request (llama.cpp and Ollama both accept it), and the server only lets the sampler (Chapter 4) pick tokens that keep the JSON valid. You can go further and give a full JSON schema, so even the key names are enforced. Still check the values: valid JSON can hold a wrong number.

## 5. Let it work step by step

A model writes one token at a time, and every token it writes becomes part of what it reads next. Asked for "just the answer" to a multi-step problem, it must produce the whole result in a few tokens, with no room to work.

> A conveyor moves boxes at 45 feet per minute. The line is 300 feet long, and each box stops twice for 30 seconds. How long does a box take end to end?

"Answer with just the time" often gets **6 minutes 40 seconds**: it forgot the stops. "Work it out step by step, then give the time on the last line" gets:

```
Travel: 300 ft ÷ 45 ft/min = 6 min 40 s
Stops: 2 × 30 s = 1 min
Total: 7 min 40 s
```

Writing the steps is sometimes called **chain of thought**. **Reasoning models** like Qwen3 do it on their own in their thinking before answering, which costs time and tokens but helps with math, logic and troubleshooting. For arithmetic that matters, an agent should use a calculator tool instead (a later chapter).

## 6. Give it the facts

A model knows what was in its training text, which didn't include your plant's maintenance sheets. Ask "What torque for the power terminals on our Line 2 drive?" and it will often give a confident, specific, wrong number. That's a hallucination (Chapter 6).

Paste the facts in, and give it permission not to know:

```
Answer only from the document below. If the answer isn't in it,
say "That isn't in the document."

Document: Line 2 infeed drive, maintenance sheet.
Power terminals L1, L2, L3, T1, T2, T3: tighten to 2.5 N·m (22 lb·in). ...
```

Now it answers 2.5 N·m, and asked about something not on the sheet, it says so. Putting the right facts into the prompt is called **grounding**. Doing it automatically, by searching your documents for the right pieces, is RAG, a later chapter.

## Test your prompts

- Run a prompt several times. At temperature 0.8 it may work twice and fail the third time (Chapter 4). Use a low temperature when you need consistent answers.
- Try more than one model. Small models need clearer, more explicit prompts than big ones.
- Change one thing at a time, so you know what made the difference.
- Keep the prompts that work, like you'd keep a good PLC routine.

## Try it

Open [Prompting](../prompting/). Each lesson shows prompt A and prompt B with example replies and automatic checks. If you can, connect to a lab server and run them on a real model.

1. Lesson 1: run A and B. Compare the word counts and the time each took. Why is B faster?
2. Lesson 2: change B's system prompt to also require "end with a reminder to update the work order." Does every answer follow it?
3. Lesson 3: change the work order in A and B to "Panel AC unit on Line 5 is iced up." Which answer could a program use?
4. Lesson 4: run A three times. Do the key names stay the same? Then run B three times.
5. Lesson 5: run both at temperature 0, then at 1.0, three times each. Which prompt is more reliable?
6. Lesson 6: in B, ask "What fuse size does the drive use?" Does the model say it isn't in the document, or guess?
7. Write your own system prompt for a "Line 3 troubleshooting assistant" and test it in [Chat](../chat/).

## Check yourself

1. Name three things to say in a prompt so the answer fits what you need.
2. What goes in a system prompt instead of the user's message, and why?
3. What is few-shot prompting, and when is it better than describing the format?
4. A program needs to read the model's answer. What two things can you do to get valid JSON?
5. Why does "work it out step by step" improve answers to math problems?
6. Why does a model give a confident wrong torque value, and how do you prevent it?
