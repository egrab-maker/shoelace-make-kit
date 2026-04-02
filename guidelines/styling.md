# Styling Shoelace Components

## Shadow DOM boundary

Shoelace components use Shadow DOM for style encapsulation. This means their internal elements are not reachable by external CSS selectors or utility classes.

## What works

1. **Component props** — use `variant`, `size`, `pill`, `outline`, etc. to control appearance
2. **CSS custom properties** — Shoelace tokens (e.g., `--sl-color-primary-600`) flow through Shadow DOM via inheritance. Override them on a parent or the component host.
3. **`::part()` selectors** — target exposed internal parts (e.g., `sl-button::part(base)`)
4. **`className` / `style` on the host** — applies to the custom element's host node. Use for layout: `display`, `margin`, `width`, `flex`, `grid` placement.

## What does NOT work

- Tailwind utility classes on component internals (e.g., `<SlButton className="bg-red-500">` will not change the button's background — `bg-red-500` applies to the host, not the shadow button)
- Descendant selectors reaching inside Shadow DOM
- Setting `color` or `font-size` via className and expecting it to affect internal text (some properties inherit through Shadow DOM, but not reliably for all components)

## Recommended approach

Use component props for all visual configuration. Reserve `className` / `style` for layout and spacing of the host element:

```tsx
<SlButton variant="primary" size="large">Styled via props</SlButton>

<SlInput
  style={{ width: '100%', marginBottom: 'var(--sl-spacing-medium)' }}
  label="Full width input"
/>
```

## Customizing theme tokens

Override Shoelace CSS custom properties to change the visual system globally:

```css
:root {
  --sl-color-primary-600: hsl(262, 83%, 58%);
  /* Changes all "primary" colored components to purple */
}
```

See `tokens.md` for the full list of available tokens.
