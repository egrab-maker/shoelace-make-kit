# Progress Bar & Progress Ring

Loading and progress indicators.

## Import

```tsx
import { SlProgressBar, SlProgressRing, SlSpinner, SlSkeleton } from '@stoovles/shoelace-make-kit';
```

## Progress Bar

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | `0` | Progress percentage (0–100) |
| `indeterminate` | `boolean` | `false` | Animated indeterminate state |
| `label` | `string` | — | Accessible label |

### Custom Properties

| CSS Custom Property | Description |
|---------------------|-------------|
| `--height` | Bar height (e.g., `6px`, `16px`) |
| `--track-color` | Background track color |
| `--indicator-color` | Fill color |

### Examples

```tsx
<SlProgressBar value={75}>75%</SlProgressBar>
<SlProgressBar indeterminate />
<SlProgressBar value={50} style={{ '--height': '6px' }} />
```

## Progress Ring

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | `0` | Progress percentage (0–100) |
| `label` | `string` | — | Accessible label |

### Custom Properties

| CSS Custom Property | Description |
|---------------------|-------------|
| `--size` | Ring diameter |
| `--track-width` | Track stroke width |
| `--track-color` | Track color |
| `--indicator-color` | Indicator color |
| `--indicator-width` | Indicator stroke width |

```tsx
<SlProgressRing value={75} style={{ '--size': '128px' }}>75%</SlProgressRing>
```

## Spinner

Indefinite loading indicator sized via `font-size`.

```tsx
<SlSpinner />
<SlSpinner style={{ fontSize: '2rem' }} />
<SlSpinner style={{ fontSize: '3rem', '--track-width': '4px' }} />
```

### Custom Properties

| CSS Custom Property | Description |
|---------------------|-------------|
| `--track-width` | Track thickness |
| `--track-color` | Track color |
| `--indicator-color` | Spinner color |
| `--speed` | Animation speed |

## Skeleton

Placeholder loading animation.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `effect` | `'none' \| 'sheen' \| 'pulse'` | `'none'` | Animation effect |

### Custom Properties

| CSS Custom Property | Description |
|---------------------|-------------|
| `--border-radius` | Shape (use `50%` for circles) |
| `--color` | Fill color |
| `--sheen-color` | Sheen animation color |

```tsx
{/* Text placeholder */}
<SlSkeleton effect="sheen" />
<SlSkeleton effect="sheen" style={{ width: '80%' }} />

{/* Avatar placeholder */}
<SlSkeleton effect="pulse" style={{ width: '50px', height: '50px', '--border-radius': '50%' }} />
```

## When to use which

- **SlProgressBar** / **SlProgressRing**: Known progress (file upload, step completion)
- **SlProgressBar indeterminate**: Unknown duration but progress is ongoing
- **SlSpinner**: Generic "loading" indicator (inline or page-level)
- **SlSkeleton**: Content placeholder showing layout before data loads
