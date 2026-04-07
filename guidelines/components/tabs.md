# Tab Group

`SlTabGroup`, `SlTab`, `SlTabPanel` — Tabbed content interface.

## Import

```tsx
import { SlTabGroup, SlTab, SlTabPanel } from '@stoovles/shoelace-make-kit';
```

## Tab Group Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `'top' \| 'bottom' \| 'start' \| 'end'` | `'top'` | Tab bar position |
| `activation` | `'auto' \| 'manual'` | `'auto'` | Auto-activate on focus, or manual click |
| `noScrollControls` | `boolean` | `false` | Hide scroll arrows when tabs overflow |

## Tab Group Events

| Event | Description |
|-------|-------------|
| `onSlTabShow` | Tab becomes active. `e.detail.name` is the panel name. |
| `onSlTabHide` | Tab deactivates. `e.detail.name` is the panel name. |

## Tab Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `panel` | `string` | — | Name of the `SlTabPanel` to show (required) |
| `active` | `boolean` | `false` | Initially active tab |
| `closable` | `boolean` | `false` | Show close button |
| `disabled` | `boolean` | `false` | Disabled state |

## Tab Panel Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | — | Must match a `SlTab`'s `panel` prop |
| `active` | `boolean` | `false` | Initially active panel |

## Structure

```
SlTabGroup
├── SlTab slot="nav" panel="name1"
├── SlTab slot="nav" panel="name2"
├── SlTabPanel name="name1"
└── SlTabPanel name="name2"
```

Tabs go in `slot="nav"`. Panels are direct children. The `panel` ↔ `name` link connects them.

## Examples

### Basic

```tsx
<SlTabGroup>
  <SlTab slot="nav" panel="overview">Overview</SlTab>
  <SlTab slot="nav" panel="settings">Settings</SlTab>
  <SlTab slot="nav" panel="billing">Billing</SlTab>

  <SlTabPanel name="overview">Overview content.</SlTabPanel>
  <SlTabPanel name="settings">Settings content.</SlTabPanel>
  <SlTabPanel name="billing">Billing content.</SlTabPanel>
</SlTabGroup>
```

### Placement

```tsx
<SlTabGroup placement="bottom">...</SlTabGroup>
<SlTabGroup placement="start">...</SlTabGroup>
<SlTabGroup placement="end">...</SlTabGroup>
```

### Closable

```tsx
<SlTabGroup>
  <SlTab slot="nav" panel="tab1" closable>Tab 1</SlTab>
  <SlTab slot="nav" panel="tab2" closable>Tab 2</SlTab>
  ...
</SlTabGroup>
```

### With icons

```tsx
<SlTab slot="nav" panel="home">
  <sl-icon slot="prefix" name="house" />
  Home
</SlTab>
```

## Rules

- Every `SlTab` must have `slot="nav"` and a `panel` value
- Every `SlTabPanel` must have a `name` matching a tab's `panel`
- Use `placement` for vertical/bottom tab layouts — do not use CSS to reposition
