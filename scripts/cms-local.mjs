import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { generateContent } from "./generate-content.mjs";

const origin = process.env.CMS_LOCAL_ORIGIN || "http://127.0.0.1:3000";
const url = new URL(origin);
if (!["localhost", "127.0.0.1"].includes(url.hostname))
  throw new Error("Local CMS must use a loopback origin.");
generateContent();
let timer;
const watchers = ["properties", "articles"].map((folder) =>
  fs.watch(path.join("content", folder), () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        generateContent();
      } catch (error) {
        console.error(error.message);
      }
    }, 200);
  }),
);
const child = spawn(
  process.execPath,
  ["node_modules/decap-server/dist/index.js"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      BIND_HOST: "127.0.0.1",
      PORT: "8081",
      ORIGIN: url.origin,
      MODE: "fs",
      GIT_REPO_DIRECTORY: process.cwd(),
    },
  },
);
function stop() {
  watchers.forEach((w) => w.close());
  clearTimeout(timer);
  child.kill();
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
child.on("exit", (code) => {
  watchers.forEach((w) => w.close());
  clearTimeout(timer);
  process.exitCode = code ?? 0;
});
console.log(
  `Local editor: ${url.origin}/admin. Changes stay in your local checkout.`,
);
