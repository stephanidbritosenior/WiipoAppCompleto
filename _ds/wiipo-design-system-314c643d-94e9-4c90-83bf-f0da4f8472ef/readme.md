# Wiipo Design System

The design system for **Wiipo** — a Brazilian corporate-benefits & financial-wellness
platform. Wiipo delivers flexible benefits (Flex card), payroll/advance features
(Holerite, salary advance), a social/engagement layer, and a wallet, primarily
through a mobile app. Copy is in **Brazilian Portuguese**.

This project was reconstructed from the attached Figma file
**"✅ Design System Wiipo.fig"** (mounted read-only). All tokens, components and
the icon set were extracted from that file; values there are the source of truth.

> **Font note:** the Figma file references **Urbanist** (primary UI face) and
> **Roboto** (secondary/data). No font binaries shipped in the file, so both are
> loaded from **Google Fonts** (`tokens/fonts.css`). They are the real families,
> not substitutions — swap for licensed binaries if you have them.

---

## Index / manifest

- `styles.css` — global entry point (import this one file). `@import`s only.
- `tokens/fonts.css` — Urbanist + Roboto webfonts.
- `tokens/semantic.css` — semantic aliases (brand, tone, text, surface, border,
  radius, shadow, type scale) layered over the raw ramps.
- `components/fig-tokens.css` — 142 raw Figma Variables (color ramps, spacing,
  radius, border widths).
- `components/icons/` — `Icon.jsx` + `icon-data.js` (188 glyphs).
- `components/actions/` · `forms/` · `feedback/` · `navigation/` — React components.
- `guidelines/*.card.html` — foundation specimen cards (Colors, Type, Foundations, Brand).
- `ui_kits/app/` — mobile app UI kit (click-through recreation).
- `assets/` — Wiipo logo (mark, wordmark, combined, white).
- `SKILL.md` — Agent-Skill wrapper for use in Claude Code.

## Components (29)

**Actions** — Button, IconButton, Link
**Forms** — InputText, InputTextArea, InputOTP, Select, Checkbox, RadioButton,
Switch, SegmentedControl, DropdownMenu, DatePicker, MonthPicker, TimePicker
**Feedback** — Alert, Badge, BadgeInteractive, BadgeSymbol, Disclaimer, Tooltip
**Navigation** — AppBar, BottomBar, NavBar, Breadcrumb, Tabs, Pagination, Separator
**Icons** — Icon (188-glyph set)

All are exported from `window.WiipoDesignSystem_314c64` after loading `_ds_bundle.js`.

### Intentional additions
- **Icon** — a wrapper over the extracted 188-glyph set, so glyphs can be used by
  name (`<Icon name="IconPix" />`). The glyphs themselves are all from the source file.

### Scope & coverage reconciliation
Built to the exact component families the user selected from the Figma file, plus
the full icon set. The compiler counts **36 "families"** in the kit but this system
ships **29 components** — the gap is entirely duplicate/standalone entries that are
intentionally consolidated, **not** missing UI:

- **Button appears as 3 separate component sets** in the Figma file (legacy + two
  current variants, differing only by tone count: 5 vs 7). These are consolidated
  into the single `Button` component (all 7 tones). → accounts for **2** of the gap.
- **The ~188-glyph icon set** plus the standalone symbols `circle-user`,
  `icon-*` filled marks, etc. are all delivered through the single `Icon` component
  (`components/icons/`), not one component per glyph. → accounts for the remaining
  standalone-symbol "families."
- The standalone **`alert`** symbol is implemented as the `Alert` component.

Every interactive family in the selected scope (28 component sets) is implemented.
Nothing in scope is skipped; no components were invented beyond the file.

---

## Content fundamentals

- **Language:** Brazilian Portuguese, informal-professional. Addresses the user as
  **você**; warm but concise. E.g. "Seu benefício já está disponível", "Continuar".
- **Casing:** Sentence case for labels, titles and buttons ("Meu cartão", not "MEU
  CARTÃO"). No ALL-CAPS except tiny overline labels.
- **Tone:** helpful, reassuring, money-clear. Amounts in BRL (R$ 1.234,56).
- **Emoji:** not used in product UI.
- **Numbers:** Roboto for tabular/financial figures; Urbanist elsewhere.

## Visual foundations

- **Color:** a single confident brand **violet** (`#5734D9`, violet-500) with a deep
  violet-900 (`#211551`) for the wordmark and dense headings. Neutrals are a cool
  gray ramp (gray-50 pure white → gray-950 black). Semantic tones: **positive**
  green, **negative** red, **warning** orange. Extended hues (amber, blue, teal,
  pink) exist for data/illustration. Max 1–2 background colors per screen.
- **Type:** Urbanist throughout — Bold for display/titles, SemiBold for labels &
  buttons, Regular for body, Medium for captions. Scale: display 40–56, title
  16–28, body 14–16, caption 10–12. Line-height ~100% on headings, ~150% on body.
- **Shape & radius:** interactive controls (buttons, inputs, selects, pickers, the
  nav bar) are **fully pill-shaped** (radius 999). Cards & popovers use 12–16px;
  badges/menu items 4–8px. This pill language is the most distinctive visual signature.
- **Elevation:** a dual drop-shadow system at black 10% (sm/md/lg/xl). Cards combine
  an inset hairline border (gray-300 / `#D8DDE8`) with `shadow-md`.
- **Borders:** 1px hairline default (`--border-default` `#D8DDE8`); an 8px "bold"
  border token exists for heavy accents.
- **Spacing:** 4px base grid (space-1 … space-8 = 4 … 32).
- **States:** hover darkens fills one ramp step (500→600), pressed goes two (→700);
  ghost buttons tint with the tone-100 on hover; focus shows a violet-100 ring.
  Transitions are short (.12–.18s), no bounce.
- **Backgrounds:** flat. App background is near-white (gray-100); surfaces are white.
  No gradients in chrome (one subtle bottom protection gradient behind the floating
  nav bar in the source). No textures.

## Iconography

Wiipo uses a **Lucide-family** icon set (names match Lucide exactly — `chevron-down`,
`credit-card`, `banknote`, `house`, etc.), extracted from the Figma file as
`components/icons/icon-data.js` (188 glyphs) and rendered via `<Icon name="…" />`.
Icons paint with `currentColor`. Filled variants exist for key glyphs
(`IconHouseFilled`, `IconBanknoteFilled`, `IconPixFilled`…) used for active nav
states. Brand-specific marks are included: **IconWiipo**, **IconSenior**, **IconPix**.
No emoji or unicode glyphs are used as icons. Default size 20px; nav 24px; badge 14px.

## Logo

The Wiipo wordmark ("wiipo", lowercase, with two violet accent dots over the "ii")
lives in `assets/`: `logo-wiipo-mark.svg` (dots), `logo-wiipo-wordmark.svg` (letters),
`logo-wiipo.svg` (combined, colored) and `logo-wiipo-white.svg`. Wordmark in
violet-900 or white; the accent dots in violet-500 (or white on dark).
