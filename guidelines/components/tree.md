# Tree

`SlTree`, `SlTreeItem` — Hierarchical tree view.

## Import

```tsx
import { SlTree, SlTreeItem, SlIcon } from '@stoovles/shoelace-make-kit';
```

## Tree Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `selection` | `'single' \| 'multiple' \| 'leaf'` | `'single'` | Selection mode |

## Tree Events

| Event | Description |
|-------|-------------|
| `onSlSelectionChange` | Selection changed. `e.detail.selection` is an array of selected `SlTreeItem` elements. |

## Tree Item Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `expanded` | `boolean` | `false` | Whether the item is expanded (when it has children) |
| `selected` | `boolean` | `false` | Whether the item is selected |
| `disabled` | `boolean` | `false` | Disabled state |
| `lazy` | `boolean` | `false` | Lazy-load children on expand |

## Tree Item Events

| Event | Description |
|-------|-------------|
| `onSlExpand` | Item expands |
| `onSlAfterExpand` | Expand animation complete |
| `onSlCollapse` | Item collapses |
| `onSlAfterCollapse` | Collapse animation complete |
| `onSlLazyLoad` | Lazy item expanded for the first time — load children here |
| `onSlLazyChange` | Lazy item's loading state changed |

## Tree Item Slots

| Slot | Description |
|------|-------------|
| (default) | Label text and nested `SlTreeItem` children |
| `expand-icon` | Custom icon for expanded state |
| `collapse-icon` | Custom icon for collapsed state |

## Examples

### Basic

```tsx
<SlTree>
  <SlTreeItem>
    Documents
    <SlTreeItem>Resume.pdf</SlTreeItem>
    <SlTreeItem>Cover Letter.docx</SlTreeItem>
  </SlTreeItem>
  <SlTreeItem>
    Photos
    <SlTreeItem>vacation.jpg</SlTreeItem>
    <SlTreeItem>profile.png</SlTreeItem>
  </SlTreeItem>
</SlTree>
```

### Multiple selection

```tsx
<SlTree selection="multiple">
  <SlTreeItem>
    Fruits
    <SlTreeItem>Apple</SlTreeItem>
    <SlTreeItem>Banana</SlTreeItem>
  </SlTreeItem>
</SlTree>
```

### Leaf selection only

```tsx
<SlTree selection="leaf">
  <SlTreeItem>
    Settings
    <SlTreeItem>General</SlTreeItem>
    <SlTreeItem>Privacy</SlTreeItem>
  </SlTreeItem>
</SlTree>
```

### With icons

```tsx
<SlTree>
  <SlTreeItem expanded>
    <SlIcon name="folder" slot="expand-icon" />
    <SlIcon name="folder2-open" slot="collapse-icon" />
    src
    <SlTreeItem>
      <SlIcon name="file-earmark-code" />
      index.ts
    </SlTreeItem>
  </SlTreeItem>
</SlTree>
```

## Selection modes

- `single` — One item at a time
- `multiple` — Checkbox-style, multiple items
- `leaf` — Only leaf nodes (no folders) are selectable
