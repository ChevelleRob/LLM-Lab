# Notes for Claude

LLM Lab is a set of single-file tools for learning about large language models
(Llama and Qwen run locally with llama.cpp or Ollama on Windows PCs with Nvidia
GPUs and Nvidia Jetson AGX Xavier / Orin boards), published with GitHub Pages
from `main`. The site has a `.nojekyll` file, so GitHub Pages serves files as they are (the book's `.md` files must be served raw); that means every file in the repo is published, including this one. It is a sister site of PLC Lab and Electronics Lab and follows
the same rules. The README is for students and visitors; maintenance rules live here.

## Rules for every change

- Each tool lives in its own folder as a single `index.html`, linked from the home page (`index.html`) and the README Tools table.
- Every change bumps the version of what changed (the tool, or the home page) and adds an entry to `CHANGELOG.md`. A tool's version appears in its header, on its home-page card, and in `CHANGELOG.md`; keep all three in sync. Home page changes bump the home page's version (in its header and `CHANGELOG.md`).
- Keep the shared look: dark header bar, Barlow font, light/dark color tokens, mobile-first.
- Don't put changelogs in HTML comments.
- Track unconfirmed facts in `TO-VERIFY.md`. When a tool states something that came from memory rather than the instructor or the docs (flags, API fields, memory sizes, speeds, model names), add an unticked item under that tool with where it appears. When the instructor confirms an item, move it to **Confirmed**; when they correct it, fix the tool (with a version bump) and then move it.

## Tools that talk to a model server

- The live site is `https://`, and browsers block `https` pages from calling `http://` addresses on the local network. A tool that calls a server must also work when the server itself hosts it (for llama.cpp: `llama-server --path <folder>`), so keep those tools self-contained: no files outside their own `index.html` are required for them to work (fonts and icons may fail to load; that's fine).
- Tools that can work without a server should: Sampling and the Tokens toy tokenizer run fully in the page. A tool that needs a server shares the saved address (`localStorage` key `ll-chat`, field `url`).
- Use the OpenAI-compatible API (`/v1/models`, `/v1/chat/completions`) so the same tool works with llama.cpp and Ollama. llama.cpp-only extras (`/props`, `timings`) must be optional.
- Lab setup: the server hosts the whole repo folder, so relative links between tools work. Windows PCs run Ollama (folder hosted with `python -m http.server 8000`, API on port 11434); Jetsons run llama.cpp (`llama-server --path ~/LLM-Lab`, port 8080). When a tool is loaded over `http` with no saved address, it tries `location.origin`, then port 11434 on the same host.

## Adding a new tool

1. Make a new folder named for the tool, e.g. `tokens/`, and put the tool in
   `tokens/index.html`. Keep it a single self-contained file.
2. Match the look: copy the `:root` color tokens (light and dark), the Barlow /
   JetBrains Mono fonts and the dark `header.top` bar from `chat/index.html`.
   Show the tool's version (`v1.0`) in the header, and make the "LLM Lab" title
   a link back to the home page (`<h1><a href="../">LLM Lab</a></h1>`).
   Copy the theme button too: the early `ll-theme` script right after the
   viewport meta, the `.themebtn` CSS (and its narrow-screen rules), the
   `<button class="themebtn" id="themeBtn">` after the version, and the theme
   script before `</body>`. The choice is shared by every page through
   `localStorage` key `ll-theme`. Copy the icon and link-preview tags too.
3. Add a card for it in the `<ul class="tools">` list on the home page, with the same version number, and bump the home page version.
4. Add a row to the Tools table in `README.md`.
5. Add a section for the tool to `CHANGELOG.md`, plus a home page entry for the new card.

## The book

- `book/` has one Markdown file per chapter (`NN-name.md`; the glossary is `99-glossary.md`), written for students: plain language, worked examples with real numbers, **Try it** activities using the tool, and **Check yourself** questions. Keep to the Markdown the reader understands: headings, paragraphs, bold, italics with `*`, inline code, fenced code blocks, lists, tables, `>` quotes and links. Link tools as `../tokens/` and chapters as `?c=03-tokens`.
- The chapter list is the `CH` array in `book/index.html` (the reader page); `book/make-pdfs.js` reads it from there.
- **Every tool change that changes what it teaches updates its chapter too**, and every new tool gets a new chapter (with a link from the tool to the chapter, and from the chapter to the tool) and new Glossary terms. Facts in chapters follow the same `TO-VERIFY.md` rule as the tools.
- After any chapter change, rebuild the PDFs with `node book/make-pdfs.js` (needs Node and Playwright with Chromium) and commit them. Book changes bump the book's version (reader page header and `CHANGELOG.md`).

## More labs (sister sites)

- The home page ends with a **More labs** section: one card per sister site (PLC Lab, Electronics Lab), linking to its live URL, with that site's icon in `assets/labs/<site>.svg`. Sister-site cards have no version number.
- LLM Lab's own card still needs adding to PLC Lab's and Electronics Lab's More labs sections (with `assets/favicon.svg` copied to their `assets/labs/llm-lab.svg`), once this site is live.

## Icons and link previews

- `assets/` holds the site icon (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`). The PNGs are rendered from the SVG.
- Every page has the icon `<link>`s and `og:` meta tags right after `<title>`; tool pages point to `../assets/`. There is no `social-preview.png` yet: when one is made (with the shared `social-preview.html` from PLC Lab), add the `og:image` tags and switch `twitter:card` to `summary_large_image`.
