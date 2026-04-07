# Tooltip

`SlTooltip` — Contextual information on hover.

## Import

```tsx
import { SlTooltip } from '@stoovles/shoelace-make-kit';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string` | — | Tooltip text (use `content` slot for HTML) |
| `placement` | `'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'right'` | `'top'` | Position |
| `trigger` | `'hover focus' \| 'click' \| 'manual'` | `'hover focus'` | How to show |
| `disabled` | `boolean` | `false` | Disabled |
| `distance` | `number` | `8` | Distance from target in px |
| `skidding` | `number` | `0` | Offset along the target |
| `hoist` | `boolean` | `false` | Hoist to body to avoid clipping |

## Events

| Event | Description |
|-------|-------------|
| `onSlShow` | Tooltip appears |
| `onSlAfterShow` | Show animation complete |
| `onSlHide` | Tooltip hides |
| `onSlAfterHide` | Hide animation complete |

## Slots

| Slot | Description |
|------|-------------|
| (default) | The target element that triggers the tooltip |
| `content` | HTML content for the tooltip body (overrides `content` prop) |

## Examples

### Basic

```tsx
<SlTooltip content="This is a tooltip">
  <SlButton>Hover Me</SlButton>
</SlTooltip>
```

### Placement

```tsx
<SlTooltip content="Top start" placement="top-start">...</SlTooltip>
<SlTooltip content="Bottom" placement="bottom">...</SlTooltip>
<SlTooltip content="Left" placement="left">...</SlTooltip>
```

### Click trigger

```tsx
<SlTooltip content="Click triggered!" trigger="click">
  <SlButton>Click Me</SlButton>
</SlTooltip>
```

### HTML content

```tsx
<SlTooltip>
  <div slot="content">
    <strong>Rich content</strong><br />
    Supports HTML via the content slot.
  </div>
  <SlButton>Hover Me</SlButton>
</SlTooltip>
```

## Rules

- The tooltip must wrap exactly one target element
- Use `content` prop for plain text, `content` slot for HTML
- Prefer `placement="top"` (default) — only change when space is constrained
