# SlDialog

## When to use

Use `SlDialog` for modal overlays that require user attention — confirmations, forms, detail views. The dialog displays over a backdrop overlay and traps focus.

## Import

```tsx
import { SlDialog } from '@stoovles/shoelace-make-kit';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | `false` | Controls dialog visibility |
| `label` | `string` | — | Dialog title (shown in header, used for accessibility) |
| `noHeader` | `boolean` | `false` | Hides the header (title + close button) |

## Events

| Event prop | Fires when |
|-----------|------------|
| `onSlShow` | Dialog starts to open |
| `onSlAfterShow` | Dialog is fully open (animation complete) |
| `onSlHide` | Dialog starts to close |
| `onSlAfterHide` | Dialog is fully closed (animation complete) |
| `onSlInitialFocus` | Dialog is about to focus the first element — cancelable |
| `onSlRequestClose` | User requests close (close button, overlay click, or Escape). **Cancelable.** Has `detail.source` |

## Slots

| Slot | Description |
|------|-------------|
| (default) | Dialog body content |
| `label` | Custom title content (overrides `label` prop) |
| `header-actions` | Actions next to the close button in the header |
| `footer` | Footer content (typically action buttons) |

## The `sl-request-close` event

This is the most important event. It fires when the user attempts to close the dialog via:
- Clicking the X close button (`source: 'close-button'`)
- Clicking the overlay backdrop (`source: 'overlay'`)
- Pressing Escape (`source: 'keyboard'`)

You **must** handle this event to close the dialog by setting `open` to `false`:

```tsx
const [open, setOpen] = useState(false);

<SlDialog
  open={open}
  label="Confirm"
  onSlRequestClose={() => setOpen(false)}
>
  Are you sure?
  <div slot="footer">
    <SlButton variant="primary" onClick={() => setOpen(false)}>Yes</SlButton>
  </div>
</SlDialog>
```

To **prevent** closing (e.g., confirm before discard):

```tsx
onSlRequestClose={(e) => {
  const event = e as CustomEvent<{ source: string }>;
  if (event.detail.source === 'overlay') {
    event.preventDefault(); // prevent closing on overlay click
  } else {
    setOpen(false);
  }
}}
```

## Examples

```tsx
{/* Basic dialog */}
const [open, setOpen] = useState(false);

<SlButton onClick={() => setOpen(true)}>Open</SlButton>

<SlDialog
  label="My Dialog"
  open={open}
  onSlRequestClose={() => setOpen(false)}
>
  <p>Dialog content goes here.</p>
  <SlButton slot="footer" variant="primary" onClick={() => setOpen(false)}>
    Close
  </SlButton>
</SlDialog>

{/* With header actions */}
<SlDialog label="Settings" open={open} onSlRequestClose={() => setOpen(false)}>
  <SlButton slot="header-actions" variant="text" size="small">
    Reset
  </SlButton>
  <p>Settings form here...</p>
  <div slot="footer" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
    <SlButton variant="default" onClick={() => setOpen(false)}>Cancel</SlButton>
    <SlButton variant="primary" onClick={handleSave}>Save</SlButton>
  </div>
</SlDialog>
```

## CSS custom properties

| Property | Description |
|----------|-------------|
| `--width` | Dialog width (default: `31rem`) |
| `--header-spacing` | Header padding |
| `--body-spacing` | Body padding |
| `--footer-spacing` | Footer padding |

```tsx
<SlDialog label="Wide" open={open} style={{ '--width': '50rem' } as React.CSSProperties}>
  ...
</SlDialog>
```

## Rules

- ALWAYS handle `onSlRequestClose` — the dialog does not close itself
- Use the `footer` slot for action buttons
- Place the primary action button on the right side of the footer
- Use `label` for the dialog title — it's used by screen readers
