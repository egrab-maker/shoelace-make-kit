# Dropdown

`SlDropdown` — Dropdown trigger + panel.

## Import

```tsx
import { SlDropdown, SlMenu, SlMenuItem, SlMenuLabel, SlDivider, SlButton } from '@stoovles/shoelace-make-kit';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| ...` | `'bottom-start'` | Panel position |
| `disabled` | `boolean` | `false` | Disabled |
| `stayOpenOnSelect` | `boolean` | `false` | Keep open after selecting an item |
| `distance` | `number` | `0` | Distance from trigger |
| `skidding` | `number` | `0` | Offset along the trigger |
| `hoist` | `boolean` | `false` | Hoist panel to body to escape clipping |
| `open` | `boolean` | `false` | Whether the dropdown is open |

## Events

| Event | Description |
|-------|-------------|
| `onSlShow` | Dropdown opens |
| `onSlAfterShow` | Open animation complete |
| `onSlHide` | Dropdown closes |
| `onSlAfterHide` | Close animation complete |

## Slots

| Slot | Description |
|------|-------------|
| (default) | Dropdown content (usually `SlMenu`) |
| `trigger` | The element that opens the dropdown |

## Examples

### Basic

```tsx
<SlDropdown>
  <SlButton slot="trigger" caret>Options</SlButton>
  <SlMenu>
    <SlMenuItem>Cut</SlMenuItem>
    <SlMenuItem>Copy</SlMenuItem>
    <SlMenuItem>Paste</SlMenuItem>
    <SlDivider />
    <SlMenuItem disabled>Delete</SlMenuItem>
  </SlMenu>
</SlDropdown>
```

### Placement

```tsx
<SlDropdown placement="top-start">
  <SlButton slot="trigger" caret>Top Start</SlButton>
  <SlMenu>...</SlMenu>
</SlDropdown>
```

### Stay open on select

```tsx
<SlDropdown stayOpenOnSelect>
  <SlButton slot="trigger" caret>Multi-select</SlButton>
  <SlMenu>
    <SlMenuItem type="checkbox">Option A</SlMenuItem>
    <SlMenuItem type="checkbox">Option B</SlMenuItem>
  </SlMenu>
</SlDropdown>
```

## Rules

- The trigger element MUST have `slot="trigger"`
- Use `SlButton` with `caret` as the standard trigger pattern
- Use `hoist` when the dropdown is inside a container with `overflow: hidden`
