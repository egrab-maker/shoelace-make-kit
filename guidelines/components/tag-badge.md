# Tag & Badge

Small labeling and status components.

## Import

```tsx
import { SlTag, SlBadge } from '@stoovles/shoelace-make-kit';
```

## Tag

Removable labels for categories, filters, and selections.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'success' \| 'neutral' \| 'warning' \| 'danger'` | `'neutral'` | Color variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Size |
| `pill` | `boolean` | `false` | Rounded pill shape |
| `removable` | `boolean` | `false` | Show remove button |

### Events

| Event | Description |
|-------|-------------|
| `onSlRemove` | Remove button clicked |

### Examples

```tsx
{/* Variants */}
<SlTag variant="primary">Primary</SlTag>
<SlTag variant="success">Success</SlTag>
<SlTag variant="danger">Danger</SlTag>

{/* Sizes */}
<SlTag size="small">Small</SlTag>
<SlTag size="medium">Medium</SlTag>
<SlTag size="large">Large</SlTag>

{/* Removable */}
<SlTag removable onSlRemove={() => handleRemove()}>Remove me</SlTag>
```

## Badge

Small status indicators. Often used with menu items, nav items, or buttons.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'success' \| 'neutral' \| 'warning' \| 'danger'` | `'primary'` | Color variant |
| `pill` | `boolean` | `false` | Rounded pill shape |
| `pulse` | `boolean` | `false` | Pulsating animation (for attention) |

### Examples

```tsx
{/* Variants */}
<SlBadge variant="primary">Primary</SlBadge>
<SlBadge variant="success">3</SlBadge>
<SlBadge variant="danger">!</SlBadge>

{/* Pill */}
<SlBadge variant="primary" pill>Pill</SlBadge>

{/* Pulsating */}
<SlBadge variant="danger" pulse>New</SlBadge>
```

## When to use which

- **SlTag**: User-facing labels, filter chips, selected items (especially when removable)
- **SlBadge**: Status counts, notification dots, attention indicators
