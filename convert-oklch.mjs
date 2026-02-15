import { converter, clampRgb } from "culori";
import { readFileSync, writeFileSync } from "fs";

const filePath = "/home/michael/Development/design_tokens/tailwind-colors.tokens.json";
const tokens = JSON.parse(readFileSync(filePath, "utf-8"));

const toRgb = converter("rgb");

function oklchToHex(oklchStr) {
  const match = oklchStr.match(/^oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*\)$/);
  if (!match) return oklchStr;

  const l = parseFloat(match[1]) / 100;
  const c = parseFloat(match[2]);
  const h = parseFloat(match[3]);

  const rgb = clampRgb(toRgb({ mode: "oklch", l, c, h }));

  const toHexByte = (v) => {
    const clamped = Math.max(0, Math.min(1, v));
    return Math.round(clamped * 255).toString(16).padStart(2, "0");
  };

  return `#${toHexByte(rgb.r)}${toHexByte(rgb.g)}${toHexByte(rgb.b)}`;
}

function walk(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  for (const key of Object.keys(obj)) {
    if (key === "$value" && typeof obj[key] === "string" && obj[key].startsWith("oklch(")) {
      obj[key] = oklchToHex(obj[key]);
    } else if (typeof obj[key] === "object") {
      walk(obj[key]);
    }
  }
  return obj;
}

walk(tokens);
writeFileSync(filePath, JSON.stringify(tokens, null, 2) + "\n", "utf-8");
console.log("Done. All oklch values converted to hex.");
