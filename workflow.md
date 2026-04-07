# Workflow: Translating a Lit-Based Design System to React for Figma Make

This document describes a repeatable workflow for wrapping any Lit-based design system as a React package suitable for [Figma Make](https://www.figma.com/make/). It was developed using Shoelace as a proving ground but applies to any Lit component library.

---

## Overview

Figma Make is a prompt-to-prototype tool that only supports React. If your design system is built on Lit (web components), you need a bridge layer. The approach:

1. **Wrap** each Lit component as a React component using `@lit/react`
2. **Bundle** the wrappers into an npm package with externalized dependencies
3. **Write guidelines** that teach Figma Make's AI how to use the wrapped components
4. **Validate** with a comprehensive test app before publishing

The output is an npm package + markdown guidelines that Figma Make consumes as a "Make kit."

---

## Prerequisites

- The Lit-based design system is published on npm (or accessible locally)
- Node.js 18+
- Familiarity with the source design system's component API (props, events, slots)

---

## Phase 1: Project Scaffolding

### 1.1 Initialize the package

```bash
mkdir my-make-kit && cd my-make-kit
npm init -y
```

### 1.2 Install dependencies

```bash
# The Lit design system and the Lit-to-React bridge
npm install @lit/react <your-lit-design-system>

# React as peer + dev dependency
npm install -D react react-dom @types/react @types/react-dom typescript vite
```

### 1.3 Configure `package.json`

Key settings:

```json
{
  "type": "module",
  "main": "./dist/index.js",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./setup": {
      "import": "./dist/setup.js"
    }
  },
  "files": ["dist"],
  "scripts": {
    "build": "vite build && tsc --emitDeclarationOnly --outDir dist"
  },
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0"
  }
}
```

Two entry points:
- `.` — all wrapped components
- `./setup` — theme CSS and global configuration (side-effect import)

### 1.4 Configure Vite for library mode

```typescript
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: 'src/index.ts',
        setup: 'src/setup.ts',
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        /^your-design-system/,  // externalize the DS
        /^@lit\/react/,
        /^lit/,
      ],
    },
    cssCodeSplit: true,
  },
});
```

**Critical**: Externalize React, the design system, and Lit. This produces bare import specifiers in the output (`import ... from 'react'`), which is required for Figma Make's `esm.sh` CDN to resolve them at runtime.

### 1.5 Configure TypeScript

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "declaration": true,
    "emitDeclarationOnly": true,
    "outDir": "dist",
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

---

## Phase 2: Component Wrapping

### 2.1 Understand the pattern

Each Lit component gets a one-file React wrapper using `@lit/react`'s `createComponent()`:

```typescript
import React from 'react';
import { createComponent } from '@lit/react';
import MyComponentElement from 'my-design-system/dist/components/my-component/my-component.js';

export const MyComponent = createComponent({
  tagName: 'my-component',
  elementClass: MyComponentElement,
  react: React,
  events: {
    onMyEvent: 'my-event',
    onMyOtherEvent: 'my-other-event',
  },
});
```

### 2.2 Extract the component inventory

For each component in the design system, you need:

| Info | Where to find it | Example |
|------|-------------------|---------|
| **Tag name** | `customElements.define()` call or `@customElement()` decorator | `my-button` |
| **Class name** | Default export of the component file | `MyButton` |
| **Import path** | Component's JS entry point | `my-ds/dist/components/button/button.js` |
| **Events** | Search for `this.emit('...')` or `this.dispatchEvent()` in the source | `my-show`, `my-hide` |

**Extracting events at scale**: Search the design system source for `this.emit('` patterns. Each unique event name becomes a React event handler mapped as `onEventName: 'event-name'`.

Event name conversion rule:
```
my-event-name → onMyEventName
```
- Strip prefix (e.g., `sl-`, `my-`)
- CamelCase the remainder
- Prepend `on` + prefix in PascalCase

### 2.3 Handle type conflicts

Some Lit component classes may have property types that conflict with TypeScript's DOM lib types. For example, Shoelace's `SlInput` types `autocorrect` as `string`, but `HTMLElement` types it as `boolean`.

Fix with a type assertion:

```typescript
export const MyInput = createComponent({
  tagName: 'my-input',
  elementClass: MyInputElement as unknown as CustomElementConstructor,
  react: React,
  events: { ... },
});
```

Apply this only to components that fail `tsc`. Common culprits: text input components with `autocorrect`, `autocapitalize`, or `spellcheck` properties.

### 2.4 Generate wrappers at scale

For design systems with many components (Shoelace has 58), write a generator script rather than creating files by hand:

```javascript
// generate-wrappers.mjs
const components = [
  { dir: 'button', events: ['my-blur', 'my-focus'] },
  { dir: 'input', events: ['my-input', 'my-change'], typeAssert: true },
  // ... all components
];

for (const comp of components) {
  // Generate the wrapper file
  // Generate barrel export entries
}
```

Run it once, verify the output, then delete the script. The generated files are the source of truth going forward.

### 2.5 Create barrel exports

```typescript
// src/components/index.ts
export { MyButton } from './button.js';
export { MyInput } from './input.js';
// ... all components

// src/index.ts
export * from './components/index.js';
```

---

## Phase 3: Theme & Setup Module

### 3.1 Investigate the design system's theming

Before writing the setup module, understand:

1. **How are themes distributed?** (CSS files, JS modules, CSS custom properties)
2. **Are utility styles needed?** (scroll lock, toast stacks, etc.)
3. **How are icons loaded?** (CDN path, bundled, custom loader)
4. **How does dark mode work?** (CSS class toggle, media query, separate file)

For Shoelace specifically:
- Themes are CSS files at `dist/themes/light.css` and `dark.css`
- Utility CSS is inlined into theme files during the build
- Icons load from a configurable base path (CDN)
- Dark mode activates via the `.sl-theme-dark` CSS class

### 3.2 Create the setup module

```typescript
// src/setup.ts
import 'my-design-system/dist/themes/light.css';
import 'my-design-system/dist/themes/dark.css';
import { setBasePath } from 'my-design-system/dist/utilities/base-path.js';

setBasePath('https://cdn.jsdelivr.net/npm/my-design-system@version/cdn/');
```

This is imported as a side-effect in the consuming app's entry point:

```tsx
import 'my-make-kit/setup';
```

---

## Phase 4: Build & Validate

### 4.1 Build the package

```bash
npm run build
```

Verify:
- `dist/index.js` contains bare import specifiers (not bundled dependencies)
- `dist/setup.js` loads theme CSS
- `dist/index.d.ts` has type declarations
- No TypeScript errors

### 4.2 Create a test app

Scaffold a Vite + React app that imports from the built package:

```bash
cd test-app
npm create vite@latest . -- --template react-ts
npm install
# Link the parent package
# In test-app/package.json: "my-make-kit": "file:.."
```

### 4.3 Build comprehensive demos

For every component, create demos that cover:

- **All visual variants** (e.g., primary, success, warning, danger, neutral)
- **All sizes** (small, medium, large)
- **All boolean states** (disabled, loading, readonly, checked, indeterminate)
- **Slot usage** (prefix, suffix, header, footer, icon)
- **Event handling** (controlled inputs, event logging)
- **Interactive features** (open/close overlays, toggle switches, select options)

Follow the same structure as the design system's own documentation. This serves as both validation and a visual reference.

### 4.4 Verify in the test app

```bash
cd test-app
npm run dev
```

Check for:
- All components render correctly
- Events fire and propagate to React handlers
- Themes apply (light and dark)
- Slots populate correctly
- No console errors (except Lit dev-mode warnings, which are normal)

---

## Phase 5: Write Figma Make Guidelines

Guidelines are markdown files that teach Figma Make's AI how to use your package. Structure:

```
guidelines/
├── Guidelines.md         # Package name, import patterns, reading order (Make kit entry point)
├── setup.md              # Required setup (theme, icons)
├── styling.md            # Shadow DOM constraints, how to customize
├── tokens.md             # Design token reference (colors, spacing, typography)
└── components/
    ├── overview.md       # Full component catalog with decision trees
    ├── button.md         # Per-component: props, events, slots, examples
    ├── input.md
    ├── dialog.md
    └── ...
```

### Key principles for guidelines

1. **Import rules**: Always import from your package, never from the underlying Lit DS
2. **Prop documentation**: List every prop with type, default, and description
3. **Event mapping**: Show the React event name (`onSlChange`) not the DOM event (`sl-change`)
4. **Slot patterns**: Show how to use `slot="name"` on children
5. **Decision trees**: Help the AI choose the right component for a task
6. **Controlled patterns**: Show React state management for form controls and overlays
7. **Do/Don't rules**: What to avoid (e.g., don't use CSS on shadow DOM internals)

