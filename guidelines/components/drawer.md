# Drawer

`SlDrawer` — Slide-out panel from any edge.

## Import

```tsx
import { SlDrawer, SlButton } from '@stoovles/shoelace-make-kit';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | `false` | Whether the drawer is open |
| `label` | `string` | — | Title in the header |
| `placement` | `'start' \| 'end' \| 'top' \| 'bottom'` | `'end'` | Slide direction |
| `contained` | `boolean` | `false` | Contained within parent (no fixed overlay) |
| `noHeader` | `boolean` | `false` | Hide the header |

## Events

| Event | Description |
|-------|-------------|
| `onSlShow` | Drawer opens |
| `onSlAfterShow` | Open animation complete |
| `onSlHide` | Drawer closes |
| `onSlAfterHide` | Close animation complete |
| `onSlRequestClose` | User requests close (overlay click, Escape, close button). Call `setOpen(false)` here. |
| `onSlInitialFocus` | First element receives focus — prevent default to customize |

## Slots

| Slot | Description |
|------|-------------|
| (default) | Drawer body content |
| `label` | Custom header (overrides `label` prop) |
| `header-actions` | Actions next to the close button |
| `footer` | Footer content (buttons, etc.) |

## Examples

### Basic

```tsx
const [open, setOpen] = useState(false);

<SlButton onClick={() => setOpen(true)}>Open Drawer</SlButton>

<SlDrawer label="Settings" open={open} onSlRequestClose={() => setOpen(false)}>
  <p>Drawer content here.</p>
  <SlButton slot="footer" variant="primary" onClick={() => setOpen(false)}>
    Done
  </SlButton>
</SlDrawer>
```

### Placement

```tsx
<SlDrawer label="Left Panel" placement="start" open={open} onSlRequestClose={() => setOpen(false)}>
  This slides in from the start (left in LTR).
</SlDrawer>

<SlDrawer label="Top Panel" placement="top" open={open} onSlRequestClose={() => setOpen(false)}>
  This slides down from the top.
</SlDrawer>
```

## Rules

- Always control `open` via React state — never set it as a static attribute
- Always handle `onSlRequestClose` to close the drawer (same pattern as `SlDialog`)
- `start`/`end` are locale-aware (left/right in LTR, reversed in RTL)
