# SlCard

## When to use

Use `SlCard` as a content container to group related information. Cards provide a bordered surface with optional header, footer, and image areas.

## Import

```tsx
import { SlCard } from '@stoovles/shoelace-make-kit';
```

## Props

SlCard has no configurable props. All content is placed via slots.

## Events

SlCard emits no events.

## Slots

| Slot | Description |
|------|-------------|
| (default) | Card body content |
| `header` | Card header — typically a title or heading |
| `footer` | Card footer — typically actions or metadata |
| `image` | Card image — rendered at the top before the header |

## Examples

```tsx
{/* Basic card */}
<SlCard>
  <p>Simple card content</p>
</SlCard>

{/* Card with header and footer */}
<SlCard>
  <div slot="header">
    <strong>Card Title</strong>
  </div>
  <p>Card body with some content.</p>
  <div slot="footer">
    <SlButton variant="primary">Action</SlButton>
  </div>
</SlCard>

{/* Card with image */}
<SlCard>
  <img slot="image" src="https://via.placeholder.com/400x200" alt="Placeholder" />
  <strong>Image Card</strong>
  <p>A card with a header image.</p>
</SlCard>

{/* Styled card */}
<SlCard style={{ maxWidth: '400px' }}>
  <div slot="header">
    <strong>Settings</strong>
  </div>
  <p>Adjust your preferences below.</p>
  <div slot="footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
    <SlButton variant="default">Cancel</SlButton>
    <SlButton variant="primary">Save</SlButton>
  </div>
</SlCard>
```

## Layout

Cards are `display: inline-flex` by default. To make them full-width:

```tsx
<SlCard style={{ width: '100%' }}>...</SlCard>
```

## Rules

- Use the `header` slot for titles, not a bare `<h2>` in the body
- Use the `footer` slot for action buttons
- Cards have no built-in padding between the header/body/footer — each slot area has its own padding
