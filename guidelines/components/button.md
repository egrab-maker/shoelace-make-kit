# SlButton

## When to use

Use `SlButton` for all interactive actions — form submissions, navigation, commands. Always use `SlButton` instead of a raw `<button>` or `<a>` element.

## Import

```tsx
import { SlButton } from '@stoovles/shoelace-make-kit';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'primary' \| 'success' \| 'neutral' \| 'warning' \| 'danger' \| 'text'` | `'default'` | Visual style |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `outline` | `boolean` | `false` | Outlined style (no fill) |
| `pill` | `boolean` | `false` | Rounded pill shape |
| `circle` | `boolean` | `false` | Circular shape (icon-only) |
| `caret` | `boolean` | `false` | Shows dropdown caret |
| `loading` | `boolean` | `false` | Shows loading spinner, disables interaction |
| `disabled` | `boolean` | `false` | Disables the button |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Form button type |
| `href` | `string` | — | Renders as `<a>` instead of `<button>` |
| `target` | `string` | — | Link target (when `href` is set) |
| `name` | `string` | — | Form submission name |
| `value` | `string` | — | Form submission value |

## Events

| Event prop | Fires when |
|-----------|------------|
| `onSlBlur` | Button loses focus |
| `onSlFocus` | Button receives focus |
| `onSlInvalid` | Form validation fails |

## Slots

| Slot | Description |
|------|-------------|
| (default) | Button label text |
| `prefix` | Content before the label (e.g., icon) |
| `suffix` | Content after the label (e.g., icon) |

## Examples

```tsx
{/* Variants */}
<SlButton variant="primary">Save</SlButton>
<SlButton variant="default">Cancel</SlButton>
<SlButton variant="danger">Delete</SlButton>
<SlButton variant="text">Skip</SlButton>

{/* Sizes */}
<SlButton size="small">Small</SlButton>
<SlButton size="medium">Medium</SlButton>
<SlButton size="large">Large</SlButton>

{/* With icon in prefix slot */}
<SlButton variant="primary">
  <span slot="prefix">+</span>
  Add Item
</SlButton>

{/* Loading state */}
<SlButton variant="primary" loading>Saving...</SlButton>

{/* As a link */}
<SlButton variant="primary" href="https://example.com" target="_blank">
  Visit Site
</SlButton>

{/* Pill and outline */}
<SlButton variant="primary" pill>Rounded</SlButton>
<SlButton variant="danger" outline>Outlined Danger</SlButton>
```

## Rules

- Only one `primary` button per visible section
- Use `variant="default"` for secondary actions alongside a primary
- Do NOT use variant names that don't exist (no `"secondary"`, `"ghost"`, `"link"`, `"destructive"`)
- Valid variants: `"default"`, `"primary"`, `"success"`, `"neutral"`, `"warning"`, `"danger"`, `"text"`
