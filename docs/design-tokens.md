# kon-iro design tokens: premise and description

What each token is for, and why it is the way it is. The README has the
quick reference (names, values, contrast); this page has the reasoning behind
them, so the next change can follow the same rules.

## The premise

kon-iro is a quiet theme: deep indigo or warm paper as the ground, cream or
ink as the text, and a few traditional Japanese colors (和色, _wairo_) for
meaning. Six rules shape every token.

1. **Two tiers.** The **palette tier** (`--kon-wa-*`) is the cultural layer:
   named 和色, each kept with its kanji and romaji. The **semantic tier**
   (`--kon-bg`, `--kon-accent`, …) names a *role*. Apps use the semantic tier, so
   a hue can be re-tuned without breaking anyone.
2. **A role, not a color.** A token says what something does (`danger`,
   `line-strong`), never what it looks like (`red`, `grey-2`). Its value can
   differ per theme; its job can't.
3. **One hue family per role, in both themes.** The light theme doesn't
   invent new colors. It uses a deeper cousin of the dark theme's hue (萌黄 →
   千歳緑, 浅葱 → 納戸色, 韓紅 → 茜色), so a role feels the same on indigo and on
   paper.
4. **Real 和色 only.** Nearly every value is a named traditional color. When
   one doesn't meet contrast, we look for another traditional color rather
   than nudging a hex until it passes.
5. **Contrast is a gate, not a goal.** Text-like tokens must reach WCAG AA 4.5
   on the ground and surface; control borders and focus rings 3.0.
   `npm run check:contrast` fails CI below that. Hairlines (`--kon-line`) are
   the one deliberate exception: they're decoration.
6. **Indigo leads, the accent speaks once.** The ground and text carry the
   look. The accent marks the one thing to do next, and the other 和色
   (links, info, success, warm) need room to be seen. No token should
   outshout the rest.

Changes are **additive**: a new token never renames or removes an old one, so
upgrading kon-iro doesn't break an app.

## New and changed in 0.2.0

### `--kon-danger`: errors and destructive actions

| | 紺 kon | 和紙 washi |
|---|---|---|
| value | 韓紅 karakurenai `#e95464` | 茜色 akane-iro `#b7282e` |
| on bg / surface | 5.11 / 4.51 | 5.08 / 5.55 |

**Premise.** Before this token, apps borrowed `--kon-warm` or the raw
`--kon-wa-suo` for errors. That failed twice: 蘇芳 is only 2.76:1 on indigo, too
dim to read, and a *warm* accent doesn't say *something went wrong*. Danger
needs its own role (rule 2).

**Why these colors.** On indigo the red has to be light enough to read yet
still unmistakably red. Of the traditional crimsons compared, 韓紅 is the
lightest that does both. Lighter traditional reds turn salmon or pink and look like 退紅, the warm
accent. On paper, 蘇芳 already serves as link and warm, so danger takes 茜色, a
brighter madder red, and stays distinct (rule 3: both are crimson-family).

**Use it for** error messages, invalid-field borders, destructive buttons and
confirmations. **Not for** "you owe" amounts, prices or anything merely
negative; that's `--kon-warm`.

**Known limit.** On kon, 韓紅 is 4.13 on `--kon-surface-raised` (menus,
popovers). For small danger text there, add an icon or a bolder size.

### `--kon-on-accent`: text and icons on an accent fill

| | 紺 kon | 和紙 washi |
|---|---|---|
| value | 鉄紺 tetsukon `#0b1430` | 白練 shironeri `#f7f1e1` |
| on `--kon-accent` | 6.44 | 5.82 |

**Premise.** Apps were putting `--kon-bg` on accent fills, which passed by
coincidence: the ground happened to contrast with the accent. If either color
moved, button labels could silently drop below AA. An explicit token makes the
pairing a promise that the contrast guard checks (rule 5).

**Why these colors.** On kon the accent is a light ochre, so the label is the
darkest ink. On washi the accent is the dark 媚茶, so the label is the lightest
paper; 白練 beats the old pairing (5.32 → 5.82).

**Use it for** text and icons on anything filled with `--kon-accent`: primary
buttons, selected chips, badges.

### `--kon-line-strong`: control borders and UI boundaries

| | 紺 kon | 和紙 washi |
|---|---|---|
| value | 藍鼠 ainezu `#6c848d` | 藍鼠 ainezu `#6c848d` |
| on bg / surface | 4.60 / 4.05 | 3.20 / 3.50 |

**Premise.** WCAG 1.4.11 asks for 3:1 on the edges of things you interact
with: an input you can't see the edge of is hard to find. `--kon-line` is
1.2–1.7, which is right for a quiet divider and wrong for an input. Rather than
make every hairline heavier, the role is split: `line` stays decorative,
`line-strong` is for boundaries that carry meaning (rule 2).

**Why this color.** 藍鼠 is a grey with indigo in it, so it belongs to the
palette instead of reading as a neutral UI grey. It passes 3:1 on both
grounds, so both themes can share one value.

**Use it for** input, select, checkbox, radio and switch borders, and the edge
of any control. **Not for** card borders or dividers between list rows; those
stay `--kon-line`.

### `--kon-accent` and `--kon-focus` on kon: 山吹 → 黄土

