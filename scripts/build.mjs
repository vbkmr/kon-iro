/**
 * kon-iro build — generate dist/ from the token source of truth in /tokens.
 *
 * Dependency-free (Node built-ins only): for a palette this size, a focused
 * generator is simpler and more auditable than a full token pipeline, and the
 * W3C DTCG token files stay portable to Style Dictionary / native targets later.
 *
 * Outputs:
 *   dist/kon-iro.css  — CSS custom properties, dark 紺 (default) + light 和紙.
 *                       The light semantic block is written twice (explicit
 *                       [data-theme="washi"] and the OS-preference media query)
 *                       from the same token set, so the two can never diverge.
 *   dist/kon-iro.js   — token object as plain ESM (no TypeScript loader needed)
 *   dist/kon-iro.d.ts — matching literal types for the token object
 *   dist/neubrutal.css — the opt-in neubrutal style: --kon-nb-* variables per
 *                       theme (same three blocks as above, scoped to
 *                       [data-kon-style="neubrutal"]) followed by the
 *                       hand-written component classes in styles/neubrutal.css
 *   dist/neubrutal-shadcn.css — styles/neubrutal-shadcn.css with a header: the
 *                       neubrutal look for stock shadcn/ui components
 *
 * Run: `npm run build`.  Do not hand-edit the generated files; edit /tokens.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));

const palette = read("tokens/palette.json").color.palette;
const dark = read("tokens/semantic.dark.json").color;
const light = read("tokens/semantic.light.json").color;
const base = read("tokens/base.json");
const neubrutal = read("tokens/neubrutal.json").neubrutal;

// ── helpers ────────────────────────────────────────────────────────────
const ALIAS = /^\{color\.palette\.([\w-]+)\}$/;
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const pad = (s, n) => (s + ":").padEnd(n);

/** semantic $value → CSS expression: palette alias becomes var(), literal stays. */
const cssVal = (v) => {
  const m = ALIAS.exec(v);
  return m ? `var(--kon-wa-${m[1]})` : v;
};
/** semantic $value → resolved hex (for the TS object). */
const hexVal = (v) => {
  const m = ALIAS.exec(v);
  if (!m) return v;
  if (!palette[m[1]]) throw new Error(`unresolved alias: ${v}`);
  return palette[m[1]].$value;
};
const fontFamily = (arr) => arr.map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(", ");
const cubic = (arr) => `cubic-bezier(${arr.join(", ")})`;

// ── base (non-color) vars, in a fixed, ergonomic naming layout ──────────
const baseVars = () => {
  const f = base.font, s = base.size.fluid, sp = base.space, r = base.radius, mo = base.motion;
  const out = { type: [], box: [], motion: [] };
  out.type.push(["--kon-font-jp", fontFamily(f.family.jp.$value)]);
  out.type.push(["--kon-font-sans", fontFamily(f.family.sans.$value)]);
  out.type.push(["--kon-font-mono", fontFamily(f.family.mono.$value)]);
  for (const k of ["regular", "medium", "semibold", "bold"]) out.type.push([`--kon-weight-${k}`, String(f.weight[k].$value)]);
  for (const k of ["display", "h2", "body", "label", "meta"]) out.type.push([`--kon-size-${k}`, s[k].$value]);
  for (const k of Object.keys(sp)) out.box.push([`--kon-space-${k}`, sp[k].$value]);
  for (const k of ["sm", "md", "lg"]) out.box.push([`--kon-radius-${k}`, r[k].$value]);
  out.box.push(["--kon-measure-reading", base.measure.reading.$value]);
  out.motion.push(["--kon-motion-rise", mo.rise.$value]);
  out.motion.push(["--kon-motion-fade", mo.fade.$value]);
  out.motion.push(["--kon-motion-ease", cubic(mo.ease.$value)]);
  return out;
};

// ── CSS ─────────────────────────────────────────────────────────────────
const line = (k, v, ind = "  ") => `${ind}${pad(k, 22)} ${v};`;
const semanticBlock = (set, ind) =>
  Object.entries(set)
    .map(([k, t]) => line(`--kon-${k}`, cssVal(t.$value), ind))
    .join("\n");

