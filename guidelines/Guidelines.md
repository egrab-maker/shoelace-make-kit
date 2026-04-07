# Shoelace Make Kit — Design System Guidelines

## What this is

`@stoovles/shoelace-make-kit` is a React component library that wraps Shoelace web components for use in React applications. All Shoelace components are available as standard React components with proper prop passing and event handling.

## Reading order

**Read before writing any code:**

1. This file (`Guidelines.md`) — what the package is, import rules
2. `setup.md` — required theme and icon setup
3. `styling.md` — how to style components (Shadow DOM constraints)
4. `patterns.md` — composition patterns showing how components fit together
5. `components/overview.md` — full component catalog and decision trees

**Read on demand:**

- `components/{name}.md` — read BEFORE using that component
- `tokens.md` — design tokens for spacing, color, typography

## How to import components

All components are imported from `@stoovles/shoelace-make-kit`:

```tsx
import { SlButton, SlInput, SlSelect, SlOption, SlDialog, SlCard, SlAlert } from '@stoovles/shoelace-make-kit';
```

58 components are available — see `components/overview.md` for the full catalog.

## Rules

- ALWAYS import components from `@stoovles/shoelace-make-kit` — never from `@shoelace-style/shoelace` directly
- NEVER import from `@shoelace-style/shoelace/dist/react/` — those are not used
- ALWAYS import the setup module once in your app root (see `setup.md`)
- ALWAYS read a component's guideline file before using it
- Use Shoelace component props for visual configuration, not CSS classes on internals
- Slots use the standard HTML `slot` attribute on child elements
