# Menu

`SlMenu`, `SlMenuItem`, `SlMenuLabel` — Vertical menus for navigation or actions.

## Import

```tsx
import { SlMenu, SlMenuItem, SlMenuLabel, SlDivider, SlDropdown, SlButton } from '@stoovles/shoelace-make-kit';
```

## Menu Events

| Event | Description |
|-------|-------------|
| `onSlSelect` | An item was selected. `e.detail.item` is the `SlMenuItem` element. |

## Menu Item Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'normal' \| 'checkbox'` | `'normal'` | Item type — checkbox enables checked state |
| `checked` | `boolean` | `false` | Checked state (only when `type="checkbox"`) |
| `value` | `string` | — | Optional value for programmatic use |
| `disabled` | `boolean` | `false` | Disabled state |
| `loading` | `boolean` | `false` | Show spinner |

## Menu Item Slots

| Slot | Description |
|------|-------------|
| (default) | Item label |
| `prefix` | Content before the label (icon) |
| `suffix` | Content after the label (badge, shortcut) |
| `submenu` | Nested `SlMenu` for submenus |

## Examples

### Standalone menu

```tsx
<SlMenu style={{ maxWidth: '200px' }}>
  <SlMenuItem>Cut</SlMenuItem>
  <SlMenuItem>Copy</SlMenuItem>
  <SlMenuItem>Paste</SlMenuItem>
  <SlDivider />
  <SlMenuItem disabled>Delete</SlMenuItem>
</SlMenu>
```

### Inside a dropdown

```tsx
<SlDropdown>
  <SlButton slot="trigger" caret>Actions</SlButton>
  <SlMenu>
    <SlMenuLabel>File</SlMenuLabel>
    <SlMenuItem>
      <sl-icon slot="prefix" name="file-earmark" />
      New
    </SlMenuItem>
    <SlMenuItem>
      <sl-icon slot="prefix" name="folder" />
      Open
    </SlMenuItem>
    <SlDivider />
    <SlMenuItem>
      <sl-icon slot="prefix" name="gear" />
      Settings
    </SlMenuItem>
  </SlMenu>
</SlDropdown>
```

### Checkbox items

```tsx
<SlMenu>
  <SlMenuLabel>View</SlMenuLabel>
  <SlMenuItem type="checkbox" checked>Sidebar</SlMenuItem>
  <SlMenuItem type="checkbox">Minimap</SlMenuItem>
  <SlMenuItem type="checkbox" checked>Word Wrap</SlMenuItem>
</SlMenu>
```

### Submenus

```tsx
<SlMenu>
  <SlMenuItem>Edit</SlMenuItem>
  <SlMenuItem>
    More
    <SlMenu slot="submenu">
      <SlMenuItem>Option A</SlMenuItem>
      <SlMenuItem>Option B</SlMenuItem>
    </SlMenu>
  </SlMenuItem>
</SlMenu>
```

## Rules

- `checked` only works when `type="checkbox"` is set — omitting `type` will cause a console error
- Use `SlMenuLabel` for non-interactive group headings and `SlDivider` for separators
- Menus are typically used inside `SlDropdown`
