# Tailwind CSS Design Tokens for Penpot

Tailwind CSS v4 design tokens in [W3C Design Tokens Community Group (DTCG)](https://design-tokens.github.io/community-group/format/) format, packaged for import into [Penpot](https://penpot.app/).

I recommend you also check out Helionox's Tailwind token project; it uses a two layer system that offers advantages for theming: [helionox-org/penpot-tailwind-token-system](https://github.com/helionox-org/penpot-tailwind-token-system)

## Why

Penpot is a great open-source design tool, but there's no built-in way to use Tailwind's design system within it. This repo bridges that gap with two goals:

1. **Design with Tailwind tokens in Penpot.** Import the full Tailwind v4 token set — colors, spacing, typography, shadows, and more — so designers work with the same values developers use. No more eyeballing hex codes or guessing spacing values.

2. **Enable AI-assisted design-to-code.** When an AI agent inspects a Penpot design, it can reverse-lookup token values (e.g. a `16px` font size maps to `text-base`, `#3b82f6` maps to `blue-500`) to generate markup with the correct Tailwind classes. The structured token files make this lookup straightforward.

## Token Files

| File | Token Type | Description |
|------|-----------|-------------|
| `colors.json` | color | Full Tailwind color palette (slate, red, blue, etc.) |
| `spacing.json` | spacing | Spacing scale (0–96), rem converted to px |
| `sizing.json` | sizing | Width/height scale + container sizes |
| `borders.json` | borderWidth | Border widths (0, 1, 2, 4, 8px) |
| `radii.json` | borderRadius | Border radii (none through full) |
| `opacities.json` | opacity | Opacity values (0–100) |
| `rotations.json` | rotation | Rotation angles (0–180deg) |
| `shadows.json` | shadow | Box shadows (2xs through 2xl) |
| `font-families.json` | fontFamily | Sans, serif, and mono font stacks |
| `font-sizes.json` | fontSize | Font sizes (xs through 9xl), rem converted to px |
| `font-weights.json` | fontWeight | Font weights (100–900) |
| `letter-spacings.json` | letterSpacing | Letter spacing (tighter through widest) |
| `numbers.json` | number | Aspect ratios and line heights |
| `text-cases.json` | textCase | Text transform values |
| `text-decorations.json` | textDecoration | Text decoration values |
| `typographies.json` | typography | Composite font-size + line-height pairings |

## Semantic Themes

In addition to the raw Tailwind tokens, this repo includes basic **Light** and **Dark** semantic themes. These map human-readable role names to Tailwind color references, so you design with intent (e.g. "primary", "destructive") rather than raw palette values.

| Token | Purpose |
|-------|---------|
| `background` / `foreground` | Page-level background and text |
| `muted` / `muted-foreground` | Subdued surfaces and text |
| `card` / `card-foreground` | Card backgrounds and text |
| `popover` / `popover-foreground` | Popover/dropdown backgrounds and text |
| `primary` / `primary-foreground` | Primary actions (buttons, links) |
| `secondary` / `secondary-foreground` | Secondary actions |
| `accent` / `accent-foreground` | Accent highlights |
| `destructive` / `destructive-foreground` | Destructive/danger actions |
| `success` / `success-foreground` | Success states |
| `warning` / `warning-foreground` | Warning states |
| `info` / `info-foreground` | Informational states |
| `border` | Default border color |
| `input` | Input field borders |
| `ring` | Focus ring color |
| `font-face` | Default font family (references `font-families.sans`) |
| `radius` | Default border radius (references `radii.md`) |

Theme definitions live in `$themes.json`. Each theme enables the `Tailwind` base set plus either `Light` or `Dark`. When imported into Penpot, you can switch between themes and all semantic tokens update automatically.

## Usage

### Import into Penpot

Build the merged token file:

```sh
npm run build
```

This produces both:
- `dist/tokens.json` — a merged file with three token sets (`Tailwind`, `Light`, `Dark`) plus theme definitions. Import this using Penpot's design tokens plugin.
- `dist/tokens.zip` — individual token files for import as separate sets.

You can also run the steps individually with `npm run build:json` or `npm run build:zip`.

### AI Reverse Lookup

AI agents can read the individual JSON files directly to map design values back to Tailwind classes. Each file is self-contained and uses a flat, predictable structure:

```json
{
  "base": { "$type": "fontSize", "$value": 16 },
  "lg": { "$type": "fontSize", "$value": 18 }
}
```

Given a font size of `16` from a Penpot design, an agent can look up `font-sizes.json` to find the key `base`, which corresponds to the Tailwind class `text-base`.

## Overrides

You can customize the themes without modifying the base files. The build script looks for an `overrides/` directory and merges any matching files on top of the defaults.

Scaffold the overrides directory:

```sh
npm run init:overrides
```

This copies `$themes.json`, `light.json`, and `dark.json` into `overrides/`. Edit those files to customize your themes — you only need to keep the tokens you want to change. For token files (objects), overrides are shallow-merged with the base. For `$themes.json` (array), the override replaces the base entirely.

For example, to change just the accent color in light mode, `overrides/light.json` could contain:

```json
{
  "accent": { "$type": "color", "$value": "{colors.purple.600}" }
}
```

The `overrides/` directory is gitignored so your customizations stay local.

## Values

All rem values are converted to px (1rem = 16px) for direct use in Penpot. Keyword values (`auto`, `min-content`, etc.) are omitted since they don't map to numeric design tokens. Percentage-based values (fractional widths) are also omitted.

## Source

Token values are sourced from the [Tailwind CSS v4 documentation](https://tailwindcss.com/docs).
