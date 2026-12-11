/**
 * kon-iro 紺色 — design tokens as a typed object.
 * GENERATED from /tokens by scripts/build.mjs — do not edit by hand.
 * Use for JS-in-CSS, React Native, charts, or anywhere CSS vars don't reach.
 */

/** Raw 和色 palette — name → { hex, kanji, romaji }. */
export declare const palette: {
  readonly konDeep: { readonly hex: "#0b1430"; readonly kanji: "鉄紺"; readonly romaji: "tetsukon"; };
  readonly kon: { readonly hex: "#11213f"; readonly kanji: "紺"; readonly romaji: "kon"; };
  readonly konPanel: { readonly hex: "#16274d"; readonly kanji: "紺青"; readonly romaji: "konjō"; };
  readonly konLine: { readonly hex: "#2b3e68"; readonly kanji: "藍墨"; readonly romaji: "aizumi"; };
  readonly neri: { readonly hex: "#f0e8d6"; readonly kanji: "練色"; readonly romaji: "neri-iro"; };
  readonly ginnezu: { readonly hex: "#a9adb0"; readonly kanji: "銀鼠"; readonly romaji: "ginnezu"; };
  readonly sango: { readonly hex: "#f5b1aa"; readonly kanji: "珊瑚色"; readonly romaji: "sango-iro"; };
  readonly yamabuki: { readonly hex: "#f8b500"; readonly kanji: "山吹色"; readonly romaji: "yamabuki-iro"; };
  readonly odo: { readonly hex: "#c39143"; readonly kanji: "黄土色"; readonly romaji: "ōdo-iro"; };
  readonly asagi: { readonly hex: "#5bb7c0"; readonly kanji: "浅葱色"; readonly romaji: "asagi-iro"; };
  readonly moegi: { readonly hex: "#aacf53"; readonly kanji: "萌黄"; readonly romaji: "moegi"; };
  readonly hitan: { readonly hex: "#f0937a"; readonly kanji: "退紅"; readonly romaji: "taikō"; };
  readonly karakurenai: { readonly hex: "#e95464"; readonly kanji: "韓紅"; readonly romaji: "karakurenai"; };
  readonly ainezu: { readonly hex: "#6c848d"; readonly kanji: "藍鼠"; readonly romaji: "ainezu"; };
  readonly washi: { readonly hex: "#efe7d3"; readonly kanji: "生成り"; readonly romaji: "kinari"; };
  readonly washiRaised: { readonly hex: "#f7f1e1"; readonly kanji: "白練"; readonly romaji: "shironeri"; };
  readonly washiLine: { readonly hex: "#dcd0b4"; readonly kanji: "砂色"; readonly romaji: "suna-iro"; };
  readonly kobicha: { readonly hex: "#6a5d21"; readonly kanji: "媚茶"; readonly romaji: "kobicha"; };
  readonly nando: { readonly hex: "#1f6f78"; readonly kanji: "納戸色"; readonly romaji: "nando-iro"; };
  readonly chitose: { readonly hex: "#316745"; readonly kanji: "千歳緑"; readonly romaji: "chitose-midori"; };
  readonly suo: { readonly hex: "#9e3d3f"; readonly kanji: "蘇芳"; readonly romaji: "suō"; };
  readonly akane: { readonly hex: "#b7282e"; readonly kanji: "茜色"; readonly romaji: "akane-iro"; };
  readonly nibi: { readonly hex: "#5e5d56"; readonly kanji: "鈍色"; readonly romaji: "nibi-iro"; };
};

/** Semantic color tokens per theme. */
export declare const color: {
  readonly kon: {
    readonly bg: "#0b1430";
    readonly surface: "#11213f";
    readonly surfaceRaised: "#16274d";
    readonly line: "#2b3e68";
    readonly lineStrong: "#6c848d";
    readonly text: "#f0e8d6";
    readonly textMuted: "#a9adb0";
    readonly link: "#f5b1aa";
    readonly accent: "#c39143";
    readonly onAccent: "#0b1430";
    readonly info: "#5bb7c0";
    readonly success: "#aacf53";
    readonly warm: "#f0937a";
    readonly danger: "#e95464";
    readonly focus: "#c39143";
  };
  readonly washi: {
    readonly bg: "#efe7d3";
    readonly surface: "#f7f1e1";
    readonly surfaceRaised: "#fdfaf1";
    readonly line: "#dcd0b4";
    readonly lineStrong: "#6c848d";
    readonly text: "#0b1430";
    readonly textMuted: "#5e5d56";
    readonly link: "#9e3d3f";
    readonly accent: "#6a5d21";
    readonly onAccent: "#f7f1e1";
    readonly info: "#1f6f78";
    readonly success: "#316745";
    readonly warm: "#9e3d3f";
    readonly danger: "#b7282e";
    readonly focus: "#6a5d21";
  };
};

/** Font stacks (names only — fonts are not bundled; see README → Fonts). */
export declare const font: {
  readonly jp: "\"Shippori Mincho\", serif";
  readonly sans: "\"Zen Kaku Gothic New\", system-ui, sans-serif";
  readonly mono: "\"JetBrains Mono\", ui-monospace, monospace";
};

/** Corner radii. */
export declare const radius: { readonly sm: "10px"; readonly md: "14px"; readonly lg: "26px"; };

/** Durations and easing. */
export declare const motion: {
  readonly rise: "550ms";
  readonly fade: "400ms";
  readonly ease: "cubic-bezier(0.25, 0.1, 0.25, 1)";
};

export type ThemeName = keyof typeof color;

declare const _default: {
  palette: typeof palette;
  color: typeof color;
  font: typeof font;
  radius: typeof radius;
  motion: typeof motion;
};
export default _default;