### Component guideline template

```markdown
# Component Name

`ExportName` — One-line description.

## Import
## Props (table)
## Events (table)
## Slots (table)
## Examples (2-4 covering key patterns)
## Rules (do/don't)
```

---

## Phase 6: Publish & Integrate

### 6.1 Publish to npm

```bash
npm publish
# or for scoped packages:
npm publish --access public
```

### 6.2 Configure as a Figma Make kit

In Figma Make, configure the kit with:
- The npm package name
- The guidelines markdown files

Figma Make's AI will read the guidelines and use the package to generate prototypes with your design system's components.

---

## Troubleshooting

### TypeScript errors during build

**`TS2419: Types of construct signatures are incompatible`**
A Lit component property type conflicts with `HTMLElement`. Apply `as unknown as CustomElementConstructor` to the `elementClass` parameter.

### Components render but have no styles

The setup module wasn't imported. Add `import 'my-make-kit/setup'` to your app's entry point.

### Events don't fire in React

Check that events are mapped in the `createComponent()` call. Search the Lit source for `this.emit('event-name')` to find all events. The React handler name must follow the `onEventName` convention.

### Icons don't load

The base path isn't set, or it points to the wrong CDN URL. Verify the `setBasePath()` call in `setup.ts` matches the published package version.

### `checked` attribute error on menu items

Shoelace requires `type="checkbox"` on `SlMenuItem` before `checked` can be used. This is a Shoelace-specific constraint but similar patterns may exist in other design systems.

---

## Scaling Considerations

- **Component count**: The generator script approach scales to any number of components. Shoelace has 58; larger systems may have more.
- **Versioning**: Pin the design system version. When it updates, re-run the generator with updated event data and rebuild.
- **Custom components**: If the design system has custom elements not in the standard library, the same `createComponent()` pattern applies.
- **Testing**: The test app is your regression suite. After any update, visually verify all demos still render correctly.
- **Guidelines maintenance**: Guidelines should be updated when the component API changes. The AI relies on them being accurate.
