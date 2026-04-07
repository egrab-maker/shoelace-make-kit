# Textarea

`SlTextarea` — Multi-line text input.

## Import

```tsx
import { SlTextarea } from '@stoovles/shoelace-make-kit';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | `''` | Current value |
| `label` | `string` | — | Label text |
| `helpText` | `string` | — | Help text below the field |
| `placeholder` | `string` | — | Placeholder text |
| `rows` | `number` | `4` | Visible rows |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Size |
| `filled` | `boolean` | `false` | Filled variant |
| `disabled` | `boolean` | `false` | Disabled |
| `readonly` | `boolean` | `false` | Readonly |
| `resize` | `'none' \| 'vertical' \| 'auto'` | `'vertical'` | Resize behavior |
| `minlength` | `number` | — | Minimum character length |
| `maxlength` | `number` | — | Maximum character length |
| `required` | `boolean` | `false` | Required for validation |

## Events

| Event | Description |
|-------|-------------|
| `onSlInput` | Value changes (fires on each keystroke) |
| `onSlChange` | Value committed (on blur) |
| `onSlFocus` | Focused |
| `onSlBlur` | Blurred |
| `onSlInvalid` | Validation failed |

## Slots

| Slot | Description |
|------|-------------|
| `label` | Custom label content |
| `help-text` | Custom help text content |

## Examples

### Controlled

```tsx
const [value, setValue] = useState('');

<SlTextarea
  label="Comments"
  value={value}
  onSlInput={(e) => setValue(e.target.value)}
/>
```

### Auto-resize

```tsx
<SlTextarea label="Auto-expanding" resize="auto" rows={2} />
```

### Sizes

```tsx
<SlTextarea label="Small" size="small" />
<SlTextarea label="Medium" size="medium" />
<SlTextarea label="Large" size="large" />
```

## Rules

- Use `onSlInput` for real-time value tracking, `onSlChange` for committed values
- `resize="auto"` grows the textarea as the user types
