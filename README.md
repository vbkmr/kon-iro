# kon-iro 紺色

[![npm](https://img.shields.io/npm/v/kon-iro?color=11213f&label=npm)](https://www.npmjs.com/package/kon-iro)
[![provenance](https://img.shields.io/badge/provenance-signed-11213f)](https://www.npmjs.com/package/kon-iro#provenance)
[![license: MIT](https://img.shields.io/npm/l/kon-iro?color=11213f)](LICENSE)

**A Japanese-traditional (和色 _wairo_) design theme.** Deep indigo on dark,
warm washi-paper on light — a small, opinionated palette and type system you can
drop into any web or app project.

**One package, two themes, two styles.** Pick a theme, pick a style; all four
combinations work.

| | 紺 `kon` — dark (default) | 和紙 `washi` — light |
|---|---|---|
| **Plain** (default) | indigo ground, quiet hairlines | washi-paper ground, quiet hairlines |
| **[Neubrutal](#neubrutal-style-opt-in)** (opt-in) | calm: thin ink outlines, no hard shadows | bold: thick ink outlines, hard offset shadows, stacked headlines |

- **Theme:** follows the OS preference, or set `data-theme="kon"` / `data-theme="washi"`
  on `<html>` to use just one.
- **Style:** plain needs only `kon-iro/css`. For neubrutal, also import
  `kon-iro/neubrutal.css` and set `data-kon-style="neubrutal"`. There is a
  [shadcn/ui adapter](#with-shadcnui) too.

> 紺色 (_kon-iro_) is the deep indigo at the heart of this theme. The palette is
> drawn from the 和色 — the traditional Japanese colors found in 和紙 (_washi_,
> handmade paper) and 和菓子 (_wagashi_, the seasonal sweets) — each token keeping
> its kanji, romaji, and meaning.

Extracted from the [一日一語 / ichinichi-ichigo](https://github.com/vbkmr/ichinichi-ichigo)
project and generalized into reusable design tokens.

**▶ Live palette: [vbkmr.github.io/kon-iro](https://vbkmr.github.io/kon-iro/)** — browse
every 和色, switch theme and style, and click any swatch to copy its hex.
See it in [neubrutal on washi](https://vbkmr.github.io/kon-iro/?theme=washi&style=neubrutal).

### Plain

| 紺 `kon` — dark (default) | 和紙 `washi` — light |
|:---:|:---:|
| [![kon-iro 紺 dark theme](docs/screenshots/kon-dark.png)](https://vbkmr.github.io/kon-iro/?theme=kon&style=plain) | [![kon-iro 和紙 light theme](docs/screenshots/washi-light.png)](https://vbkmr.github.io/kon-iro/?theme=washi&style=plain) |

### Neubrutal

[![kon-iro neubrutal style: calm on 紺 kon (left), bold on 和紙 washi (right)](docs/screenshots/neubrutal.png)](https://vbkmr.github.io/kon-iro/?theme=washi&style=neubrutal)

---

## Two themes

| | ground | text | accent |
|---|---|---|---|
| **紺 `kon`** (dark, default) | 鉄紺 `#0b1430` | 練色 `#f0e8d6` | 黄土色 `#c39143` |
| **和紙 `washi`** (light) | 生成り `#efe7d3` | 鉄紺 `#0b1430` | 媚茶 `#6a5d21` |

Dark 紺 is the default. Light 和紙 turns on with `data-theme="washi"` on `<html>`,
or automatically from the OS preference.

## The 和色 palette

| 和色 | romaji | hex | role |
|---|---|---|---|
| 鉄紺 | tetsukon | `#0b1430` | page ground |
| 紺 | kon | `#11213f` | surface / card |
| 紺青 | konjō | `#16274d` | raised panel |
| 練色 | neri-iro | `#f0e8d6` | body text (washi cream) |
| 銀鼠 | ginnezu | `#a9adb0` | muted / meta |
| 珊瑚色 | sango-iro | `#f5b1aa` | links / readings |
| 黄土色 | ōdo-iro | `#c39143` | primary accent + focus (dark) |
| 山吹色 | yamabuki-iro | `#f8b500` | bright highlight (not a default token) |
| 浅葱色 | asagi-iro | `#5bb7c0` | headings / info |
| 萌黄 | moegi | `#aacf53` | strong / success |
| 退紅 | taikō | `#f0937a` | warm accent |
| 韓紅 | karakurenai | `#e95464` | danger / error |
| 藍鼠 | ainezu | `#6c848d` | strong line: form controls, UI boundaries (both themes) |

Light-theme accents are deepened cousins of the same hues (媚茶 / 納戸色 / 千歳緑 /
蘇芳 / 茜色 `#b7282e` for danger), all meeting **WCAG AA** on paper so text stays legible.

## Semantic tokens

What apps consume. Each resolves to a different 和色 per theme; contrast is the
WCAG ratio on `--kon-bg` / `--kon-surface` (checked by `npm run check:contrast`).
Why each token exists and how it was chosen: [design tokens: premise and
description](docs/design-tokens.md).

| token | use | 紺 `kon` | 和紙 `washi` | contrast (kon · washi) |
|---|---|---|---|---|
| `--kon-bg` | page ground | 鉄紺 `#0b1430` | 生成り `#efe7d3` | — |
| `--kon-surface` | card / surface | 紺 `#11213f` | 白練 `#f7f1e1` | — |
| `--kon-surface-raised` | raised panel | 紺青 `#16274d` | `#fdfaf1` | — |
| `--kon-line` | decorative hairlines, dividers | 藍墨 `#2b3e68` | 砂色 `#dcd0b4` | 1.7 / 1.5 · 1.2 / 1.4 (decorative, no minimum) |
| `--kon-line-strong` | **form-control borders, UI boundaries** | 藍鼠 `#6c848d` | 藍鼠 `#6c848d` | 4.6 / 4.1 · 3.2 / 3.5 (≥ 3, WCAG 1.4.11) |
| `--kon-text` | body text | 練色 `#f0e8d6` | 鉄紺 `#0b1430` | 14.9 / 13.1 · 14.7 / 16.1 |
| `--kon-text-muted` | meta / muted | 銀鼠 `#a9adb0` | 鈍色 `#5e5d56` | 8.0 / 7.1 · 5.4 / 5.9 |
| `--kon-link` | links / readings | 珊瑚色 `#f5b1aa` | 蘇芳 `#9e3d3f` | 10.2 / 9.0 · 5.3 / 5.8 |
| `--kon-accent` | primary accent | 黄土色 `#c39143` | 媚茶 `#6a5d21` | 6.4 / 5.7 · 5.3 / 5.8 |
| `--kon-on-accent` | **text / icons on an accent fill** | 鉄紺 `#0b1430` | 白練 `#f7f1e1` | 6.4 · 5.8 (on `--kon-accent`) |
| `--kon-info` | headings / informational | 浅葱色 `#5bb7c0` | 納戸色 `#1f6f78` | 7.8 / 6.8 · 4.7 / 5.2 |
| `--kon-success` | strong / success | 萌黄 `#aacf53` | 千歳緑 `#316745` | 10.2 / 9.0 · 5.4 / 5.9 |
| `--kon-warm` | warm literal accent | 退紅 `#f0937a` | 蘇芳 `#9e3d3f` | 7.9 / 7.0 · 5.3 / 5.8 |
| `--kon-danger` | **errors, destructive actions** | 韓紅 `#e95464` | 茜色 `#b7282e` | 5.1 / 4.5 · 5.1 / 5.5 |
| `--kon-focus` | focus ring | 黄土色 `#c39143` | 媚茶 `#6a5d21` | 6.4 / 5.7 · 5.3 / 5.8 |

- Use `--kon-line` for dividers only; inputs, checkboxes, switches and other
  controls whose edge must be seen take `--kon-line-strong`.
- `--kon-danger` on 紺 clears 4.5 on `--kon-bg` and `--kon-surface` but is 4.1 on
  `--kon-surface-raised`: for small danger text on raised panels (menus,
  popovers), pair it with an icon or use a bolder/larger size.

## Type

- **明朝 — Shippori Mincho** (serif): display + Japanese
- **ゴシック — Zen Kaku Gothic New** (sans): UI text
- **JetBrains Mono**: labels, meta, readings

Fonts are referenced, not bundled: `--kon-font-*` name the families, and your
app loads them (see [Fonts](#fonts) below). Shippori Mincho & Zen Kaku Gothic New
are [OFL](https://fonts.google.com/); JetBrains Mono is OFL too.

---

## Install

```sh
npm install kon-iro
```

…or use the CSS directly with no build step.

### 1. Plain CSS (works anywhere)

```html
<link rel="stylesheet" href="node_modules/kon-iro/dist/kon-iro.css" />
<!-- or vendor dist/kon-iro.css straight into a static site -->
```

```css
body {
  background: var(--kon-bg);
  color: var(--kon-text);
  font-family: var(--kon-font-jp);
}
a { color: var(--kon-link); }
.accent { color: var(--kon-accent); }
```

Switch themes:

```html
<html data-theme="washi"> ... </html>   <!-- light -->
<html data-theme="kon">   ... </html>   <!-- dark (default) -->
<!-- omit data-theme to follow the OS preference -->
```

### 2. Tailwind preset

```js
// tailwind.config.js
module.exports = { presets: [require("kon-iro/tailwind")] };
```

```html
<div class="bg-kon-surface text-kon-text font-jp rounded-kon">
  <span class="text-kon-accent">黄土</span>
</div>
```

Import `kon-iro/css` once so the variables (and theme switching) exist.

### 3. JS / TS tokens

```ts
import { color, palette } from "kon-iro";
color.kon.accent;        // "#c39143"
color.washi.danger;      // "#b7282e"
palette.kon.kanji;       // "紺"
```

Plain ESM (`dist/kon-iro.js`) with literal types (`dist/kon-iro.d.ts`), so it
works in Node and any bundler without a TypeScript loader. The raw DTCG files are
importable too: `import palette from "kon-iro/tokens/palette.json" with { type: "json" }`.

---

## Neubrutal style (opt-in)

An optional second look: ink outlines, hard unblurred offset shadows, sticker
fills and stacked (echo) headlines. It is bold on 和紙 washi and stays calm on
紺 kon, where hard shadows would turn every card into a bright frame. Plain
kon-iro is unchanged unless you load it. ([Screenshot](#neubrutal) above.)

```js
import "kon-iro/css";
import "kon-iro/neubrutal.css"; // after kon-iro/css
```

```html
<html data-kon-style="neubrutal">   <!-- or on any container -->
  <div class="kon-nb-card">
    <h1 class="kon-nb-heading" data-kon-echo="紺色">紺色</h1>
    <input class="kon-nb-input" />
    <button class="kon-nb-button kon-nb-button-primary">Save</button>
    <button class="kon-nb-button">Cancel</button>
    <span class="kon-nb-badge">monthly</span>
  </div>
</html>
```

It follows the same theme switching as `kon-iro/css` (`data-theme`, or the OS
when none is set), so there is nothing extra to toggle.

| `--kon-nb-*` | 紺 kon | 和紙 washi |
|---|---|---|
| `ink` (outline + shadow) | 藍鼠 `#6c848d` (4.6 / 4.1) | 鉄紺 `#0b1430` (14.7 / 16.1) |
| `line` (outline width) | `1px` | `2px` |
| `offset` / `offset-sm` (hard shadow) | `0` / `0` (none) | `5px` / `3px` |
| `lift` / `press` (button hover / press) | `0` / `1px` | `1px` / `3px` |
| `fill` / `on-fill` (primary button) | 黄土 / 鉄紺 (6.4) | 黄土 / 鉄紺 (6.4) |
| `echo-face`, `echo-stroke`, `echo-depth` | 黄土, `0`, `0` (plain text) | 白練, `2px`, `0.06em` |
| `font-heading` | Shippori Mincho | Zen Kaku Gothic New |

Derived for you: `--kon-nb-shadow`, `--kon-nb-shadow-sm`, `--kon-nb-shadow-hover`
and `--kon-nb-focus` (a double ring: ground gap, then `--kon-focus`). Ratios are
ink on bg / surface, and on-fill on fill; `npm run check:contrast` gates them.
The premise behind each value is in
[design tokens: the neubrutal tier](docs/design-tokens.md#the-neubrutal-tier-030).

### With shadcn/ui

`kon-iro/neubrutal-shadcn.css` applies the same look to stock shadcn/ui
components through their `data-slot` and `data-variant` attributes, so you
don't edit the component files:

![Stock shadcn/ui components: washi without the adapter, washi with it, and kon with it](docs/screenshots/neubrutal-shadcn.png)

```css
/* your global CSS, after Tailwind and your shadcn → kon-iro variable mapping */
@import "kon-iro/css";
@import "kon-iro/neubrutal.css";
@import "kon-iro/neubrutal-shadcn.css";
```

```html
<html data-kon-style="neubrutal">
```

- Put the attribute on `<html>`: menus, dialogs and toasts render in portals
  outside your app's container.
- Import it **unlayered** (not inside `@layer`). Unlayered rules beat Tailwind's
  utilities layer, which is how it replaces shadcn's `ring-*` and `shadow-*`.
- Covered: card, dialog, alert dialog, sheet, button (default, outline,
  secondary and destructive get the outline and shadow; ghost and link stay
  flat), input, textarea, select trigger, dropdown / context / menubar menus,
  popover, select content, hover card, badge, avatar and Sonner toasts.
- Primary buttons use `--kon-nb-fill`. Map `--primary` to it too if you want
  `text-primary` and other primary utilities to match.

### Classes

`.kon-nb-card`, `.kon-nb-button` (+ `.kon-nb-button-primary`),
`.kon-nb-input`, `.kon-nb-badge`, `.kon-nb-heading`, and `[data-kon-echo]` for
stacked type. They're wrapped in `:where()`, so one class of your own overrides
them. Use the style on cards, buttons, headings and empty states; keep long
lists and tables plain inside cards. Echo type is for hero text only.

## Fonts

kon-iro names three families but ships no font files, so you choose how to load
them. Self-hosting is recommended: no third-party request, and you control the
weight of the download.

### Latin: Fontsource

```sh
npm install @fontsource/shippori-mincho @fontsource/zen-kaku-gothic-new @fontsource/jetbrains-mono
```

```css
@import "kon-iro/css";

/* Latin subsets only, the weights you actually use (~20–30 KiB each). */
@import "@fontsource/zen-kaku-gothic-new/latin-400.css";
@import "@fontsource/zen-kaku-gothic-new/latin-700.css";
@import "@fontsource/shippori-mincho/latin-600.css";
@import "@fontsource/jetbrains-mono/latin-400.css";
```

Import the per-subset files (`latin-400.css`) rather than the package root: the
root CSS pulls in every subset, and for the Japanese fonts that means about a
hundred `@font-face` rules per weight in render-blocking CSS.

### Japanese: subset to the characters you use

The full Japanese fonts are 1–1.4 MB per weight. If your UI's Japanese text is
fixed (brand name, labels, theme names like 紺 / 和紙), subset the fonts to just
those characters at build time, e.g. with [`subset-font`](https://www.npmjs.com/package/subset-font):

```js
// scripts/subset-fonts.mjs — run before dev/build; commit the output
import { readFile, writeFile } from "node:fs/promises";
import subsetFont from "subset-font";

// Collect the Japanese characters from your source files (kana, kanji, full-width).
const JP = /[\u3000-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/gu;
const source = await readFile("src/App.tsx", "utf8"); // walk your src/ tree here
const text = [...new Set(source.match(JP))].join("");

const full = await readFile(
  "node_modules/@fontsource/shippori-mincho/files/shippori-mincho-japanese-600-normal.woff2",
);
await writeFile("src/fonts/shippori-mincho-jp-600.woff2", await subsetFont(full, text, { targetFormat: "woff2" }));
```

```css
@font-face {
  font-family: "Shippori Mincho";
  font-weight: 600;
  font-display: swap;
  src: url("./fonts/shippori-mincho-jp-600.woff2") format("woff2");
  unicode-range: U+7D3A, U+8272; /* only the characters in the subset, e.g. 紺 色 */
}
```

A handful of characters comes to 2–3 KiB per font. Japanese text that isn't in the
subset (user content, for example) falls back glyph by glyph to the next font in
the kon-iro stack (`serif` / `system-ui`), which covers Japanese on every major
OS. If your Japanese text is dynamic, use Fontsource's `japanese-*` CSS instead:
it is split into `unicode-range` chunks, so browsers only fetch what they render.

### Or: Google Fonts

Quickest for prototypes (this is what the live palette page uses):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Shippori+Mincho:wght@500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500&display=swap" />
```

---

## How it's built

```
tokens/        ← source of truth (W3C DTCG JSON)
  palette.json     · 和色 raw colors + kanji/romaji metadata
  semantic.dark    · 紺  theme: bg / surface / text / accent … → palette
  semantic.light   · 和紙 theme
  base.json        · type, space, radius, motion
  neubrutal.json   · opt-in neubrutal style, per theme
styles/
  neubrutal.css    · hand-written neubrutal component classes
  neubrutal-shadcn.css · the shadcn/ui adapter (copied to dist/)
scripts/
  build.mjs          ← dependency-free generator (tokens → dist)
  check-contrast.mjs ← WCAG guard for the key semantic pairs (npm run check:contrast)
dist/          ← GENERATED, what npm publishes (do not hand-edit)
  kon-iro.css      · CSS variables, both themes, zero-build
  kon-iro.js       · token object, plain ESM
  kon-iro.d.ts     · its literal types
  neubrutal.css    · --kon-nb-* variables per theme + styles/neubrutal.css
  neubrutal-shadcn.css · shadcn/ui adapter for the neubrutal style
  tailwind-preset  · utility mapping → the CSS vars (hand-maintained)
docs/index.html ← live palette showcase (published to GitHub Pages)
```

The showcase reads its hex values from `dist/kon-iro.css` at runtime, so the
[live site](https://vbkmr.github.io/kon-iro/) always mirrors the published colors.
A GitHub Actions workflow (`.github/workflows/pages.yml`) assembles `docs/index.html`
together with `dist/` and deploys it on every push to `main`.

Two tiers on purpose: the **palette tier** carries the cultural identity (and can
be re-tuned), the **semantic tier** (`--kon-bg`, `--kon-accent`, …) is what apps
consume — so the look can evolve without breaking anything downstream.

`tokens/` is the single source of truth. `npm run build` runs
`scripts/build.mjs` (Node built-ins only — no dependencies) to regenerate
`dist/kon-iro.css`, `dist/kon-iro.js`, `dist/kon-iro.d.ts` and `dist/neubrutal.css`. CI
(`.github/workflows/ci.yml`) fails if `dist/` is stale or if
`npm run check:contrast` finds a pair below WCAG AA (text 4.5, UI boundaries 3.0). The DTCG token files stay portable, so
they can also feed Style Dictionary or native targets (SwiftUI / Compose /
React Native) later.

## Roadmap

- [x] Publish `0.1.0` to npm
- [x] Generate `dist/` from `tokens/` (dependency-free `scripts/build.mjs`)
- [x] WCAG AA contrast audit for every text/accent-on-ground pairing (`npm run check:contrast`)
- [x] Danger, on-accent and line-strong tokens; calmer 黄土 accent on kon; JS / TS entry point
- [x] Opt-in neubrutal style (`kon-iro/neubrutal.css`) and its shadcn/ui adapter
- [x] Publish `0.3.0` to npm
- [ ] Tailwind v4 export (`@theme` CSS) alongside the v3 preset
- [ ] Native token outputs (SwiftUI, Compose, React Native)
- [ ] Optional headless components

## License

[MIT](LICENSE). The 和色 names and hex values are traditional and free to use.
