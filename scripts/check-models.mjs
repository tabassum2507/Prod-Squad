// Lists the Gemini models your GEMINI_API_KEY can call with generateContent.
// Usage: npm run check-models
// Reads GEMINI_API_KEY from the environment, or from .env.local / .env in the project root.
import { readFileSync, existsSync } from "node:fs";
import { GoogleGenAI } from "@google/genai";

function loadEnvFile(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}
loadEnvFile(".env.local");
loadEnvFile(".env");

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is not set (checked the environment, .env.local and .env).");
  process.exit(1);
}

// Sanity-check the key's shape without printing it. lib/gemini.ts trims whitespace/quotes the same way.
const rawKey = process.env.GEMINI_API_KEY;
const key = rawKey.trim().replace(/^(['"])(.*)\1$/, "$2");
const notes = [];
if (key !== rawKey) notes.push("had surrounding whitespace or quotes (trimmed, as the app does)");
if (!/^AIza[0-9A-Za-z_-]{35}$/.test(key)) notes.push("doesn't look like a standard Google AI Studio key (AIza + 35 chars)");
console.log(`GEMINI_API_KEY found: ${key.length} characters${notes.length ? `; ${notes.join("; ")}` : ", format looks right"}.\n`);
process.env.GEMINI_API_KEY = key;

// Read the configured model ID straight from lib/gemini.ts so this check can't drift from the app.
const src = readFileSync("lib/gemini.ts", "utf8");
const configured = src.match(/export const MODEL\s*=\s*"([^"]+)"/)?.[1];
const fallbacks = [...(src.match(/export const FALLBACK_MODELS\s*=\s*\[([^\]]*)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const names = [];
try {
  const pager = await ai.models.list({ config: { pageSize: 100 } });
  for await (const model of pager) {
    if (model.supportedActions?.includes("generateContent")) {
      names.push(model.name.replace(/^models\//, ""));
    }
  }
} catch (err) {
  console.error(`models.list failed (${err?.status ?? "no status"}): ${err?.message ?? err}`);
  process.exit(1);
}

names.sort();
console.log(`Models that support generateContent (${names.length}):`);
for (const n of names) {
  const tag = n === configured ? "   <- MODEL" : fallbacks.includes(n) ? "   <- FALLBACK_MODELS" : "";
  console.log(`  ${n}${tag}`);
}
console.log("\nFlash models:", names.filter((n) => /flash/i.test(n)).join(", ") || "(none)");

let ok = true;
for (const [label, id] of [["MODEL", configured], ...fallbacks.map((f) => ["FALLBACK_MODELS", f])]) {
  if (!id) continue;
  if (names.includes(id)) console.log(`\n${label} "${id}" is available.`);
  else {
    console.error(`\n${label} "${id}" in lib/gemini.ts is NOT available to this key. Update it.`);
    ok = false;
  }
}
if (!ok) process.exit(2);