const buildCss = () => {
  const b = baseVars();
  const paletteLines = Object.entries(palette)
    .map(([k, t]) => {
      const x = t.$extensions?.["kon-iro"] ?? {};
      return `${line(`--kon-wa-${k}`, t.$value)} /* ${x.kanji ?? ""} ${x.romaji ?? ""} */`;
    })
    .join("\n");
  const grp = (rows, ind = "  ") => rows.map(([k, v]) => line(k, v, ind)).join("\n");

  return `/*!
 * kon-iro 紺色 — a Japanese-traditional (和色) design theme.
 * Dark 紺 (indigo) by default; light 和紙 (washi) via [data-theme="washi"]
 * or the OS preference. Pure CSS custom properties — no build, no framework.
 *
 * GENERATED from /tokens by scripts/build.mjs — do not edit by hand.
 * https://github.com/vbkmr/kon-iro  ·  MIT
 */

:root {
  /* ── 和色 palette (raw escape-hatch values) ───────────────── */
${paletteLines}

  /* ── type ─────────────────────────────────────────────────── */
${grp(b.type)}

  /* ── space / radius / measure ─────────────────────────────── */
${grp(b.box)}

  /* ── motion ───────────────────────────────────────────────── */
${grp(b.motion)}

  /* ── semantic tokens · DARK 紺 (default) ──────────────────── */
${semanticBlock(dark, "  ")}
  color-scheme: dark;
}

/* ── semantic tokens · LIGHT 和紙 (washi) ───────────────────── */
[data-theme="washi"] {
${semanticBlock(light, "  ")}
  color-scheme: light;
}

/* follow the OS when no explicit theme is set */
@media (prefers-color-scheme: light) {
  :root:not([data-theme="kon"]):not([data-theme="washi"]) {
${semanticBlock(light, "    ")}
    color-scheme: light;
  }
}
`;
};

// ── neubrutal.css ───────────────────────────────────────────────────────
// Per-theme --kon-nb-* values, written into the same three theme blocks as
// kon-iro.css (default kon, explicit washi, OS-preference washi) but scoped to
// [data-kon-style="neubrutal"] on the root or a container, and to a
// [data-theme="washi"] container inside a neubrutal root.
const FONT_ALIAS = /^\{font\.family\.(jp|sans|mono)\}$/;
const nbVal = (v) => {
  const f = FONT_ALIAS.exec(v);
  return f ? `var(--kon-font-${f[1]})` : cssVal(v);
};
const nbBlock = (set, ind) =>
  Object.entries(set)
    .map(([k, t]) => line(`--kon-nb-${k}`, nbVal(t.$value), ind))
    .join("\n");
const NB = '[data-kon-style="neubrutal"]';
// Derived values go in every block: a var() resolves where it is declared, so a
// washi container must re-derive its shadows from its own ink.
const nbDerived = (ind) =>
  [
    ["--kon-nb-shadow", "var(--kon-nb-offset) var(--kon-nb-offset) 0 var(--kon-nb-ink)"],
    ["--kon-nb-shadow-sm", "var(--kon-nb-offset-sm) var(--kon-nb-offset-sm) 0 var(--kon-nb-ink)"],
    ["--kon-nb-shadow-hover", "calc(var(--kon-nb-offset-sm) + var(--kon-nb-lift)) calc(var(--kon-nb-offset-sm) + var(--kon-nb-lift)) 0 var(--kon-nb-ink)"],
    ["--kon-nb-focus", "0 0 0 3px var(--kon-bg), 0 0 0 6px var(--kon-focus)"],
  ]
    .map(([k, v]) => line(k, v, ind))
    .join("\n");
const OS_LIGHT = ':root:not([data-theme="kon"]):not([data-theme="washi"])';

const buildNeubrutalCss = () => {
  for (const name of Object.keys(neubrutal.kon))
    if (!neubrutal.washi[name]) throw new Error(`neubrutal: washi is missing ${name}`);
  const rules = readFileSync(join(root, "styles/neubrutal.css"), "utf8");
  return `/*!
 * kon-iro 紺色 — neubrutal style (opt-in).
 * Load after kon-iro/css and set data-kon-style="neubrutal" on <html> (or on a
 * container). Bold on 和紙 washi, calm on 紺 kon; follows the same theme
 * switching as kon-iro.css.
 *
 * GENERATED from /tokens/neubrutal.json + /styles/neubrutal.css by
 * scripts/build.mjs — do not edit by hand.
 * https://github.com/vbkmr/kon-iro  ·  MIT
 */

/* ── neubrutal tokens · DARK 紺 (default) ─────────────────────── */
${NB} {
${nbBlock(neubrutal.kon, "  ")}
${nbDerived("  ")}
}

/* ── neubrutal tokens · LIGHT 和紙 (washi) ─────────────────────── */
[data-theme="washi"]${NB},
[data-theme="washi"] ${NB},
${NB} [data-theme="washi"] {
${nbBlock(neubrutal.washi, "  ")}
${nbDerived("  ")}
}

/* follow the OS when no explicit theme is set */
@media (prefers-color-scheme: light) {
  ${OS_LIGHT}${NB},
  ${OS_LIGHT} ${NB} {
${nbBlock(neubrutal.washi, "    ")}
${nbDerived("    ")}
  }
}

${rules}`;
};

const buildShadcnCss = () => `/*!
 * kon-iro 紺色 — neubrutal style · shadcn/ui adapter (opt-in).
 * Load after kon-iro/css and kon-iro/neubrutal.css, unlayered, and set
 * data-kon-style="neubrutal" on <html>.
 *
 * Copied from /styles/neubrutal-shadcn.css by scripts/build.mjs — do not edit by hand.
 * https://github.com/vbkmr/kon-iro  ·  MIT
 */

${readFileSync(join(root, "styles/neubrutal-shadcn.css"), "utf8")}`;

