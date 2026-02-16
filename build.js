const fs = require("fs");
const path = require("path");

const dir = __dirname;
const overridesDir = path.join(dir, "overrides");
const exclude = new Set(["package.json", "package-lock.json"]);
const setName = "Tailwind";
const themeFiles = new Set(["light.json", "dark.json"]);

const hasOverrides = fs.existsSync(overridesDir);

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function readWithOverrides(file) {
  const base = readJson(path.join(dir, file));
  if (!hasOverrides) return base;
  const overridePath = path.join(overridesDir, file);
  if (!fs.existsSync(overridePath)) return base;
  const overrides = readJson(overridePath);
  // Arrays (like $themes.json) are replaced entirely; objects are shallow-merged
  if (Array.isArray(base)) return overrides;
  return { ...base, ...overrides };
}

const tokens = {};
const merged = {};

for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".json") || exclude.has(file)) continue;
  if (file.startsWith("$")) continue;
  const parsed = readWithOverrides(file);
  if (themeFiles.has(file)) {
    const name = file.replace(/\.json$/, "");
    merged[name.charAt(0).toUpperCase() + name.slice(1)] = parsed;
  } else {
    const key = file.replace(/\.json$/, "");
    tokens[key] = parsed;
  }
}

merged[setName] = tokens;
merged.$metadata = readWithOverrides("$metadata.json");
merged.$metadata.tokenSetOrder = [setName, ...merged.$metadata.tokenSetOrder.filter(
  (s) => s !== setName
)];
merged.$themes = readWithOverrides("$themes.json");

fs.mkdirSync(path.join(dir, "dist"), { recursive: true });
fs.writeFileSync(
  path.join(dir, "dist", "tokens.json"),
  JSON.stringify(merged, null, 2) + "\n"
);
