# Setup

## Required: import the setup module

In your app's entry point (e.g., `main.tsx`), import the setup module as a side-effect:

```tsx
import '@stoovles/shoelace-make-kit/setup';
```

This does three things:
1. Loads the Shoelace **light theme** CSS (active by default on `:root`)
2. Loads the Shoelace **dark theme** CSS (activates when `.sl-theme-dark` is added to a container)
3. Sets the CDN base path for Shoelace icons

No additional CSS imports are needed.

## Dark mode

Dark mode is already loaded. To activate it, add the `sl-theme-dark` class to any container:

```tsx
// Whole app
<div className="sl-theme-dark">
  <App />
</div>

// Scoped to a section
<div className="sl-theme-dark">
  <SlCard>This card is in dark mode</SlCard>
</div>
```

Light and dark can coexist on the same page by scoping the class to different containers.

## Utility styles

The setup module automatically includes utility CSS for:
- **Scroll lock** — used by Dialog and Drawer to prevent body scrolling when open
- **Toast stack** — positioned container for Alert toast notifications