// ── JS + .d.ts ──────────────────────────────────────────────────────────
// The token object ships as plain ESM JavaScript plus a matching declaration
// file, so it works in Node and any bundler without a TypeScript-aware loader.
// Both files are emitted from the same data, so their values can't drift.
const IDENT = /^[A-Za-z_$][\w$]*$/;
const key = (k) => (IDENT.test(k) ? k : JSON.stringify(k));

/** Plain data for the token object (camelCase keys, resolved hex values). */
const tokenData = () => {
  const f = base.font, r = base.radius, mo = base.motion;
  const semantic = (set) =>
    Object.fromEntries(Object.entries(set).map(([k, t]) => [camel(k), hexVal(t.$value)]));
  return {
    palette: Object.fromEntries(
      Object.entries(palette).map(([k, t]) => {
        const x = t.$extensions?.["kon-iro"] ?? {};
        return [camel(k), { hex: t.$value, kanji: x.kanji ?? "", romaji: x.romaji ?? "" }];
      }),
    ),
    color: { kon: semantic(dark), washi: semantic(light) },
    font: {
      jp: fontFamily(f.family.jp.$value),
      sans: fontFamily(f.family.sans.$value),
      mono: fontFamily(f.family.mono.$value),
    },
    radius: { sm: r.sm.$value, md: r.md.$value, lg: r.lg.$value },
    motion: { rise: mo.rise.$value, fade: mo.fade.$value, ease: cubic(mo.ease.$value) },
  };
};

/**
 * Serialize a token value as a JS literal (mode "js") or as a readonly literal
 * type (mode "dts"). Objects nest one entry per line; `flat` objects (palette
 * entries, radius) stay on one line, as in the hand-written original.
 */
const serialize = (v, mode, ind = "", flat = (o) => false) => {
  if (typeof v !== "object") return JSON.stringify(v);
  const ro = mode === "dts" ? "readonly " : "";
  const sep = mode === "dts" ? ";" : ",";
  const entries = Object.entries(v);
  if (flat(v)) {
    const inner = entries.map(([k, x]) => `${ro}${key(k)}: ${serialize(x, mode)}`).join(`${sep} `);
    return `{ ${inner}${mode === "dts" ? ";" : ""} }`;
  }
  const next = ind + "  ";
  const rows = entries.map(([k, x]) => `${next}${ro}${key(k)}: ${serialize(x, mode, next, flat)}${sep}`);
  return `{\n${rows.join("\n")}\n${ind}}`;
};
const isLeafRecord = (o) => Object.values(o).every((x) => typeof x !== "object") && "hex" in o;

const DOCS = {
  palette: "Raw 和色 palette — name → { hex, kanji, romaji }.",
  color: "Semantic color tokens per theme.",
  font: "Font stacks (names only — fonts are not bundled; see README → Fonts).",
  radius: "Corner radii.",
  motion: "Durations and easing.",
};

const HEADER = `/**
 * kon-iro 紺色 — design tokens as a typed object.
 * GENERATED from /tokens by scripts/build.mjs — do not edit by hand.
 * Use for JS-in-CSS, React Native, charts, or anywhere CSS vars don't reach.
 */
`;

const buildJs = () => {
  const data = tokenData();
  const flat = (o) => isLeafRecord(o) || o === data.radius;
  const decls = Object.entries(data)
    .map(([name, v]) => `/** ${DOCS[name]} */\nexport const ${name} = ${serialize(v, "js", "", flat)};`)
    .join("\n\n");
  return `${HEADER}
${decls}

export default { palette, color, font, radius, motion };
`;
};

const buildDts = () => {
  const data = tokenData();
  const flat = (o) => isLeafRecord(o) || o === data.radius;
  const decls = Object.entries(data)
    .map(([name, v]) => `/** ${DOCS[name]} */\nexport declare const ${name}: ${serialize(v, "dts", "", flat)};`)
    .join("\n\n");
  return `${HEADER}
${decls}

export type ThemeName = keyof typeof color;

declare const _default: {
  palette: typeof palette;
  color: typeof color;
  font: typeof font;
  radius: typeof radius;
  motion: typeof motion;
};
export default _default;
`;
};

// ── write ───────────────────────────────────────────────────────────────
writeFileSync(join(root, "dist/kon-iro.css"), buildCss());
writeFileSync(join(root, "dist/kon-iro.js"), buildJs());
writeFileSync(join(root, "dist/kon-iro.d.ts"), buildDts());
writeFileSync(join(root, "dist/neubrutal.css"), buildNeubrutalCss());
writeFileSync(join(root, "dist/neubrutal-shadcn.css"), buildShadcnCss());
console.log("built dist/kon-iro.css, kon-iro.js, kon-iro.d.ts, neubrutal.css and neubrutal-shadcn.css");
