# SlInput

## When to use

Use `SlInput` for single-line text entry — names, emails, passwords, searches, numbers, dates. Always use `SlInput` instead of a raw `<input>` element.

## Import

```tsx
import { SlInput } from '@stoovles/shoelace-make-kit';
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'date' \| 'datetime-local' \| 'email' \| 'number' \| 'password' \| 'search' \| 'tel' \| 'text' \| 'time' \| 'url'` | `'text'` | Input type |
| `name` | `string` | — | Form field name |
| `value` | `string` | `''` | Current value |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Input size |
| `label` | `string` | — | Label text above the input |
| `helpText` | `string` | — | Help text below the input |
| `placeholder` | `string` | — | Placeholder text |
| `clearable` | `boolean` | `false` | Shows clear button when input has value |
| `disabled` | `boolean` | `false` | Disables the input |
| `readonly` | `boolean` | `false` | Makes input read-only |
| `required` | `boolean` | `false` | Required for form validation |
| `filled` | `boolean` | `false` | Filled visual style (background instead of border) |
| `pill` | `boolean` | `false` | Rounded pill shape |
| `passwordToggle` | `boolean` | `false` | Show/hide toggle for password fields |
| `passwordVisible` | `boolean` | `false` | Initial visibility of password |
| `noSpinButtons` | `boolean` | `false` | Hides spin buttons on number inputs |
| `pattern` | `string` | — | Regex validation pattern |
| `minlength` | `number` | — | Minimum character length |
| `maxlength` | `number` | — | Maximum character length |
| `min` | `number \| string` | — | Minimum value (for number/date) |
| `max` | `number \| string` | — | Maximum value (for number/date) |
| `step` | `number \| 'any'` | — | Step increment (for number) |
| `autocomplete` | `string` | — | Browser autocomplete hint |
| `autofocus` | `boolean` | `false` | Auto-focus on mount |
| `inputmode` | `string` | — | Virtual keyboard hint |

## Events

| Event prop | Fires when |
|-----------|------------|
| `onSlInput` | Value changes (every keystroke) |
| `onSlChange` | Value is committed (blur or Enter) |
| `onSlClear` | Clear button is clicked |
| `onSlFocus` | Input receives focus |
| `onSlBlur` | Input loses focus |
| `onSlInvalid` | Form validation fails |

## Slots

| Slot | Description |
|------|-------------|
| `label` | Custom label content (overrides `label` prop) |
| `prefix` | Content before the input (e.g., icon) |
| `suffix` | Content after the input (e.g., icon) |
| `clear-icon` | Custom clear button icon |
| `help-text` | Custom help text (overrides `helpText` prop) |

## Examples

```tsx
{/* Basic text input */}
<SlInput label="Name" placeholder="Enter your name" />

{/* Controlled with events */}
const [value, setValue] = useState('');
<SlInput
  label="Email"
  type="email"
  value={value}
  onSlInput={(e) => setValue((e.target as HTMLInputElement).value)}
  onSlChange={() => console.log('committed:', value)}
/>

{/* Clearable with help text */}
<SlInput
  label="Search"
  type="search"
  clearable
  helpText="Search by name or ID"
  onSlClear={() => setValue('')}
/>

{/* Password with toggle */}
<SlInput label="Password" type="password" passwordToggle />

{/* Number with constraints */}
<SlInput label="Quantity" type="number" min={0} max={100} step={1} />

{/* Filled style */}
<SlInput label="Filled input" filled placeholder="Background style" />
```

## Reading the value

Access `event.target.value` in event handlers. With TypeScript, cast the target:

```tsx
onSlInput={(e) => {
  const target = e.target as HTMLInputElement;
  setValue(target.value);
}}
```

## Rules

- Use `onSlInput` for real-time updates (typing), `onSlChange` for committed updates (blur/Enter)
- Always provide a `label` for accessibility
- Use `helpText` for guidance, not error messages (use form validation for errors)
