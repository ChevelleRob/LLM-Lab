// Makes the book's PDFs: one per chapter and one for the whole book, in book/pdf/.
// Run from the repository folder:  node book/make-pdfs.js
// Needs Node.js and Playwright with Chromium (npm i playwright, then npx playwright install chromium).
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "pdf");
const TYPES = { ".html":"text/html", ".md":"text/markdown; charset=utf-8", ".js":"text/javascript", ".css":"text/css", ".svg":"image/svg+xml", ".png":"image/png", ".json":"application/json" };

// The chapter list lives in book/index.html; read the file names from there so there's one list to keep up to date
const reader = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const chapters = [...reader.matchAll(/\{ f:"([^"]+)", t:"([^"]+)"/g)].map(m => ({ f:m[1], t:m[2] }));

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}/book/`;
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const jobs = chapters.map(c => ({ q: c.f, file: c.f + ".pdf", title: c.t }))
    .concat([{ q: "all", file: "llm-lab-book.pdf", title: "The LLM Lab book" }]);
  for (const j of jobs) {
    await page.goto(`${base}?c=${j.q}&pdf`, { waitUntil: "networkidle" });
    await page.waitForSelector("html[data-ready]");
    await page.emulateMedia({ media: "print", colorScheme: "light" });
    await page.pdf({
      path: path.join(OUT, j.file), format: "Letter", printBackground: true,
      margin: { top: "0.7in", bottom: "0.75in", left: "0.75in", right: "0.75in" },
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="font-size:8pt;color:#666;width:100%;padding:0 0.75in;display:flex;justify-content:space-between;font-family:sans-serif">
        <span>LLM Lab · ${j.title.replace(/&/g, "&amp;")}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`
    });
    console.log("wrote book/pdf/" + j.file);
  }
  await browser.close();
  server.close();
})();
