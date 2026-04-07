# Checkbox & Switch

Boolean form controls.

## Import

```tsx
import { SlCheckbox, SlSwitch } from '@stoovles/shoelace-make-kit';
```

## Checkbox

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | `false` | Checked state |
| `indeterminate` | `boolean` | `false` | Indeterminate state (overrides `checked` visually) |
| `disabled` | `boolean` | `false` | Disabled |
| `required` | `boolean` | `false` | Required for form validation |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Size |
| `helpText` | `string` | — | Help text below the checkbox |

### Events

| Event | Description |
|-------|-------------|
| `onSlChange` | Value changed |
| `onSlInput` | Value changed (fires on each interaction) |
| `onSlFocus` | Focused |
| `onSlBlur` | Blurred |
| `onSlInvalid` | Validation failed |

### Examples

```tsx
const [agreed, setAgreed] = useState(false);

<SlCheckbox checked={agreed} onSlChange={() => setAgreed(!agreed)}>
  I agree to the terms
</SlCheckbox>

<SlCheckbox indeterminate>Select all</SlCheckbox>

<SlCheckbox size="small">Small</SlCheckbox>
<SlCheckbox size="medium">Medium</SlCheckbox>
<SlCheckbox size="large">Large</SlCheckbox>
```

## Switch

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | `false` | On/off state |
| `disabled` | `boolean` | `false` | Disabled |
| `required` | `boolean` | `false` | Required for form validation |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Size |
| `helpText` | `string` | — | Help text below the switch |

### Events

Same as Checkbox: `onSlChange`, `onSlInput`, `onSlFocus`, `onSlBlur`, `onSlInvalid`

### Examples

```tsx
const [enabled, setEnabled] = useState(false);

<SlSwitch checked={enabled} onSlChange={() => setEnabled(!enabled)}>
  Notifications {enabled ? 'On' : 'Off'}
</SlSwitch>

<SlSwitch size="small">Small</SlSwitch>
<SlSwitch size="large">Large</SlSwitch>

<SlSwitch helpText="Receive email updates when changes are made">
  Email notifications
</SlSwitch>
```

## When to use which

- **Checkbox**: Agreement/consent, multi-select lists, opt-in features
- **Switch**: Binary settings that take immediate effect (e.g., dark mode, notifications)
