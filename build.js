const fs = require("fs");
const path = require("path");

const dir = __dirname;
const exclude = new Set(["package.json", "package-lock.json"]);
const setName = "Tailwind";
const themeFiles = new Set(["light.json", "dark.json"]);

const tokens = {};
const merged = {};

for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".json") || exclude.has(file)) continue;
  if (file.startsWith("$")) continue;
  const parsed = JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8"));
  if (themeFiles.has(file)) {
    const name = file.replace(/\.json$/, "");
    merged[name.charAt(0).toUpperCase() + name.slice(1)] = parsed;
  } else {
    const key = file.replace(/\.json$/, "");
    tokens[key] = parsed;
  }
}

merged[setName] = tokens;
merged.$metadata = JSON.parse(
  fs.readFileSync(path.join(dir, "$metadata.json"), "utf-8")
);
merged.$metadata.tokenSetOrder = [setName, ...merged.$metadata.tokenSetOrder.filter(
  (s) => s !== setName
)];
merged.$themes = JSON.parse(
  fs.readFileSync(path.join(dir, "$themes.json"), "utf-8")
);

fs.mkdirSync(path.join(dir, "dist"), { recursive: true });
fs.writeFileSync(
  path.join(dir, "dist", "tokens.json"),
  JSON.stringify(merged, null, 2) + "\n"
);
