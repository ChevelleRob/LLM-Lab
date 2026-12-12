# 10. Local vs. cloud: where should the model run?

Everything in this book runs on your own hardware: a PC with an Nvidia card running Ollama, or a Jetson running llama.cpp. The other choice is a **cloud** service: a company runs the model in its data center, and you send requests over the internet and pay for each token.

Both speak the same OpenAI-compatible API (Chapter 2), so switching is mostly a change of address and an **API key**. Which one is right depends on cost, quality, speed, and what's in your prompts.

## Two ways to pay

**Local is a fixed cost.** You buy the machine, pay for its electricity, and spend time keeping it running. It costs about the same whether it answers 10 questions a day or 2,000.

**Cloud is a cost per token.** Prices are quoted per million tokens, with a separate price for tokens in (the prompt) and tokens out (the answer). Output usually costs 3 to 5 times more than input.

```
cloud cost per month = working days x requests per day
                       x (tokens in x price in + tokens out x price out)
                       / 1,000,000
```

### A worked example

A RAG maintenance assistant (Chapter 8) for 40 technicians: 400 questions a day, 22 working days a month, about 2,500 tokens in (the question plus three manual chunks) and 250 tokens out.

- Tokens in: 22 x 400 x 2,500 = 22 million a month.
- Tokens out: 22 x 400 x 250 = 2.2 million a month.
- A mid-size cloud model at $1 in and $4 out per million: 22 x $1 + 2.2 x $4 = **about $31 a month**.

Locally, on a $1,200 PC with an RTX 4060 Ti 16 GB running Llama 3.1 8B:

- The machine spread over 3 years: $1,200 / 36 = $33 a month.
- Electricity: a couple of dollars a month at $0.15 per kWh; it's busy less than 10 percent of the day.
- Upkeep: 2 hours a month of someone's time at $40 an hour = $80.
- Total: **about $116 a month**.

So for this job the cloud is cheaper, and most of the local cost is people's time, not hardware. But the cloud bill grows with use and the local one doesn't: at about 1,600 questions a day they cost the same, and above that local wins. Choose a large, high-quality cloud model ($3 in, $15 out) and the cloud bill is about $100 a month, close to local.

Notice that **tokens in** are most of that cloud bill. RAG and agents send thousands of tokens of context for a short answer, and an agent re-sends the whole conversation on every step (Chapter 9).

## Speed and capacity

A cloud service runs on many big GPUs and handles thousands of people at once. Your local machine answers one request at a time (llama.cpp's `--parallel` and Ollama can serve a few at once, sharing the speed).

To see if one machine can keep up, add up the time each request takes:

```
seconds per request = tokens in / prompt speed + tokens out / writing speed
```

Writing speed comes from memory bandwidth (Chapter 5). Reading the prompt is much faster, often 20 to 60 times, because the GPU handles many prompt tokens at once. Multiply the seconds by the requests per day: if the machine would be busy more than about 70 percent of the time it's on, people start waiting in line, and it's time for a faster GPU, a smaller model, or a second machine.

## Quality

The biggest cloud models are much larger than anything a 16 or 24 GB card can run, and they're better at hard reasoning, long documents and writing code. An 8B model on a lab PC is not the same thing.

But many plant jobs don't need the biggest model: looking things up in manuals, summarizing work orders, filling in a form, answering from documents with RAG. Compare answers on *your* job, not benchmark scores. If a local 8B or 14B model does the job, the extra quality is money spent on nothing.

## Privacy and security

With a cloud service, the whole prompt goes to someone else's computer: the question, the RAG chunks, the tool results, the system prompt. For a plant that can mean procedures, equipment settings, drawings, production numbers and people's names. A local model sends nothing out.

Before sending plant data to any cloud service:

- **Check your company's policy.** Many say what may and may not leave the site.
- **Read the service's data terms**: whether prompts are stored, for how long, and whether they're used for training. Business plans usually offer better terms than free ones.
- **Keep API keys secret.** A key is a password that spends money. Don't put it in a web page, a shared file or a PLC program.
- **Never connect the control network to the internet** to reach an AI service. If a cloud model needs plant data, it goes through a reviewed gateway on the business network, with only what's needed.

## Reliability and control

- **Internet down:** a cloud model stops working; a local one doesn't.
- **Changes you didn't choose:** cloud providers update models, change prices and retire old models on their schedule. A local model file stays exactly the same until you change it, so results are repeatable, which matters for teaching and for anything you've tested and approved.
- **Things only local can do:** see token probabilities, change the sampler, measure memory and speed, and look inside, as the tools in this lab do.
- **Things only cloud can do:** run the largest models, and handle a sudden crowd.

Open-weight models like Llama and Qwen come with licenses. Read them before using a model in a product; most allow business use, with some conditions.

## Hybrid: both

Many sites end up using both:

- everyday and sensitive work (RAG over the plant's own manuals, anything with names or settings) on a local model,
- occasional hard jobs with no sensitive data (drafting a training document, writing code) sent to a large cloud model.

Because both use the same API, one program can send each job to the right place.

## Try it

Open [Local vs. cloud](../local-cloud/).

1. Pick "Maintenance assistant (RAG)". Which is cheaper? What is most of the local cost?
2. Change the upkeep hours to 0 (someone does it in spare time). Where's the break-even now?
3. Pick "Troubleshooting agent" with the Large cloud model. How much of the cloud bill is tokens in?
4. Choose Llama 3.3 70B on the Jetson AGX Orin 64 GB. How long does each answer take? How many machines would the RAG job need?
5. Connect to a lab server and measure it. How close was the estimate? Use the measured speed and look at the busy figure again.
6. Tick the boxes that are true for your plant or school. What does the page suggest, and do you agree?

## Check yourself

1. Why does local cost stay about the same as use goes up, while cloud cost rises?
2. Work out the monthly cloud cost of 200 requests a day, 20 days a month, 1,000 tokens in and 200 out, at $1 in and $4 out per million.
3. Why do RAG and agent jobs spend more on tokens in than tokens out?
4. When does one local machine stop being enough?
5. Name three kinds of plant information that could be in a prompt and might not be allowed to leave the site.
6. Give two reasons, other than cost, to run a model locally, and two to use the cloud.
