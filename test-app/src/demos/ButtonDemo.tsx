import { SlButton, SlButtonGroup, SlIconButton, SlTooltip } from '@stoovles/shoelace-make-kit';

const variants = ['default', 'primary', 'success', 'neutral', 'warning', 'danger', 'text'] as const;
const sizes = ['small', 'medium', 'large'] as const;

export function ButtonDemo() {
  return (
    <section>
      <h2 id="button">Button</h2>

      <h3>Variants</h3>
      <div className="demo">
        {variants.map((v) => (
          <SlButton key={v} variant={v}>
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </SlButton>
        ))}
      </div>

      <h3>Outline</h3>
      <div className="demo">
        {variants.filter((v) => v !== 'text').map((v) => (
          <SlButton key={v} variant={v} outline>
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </SlButton>
        ))}
      </div>

      <h3>Sizes</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        {sizes.map((s) => (
          <SlButton key={s} variant="primary" size={s}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </SlButton>
        ))}
      </div>

      <h3>Pill</h3>
      <div className="demo">
        {sizes.map((s) => (
          <SlButton key={s} variant="primary" size={s} pill>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </SlButton>
        ))}
      </div>

      <h3>Circle</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        {sizes.map((s) => (
          <SlButton key={s} variant="default" size={s} circle>
            <sl-icon name="gear" />
          </SlButton>
        ))}
      </div>

      <h3>Loading</h3>
      <div className="demo">
        <SlButton variant="default" loading>Default</SlButton>
        <SlButton variant="primary" loading>Primary</SlButton>
        <SlButton variant="success" loading>Success</SlButton>
      </div>

      <h3>Disabled</h3>
      <div className="demo">
        <SlButton variant="default" disabled>Default</SlButton>
        <SlButton variant="primary" disabled>Primary</SlButton>
        <SlButton variant="success" disabled>Success</SlButton>
      </div>

      <h3>Link Buttons</h3>
      <div className="demo">
        <SlButton variant="default" href="https://shoelace.style" target="_blank">Default</SlButton>
        <SlButton variant="primary" href="https://shoelace.style" target="_blank">Primary</SlButton>
      </div>

      <h3>Prefix &amp; Suffix</h3>
      <div className="demo">
        <SlButton variant="default" size="small">
          <sl-icon slot="prefix" name="gear" />
          Settings
        </SlButton>
        <SlButton variant="default" size="small">
          Refresh
          <sl-icon slot="suffix" name="arrow-counterclockwise" />
        </SlButton>
        <SlButton variant="default" size="small">
          <sl-icon slot="prefix" name="link-45deg" />
          Open Link
          <sl-icon slot="suffix" name="box-arrow-up-right" />
        </SlButton>
      </div>

      <h3>Caret</h3>
      <div className="demo">
        <SlButton variant="default" size="small" caret>Small</SlButton>
        <SlButton variant="default" size="medium" caret>Medium</SlButton>
        <SlButton variant="default" size="large" caret>Large</SlButton>
      </div>

      <h2 id="button-group">Button Group</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlButtonGroup label="Alignment">
          <SlButton>Left</SlButton>
          <SlButton>Center</SlButton>
          <SlButton>Right</SlButton>
        </SlButtonGroup>
      </div>

      <h3>Sizes</h3>
      <div className="demo-stack">
        {sizes.map((s) => (
          <SlButtonGroup key={s} label={`Size ${s}`}>
            <SlButton size={s}>Left</SlButton>
            <SlButton size={s}>Center</SlButton>
            <SlButton size={s}>Right</SlButton>
          </SlButtonGroup>
        ))}
      </div>

      <h3>Toolbar</h3>
      <div className="demo" style={{ alignItems: 'center', gap: 'var(--sl-spacing-x-small)' }}>
        <SlButtonGroup label="History">
          <SlTooltip content="Undo"><SlButton><sl-icon name="arrow-counterclockwise" /></SlButton></SlTooltip>
          <SlTooltip content="Redo"><SlButton><sl-icon name="arrow-clockwise" /></SlButton></SlTooltip>
        </SlButtonGroup>
        <SlButtonGroup label="Formatting">
          <SlTooltip content="Bold"><SlButton><sl-icon name="type-bold" /></SlButton></SlTooltip>
          <SlTooltip content="Italic"><SlButton><sl-icon name="type-italic" /></SlButton></SlTooltip>
          <SlTooltip content="Underline"><SlButton><sl-icon name="type-underline" /></SlButton></SlTooltip>
        </SlButtonGroup>
      </div>

      <h2 id="icon-button">Icon Button</h2>

      <h3>Basic</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlIconButton name="gear" label="Settings" />
        <SlIconButton name="pencil" label="Edit" />
        <SlIconButton name="trash" label="Delete" />
      </div>

      <h3>Sizes</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlIconButton name="pencil" label="Edit" style={{ fontSize: '1rem' }} />
        <SlIconButton name="pencil" label="Edit" style={{ fontSize: '1.5rem' }} />
        <SlIconButton name="pencil" label="Edit" style={{ fontSize: '2rem' }} />
        <SlIconButton name="pencil" label="Edit" style={{ fontSize: '2.5rem' }} />
      </div>

      <h3>Disabled</h3>
      <div className="demo">
        <SlIconButton name="gear" label="Settings" disabled />
      </div>
    </section>
  );
}
