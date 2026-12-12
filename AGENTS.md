# AGENTS.md

Notes for coding agents working on kon-iro itself. For what the package is and
how to use it, read [README.md](README.md); for why each token has its value,
read [docs/design-tokens.md](docs/design-tokens.md).

## Layout

- `tokens/*.json` (DTCG) is the source of truth: `palette`, `base`,
  `semantic.dark` (紺 kon), `semantic.light` (和紙 washi), `neubrutal`.
- `styles/` holds hand-written CSS (`neubrutal-shadcn.css`).
- `dist/` is generated. Never edit it by hand; run `npm run build` and commit
  the result together with the token change.

## Before you commit

```bash
npm run build
npm run check:contrast
```

Both must pass (CI runs them). Add any new text or UI colour pairing to
`scripts/check-contrast.mjs`: text ≥ 4.5, control borders and focus ≥ 3.0.

## Rules

- Use real traditional colours (和色) with kanji and romaji, not tuned hex values.
- Changes are additive: never rename or remove a token or CSS variable.
- Apps consume semantic tokens (`--kon-*`), not palette tokens.
- Give a role the same hue family in both themes.
- The neubrutal tier stays opt-in: plain `kon-iro/css` must not change when it
  is not loaded.
- When you add or change a token, update the README tables and
  `docs/design-tokens.md`.
- This repo is public: no app-specific names, personal emails or local paths
  in code, docs or screenshots.
