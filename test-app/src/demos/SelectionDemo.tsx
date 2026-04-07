import { useState } from 'react';
import {
  SlSelect, SlOption, SlCheckbox, SlSwitch,
  SlRadio, SlRadioButton, SlRadioGroup, SlRating, SlDivider,
} from '@stoovles/shoelace-make-kit';

const sizes = ['small', 'medium', 'large'] as const;

export function SelectionDemo() {
  const [selectVal, setSelectVal] = useState('');
  const [multiVal, setMultiVal] = useState<string[]>([]);
  const [checked, setChecked] = useState(true);
  const [switchOn, setSwitchOn] = useState(false);
  const [rating, setRating] = useState(3);

  return (
    <section>
      <h2 id="select">Select</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlSelect
          label="Favorite fruit"
          placeholder="Choose one"
          value={selectVal}
          onSlChange={(e: Event) => setSelectVal((e.target as any).value)}
          clearable
        >
          <SlOption value="apple">Apple</SlOption>
          <SlOption value="banana">Banana</SlOption>
          <SlOption value="cherry">Cherry</SlOption>
          <SlOption value="dragonfruit">Dragon Fruit</SlOption>
          <SlOption value="elderberry">Elderberry</SlOption>
        </SlSelect>
      </div>

      <h3>Help Text</h3>
      <div className="demo-stack">
        <SlSelect label="Experience" helpText="Tell us your skill level">
          <SlOption value="1">Beginner</SlOption>
          <SlOption value="2">Intermediate</SlOption>
          <SlOption value="3">Advanced</SlOption>
        </SlSelect>
      </div>

      <h3>Filled</h3>
      <div className="demo-stack">
        <SlSelect label="Filled" placeholder="Choose one" filled>
          <SlOption value="1">Option 1</SlOption>
          <SlOption value="2">Option 2</SlOption>
          <SlOption value="3">Option 3</SlOption>
        </SlSelect>
      </div>

      <h3>Placeholder</h3>
      <div className="demo-stack">
        <SlSelect placeholder="Select something...">
          <SlOption value="1">Option 1</SlOption>
          <SlOption value="2">Option 2</SlOption>
          <SlOption value="3">Option 3</SlOption>
        </SlSelect>
      </div>

      <h3>Disabled</h3>
      <div className="demo-stack">
        <SlSelect label="Disabled" disabled placeholder="Disabled">
          <SlOption value="1">Option 1</SlOption>
        </SlSelect>
      </div>

      <h3>Multiple</h3>
      <div className="demo-stack">
        <SlSelect
          label="Toppings"
          multiple
          clearable
          value={multiVal as any}
          onSlChange={(e: Event) => setMultiVal((e.target as any).value)}
        >
          <SlOption value="cheese">Cheese</SlOption>
          <SlOption value="pepperoni">Pepperoni</SlOption>
          <SlOption value="mushrooms">Mushrooms</SlOption>
          <SlOption value="olives">Olives</SlOption>
          <SlOption value="peppers">Peppers</SlOption>
        </SlSelect>
      </div>

      <h3>Sizes</h3>
      <div className="demo-stack">
        {sizes.map((s) => (
          <SlSelect key={s} size={s} label={s.charAt(0).toUpperCase() + s.slice(1)} placeholder={s}>
            <SlOption value="1">Option 1</SlOption>
            <SlOption value="2">Option 2</SlOption>
            <SlOption value="3">Option 3</SlOption>
          </SlSelect>
        ))}
      </div>

      <h3>Grouping Options</h3>
      <div className="demo-stack">
        <SlSelect label="Food" placeholder="Choose...">
          <small>Fruits</small>
          <SlOption value="apple">Apple</SlOption>
          <SlOption value="banana">Banana</SlOption>
          <SlDivider />
          <small>Vegetables</small>
          <SlOption value="broccoli">Broccoli</SlOption>
          <SlOption value="carrot">Carrot</SlOption>
        </SlSelect>
      </div>

      <h2 id="checkbox">Checkbox</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlCheckbox checked={checked} onSlChange={() => setChecked(!checked)}>
          Checked: {String(checked)}
        </SlCheckbox>
      </div>

      <h3>Indeterminate</h3>
      <div className="demo">
        <SlCheckbox indeterminate>Indeterminate</SlCheckbox>
      </div>

      <h3>Disabled</h3>
      <div className="demo">
        <SlCheckbox disabled>Disabled</SlCheckbox>
        <SlCheckbox checked disabled>Checked + Disabled</SlCheckbox>
      </div>

      <h3>Sizes</h3>
      <div className="demo">
        {sizes.map((s) => (
          <SlCheckbox key={s} size={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SlCheckbox>
        ))}
      </div>

      <h3>Help Text</h3>
      <div className="demo-stack">
        <SlCheckbox helpText="You agree to our terms and conditions">I agree</SlCheckbox>
      </div>

      <h2 id="switch">Switch</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlSwitch checked={switchOn} onSlChange={() => setSwitchOn(!switchOn)}>
          {switchOn ? 'On' : 'Off'}
        </SlSwitch>
      </div>

      <h3>Sizes</h3>
      <div className="demo">
        {sizes.map((s) => (
          <SlSwitch key={s} size={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SlSwitch>
        ))}
      </div>

      <h3>Help Text</h3>
      <div className="demo-stack">
        <SlSwitch helpText="Receive email notifications when changes are made">Notifications</SlSwitch>
      </div>

      <h3>Disabled</h3>
      <div className="demo">
        <SlSwitch disabled>Disabled</SlSwitch>
        <SlSwitch checked disabled>Checked + Disabled</SlSwitch>
      </div>

      <h2 id="radio">Radio &amp; Radio Group</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlRadioGroup label="Select an option" name="radio-basic" value="1">
          <SlRadio value="1">Option 1</SlRadio>
          <SlRadio value="2">Option 2</SlRadio>
          <SlRadio value="3">Option 3</SlRadio>
        </SlRadioGroup>
      </div>

      <h3>Help Text</h3>
      <div className="demo-stack">
        <SlRadioGroup label="Priority" name="radio-help" helpText="Choose the urgency level">
          <SlRadio value="low">Low</SlRadio>
          <SlRadio value="medium">Medium</SlRadio>
          <SlRadio value="high">High</SlRadio>
        </SlRadioGroup>
      </div>

      <h3>Disabled</h3>
      <div className="demo-stack">
        <SlRadioGroup label="Disabled" name="radio-disabled" value="1">
          <SlRadio value="1" disabled>Option 1</SlRadio>
          <SlRadio value="2">Option 2</SlRadio>
          <SlRadio value="3">Option 3</SlRadio>
        </SlRadioGroup>
      </div>

      <h3>Radio Buttons</h3>
      <div className="demo-stack">
        <SlRadioGroup label="View" name="radio-button" value="list">
          <SlRadioButton value="grid">
            <sl-icon slot="prefix" name="grid" />
            Grid
          </SlRadioButton>
          <SlRadioButton value="list">
            <sl-icon slot="prefix" name="list-ul" />
            List
          </SlRadioButton>
          <SlRadioButton value="tile">
            <sl-icon slot="prefix" name="image" />
            Tile
          </SlRadioButton>
        </SlRadioGroup>
      </div>

      <h3>Radio Button Sizes</h3>
      <div className="demo-stack">
        {sizes.map((s) => (
          <SlRadioGroup key={s} label={s.charAt(0).toUpperCase() + s.slice(1)} name={`radio-btn-${s}`} value="1">
            <SlRadioButton size={s} value="1">Option 1</SlRadioButton>
            <SlRadioButton size={s} value="2">Option 2</SlRadioButton>
            <SlRadioButton size={s} value="3">Option 3</SlRadioButton>
          </SlRadioGroup>
        ))}
      </div>

      <h2 id="rating">Rating</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlRating label="Rating" value={rating} onSlChange={(e: Event) => setRating(Number((e.target as any).value))} />
        <span style={{ fontSize: 'var(--sl-font-size-small)', marginLeft: '0.5rem' }}>{rating}/5</span>
      </div>

      <h3>Max Value</h3>
      <div className="demo">
        <SlRating label="Rating" max={10} value={7} />
      </div>

      <h3>Precision</h3>
      <div className="demo">
        <SlRating label="Rating" precision={0.5} value={2.5} />
      </div>

      <h3>Readonly</h3>
      <div className="demo">
        <SlRating label="Rating" readonly value={4} />
      </div>

      <h3>Disabled</h3>
      <div className="demo">
        <SlRating label="Rating" disabled value={3} />
      </div>

      <h3>Symbol</h3>
      <div className="demo">
        <SlRating label="Rating" value={3} getSymbol={() => '<sl-icon name="heart-fill"></sl-icon>'} />
      </div>
    </section>
  );
}
