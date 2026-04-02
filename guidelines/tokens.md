# Design Tokens

Shoelace uses CSS custom properties (prefixed `--sl-`) for its entire design system. These tokens are defined in the theme CSS loaded by the setup module.

## Token architecture

### Tier 1: Color primitives

19 hue families, each with 11 steps (50–950):

`--sl-color-{hue}-{step}`

Available hues: `gray`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`

### Tier 2: Semantic aliases

Components use semantic tokens, not raw primitives:

| Semantic | Default hue | Usage |
|----------|------------|-------|
| `--sl-color-primary-*` | sky | Primary actions, focus rings, active states |
| `--sl-color-success-*` | green | Success feedback, positive actions |
| `--sl-color-warning-*` | amber | Warnings, caution states |
| `--sl-color-danger-*` | red | Errors, destructive actions |
| `--sl-color-neutral-*` | gray | Default surfaces, borders, text |

Special neutrals: `--sl-color-neutral-0` (white in light, dark in dark) and `--sl-color-neutral-1000` (black in light, white in dark).

### Rebranding

To change the primary color from sky to indigo:

```css
:root {
  --sl-color-primary-50: var(--sl-color-indigo-50);
  --sl-color-primary-100: var(--sl-color-indigo-100);
  /* ... through 950 */
}
```

## Spacing

| Token | Value |
|-------|-------|
| `--sl-spacing-3x-small` | 2px |
| `--sl-spacing-2x-small` | 4px |
| `--sl-spacing-x-small` | 8px |
| `--sl-spacing-small` | 12px |
| `--sl-spacing-medium` | 16px |
| `--sl-spacing-large` | 20px |
| `--sl-spacing-x-large` | 28px |
| `--sl-spacing-2x-large` | 36px |
| `--sl-spacing-3x-large` | 48px |
| `--sl-spacing-4x-large` | 72px |

## Border radius

| Token | Value |
|-------|-------|
| `--sl-border-radius-small` | 3px |
| `--sl-border-radius-medium` | 4px |
| `--sl-border-radius-large` | 8px |
| `--sl-border-radius-x-large` | 16px |
| `--sl-border-radius-circle` | 50% |
| `--sl-border-radius-pill` | 9999px |

## Shadows

`--sl-shadow-x-small`, `--sl-shadow-small`, `--sl-shadow-medium`, `--sl-shadow-large`, `--sl-shadow-x-large`

## Typography

| Token | Value |
|-------|-------|
| `--sl-font-sans` | System sans-serif stack |
| `--sl-font-serif` | Georgia, Times New Roman |
| `--sl-font-mono` | SFMono, Consolas, monospace |
| `--sl-font-size-2x-small` | 10px |
| `--sl-font-size-x-small` | 12px |
| `--sl-font-size-small` | 14px |
| `--sl-font-size-medium` | 16px |
| `--sl-font-size-large` | 20px |
| `--sl-font-size-x-large` | 24px |
| `--sl-font-size-2x-large` | 36px |
| `--sl-font-weight-light` | 300 |
| `--sl-font-weight-normal` | 400 |
| `--sl-font-weight-semibold` | 500 |
| `--sl-font-weight-bold` | 700 |

## Z-indexes

| Token | Value |
|-------|-------|
| `--sl-z-index-drawer` | 700 |
| `--sl-z-index-dialog` | 800 |
| `--sl-z-index-dropdown` | 900 |
| `--sl-z-index-toast` | 950 |
| `--sl-z-index-tooltip` | 1000 |

## Rules

- ALWAYS use Shoelace spacing tokens for gaps, padding, and margins — not hardcoded pixel values
- ALWAYS use semantic color tokens (`primary`, `success`, `danger`) — not raw primitives (`sky`, `red`) — in application code
- Use `var(--sl-font-sans)` for body text to match Shoelace components
