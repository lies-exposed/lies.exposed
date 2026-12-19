// Long-lived browser behind verify.mjs, so each CLI call acts on the same page.
// Requests to anything but loopback are aborted and recorded.
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";

const [port, harness, run] = process.argv.slice(2);
const { chromium } = createRequire(path.join(harness, "package.json"))(
  "playwright",
);

const record = (file, entry) =>
  fs.appendFileSync(
    path.join(run, file),
    JSON.stringify({ at: new Date().toISOString(), ...entry }) + "\n",
  );
const read = (file) => {
  const p = path.join(run, file);
  return fs.existsSync(p)
    ? fs
        .readFileSync(p, "utf8")
        .trim()
        .split("\n")
        .map((l) => JSON.parse(l))
    : [];
};

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  locale: "en-US",
});
const local = (url) =>
  /^(data|blob|about):/.test(url) ||
  /^(https?|wss?):\/\/(127\.\d+\.\d+\.\d+|localhost)[:/]/.test(url);
await context.route("**/*", (route) => {
  const url = route.request().url();
  if (local(url)) return route.continue();
  record("network.jsonl", {
    blocked: true,
    method: route.request().method(),
    url,
  });
  return route.abort();
});
let seen = 0;
let stale = 0; // loads that lost a module
context.on("response", (res) => {
  if (res.status() === 504) stale++;
  const req = res.request();
  // Bodies of writes are the proof of what a form really sent; the login password stays out.
  const body =
    req.method() === "GET" || /\/users\/login/.test(req.url())
      ? undefined
      : req.postData()?.slice(0, 2000);
  record("network.jsonl", {
    status: res.status(),
    method: req.method(),
    url: req.url(),
    body,
  });
});
context.on("requestfailed", (req) => {
  if (req.failure()?.errorText === "net::ERR_NETWORK_CHANGED") stale++;
  if (local(req.url()))
    record("network.jsonl", {
      failed: req.failure()?.errorText,
      method: req.method(),
      url: req.url(),
    });
});

const page = await context.newPage();

