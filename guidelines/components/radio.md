# Radio & Radio Group

Single-selection controls.

## Import

```tsx
import { SlRadioGroup, SlRadio, SlRadioButton } from '@stoovles/shoelace-make-kit';
```

## Radio Group (container)

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Group label (required for accessibility) |
| `name` | `string` | — | Form field name |
| `value` | `string` | — | Currently selected value |
| `helpText` | `string` | — | Help text below the group |
| `required` | `boolean` | `false` | Required for form validation |

### Events

| Event | Description |
|-------|-------------|
| `onSlChange` | Selection changed |
| `onSlInput` | Selection changed (fires with each interaction) |
| `onSlInvalid` | Validation failed |

## Radio (standard)

Use inside `SlRadioGroup`. Each `SlRadio` needs a `value` prop.

```tsx
<SlRadioGroup label="Size" name="size" value="medium">
  <SlRadio value="small">Small</SlRadio>
  <SlRadio value="medium">Medium</SlRadio>
  <SlRadio value="large">Large</SlRadio>
</SlRadioGroup>
```

## Radio Button (toggle-button style)

Use inside `SlRadioGroup` for a button-group appearance.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Option value |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Size |
| `disabled` | `boolean` | `false` | Disabled |
| `pill` | `boolean` | `false` | Rounded pill shape |

### Slots

| Slot | Description |
|------|-------------|
| (default) | Button label |
| `prefix` | Content before the label (e.g., icon) |
| `suffix` | Content after the label |

```tsx
<SlRadioGroup label="View" name="view" value="list">
  <SlRadioButton value="grid">
    <sl-icon slot="prefix" name="grid" />
    Grid
  </SlRadioButton>
  <SlRadioButton value="list">
    <sl-icon slot="prefix" name="list-ul" />
    List
  </SlRadioButton>
</SlRadioGroup>
```

## Controlled example

```tsx
const [value, setValue] = useState('option1');

<SlRadioGroup
  label="Priority"
  value={value}
  onSlChange={(e) => setValue(e.target.value)}
>
  <SlRadio value="low">Low</SlRadio>
  <SlRadio value="medium">Medium</SlRadio>
  <SlRadio value="high">High</SlRadio>
</SlRadioGroup>
```

## When to use which

- **SlRadio**: Standard radio buttons, vertically stacked
- **SlRadioButton**: Horizontal toggle group, toolbar-style selection
