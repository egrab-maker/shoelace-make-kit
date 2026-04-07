# SlSelect + SlOption

## When to use

Use `SlSelect` when the user must choose from a predefined set of options. Use `SlOption` for each selectable item within the select.

## Import

```tsx
import { SlSelect, SlOption } from '@stoovles/shoelace-make-kit';
```

## SlSelect props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | — | Form field name |
| `value` | `string \| string[]` | `''` | Selected value(s) |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Select size |
| `label` | `string` | — | Label text |
| `helpText` | `string` | — | Help text below the select |
| `placeholder` | `string` | — | Placeholder when no selection |
| `multiple` | `boolean` | `false` | Allow multiple selections |
| `maxOptionsVisible` | `number` | `3` | Max tags shown in multi-select |
| `clearable` | `boolean` | `false` | Shows clear button |
| `disabled` | `boolean` | `false` | Disables the select |
| `required` | `boolean` | `false` | Required for validation |
| `open` | `boolean` | `false` | Whether dropdown is open |
| `hoist` | `boolean` | `false` | Hoist dropdown to body (for overflow containers) |
| `filled` | `boolean` | `false` | Filled visual style |
| `pill` | `boolean` | `false` | Rounded pill shape |
| `placement` | `'top' \| 'bottom'` | `'bottom'` | Dropdown placement |

## SlSelect events

| Event prop | Fires when |
|-----------|------------|
| `onSlChange` | Selection changes (value committed) |
| `onSlInput` | Selection changes (every change) |
| `onSlClear` | Clear button clicked |
| `onSlFocus` | Select receives focus |
| `onSlBlur` | Select loses focus |
| `onSlInvalid` | Form validation fails |
| `onSlShow` | Dropdown starts to open |
| `onSlAfterShow` | Dropdown is fully open |
| `onSlHide` | Dropdown starts to close |
| `onSlAfterHide` | Dropdown is fully closed |

## SlSelect slots

| Slot | Description |
|------|-------------|
| (default) | SlOption elements |
| `label` | Custom label content |
| `prefix` | Content before the display value |
| `suffix` | Content after the display value |
| `clear-icon` | Custom clear button icon |
| `expand-icon` | Custom expand/collapse icon |
| `help-text` | Custom help text |

## SlOption props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | `''` | The option's value |
| `disabled` | `boolean` | `false` | Disables the option |

## SlOption slots

| Slot | Description |
|------|-------------|
| (default) | Option label text |
| `prefix` | Content before the label |
| `suffix` | Content after the label |

## Examples

```tsx
{/* Basic single select */}
<SlSelect label="Favorite Fruit" placeholder="Choose one...">
  <SlOption value="apple">Apple</SlOption>
  <SlOption value="banana">Banana</SlOption>
  <SlOption value="cherry">Cherry</SlOption>
</SlSelect>

{/* Controlled */}
const [fruit, setFruit] = useState('');
<SlSelect
  label="Fruit"
  value={fruit}
  onSlChange={(e) => setFruit((e.target as any).value)}
  clearable
>
  <SlOption value="apple">Apple</SlOption>
  <SlOption value="banana">Banana</SlOption>
</SlSelect>

{/* Multiple selection */}
const [fruits, setFruits] = useState<string[]>([]);
<SlSelect
  label="Fruits"
  multiple
  value={fruits}
  onSlChange={(e) => setFruits((e.target as any).value)}
  clearable
  maxOptionsVisible={2}
>
  <SlOption value="apple">Apple</SlOption>
  <SlOption value="banana">Banana</SlOption>
  <SlOption value="cherry">Cherry</SlOption>
  <SlOption value="grape">Grape</SlOption>
</SlSelect>

{/* With help text and filled style */}
<SlSelect label="Size" helpText="Choose your preferred size" filled>
  <SlOption value="s">Small</SlOption>
  <SlOption value="m">Medium</SlOption>
  <SlOption value="l">Large</SlOption>
</SlSelect>
```

## Reading the value

```tsx
onSlChange={(e) => {
  const target = e.target as any;
  // Single: target.value is a string
  // Multiple: target.value is a string[]
  setValue(target.value);
}}
```

## Rules

- Every `SlSelect` must contain `SlOption` children
- Use `hoist` when the select is inside a container with `overflow: hidden`
- Always provide a `label` for accessibility
- For multi-select, `value` is a `string[]`, not a comma-separated string
