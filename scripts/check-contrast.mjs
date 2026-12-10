/**
 * kon-iro contrast guard — WCAG 2.x contrast for the key semantic pairings.
 *
 * Reads the token source of truth in /tokens (no build needed), resolves every
 * semantic token to its 和色 hex per theme, and checks:
 *
 *   text  ≥ 4.5   text-like tokens on --kon-bg and --kon-surface
 *                 (WCAG 1.4.3, normal-size text), and --kon-on-accent on --kon-accent
 *   ui    ≥ 3.0   form-control borders and focus rings against bg and surface
 *                 (WCAG 1.4.11, non-text contrast)
 *   —     exempt  --kon-line: decorative hairlines / dividers, no minimum
 *
 * It also checks that dist/kon-iro.css defines every semantic token in all
 * three theme blocks (:root, [data-theme="washi"], prefers-color-scheme: light).
 *
 * Run: `npm run check:contrast`  (add `--markdown` for a Markdown table).
 * Exits non-zero if any gated pair is below its threshold.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));

const palette = read("tokens/palette.json").color.palette;
const themes = {
  kon: read("tokens/semantic.dark.json").color,
  washi: read("tokens/semantic.light.json").color,
};

// ── WCAG relative luminance + contrast ratio ────────────────────────────
const ALIAS = /^\{color\.palette\.([\w-]+)\}$/;
const resolve = (set, name) => {
  const v = set[name]?.$value;
  if (!v) throw new Error(`missing semantic token: ${name}`);
  const m = ALIAS.exec(v);
  if (!m) return v;
  if (!palette[m[1]]) throw new Error(`unresolved alias: ${v}`);
  return palette[m[1]].$value;
};
const channel = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel(n >> 16) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// ── the pairings that matter ─────────────────────────────────────────────
const TEXT = 4.5;
const UI = 3.0;
const GROUNDS = ["bg", "surface"];
const TEXT_TOKENS = ["text", "text-muted", "link", "accent", "info", "success", "warm", "danger"];
const UI_TOKENS = ["line-strong", "focus"];

const pairs = [];
for (const fg of TEXT_TOKENS) for (const on of GROUNDS) pairs.push({ fg, on, min: TEXT, kind: "text" });
pairs.push({ fg: "on-accent", on: "accent", min: TEXT, kind: "text" });
for (const fg of UI_TOKENS) for (const on of GROUNDS) pairs.push({ fg, on, min: UI, kind: "ui" });
for (const on of GROUNDS) pairs.push({ fg: "line", on, min: null, kind: "decorative" });

const rows = [];
for (const [theme, set] of Object.entries(themes)) {
  for (const p of pairs) {
    const fgHex = resolve(set, p.fg);
    const onHex = resolve(set, p.on);
    const ratio = contrast(fgHex, onHex);
    const pass = p.min === null ? null : ratio >= p.min;
    rows.push({ theme, ...p, fgHex, onHex, ratio, pass });
  }
}

// ── every semantic token present in all three CSS theme blocks ──────────
const cssProblems = [];
{
  const css = readFileSync(join(root, "dist/kon-iro.css"), "utf8");
  const block = (start) => {
    const i = css.indexOf(start);
    if (i < 0) return null;
    let depth = 0;
    for (let j = css.indexOf("{", i); j < css.length; j++) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}" && --depth === 0) return css.slice(i, j);
    }
    return null;
  };
  const blocks = {
    ":root (kon default)": [block(":root {"), themes.kon],
    '[data-theme="washi"]': [block('[data-theme="washi"] {'), themes.washi],
    "prefers-color-scheme: light": [block("@media (prefers-color-scheme: light)"), themes.washi],
  };
  for (const [label, [text, set]] of Object.entries(blocks)) {
    if (!text) { cssProblems.push(`dist/kon-iro.css: block not found: ${label}`); continue; }
    for (const name of Object.keys(set)) {
      if (!new RegExp(`--kon-${name}:`).test(text)) cssProblems.push(`dist/kon-iro.css: ${label} is missing --kon-${name} (run npm run build)`);
    }
  }
}

// ── report ───────────────────────────────────────────────────────────────
const status = (r) => (r.pass === null ? "exempt" : r.pass ? "pass" : "FAIL");
const minLabel = (r) => (r.min === null ? "—" : r.min.toFixed(1));
const pair = (r) => `--kon-${r.fg} on --kon-${r.on}`;
const hexes = (r) => `${r.fgHex} / ${r.onHex}`;

if (process.argv.includes("--markdown")) {
  console.log("| theme | pair | colors | ratio | min | result |");
  console.log("|---|---|---|---:|---:|---|");
  for (const r of rows)
    console.log(`| ${r.theme} | \`${pair(r)}\` | \`${hexes(r)}\` | ${r.ratio.toFixed(2)} | ${minLabel(r)} | ${status(r)} |`);
} else {
  const w = Math.max(...rows.map((r) => pair(r).length));
  console.log(`${"theme".padEnd(6)} ${"pair".padEnd(w)}  ${"colors".padEnd(17)}  ratio    min  result`);
  console.log("-".repeat(6 + w + 17 + 28));
  for (const r of rows)
    console.log(
      `${r.theme.padEnd(6)} ${pair(r).padEnd(w)}  ${hexes(r).padEnd(17)}  ${r.ratio.toFixed(2).padStart(5)}  ${minLabel(r).padStart(5)}  ${status(r)}`,
    );
}

const failures = rows.filter((r) => r.pass === false);
for (const p of cssProblems) console.error(p);
if (failures.length || cssProblems.length) {
  console.error(`\n✗ ${failures.length} contrast failure(s), ${cssProblems.length} CSS problem(s).`);
  process.exit(1);
}
console.error(`\n✓ ${rows.filter((r) => r.pass).length} gated pairs pass (text ≥ ${TEXT}, ui ≥ ${UI}); --kon-line exempt as decorative.`);
