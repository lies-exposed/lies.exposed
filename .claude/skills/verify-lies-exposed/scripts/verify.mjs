#!/usr/bin/env node
// Drives an isolated local lies.exposed stack (API, web, admin) for verification.
// Usage: verify.mjs help
import { execFileSync, spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../../../..");
const ID = crypto.createHash("sha1").update(ROOT).digest("hex").slice(0, 8);
const BASE = path.join(os.homedir(), ".cache/lies-exposed-verify");
const HARNESS = path.join(BASE, "harness");
// Private browser cache: `playwright install` garbage-collects browsers it does not know in a shared one.
const BROWSERS = path.join(HARNESS, "browsers");
const HOME = path.join(BASE, ID);
const STATE = path.join(HOME, "state.json");
const LOGS = path.join(HOME, "logs");
const PLAYWRIGHT_VERSION = "1.66.1";

const P = Number(process.env.VERIFY_PORT_BASE ?? 14000);
const PORT = {
  api: P + 10,
  web: P + 20,
  admin: P + 30,
  browser: P + 40,
  pg: P + 4432,
  s3: P + 5000,
};
// The API hardcodes Redis port 6379, so isolate on a second loopback address.
const REDIS_HOST = "127.0.0.2";
const URLS = {
  api: `http://127.0.0.1:${PORT.api}`,
  web: `http://127.0.0.1:${PORT.web}`,
  admin: `http://127.0.0.1:${PORT.admin}`,
};
// Throwaway credentials for the disposable containers. Nothing here is a real secret.
const USER = {
  username: "verify",
  password: "verify-local-only",
  email: "verify@example.test",
};
const DB = { user: "liexp", password: "liexp-password", name: "liexp_verify" };
const S3 = {
  key: "space-access-key-id",
  secret: "space-access-key-secret-id",
  // The cluster serves media from the bucket `public`, with a public policy.
  bucket: "public",
};
const JWT_SECRET = "verify-jwt-secret";
// PGSTY Silo, pinned to the digest home.server runs (home-lab
// infrastructure/helm/silo/values.yaml, which pulls a private GHCR mirror of it).
const S3_IMAGE =
  "docker.io/pgsty/silo:RELEASE.2026-11-12T00-00-00Z@sha256:c20d112390b9a9ce8c11b8af95ad35bcaa62f4759663c09c936cd8d2b511f329";
const BLACKHOLE = "http://127.0.0.1:1";
const CONTAINERS = ["pg", "redis", "s3"].map((n) => `liexp-verify-${ID}-${n}`);
const [PG, REDIS, S3C] = CONTAINERS;

const dbEnv = {
  DB_USERNAME: DB.user,
  DB_PASSWORD: DB.password,
  DB_HOST: "127.0.0.1",
  DB_PORT: String(PORT.pg),
  DB_DATABASE: DB.name,
  DB_SSL_MODE: "off",
};

/** Every value here wins over the services' .env files (their loaders never override). */
const OVERRIDES = {
  api: {
    ...dbEnv,
    NODE_ENV: "development",
    DEBUG: "@liexp:*",
    SERVER_HOST: "127.0.0.1",
    SERVER_PORT: String(PORT.api),
    VIRTUAL_HOST: "127.0.0.1",
    VIRTUAL_PORT: String(PORT.api),
    WEB_URL: URLS.web,
    SPACE_ENDPOINT: `127.0.0.1:${PORT.s3}`,
    SPACE_BUCKET: S3.bucket,
    SPACE_USE_TLS: "false",
    SPACE_ACCESS_KEY_ID: S3.key,
    SPACE_ACCESS_KEY_SECRET: S3.secret,
    REDIS_CONNECT: "true",
    REDIS_HOST,
    JWT_SECRET,
    GEO_CODE_BASE_URL: BLACKHOLE,
    GEO_CODE_API_KEY: "unused",
    SENTRY_DSN: "",
  },
  web: {
    NODE_ENV: "development",
    VITE_NODE_ENV: "development",
    VIRTUAL_HOST: "127.0.0.1",
    VIRTUAL_PORT: String(PORT.web),
    VITE_PUBLIC_URL: URLS.web,
    VITE_API_URL: `${URLS.api}/v1`,
    VITE_SSR_API_URL: `${URLS.api}/v1`,
    VITE_DATA_URL: `http://127.0.0.1:${PORT.s3}`,
    VITE_ADMIN_URL: URLS.admin,
    VITE_SENTRY_DSN: "",
    SENTRY_DSN: "",
  },
  admin: {
    NODE_ENV: "development",
    VITE_NODE_ENV: "development",
    VIRTUAL_HOST: "127.0.0.1",
    VIRTUAL_PORT: String(PORT.admin),
    SERVER_HOST: "127.0.0.1",
    SERVER_PORT: String(PORT.admin),
    JWT_SECRET,
    VITE_PUBLIC_URL: URLS.admin,
    VITE_API_URL: `${URLS.api}/v1`,
    VITE_WEB_URL: URLS.web,
    VITE_AGENT_URL: `${BLACKHOLE}/v1`,
    AGENT_API_URL: `${BLACKHOLE}/v1`,
    VITE_OPENAI_URL: `${BLACKHOLE}/v1`,
    VITE_SENTRY_DSN: "",
    DEBUG: "@liexp:*",
    VITE_DEBUG: "@liexp:*:error",
    // compose.yml injects these from .env.server; the server itself only reads .env.
    SERVICE_CLIENT_ID: "00000000-0000-0000-0000-000000000001",
    SERVICE_CLIENT_USER_ID: "00000000-0000-0000-0000-000000000002",
    SERVICE_CLIENT_PERMISSIONS: "admin:read,admin:edit",
    RATE_LIMIT_WINDOW_MS: "60000",
    RATE_LIMIT_MAX_REQUESTS: "100",
  },
};

const SERVICES = {
  api: { args: ["node", "build/run.js"], ready: "/v1/healthcheck" },
  web: {
    args: [
      "pnpm",
      "exec",
      "tsx",
      "--tsconfig",
      "tsconfig.server.json",
      "./src/server/server.tsx",
    ],
    ready: "/",
  },
  admin: {
    args: [
      "pnpm",
      "exec",
      "tsx",
      "--tsconfig",
      "tsconfig.server.json",
      "./src/server/server.tsx",
    ],
    ready: "/",
  },
};

const die = (msg) => {
  console.error(`error: ${msg}`);
  process.exit(1);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const readState = () =>
  fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : null;
const writeState = (s) => fs.writeFileSync(STATE, JSON.stringify(s, null, 2));
const needState = () =>
  readState() ?? die("no stack for this checkout. Run: verify.mjs start");
const sh = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, {
    encoding: "utf8",
    stdio: ["pipe", "pipe", "pipe"],
    ...opts,
  });

/** Services get a clean environment: nothing from the caller's shell (prod keys, DOTENV_CONFIG_PATH) leaks in. */
const cleanEnv = (extra = {}) => ({
  PATH: process.env.PATH,
  HOME: os.homedir(),
  LANG: process.env.LANG ?? "C.UTF-8",
  TZ: "UTC",
  ...extra,
});

const parseEnvFile = (file) => {
  if (!fs.existsSync(file)) return {};
  return Object.fromEntries(
    fs
      .readFileSync(file, "utf8")
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#") && l.includes("="))
      .map((l) => [
        l.slice(0, l.indexOf("=")).trim(),
        l
          .slice(l.indexOf("=") + 1)
          .trim()
          .replace(/^(["'])(.*)\1$/, "$2"),
      ]),
  );
};

/** Hosts named by URL values and *_HOST / *_ENDPOINT keys. */
const hostsIn = (env) =>
  Object.entries(env).flatMap(([key, value]) => {
    const url = /^[a-z]+:\/\/(?:[^@/]*@)?([^/:?#]+)/i.exec(value);
    if (url) return [{ key, host: url[1] }];
    if (/(_HOST|_ENDPOINT)$/.test(key) && value)
      return [{ key, host: value.split(":")[0] }];
    return [];
  });

const isLoopback = (h) =>
  h === "localhost" || h === "0.0.0.0" || /^127\./.test(h) || h === "::1";

const envcheck = (quiet = false) => {
  const problems = [];
  for (const [svc, overrides] of Object.entries(OVERRIDES)) {
    const dir = path.join(ROOT, "services", svc);
    const files = [
      ".env",
      ".env.local",
      ...(svc === "admin" ? [".env.server"] : []),
    ];
    const fromFiles = Object.assign(
      {},
      ...files.map((f) => parseEnvFile(path.join(dir, f))),
    );
    for (const { key, host } of hostsIn(fromFiles)) {
      if (isLoopback(host)) continue;
      if (!quiet)
        console.log(
          `files  ${svc}: ${key} -> ${host} (${key in overrides ? "overridden" : "NOT overridden"})`,
        );
    }
    for (const { key, host } of hostsIn({ ...fromFiles, ...overrides })) {
      if (!isLoopback(host)) problems.push(`${svc}: ${key} -> ${host}`);
    }
  }
  if (problems.length)
    die(
      `effective env reaches non-loopback hosts; add an override in verify.mjs:\n  ${problems.join("\n  ")}`,
    );
  if (!quiet) console.log("effective env: every host is loopback");
};

const listenerPids = (port) => {
  const out = sh("ss", ["-ltnpH", `sport = :${port}`]);
  return {
    busy: out.trim() !== "",
    pids: [...out.matchAll(/pid=(\d+)/g)].map((m) => Number(m[1])),
  };
};

const procStat = (pid) => {
  try {
    const s = fs.readFileSync(`/proc/${pid}/stat`, "utf8");
    const f = s.slice(s.lastIndexOf(")") + 2).split(" ");
    return { state: f[0], sid: Number(f[3]), start: f[19] };
  } catch {
    return null;
  }
};

// pnpm and tsx start children in new process groups, so ownership is by session:
// each service is spawned as a session leader and everything under it keeps that id.
const members = ({ pid, start }) => {
  const leader = procStat(pid);
  if (leader && leader.start !== start) return []; // the pid was recycled
  return fs
    .readdirSync("/proc")
    .filter((d) => /^\d+$/.test(d))
    .map(Number)
    .filter((p) => {
      const s = procStat(p);
      return s && s.sid === pid && s.state !== "Z";
    });
};
const alive = (proc) => members(proc).length > 0;
const signal = (proc, sig) => {
  for (const p of members(proc)) {
    try {
      process.kill(p, sig);
    } catch {
      /* already gone */
    }
  }
};

const spawnOwned = (name, args, cwd, env) => {
  const log = fs.openSync(path.join(LOGS, `${name}.log`), "w");
  const child = spawn(args[0], args.slice(1), {
    cwd,
    env,
    detached: true,
    stdio: ["ignore", log, log],
  });
  child.unref();
  return { pid: child.pid, start: procStat(child.pid)?.start };
};

const tail = (name, n = 40) => {
  const f = path.join(LOGS, `${name}.log`);
  return fs.existsSync(f)
    ? fs.readFileSync(f, "utf8").split("\n").slice(-n).join("\n")
    : "(no log)";
};

const waitFor = async (what, fn, ms = 120_000, proc) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      if (await fn()) return;
    } catch {
      /* not ready yet */
    }
    if (proc && !alive(proc))
      throw new Error(`${what} exited early\n${tail(what)}`);
    await sleep(500);
  }
  throw new Error(`timed out waiting for ${what}`);
};

const httpOk = async (url) =>
  (await fetch(url, { signal: AbortSignal.timeout(60_000) })).ok;

const sql = (query) =>
  sh(
    "docker",
    [
      "exec",
      "-i",
      PG,
      "psql",
      "-U",
      DB.user,
      "-d",
      DB.name,
      "-v",
      "ON_ERROR_STOP=1",
      "-P",
      "pager=off",
    ],
    { input: query },
  );

const seedUser = () => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = `${salt}:${crypto.scryptSync(USER.password, salt, 64).toString("hex")}`;
  const permissions = JSON.stringify([
    "admin:read",
    "admin:create",
    "admin:edit",
    "admin:delete",
  ]);
  sql(`INSERT INTO "user" (id, "firstName", "lastName", username, email, "passwordHash", status, permissions)
       VALUES (gen_random_uuid(), 'Verify', 'Local', '${USER.username}', '${USER.email}', '${hash}', 'Approved', '${permissions}')
       ON CONFLICT (username) DO NOTHING;`);
};

const ensureHarness = () => {
  const marker = path.join(HARNESS, `installed-${PLAYWRIGHT_VERSION}`);
  if (fs.existsSync(marker)) return;
  console.log(
    `installing playwright ${PLAYWRIGHT_VERSION} + chromium into ${HARNESS} (first run only)`,
  );
  fs.mkdirSync(HARNESS, { recursive: true });
  const opts = {
    cwd: HARNESS,
    stdio: "inherit",
    timeout: 300_000,
    env: { ...process.env, PLAYWRIGHT_BROWSERS_PATH: BROWSERS },
  };
  execFileSync(
    "npm",
    ["install", "--no-fund", "--no-audit", `playwright@${PLAYWRIGHT_VERSION}`],
    opts,
  );
  execFileSync("npx", ["playwright", "install", "chromium"], opts);
  fs.writeFileSync(marker, "");
};

const newRun = () => {
  const dir = path.join(
    HOME,
    "evidence",
    new Date().toISOString().replace(/[:.]/g, "-"),
  );
  fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const rpc = (cmd, args) =>
  new Promise((resolve, reject) => {
    const req = http.request(
      { host: "127.0.0.1", port: PORT.browser, method: "POST" },
      (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () =>
          res.statusCode === 200 ? resolve(body) : reject(new Error(body)),
        );
      },
    );
    req.on("error", () =>
      reject(new Error(`browser daemon not reachable. ${tail("browser", 10)}`)),
    );
    req.end(JSON.stringify({ cmd, args }));
  });

const start = async () => {
  if (readState())
    die(
      "a stack is already recorded for this checkout. Run: verify.mjs doctor, or verify.mjs stop",
    );
  envcheck(true);
  for (const [name, port] of Object.entries(PORT)) {
    if (listenerPids(port).busy)
      die(
        `port ${port} (${name}) is taken. Another stack? Set VERIFY_PORT_BASE (e.g. 24000).`,
      );
  }
  const redisOwner = sh("ss", ["-ltnH", "sport = :6379"])
    .split("\n")
    .filter((l) => /(127\.0\.0\.2|0\.0\.0\.0|\*):6379/.test(l));
  if (redisOwner.length)
    die(
      `${REDIS_HOST}:6379 is already bound (another verify stack or a Redis on all addresses)`,
    );
  if (!fs.existsSync(path.join(ROOT, "node_modules")))
    die("no node_modules. Run: pnpm install --frozen-lockfile");
  ensureHarness();

  console.log("building packages and services");
  execFileSync(
    "pnpm",
    [
      "--filter",
      "api...",
      "--filter",
      "web...",
      "--filter",
      "admin...",
      "run",
      "--if-present",
      "build",
    ],
    {
      cwd: ROOT,
      env: cleanEnv(),
      stdio: ["ignore", "ignore", "inherit"],
    },
  );

  fs.rmSync(LOGS, { recursive: true, force: true });
  fs.mkdirSync(LOGS, { recursive: true });
  const state = {
    root: ROOT,
    ports: PORT,
    head: sh("git", ["-C", ROOT, "rev-parse", "HEAD"]).trim(),
    run: newRun(),
    procs: {},
  };
  writeState(state);

  try {
    console.log("starting postgres, redis, s3");
    const run = (name, ...rest) =>
      sh("docker", [
        "run",
        "-d",
        "--name",
        name,
        "--label",
        `liexp.verify=${ID}`,
        ...rest,
      ]);
    run(
      PG,
      "-p",
      `127.0.0.1:${PORT.pg}:5432`,
      "-e",
      `POSTGRES_USER=${DB.user}`,
      "-e",
      `POSTGRES_PASSWORD=${DB.password}`,
      "-e",
      `POSTGRES_DB=${DB.name}`,
      "postgres:17",
    );
    run(REDIS, "-p", `${REDIS_HOST}:6379:6379`, "redis:7.2");
    // Command and env as in the cluster's chart. Data lives in an anonymous volume.
    run(
      S3C,
      "-p",
      `127.0.0.1:${PORT.s3}:9000`,
      "-v",
      "/export",
      "-e",
      `MINIO_ROOT_USER=${S3.key}`,
      "-e",
      `MINIO_ROOT_PASSWORD=${S3.secret}`,
      "-e",
      "MINIO_UPDATE=off",
      "-e",
      `MINIO_SERVER_URL=http://127.0.0.1:${PORT.s3}`,
      S3_IMAGE,
      "silo",
      "server",
      "/export/data",
      "--address",
      ":9000",
      "--console-address",
      ":9001",
    );
    // TCP check: the init-time postgres only listens on the unix socket.
    await waitFor("postgres", () =>
      sh("docker", [
        "exec",
        PG,
        "pg_isready",
        "-h",
        "127.0.0.1",
        "-U",
        DB.user,
        "-d",
        DB.name,
      ]),
    );
    await waitFor("s3", () =>
      httpOk(`http://127.0.0.1:${PORT.s3}/minio/health/ready`),
    );
    const mc = (...rest) => sh("docker", ["exec", S3C, "mc", ...rest]);
    mc("alias", "set", "local", "http://127.0.0.1:9000", S3.key, S3.secret);
    mc("mb", `local/${S3.bucket}`);
    mc("anonymous", "set", "public", `local/${S3.bucket}`);

    console.log("running migrations");
    const migration = sh("pnpm", ["run", "migration:run"], {
      cwd: path.join(ROOT, "services/api"),
      env: cleanEnv(OVERRIDES.api),
      maxBuffer: 64 * 1024 * 1024,
    });
    fs.writeFileSync(path.join(LOGS, "migrations.log"), migration);
    seedUser();

    for (const [name, svc] of Object.entries(SERVICES)) {
      console.log(`starting ${name}`);
      state.procs[name] = spawnOwned(
        name,
        svc.args,
        path.join(ROOT, "services", name),
        cleanEnv(OVERRIDES[name]),
      );
      writeState(state);
      await waitFor(
        name,
        () => httpOk(URLS[name] + svc.ready),
        180_000,
        state.procs[name],
      );
    }

    state.procs.browser = spawnOwned(
      "browser",
      [
        "node",
        path.join(HERE, "browserd.mjs"),
        String(PORT.browser),
        HARNESS,
        state.run,
      ],
      HOME,
      cleanEnv({ PLAYWRIGHT_BROWSERS_PATH: BROWSERS }),
    );
    writeState(state);
    await waitFor(
      "browser",
      () => rpc("ping", []),
      60_000,
      state.procs.browser,
    );
    // Vite compiles on first request and can 504 while it re-optimizes: warm both apps now.
    console.log("warming up web and admin in the browser");
    await rpc("warmup", [URLS.web, URLS.admin, USER.username, USER.password]);
  } catch (e) {
    console.error(e.stderr?.toString() || e.stdout?.toString() || e.message);
    await stop();
    process.exit(1);
  }
  console.log(
    `ready\n  api    ${URLS.api}/v1\n  web    ${URLS.web}\n  admin  ${URLS.admin}\n  user   ${USER.username} / ${USER.password}\n  evidence ${state.run}`,
  );
};

const stop = async () => {
  const state = readState();
  if (!state) return console.log("nothing to stop");
  // Keep the service logs next to the screenshots before tearing down.
  if (fs.existsSync(LOGS) && fs.existsSync(state.run))
    fs.cpSync(LOGS, path.join(state.run, "logs"), { recursive: true });
  for (const [name, proc] of Object.entries(state.procs)) {
    signal(proc, "SIGTERM");
    await waitFor(name, () => !alive(proc), 10_000).catch(() =>
      signal(proc, "SIGKILL"),
    );
  }
  for (const c of CONTAINERS) {
    try {
      sh("docker", ["rm", "-f", "-v", c]);
    } catch {
      /* never created */
    }
  }
  fs.rmSync(STATE);
  console.log(`stopped. evidence kept in ${state.run}`);
};

const doctor = async () => {
  const state = needState();
  let bad = 0;
  const check = async (label, fn) => {
    try {
      const note = await fn();
      console.log(
        `ok    ${label}${typeof note === "string" ? `  ${note}` : ""}`,
      );
    } catch (e) {
      bad++;
      console.log(`FAIL  ${label}  ${e.message.split("\n")[0]}`);
    }
  };
  const assert = (cond, msg) => {
    if (!cond) throw new Error(msg);
  };

  await check("env is loopback-only", () => envcheck(true));
  await check("built from current HEAD", () => {
    const head = sh("git", ["-C", ROOT, "rev-parse", "HEAD"]).trim();
    assert(
      head === state.head,
      `started at ${state.head.slice(0, 9)}, HEAD is ${head.slice(0, 9)}: stop and start`,
    );
  });
  await check("api build is newer than its sources", () => {
    const newest = (dir, ext) =>
      Math.max(
        0,
        ...fs
          .readdirSync(dir, { recursive: true })
          .filter((f) => f.endsWith(ext))
          .map((f) => fs.statSync(path.join(dir, f)).mtimeMs),
      );
    for (const p of [
      "services/api",
      "packages/@liexp/backend",
      "packages/@liexp/shared",
      "packages/@liexp/io",
      "packages/@liexp/core",
    ]) {
      const src = newest(path.join(ROOT, p, "src"), ".ts");
      const lib = newest(
        path.join(ROOT, p, p.startsWith("services") ? "build" : "lib"),
        ".js",
      );
      assert(lib >= src, `${p}/src changed after the build: stop and start`);
    }
  });
  for (const c of CONTAINERS) {
    await check(`container ${c}`, () =>
      assert(
        sh("docker", ["inspect", "-f", "{{.State.Running}}", c]).trim() ===
          "true",
        "not running",
      ),
    );
  }
  for (const name of [...Object.keys(SERVICES), "browser"]) {
    await check(`${name} owns :${PORT[name]}`, () => {
      const proc = state.procs[name];
      assert(proc && alive(proc), "process is gone");
      const { pids } = listenerPids(PORT[name]);
      assert(
        pids.length && pids.every((p) => procStat(p)?.sid === proc.pid),
        `port held by ${pids.join(",") || "nobody"}`,
      );
    });
  }
  await check("s3 bucket is readable anonymously", async () =>
    assert(await httpOk(`http://127.0.0.1:${PORT.s3}/${S3.bucket}`), "non-2xx"),
  );
  await check("api login with the seeded user", async () => {
    await token();
  });
  await check("web renders", async () =>
    assert(await httpOk(URLS.web), "non-2xx"),
  );
  await check("admin serves", async () =>
    assert(await httpOk(URLS.admin), "non-2xx"),
  );
  console.log(
    bad ? `${bad} check(s) failed` : `healthy. evidence dir: ${state.run}`,
  );
  process.exit(bad ? 1 : 0);
};

const token = async () => {
  const res = await fetch(`${URLS.api}/v1/users/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ username: USER.username, password: USER.password }),
  });
  if (!res.ok) throw new Error(`login ${res.status}: ${await res.text()}`);
  return (await res.json()).data.token;
};

/** api METHOD /path [json] [--anon]; prints the response and appends it to api.jsonl */
const api = async (method, route, ...rest) => {
  const state = needState();
  if (!method || !route?.startsWith("/"))
    die("usage: api METHOD /v1/path ['{json}'] [--anon]");
  const body = rest.find((a) => a !== "--anon");
  const headers = {
    ...(body ? { "content-type": "application/json" } : {}),
    ...(rest.includes("--anon")
      ? {}
      : { authorization: `Bearer ${await token()}` }),
  };
  const res = await fetch(URLS.api + route, {
    method: method.toUpperCase(),
    headers,
    body,
  });
  const text = await res.text();
  fs.appendFileSync(
    path.join(state.run, "api.jsonl"),
    JSON.stringify({
      at: new Date().toISOString(),
      method: method.toUpperCase(),
      route,
      anon: rest.includes("--anon"),
      body,
      status: res.status,
      response: text,
    }) + "\n",
  );
  console.log(`HTTP ${res.status}`);
  try {
    console.log(JSON.stringify(JSON.parse(text), null, 2));
  } catch {
    console.log(text);
  }
  if (!res.ok) process.exitCode = 1;
};

const BROWSER_CMDS = [
  "goto",
  "click",
  "fill",
  "press",
  "upload",
  "wait",
  "reload",
  "text",
  "snapshot",
  "screenshot",
  "console",
  "network",
  "url",
  "eval",
];

const HELP = `verify.mjs <command>
  envcheck                      list non-loopback hosts in the .env files; fail if any would be used
  start                         build, start postgres/redis/s3, migrate, seed user, start api/web/admin/browser
  doctor                        read-only health check
  stop                          stop what start created (evidence is kept)
  evidence                      print the current evidence directory
  logs <api|web|admin|browser|migrations> [lines]
  api METHOD /v1/path ['json'] [--anon]
  sql 'SELECT ...'              read the throwaway database
  login                         sign the browser into admin through the login form
  goto <web|admin> [/path]      or goto <full url>
  click <selector>              selector: css, text=..., role=button[name="Save"], label:First name
  fill <selector> <value>
  press <selector> <Key>
  upload <selector> <file>
  wait <selector> [ms]
  text [selector]
  snapshot [selector]           accessibility tree: the best way to find selectors
  screenshot [name] [--full]
  console [--errors]            browser console and page errors since start
  network [substring]           browser requests since start, including blocked external ones
  reload                        reload the page (also retries after Vite re-optimizes)
  url | eval <js>               eval is for reading state, never for driving the feature`;

const [cmd, ...args] = process.argv.slice(2);
fs.mkdirSync(HOME, { recursive: true });
try {
  if (cmd === "envcheck") envcheck();
  else if (cmd === "start") await start();
  else if (cmd === "doctor") await doctor();
  else if (cmd === "stop") await stop();
  else if (cmd === "evidence") console.log(needState().run);
  else if (cmd === "logs")
    console.log(tail(args[0] ?? "api", Number(args[1] ?? 40)));
  else if (cmd === "api") await api(...args);
  else if (cmd === "sql") {
    needState();
    process.stdout.write(sql(args.join(" ")));
  } else if (cmd === "login") {
    needState();
    console.log(await rpc("login", [URLS.admin, USER.username, USER.password]));
  } else if (cmd === "goto") {
    needState();
    const url = URLS[args[0]] ? URLS[args[0]] + (args[1] ?? "/") : args[0];
    console.log(await rpc("goto", [url]));
  } else if (BROWSER_CMDS.includes(cmd)) {
    needState();
    console.log(await rpc(cmd, args));
  } else console.log(HELP);
} catch (e) {
  die(e.stderr?.toString().trim() || e.message);
}