| | before | now |
|---|---|---|
| value | 山吹色 yamabuki-iro `#f8b500` | 黄土色 ōdo-iro `#c39143` |
| saturation | 100% | about 50% |
| on bg / surface | 10.03 / 8.83 | 6.44 / 5.67 |

**Premise.** Rule 6. 山吹 is a fully saturated golden yellow, and yellow is
indigo's complement, the strongest possible contrast in hue. On a dark ground
it drew the eye to every button and heading, and the coral links, teal
headings and green amounts got lost next to it. The accent should lead, not
drown the palette.

**Why this color.** 黄土 keeps the gold family, so the dark accent and washi's
媚茶 still feel like one brand, at about half the saturation and a little
darker. It still clears AA comfortably as text and under `--kon-on-accent`.
Muted golds that were compared and set aside: 芥子 karashi (still bright, and
leans green next to 萌黄) and 黄橡 kitsurubami (quietest, but muddy as a fill).

**Compatibility.** The value of an existing token changed, which is the one
non-additive change in 0.2.0. `--kon-wa-yamabuki` is still in the palette for
apps that want the old yellow, as `--kon-accent: var(--kon-wa-yamabuki)`.

## The neubrutal tier (0.3.0)

An opt-in third tier, `--kon-nb-*`, shipped as `kon-iro/neubrutal.css` and
turned on with `data-kon-style="neubrutal"`.

### Premise

**A look, not a role.** Neubrutalism (ink outlines, hard unblurred offset
shadows, sticker fills, stacked headlines) is a *style* layered on the
semantic tokens: it changes how surfaces and controls are drawn, not what
the colors mean. So it gets its own tier and its own file instead of new
semantic tokens, and apps that don't load it look exactly as before
(the additive rule).

**Bold on paper, calm on indigo.** The style is ink on paper by nature, and
和紙 already is ink on paper: 鉄紺 outlines and shadows read crisply on 生成り.
On 紺, a hard black shadow disappears into the ground, and a light one turns
every card into a bright frame, which is the "one thing outshouts the
palette" problem again (rule 6). So the same tokens carry different
strengths per theme: washi gets the full look, kon gets thin 藍鼠 outlines and
no hard shadows. An app turns the style on once and both themes stay right.

**The outline is the boundary, not the fill.** On washi the primary fill is
黄土, brighter than the washi accent 媚茶. That's safe because a 2px ink outline
separates the button from the paper, so the fill doesn't need contrast with
the ground; only its label does, and `--kon-nb-on-fill` on `--kon-nb-fill` is
6.44.

**Motion you can feel, and can turn off.** Buttons lift slightly on hover and
press into their shadow on click, so the hard shadow reads as physical
depth. `prefers-reduced-motion` turns the movement off.

**Loud elements, used sparingly.** Outlines and shadows on every row of a
long list are tiring to read. Use the style on cards, buttons, headings and
empty states, and keep lists and tables plain inside the cards. Echo type is
for hero text only.

### Description

| token | what it is | 紺 kon | 和紙 washi | why |
|---|---|---|---|---|
| `--kon-nb-ink` | outline and shadow color | 藍鼠 `#6c848d` | 鉄紺 `#0b1430` | the darkest ink on paper; on indigo, the strong line so outlines stay quiet (≥ 3:1 both) |
| `--kon-nb-line` | outline width | `1px` | `2px` | thick enough to read as drawn on washi, a hairline on kon |
| `--kon-nb-offset` | hard shadow offset: cards, dialogs | `0` | `5px` | the depth of a card lifted off the paper; none on kon |
| `--kon-nb-offset-sm` | hard shadow offset: buttons, menus, toasts | `0` | `3px` | smaller parts sit lower |
| `--kon-nb-lift` | button rise on hover | `0` | `1px` | a hint, not a jump |
| `--kon-nb-press` | button sink when pressed | `1px` | `3px` | on washi the button lands exactly in its shadow |
| `--kon-nb-fill` | primary button fill | 黄土 `#c39143` | 黄土 `#c39143` | one sticker color across themes |
| `--kon-nb-on-fill` | label on the fill | 鉄紺 `#0b1430` | 鉄紺 `#0b1430` | 6.44, gated by the contrast check |
| `--kon-nb-echo-face` | front letters of echo type | 黄土 | 白練 `#f7f1e1` | paper letters outlined in ink on washi; plain accent text on kon |
| `--kon-nb-echo-stroke` | outline on echo letters | `0` | `2px` | |
| `--kon-nb-echo-depth` | offset per echo copy | `0` | `0.06em` | in `em` so it scales with the heading; `0` hides the copies on kon |
| `--kon-nb-font-heading` | heading font | Shippori Mincho | Zen Kaku Gothic New | heavy gothic matches the drawn look on paper; kon keeps its mincho |

Derived, so apps don't assemble them: `--kon-nb-shadow`, `--kon-nb-shadow-sm`,
`--kon-nb-shadow-hover` (offset plus lift) and `--kon-nb-focus`, a double ring
(a gap in the ground color, then `--kon-focus`) that stays visible next to a
hard shadow.

The contrast check gates `--kon-nb-on-fill` on `--kon-nb-fill` (≥ 4.5) and
`--kon-nb-ink` on bg and surface (≥ 3.0) in both themes.
