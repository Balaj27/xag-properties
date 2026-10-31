import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const manifestPath = "public/template/asset-manifest.json";
const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : {};
function filesIn(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? filesIn(path.join(dir, entry.name))
        : [path.join(dir, entry.name)],
    );
}
const files = [...filesIn("src"), ...filesIn("public/template")].filter(
  (file) => /\.(tsx?|css)$/.test(file),
);
const pattern =
  /https:\/\/(?:framerusercontent\.com\/(?:images|assets)|fonts\.gstatic\.com)\/[^\s"'<>),\\]+/g;
const urls = [
  ...new Set(
    files.flatMap((file) => fs.readFileSync(file, "utf8").match(pattern) ?? []),
  ),
];
fs.mkdirSync("public/assets", { recursive: true });
const pending = [...urls];
let completed = 0;
const failures = [];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (pending.length) {
      const url = pending.shift();
      if (manifest[url] && fs.existsSync(`public${manifest[url]}`)) {
        completed++;
        continue;
      }
      try {
        const response = await fetch(url, {
          signal: AbortSignal.timeout(45000),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const extension = path.extname(new URL(url).pathname) || ".bin";
        const name =
          createHash("sha256").update(url).digest("hex").slice(0, 16) +
          extension;
        fs.writeFileSync(
          `public/assets/${name}`,
          Buffer.from(await response.arrayBuffer()),
        );
        manifest[url] = `/assets/${name}`;
        completed++;
        if (completed % 25 === 0)
          console.log(`Downloaded ${completed}/${urls.length} assets`);
      } catch (error) {
        failures.push({ url, error: error.message });
      }
    }
  }),
);
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
for (const file of files) {
  let source = fs.readFileSync(file, "utf8");
  source = source.replace(pattern, (url) => manifest[url] ?? url);
  fs.writeFileSync(file, source);
}
console.log(
  `Localized ${completed}/${urls.length} assets. ${failures.length} failures.`,
);
if (failures.length) {
  console.log(failures);
  process.exitCode = 1;
}
