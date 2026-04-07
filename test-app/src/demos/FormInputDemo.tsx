import { useState } from 'react';
import {
  SlInput, SlTextarea, SlRange, SlColorPicker,
} from '@stoovles/shoelace-make-kit';

const sizes = ['small', 'medium', 'large'] as const;
const inputTypes = ['email', 'number', 'date', 'tel', 'url'] as const;

export function FormInputDemo() {
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const [rangeValue, setRangeValue] = useState(50);
  const [color, setColor] = useState('#3498db');

  return (
    <section>
      <h2 id="input">Input</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlInput label="Name" placeholder="Enter your name" />
      </div>

      <h3>Help Text</h3>
      <div className="demo-stack">
        <SlInput label="Email" type="email" placeholder="you@example.com" helpText="We'll never share your email." />
      </div>

      <h3>Clearable</h3>
      <div className="demo-stack">
        <SlInput
          label="Clearable"
          clearable
          value={inputValue}
          onSlInput={(e: Event) => setInputValue((e.target as HTMLInputElement).value)}
          onSlClear={() => setInputValue('')}
        />
      </div>

      <h3>Toggle Password</h3>
      <div className="demo-stack">
        <SlInput label="Password" type="password" passwordToggle placeholder="Enter password" />
      </div>

      <h3>Filled</h3>
      <div className="demo-stack">
        <SlInput label="Filled" placeholder="Type something" filled />
      </div>

      <h3>Disabled &amp; Readonly</h3>
      <div className="demo-stack">
        <SlInput label="Disabled" placeholder="Disabled" disabled />
        <SlInput label="Readonly" value="Readonly value" readonly />
      </div>

      <h3>Sizes</h3>
      <div className="demo-stack">
        {sizes.map((s) => (
          <SlInput key={s} size={s} label={`${s.charAt(0).toUpperCase() + s.slice(1)}`} placeholder={s} />
        ))}
      </div>

      <h3>Pill</h3>
      <div className="demo-stack">
        {sizes.map((s) => (
          <SlInput key={s} size={s} pill placeholder={`Pill ${s}`} />
        ))}
      </div>

      <h3>Prefix &amp; Suffix</h3>
      <div className="demo-stack">
        <SlInput placeholder="Small" size="small">
          <sl-icon name="house" slot="prefix" />
          <sl-icon name="chat" slot="suffix" />
        </SlInput>
        <SlInput placeholder="Medium" size="medium">
          <sl-icon name="house" slot="prefix" />
          <sl-icon name="chat" slot="suffix" />
        </SlInput>
        <SlInput placeholder="Amount" type="number">
          <span slot="prefix">$</span>
          <span slot="suffix">.00</span>
        </SlInput>
      </div>

      <h3>Input Types</h3>
      <div className="demo-stack">
        {inputTypes.map((t) => (
          <SlInput key={t} type={t} label={t.charAt(0).toUpperCase() + t.slice(1)} placeholder={`Enter ${t}`} />
        ))}
      </div>

      <h2 id="textarea">Textarea</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlTextarea label="Comments" placeholder="Write your comments here..." />
      </div>

      <h3>Rows</h3>
      <div className="demo-stack">
        <SlTextarea label="2 Rows" rows={2} placeholder="Two rows" />
        <SlTextarea label="6 Rows" rows={6} placeholder="Six rows" />
      </div>

      <h3>Help Text</h3>
      <div className="demo-stack">
        <SlTextarea label="Feedback" helpText="Please keep it under 200 characters." />
      </div>

      <h3>Disabled &amp; Readonly</h3>
      <div className="demo-stack">
        <SlTextarea label="Disabled" disabled placeholder="Disabled" />
        <SlTextarea label="Readonly" readonly value="This is readonly content." />
      </div>

      <h3>Sizes</h3>
      <div className="demo-stack">
        {sizes.map((s) => (
          <SlTextarea key={s} label={s.charAt(0).toUpperCase() + s.slice(1)} size={s} placeholder={s} rows={2} />
        ))}
      </div>

      <h3>Resize</h3>
      <div className="demo-stack">
        <SlTextarea label="None" resize="none" rows={2} />
        <SlTextarea label="Vertical" resize="vertical" rows={2} />
        <SlTextarea label="Auto" resize="auto" rows={2} placeholder="Type to expand..." value={textareaValue} onSlInput={(e: Event) => setTextareaValue((e.target as HTMLTextAreaElement).value)} />
      </div>

      <h2 id="range">Range</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlRange label="Volume" value={rangeValue} onSlChange={(e: Event) => setRangeValue(Number((e.target as HTMLInputElement).value))} />
        <p style={{ fontSize: 'var(--sl-font-size-small)', color: 'var(--sl-color-neutral-500)' }}>Value: {rangeValue}</p>
      </div>

      <h3>Min / Max / Step</h3>
      <div className="demo-stack">
        <SlRange label="Even numbers (0–10, step 2)" min={0} max={10} step={2} />
      </div>

      <h3>Disabled</h3>
      <div className="demo-stack">
        <SlRange label="Disabled" disabled value={50} />
      </div>

      <h3>Tooltip Placement</h3>
      <div className="demo-stack">
        <SlRange label="Top (default)" />
        <SlRange label="Bottom" tooltipPlacement="bottom" />
      </div>

      <h3>Help Text</h3>
      <div className="demo-stack">
        <SlRange label="Brightness" helpText="Adjust the screen brightness" />
      </div>

      <h2 id="color-picker">Color Picker</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlColorPicker label="Color" value={color} onSlChange={(e: Event) => setColor((e.target as any).value)} />
      </div>

      <h3>Sizes</h3>
      <div className="demo">
        <SlColorPicker label="Small" size="small" />
        <SlColorPicker label="Medium" size="medium" />
        <SlColorPicker label="Large" size="large" />
      </div>

      <h3>No Format Toggle</h3>
      <div className="demo">
        <SlColorPicker label="No toggle" noFormatToggle />
      </div>

      <h3>Inline</h3>
      <div className="demo-stack">
        <SlColorPicker label="Inline" inline />
      </div>

      <h3>Opacity</h3>
      <div className="demo">
        <SlColorPicker label="With opacity" opacity />
      </div>

      <h3>Swatches</h3>
      <div className="demo">
        <SlColorPicker label="Swatches" swatches="
          #d0021b; #f5a623; #f8e71c; #8b572a; #7ed321; #417505;
          #bd10e0; #9013fe; #4a90d9; #50e3c2; #b8e986; #000;
          #444; #888; #ccc; #fff
        " />
      </div>
    </section>
  );
}
