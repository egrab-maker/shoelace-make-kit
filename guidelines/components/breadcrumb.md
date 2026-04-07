# Breadcrumb

`SlBreadcrumb`, `SlBreadcrumbItem` — Navigation trail.

## Import

```tsx
import { SlBreadcrumb, SlBreadcrumbItem, SlIcon } from '@stoovles/shoelace-make-kit';
```

## Breadcrumb Item Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `href` | `string` | — | URL (omit for current page) |
| `target` | `'_blank' \| '_self'` | — | Link target |
| `rel` | `string` | `'noreferrer noopener'` | Link rel (when target is `_blank`) |

## Breadcrumb Item Slots

| Slot | Description |
|------|-------------|
| (default) | Label text |
| `prefix` | Content before the label (icon) |
| `suffix` | Content after the label |
| `separator` | Custom separator (overrides default) |

## Breadcrumb Slots

| Slot | Description |
|------|-------------|
| (default) | `SlBreadcrumbItem` children |
| `separator` | Custom separator applied to all items |

## Examples

### Basic

```tsx
<SlBreadcrumb>
  <SlBreadcrumbItem href="/home">Home</SlBreadcrumbItem>
  <SlBreadcrumbItem href="/products">Products</SlBreadcrumbItem>
  <SlBreadcrumbItem>Current Page</SlBreadcrumbItem>
</SlBreadcrumb>
```

### With prefix icons

```tsx
<SlBreadcrumb>
  <SlBreadcrumbItem href="/home">
    <SlIcon slot="prefix" name="house" />
    Home
  </SlBreadcrumbItem>
  <SlBreadcrumbItem href="/settings">Settings</SlBreadcrumbItem>
  <SlBreadcrumbItem>Profile</SlBreadcrumbItem>
</SlBreadcrumb>
```

### Custom separator

```tsx
<SlBreadcrumb>
  <SlBreadcrumbItem>First</SlBreadcrumbItem>
  <SlBreadcrumbItem>Second</SlBreadcrumbItem>
  <SlBreadcrumbItem>Third</SlBreadcrumbItem>
  <span slot="separator">/</span>
</SlBreadcrumb>
```

## Rules

- The last item should NOT have `href` (represents the current page)
- Use the `separator` slot on `SlBreadcrumb` to change the default chevron
