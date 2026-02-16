const fs = require("fs");
const path = require("path");

const dir = __dirname;
const exclude = new Set(["package.json", "package-lock.json"]);

const merged = {};

for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".json") || exclude.has(file)) continue;
  const key = file.replace(/\.json$/, "");
  merged[key] = JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8"));
}

fs.mkdirSync(path.join(dir, "dist"), { recursive: true });
fs.writeFileSync(
  path.join(dir, "dist", "tokens.json"),
  JSON.stringify(merged, null, 2) + "\n"
);
