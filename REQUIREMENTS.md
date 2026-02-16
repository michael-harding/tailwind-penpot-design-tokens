# Requirements: Tailwind CSS to Penpot Design Tokens

## Goal

Convert Tailwind CSS v4 utility classes into W3C DTCG design tokens that can be imported directly into Penpot.

## Source

Tailwind CSS v4 documentation: https://tailwindcss.com/docs

The input is any CSS generated from Tailwind classes. Each utility class maps to one or more CSS properties, which must be converted to the appropriate Penpot token type.

## Penpot Import Format

Penpot supports importing tokens as either:

1. **Single JSON file** — first-level keys are interpreted as token set names
2. **ZIP archive** — containing one or more JSON files, optionally with `$themes.json` and `$metadata.json`

### Single-file structure

```json
{
  "SetName": {
    "group": {
      "token": {
        "$type": "color",
        "$value": "#hex"
      }
    }
  },
  "$themes": [],
  "$metadata": {
    "tokenSetOrder": ["SetName"]
  }
}
```

### Multi-file ZIP structure

File names must **not** collide with `$type` values (e.g., don't name a file `color.json` when `color` is a `$type`). Penpot uses the file name as the set name, and a set name that matches a `$type` value can cause the parser to misinterpret the set as a single token. Use plural or prefixed names to avoid this.

```
tokens/
├── colors.json
├── spacing.json
├── sizing.json
├── radii.json
├── borders.json
├── opacities.json
├── rotations.json
├── numbers.json
├── font-families.json
├── font-sizes.json
├── font-weights.json
├── letter-spacings.json
├── text-cases.json
├── text-decorations.json
├── typographies.json
├── shadows.json
├── $themes.json
└── $metadata.json
```

## Token Naming

- Token names must correspond to Tailwind class names
- Use nested groups where the group name is the utility category and the key is the scale value (e.g., group `red`, key `500` maps to class `red-500`)
- Standalone tokens (e.g., `black`, `white`, `auto`) sit at the top level of their set
- `$type` must be set on each **individual token**, not on groups. Penpot does not support W3C DTCG group-level `$type` inheritance and will misinterpret a group with `$type` as a single token with a missing `$value`

## Penpot Token Types

Penpot supports the following token types. Each Tailwind utility category must map to one of these.

| Penpot `$type`   | `$value` format                          | Penpot applies to                                      |
| ---------------- | ---------------------------------------- | ------------------------------------------------------ |
| `color`          | hex, RGB, RGBA, ARGB, HSL, HSLA         | Fill, stroke color                                     |
| `dimension`      | Number with unit (px)                    | Width, height, spacing, radius, stroke width, position |
| `sizing`         | Number (supports negative)               | Width, height, min/max width/height (flex layouts)     |
| `spacing`        | Number (supports negative)               | Gap, padding, margin (flex layout boards)              |
| `borderRadius`   | Number (px)                              | All corners or individual corners                      |
| `strokeWidth`    | Number                                   | Border thickness                                       |
| `opacity`        | Decimal 0–1 or percentage 0–100%         | Layer transparency                                     |
| `rotation`       | Number (degrees)                         | Element rotation                                       |
| `number`         | Unitless number                          | Line height, rotation, equations                       |
| `fontFamily`     | Font name string (comma-separated list)  | Text font family                                       |
| `fontSize`       | Number (px)                              | Text font size                                         |
| `fontWeight`     | Number 100–950 or string (Bold, etc.)    | Text font weight (optionally includes italic)          |
| `letterSpacing`  | Number (px)                              | Text letter spacing                                    |
| `textCase`       | `none`, `uppercase`, `lowercase`, `capitalize` | Text transform                                   |
| `textDecoration` | `none`, `underline`, `strike-through`    | Text decoration                                        |
| `typography`     | Composite object (see below)             | All text properties at once                            |
| `shadow`         | Composite object or array (see below)    | Drop shadow, inner shadow                              |

### Typography composite value

```json
{
  "$type": "typography",
  "$value": {
    "fontFamily": "Inter",
    "fontSize": "16px",
    "fontWeight": 400,
    "lineHeight": "1.5",
    "letterSpacing": "0px",
    "textCase": "none",
    "textDecoration": "none"
  }
}
```

### Shadow composite value

```json
{
  "$type": "shadow",
  "$value": {
    "color": "#00000040",
    "offsetX": "0px",
    "offsetY": "4px",
    "blur": "6px",
    "spread": "-1px",
    "type": "dropShadow"
  }
}
```

Multiple shadows use an array of shadow objects.

## Tailwind-to-Token Mapping

| Tailwind utility         | Example class     | Penpot `$type`   | Notes                                    |
| ------------------------ | ----------------- | ---------------- | ---------------------------------------- |
| Color                    | `red-500`         | `color`          | Hex RGB values                           |
| Spacing scale            | `4` (1rem/16px)   | `spacing`        | Convert rem to px                        |
| Width / Height           | `w-64`, `h-screen`| `sizing`         | Convert rem to px; skip keyword values   |
| Padding / Margin / Gap   | `p-4`, `gap-2`   | `spacing`        | Convert rem to px                        |
| Border Radius            | `rounded-lg`      | `borderRadius`   | px values                                |
| Border Width             | `border-2`        | `strokeWidth`    | px values                                |
| Opacity                  | `opacity-50`      | `opacity`        | Convert percentage to 0–1 decimal        |
| Font Family              | `font-sans`       | `fontFamily`     | Full font stack string                   |
| Font Size                | `text-lg`         | `fontSize`       | px value                                 |
| Font Weight              | `font-bold`       | `fontWeight`     | Numeric value (e.g., 700)                |
| Letter Spacing           | `tracking-wide`   | `letterSpacing`  | px or em converted to px                 |
| Line Height              | `leading-6`       | `number`         | Unitless ratio or px value               |
| Text Transform           | `uppercase`       | `textCase`       | Direct mapping                           |
| Text Decoration          | `underline`       | `textDecoration` | Direct mapping                           |
| Box Shadow               | `shadow-lg`       | `shadow`         | Composite with offsets, blur, spread     |
| Rotate                   | `rotate-45`       | `rotation`       | Degrees                                  |

## Token Sets

Organize tokens into separate sets by utility category:

Set names (and file names) must **not** match any `$type` value to avoid Penpot parser conflicts.

| Set name (file name)  | `$type`         | Content                                  |
| --------------------- | --------------- | ---------------------------------------- |
| `colors`              | `color`         | Full color palette (242 tokens)          |
| `spacing`             | `spacing`       | Spacing scale (gap, padding, margin)     |
| `sizing`              | `sizing`        | Width and height values                  |
| `radii`               | `borderRadius`  | Border radius values                     |
| `borders`             | `strokeWidth`   | Border/stroke width values               |
| `opacities`           | `opacity`       | Opacity values                           |
| `rotations`           | `rotation`      | Rotation values                          |
| `numbers`             | `number`        | Unitless numbers (line height, etc.)     |
| `font-families`       | `fontFamily`    | Font family stacks                       |
| `font-sizes`          | `fontSize`      | Font size values                         |
| `font-weights`        | `fontWeight`    | Font weight values                       |
| `letter-spacings`     | `letterSpacing` | Letter spacing values                    |
| `text-cases`          | `textCase`      | Text transform values                    |
| `text-decorations`    | `textDecoration`| Text decoration values                   |
| `typographies`        | `typography`    | Composite typography tokens              |
| `shadows`             | `shadow`        | Box shadow definitions                   |

## Metadata

The exported file must include:

- `$themes`: an empty array (no theme switching needed for a base utility set)
- `$metadata.tokenSetOrder`: array listing all set names in the order above

## Value Conversion Rules

1. **rem to px**: Multiply by 16 (default root font size). `1rem` = `16px`
2. **OKLCH to hex**: Convert Tailwind v4 OKLCH color values to `#rrggbb` hex strings
3. **Percentages to decimals**: For opacity, convert `50%` to `0.5`
4. **Keyword values**: Skip values that cannot be represented as tokens (e.g., `auto`, `inherit`, `screen`)
5. **Composite values**: Box shadows and typography must use the composite `$value` object format

## Validation Criteria

1. File imports into Penpot without errors
2. Every token has a valid `$type` from the Penpot-supported list
3. Token names resolve to their Tailwind class equivalents
4. All `$value` entries conform to the expected format for their `$type`
5. No tokens use unsupported types or value formats
6. Values match the Tailwind v4 defaults (converted where necessary)
7. `$metadata.tokenSetOrder` lists all sets in the correct order

## References

- [Penpot Design Tokens Guide](https://help.penpot.app/user-guide/design-tokens/)
- [Design Tokens with Penpot](https://penpot.app/blog/design-tokens-with-penpot/)
- [W3C Design Tokens Community Group Format](https://design-tokens.github.io/community-group/format/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
