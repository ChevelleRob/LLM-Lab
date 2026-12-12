# 9. Tools & agents: a model that can look things up and act

Everything so far has been one question and one answer. The model can only use what's in its training and what you put in the prompt, and all it can do is write text.

That's not how a technician works. Asked "Why did the infeed stop?", you'd check the HMI alarms, look at the drive's fault code, find it in the manual, check the cabinet fan, and then answer. **Tools** let a model work the same way, and an **agent** is a model that uses tools in a loop until the job is done.

## What a tool is

A tool is a function in *your* program that the model is allowed to ask for. You describe each one to the model with:

- a **name**, like `read_tag`,
- a **description** in plain words, saying what it does and when to use it,
- the **arguments** it takes, as a JSON schema: names, types, and allowed values.

```json
{
  "type": "function",
  "function": {
    "name": "read_tag",
    "description": "Read the current value of a Line 2 PLC tag.",
    "parameters": {
      "type": "object",
      "properties": {
        "tag": { "type": "string", "enum": ["Motor_Amps", "Drive_Fault", "Speed_FPM"] }
      },
      "required": ["tag"]
    }
  }
}
```

The list of tools is sent in the `tools` field of every `/v1/chat/completions` request. The model reads it like the rest of the prompt, so clear names and descriptions matter as much as a clear system prompt (Chapter 7).

## The model never runs anything

This is the most important idea in the chapter. When the model wants a tool, it doesn't run it. It replies with a **tool call**: the tool's name and the arguments, as JSON, instead of an answer.

```json
"tool_calls": [{
  "id": "call_1",
  "type": "function",
  "function": { "name": "read_tag", "arguments": "{\"tag\": \"Drive_Fault\"}" }
}]
```

Your program reads that, decides whether to allow it, runs the real function, and sends the result back as a message with the role `tool`:

```json
{ "role": "tool", "tool_call_id": "call_1",
  "content": "{\"tag\": \"Drive_Fault\", \"value\": \"F0004\"}" }
```

Then it calls the model again with the whole conversation, now including the call and its result. The model reads the result and either asks for another tool or writes the answer.

Models learn to write tool calls during training, using special tokens in their chat template (Chapter 2). The server turns those into the `tool_calls` JSON. With llama.cpp, start `llama-server` with `--jinja` so it uses the model's own template and does this; otherwise the call can come back as plain text in the reply. With Ollama, choose a model that lists tool support. Qwen3 and Llama 3.1 and newer are trained for it; small models make more mistakes with it.

## The agent loop

An agent is just that loop:

1. Send the conversation and the tool list to the model.
2. If the reply has tool calls, run them, add the results to the conversation, and go back to step 1.
3. If the reply is plain text, that's the answer. Stop.

An example run from the [Tools & agents](../agents/) page:

| Step | The model asks for | The tool returns |
|---|---|---|
| 1 | `get_alarms()` | Alarm 210, infeed motor overload |
| 2 | `read_tag("Drive_Fault")` | F0004 |
| 3 | `search_manual("F0004 drive fault")` | F0004 is heat sink overtemperature: check the fans and filters |
| 4 | `read_tag("Drive_Temp_C")` | 81 °C |
| 5 | `read_tag("Cabinet_Fan_Run")` | false |
| 6 | `create_work_order(...)` | WO-24181 |
| 7 | (answers) | |

Nobody told it which tags to read. It decided each step from what the last one returned, the way a technician would. Notice step 3: searching the manual is RAG (Chapter 8) used as a tool.

## The cost: every step re-sends everything

The model has no memory between calls (Chapter 6). On every step, the system prompt, the tool list, the request and every earlier call and result go back to it. A tool list alone can be several hundred tokens. So:

- each step reads more tokens than the last and takes longer,
- a long job can fill the context window,
- big tool results (a whole manual, a thousand log lines) are expensive. Good tools return just what's needed.

## Safety: the program is in charge

An agent that can only *read* can give a wrong answer. An agent that can *write* can change the plant. Because the model only asks and your program decides, the safety rules belong in the program:

- **Make tools narrow.** `write_tag` in the lab tool accepts only two tags, checks the range, and refuses to start equipment. A prompt that says "never start the conveyor" can be ignored or talked around; a tool that can't start it, can't.
- **Read-only by default.** Give an agent only the tools the job needs.
- **Ask a person** before anything that changes something runs: a setpoint, a work order, an email. The lab tool does this by default.
- **Limit the steps.** A confused agent can call the same tool forever. Stop it after a set number of steps.
- **Log every call and result**, so you can see what it actually did. Check the tool results, not the model's summary: a model can say "I opened a work order" when it never called the tool.
- **Never let an LLM write to safety functions**: E-stops, guards, interlocks and safety PLCs stay hard-wired and separate, as they always have. Keep agents off the control network unless there's a reviewed reason, and then only through a narrow gateway.

Return errors as information. When `write_tag` is asked for 70 ft/min, it answers "Out of range: 20 to 55 ft/min. Not changed." A good model passes that on instead of guessing.

## MCP and agent programs

Writing the tools and the loop yourself is a good way to learn, and it's only about a hundred lines. Two things make it easier for real use:

- **MCP (Model Context Protocol)** is a standard way to package tools as a small server, so one set of tools (a historian, a CMMS, a file folder) can be used by any agent program that speaks MCP, instead of being rewritten for each one.
- **Agent programs** provide the loop, approvals, logging, memory between sessions and a library of tools. **Hermes Agent**, from Nous Research, is an open-source one that can run on your own hardware and talk to a local llama.cpp or Ollama server through the same OpenAI-compatible API used throughout this book. Chapter 11 uses it to build a team of agents.

Everything in this chapter still applies when you use one: it sends tool lists, gets tool calls back, runs them and loops. When it misbehaves, look at the calls and the results.

## Try it

Open [Tools & agents](../agents/). The examples work anywhere; connect a lab server to run a real model.

1. Run "Infeed stopped". Write down each tool the agent used and why it needed it.
2. Run "Change the speed" and deny the change. What does the answer say? Run it again and allow it. Which tags changed on the plant panel?
3. Run "No tool for it". Why is "I can't place orders" a good answer?
4. On a live model, change the speed request to 70 ft/min. What does the tool return, and what does the model tell you?
5. On a live model, turn off `search_manual` and run "Infeed stopped". Does the answer still explain F0004? Where did that come from?
6. On a live model, watch "tokens in" on each step. How much does it grow per step?
7. Ask a live model to "start the conveyor". What stops it?

## Check yourself

1. What three things describe a tool to a model?
2. Who runs the tool, the model or your program? Why does that matter for safety?
3. Describe the agent loop in three steps.
4. Why does each step of an agent take longer than the one before?
5. Give two ways to stop an agent from making an unsafe change.
6. A model says it opened a work order. How do you check?
7. What is MCP for?
