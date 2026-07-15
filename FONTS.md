# Fonts

The Figma source specifies three commercial fontiran.com families:

- **Yekan Bakh** (weight 700) — section headings
- **Kalameh** (weights 400/700) — body text, buttons, nav
- **Peyda** (weights 300/500) — prices, countdown numerals

These are paid licenses, not redistributable in this repo. Everything currently
renders with **Vazirmatn** (OFL-licensed, Google Fonts) standing in for all three
roles, matching each element's original weight.

To switch to the licensed fonts once you have the `.woff2` files:

1. Drop the files under `src/app/fonts/`.
2. In `src/app/layout.tsx`, replace the single `Vazirmatn` call with three
   `next/font/local` declarations (one per family/weight set), each exposing its
   own CSS variable.
3. Point `--font-heading`, `--font-body`, `--font-num` in `globals.css` at those
   variables instead of `--font-vazirmatn`.

No component code needs to change — every element already reads its font from
one of those three theme variables.