// waitForLoadState("networkidle") fires once per document, so it says nothing after a hash navigation
// or a lazy import. Count requests in flight instead.
const inflight = new Set();
page.on("request", (r) => inflight.add(r));
page.on("requestfinished", (r) => inflight.delete(r));
page.on("requestfailed", (r) => inflight.delete(r));
const quiet = async (ms = 3000, timeout = 90_000) => {
  const end = Date.now() + timeout;
  let since = Date.now();
  while (Date.now() < end && Date.now() - since < ms) {
    if (inflight.size) since = Date.now();
    await page.waitForTimeout(200);
  }
};
page.setDefaultTimeout(15_000);
// What a half re-optimized page throws; counted like a lost module so goto reloads it.
const broken =
  /Invalid hook call|dynamically imported module|Cannot read properties of null \(reading 'use/;
page.on("console", (m) => broken.test(m.text()) && stale++);
page.on("console", (m) =>
  record("console.jsonl", { type: m.type(), text: m.text(), page: page.url() }),
);
page.on("pageerror", (e) =>
  record("console.jsonl", {
    type: "pageerror",
    text: String(e.stack ?? e),
    page: page.url(),
  }),
);

const loc = (selector) =>
  selector.startsWith("label:")
    ? page.getByLabel(selector.slice(6)).first()
    : page.locator(selector).first();
const where = () => page.url();

// A page can load broken: Vite discovers dependencies lazily and answers 504 (or serves a second React)
// while it re-optimizes, and Chrome aborts requests when docker adds a network interface.
// Reload until a whole load passes without either.
const settle = async () => {
  for (let attempt = 1; ; attempt++) {
    const before = stale;
    await quiet();
    if (stale === before && (attempt > 1 || stale === seen)) break;
    if (attempt === 6)
      throw new Error("the page kept losing modules (see console and network)");
    await page.reload({ waitUntil: "load", timeout: 120_000 });
  }
  seen = stale;
};

const commands = {
  ping: () => "pong",
  url: () => page.url(),
  // Compiles both apps and the login page once, then forgets the visit.
  warmup: async (web, admin, username, password) => {
    await commands.goto(web);
    await commands.login(admin, username, password);
    await settle();
    await page.evaluate(() => localStorage.clear());
    await page.goto("about:blank");
    for (const f of ["console.jsonl", "network.jsonl"])
      fs.rmSync(path.join(run, f), { force: true });
    return "warm";
  },
  reload: async () => (
    await page.reload({ waitUntil: "load", timeout: 120_000 }),
    await settle(),
    where()
  ),
  goto: async (url) => {
    const res = await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 120_000,
    });
    await settle();
    return `${res?.status() ?? "(hash navigation)"} ${where()}`;
  },
  login: async (base, username, password) => {
    await commands.goto(`${base}/#/login`);
    await page
      .locator('input[name="username"]')
      .fill(username, { timeout: 120_000 });
    await page.locator('input[name="password"]').fill(password);
    await page.locator('button[type="submit"]').click();
    await page.waitForFunction(
      () =>
        !!localStorage.getItem("auth") && !location.hash.startsWith("#/login"),
    );
    return `logged in ${page.url()}`;
  },
  click: async (selector) => (
    await loc(selector).click(),
    `clicked ${selector} -> ${page.url()}`
  ),
  fill: async (selector, value) => (
    await loc(selector).fill(value),
    `filled ${selector}`
  ),
  press: async (selector, key) => (
    await loc(selector).press(key),
    `pressed ${key} on ${selector}`
  ),
  upload: async (selector, file) => (
    await loc(selector).setInputFiles(file),
    `uploaded ${file}`
  ),
  wait: async (selector, ms) => (
    await loc(selector).waitFor({ timeout: Number(ms ?? 15_000) }),
    `visible ${selector}`
  ),
  text: async (selector) => loc(selector ?? "body").innerText(),
  snapshot: async (selector) => loc(selector ?? "body").ariaSnapshot(),
  screenshot: async (...args) => {
    const name = args.find((a) => !a.startsWith("--")) ?? "screen";
    const n = fs.readdirSync(run).filter((f) => f.endsWith(".png")).length + 1;
    const file = path.join(run, `${String(n).padStart(2, "0")}-${name}.png`);
    await page.screenshot({ path: file, fullPage: args.includes("--full") });
    return file;
  },
  console: (flag) =>
    read("console.jsonl")
      .filter(
        (e) => flag !== "--errors" || ["error", "pageerror"].includes(e.type),
      )
      .map((e) => `[${e.type}] ${e.text}  (${e.page})`)
      .join("\n") || "(none)",
  network: (filter) =>
    read("network.jsonl")
      .filter(
        (e) =>
          !filter ||
          e.url.includes(filter) ||
          (filter === "blocked" && e.blocked),
      )
      .map(
        (e) =>
          `${e.blocked ? "BLOCKED" : (e.status ?? `FAILED ${e.failed}`)} ${e.method} ${e.url}${e.body ? `  body=${e.body}` : ""}`,
      )
      .join("\n") || "(none)",
  eval: async (js) => JSON.stringify(await page.evaluate(js), null, 2),
};

http
  .createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", async () => {
      try {
        const { cmd, args } = JSON.parse(body);
        const out = await commands[cmd](...args);
        if (
          ![
            "ping",
            "warmup",
            "console",
            "network",
            "text",
            "snapshot",
          ].includes(cmd)
        ) {
          record("actions.jsonl", {
            cmd,
            args: cmd === "login" ? [args[0], args[1]] : args,
            result: out,
          });
        }
        res.end(String(out ?? ""));
      } catch (e) {
        res.writeHead(500).end(`${e.message}\npage: ${page.url()}`);
      }
    });
  })
  .listen(Number(port), "127.0.0.1");
