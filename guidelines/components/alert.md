# Alert

`SlAlert` — Inline messages and toast notifications.

## Import

```tsx
import { SlAlert, SlIcon } from '@stoovles/shoelace-make-kit';
```

## Variants

| Variant | Use for |
|---------|---------|
| `primary` | Informational messages |
| `success` | Success / confirmation |
| `neutral` | General notices |
| `warning` | Caution messages |
| `danger` | Errors / destructive alerts |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'success' \| 'neutral' \| 'warning' \| 'danger'` | `'primary'` | Visual variant |
| `open` | `boolean` | `false` | Whether the alert is visible |
| `closable` | `boolean` | `false` | Show a close button |
| `duration` | `number` | `Infinity` | Auto-close after ms (resets on hover) |
| `countdown` | `'rtl' \| 'ltr'` | — | Show remaining time indicator |

## Events

| Event | Description |
|-------|-------------|
| `onSlShow` | Alert opens |
| `onSlAfterShow` | Open animation complete |
| `onSlHide` | Alert closes |
| `onSlAfterHide` | Close animation complete |

## Slots

| Slot | Description |
|------|-------------|
| (default) | Alert message content |
| `icon` | Icon shown at the start — use `<SlIcon slot="icon" />` |

## Examples

### Inline alert

```tsx
<SlAlert variant="success" open>
  <SlIcon slot="icon" name="check2-circle" />
  <strong>Changes saved!</strong><br />
  Your settings have been updated.
</SlAlert>
```

### Closable alert with state

```tsx
const [open, setOpen] = useState(true);

<SlAlert variant="primary" open={open} closable onSlAfterHide={() => setOpen(false)}>
  <SlIcon slot="icon" name="info-circle" />
  You can dismiss this alert.
</SlAlert>
```

### Auto-closing alert

```tsx
<SlAlert variant="warning" open={show} duration={3000} closable onSlAfterHide={() => setShow(false)}>
  <SlIcon slot="icon" name="exclamation-triangle" />
  This will auto-close in 3 seconds.
</SlAlert>
```

### Toast notification

Use a ref to call the `.toast()` method:

```tsx
const alertRef = useRef(null);

<SlButton onClick={() => alertRef.current.toast()}>Show Toast</SlButton>

<SlAlert ref={alertRef} variant="primary" duration={3000} closable>
  <SlIcon slot="icon" name="info-circle" />
  This is a toast notification.
</SlAlert>
```

## Standard icon pairings

- `primary` → `info-circle`
- `success` → `check2-circle`
- `neutral` → `gear`
- `warning` → `exclamation-triangle`
- `danger` → `exclamation-octagon`
