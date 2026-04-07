# Composition Patterns

Patterns show how Shoelace components fit together into cohesive UI. Each pattern is a named, reusable recipe extracted from the [Shoelace documentation](https://shoelace.style/components/).

Reference this file when building layouts, forms, or interactive flows. Each pattern lists the components involved, a complete React example, and key notes.

---

## Container Patterns

### Product Card

A card displaying an image, description, and action footer.

**Components**: `SlCard`, `SlButton`, `SlRating`

```tsx
import { SlCard, SlButton, SlRating } from '@stoovles/shoelace-make-kit';

<SlCard style={{ maxWidth: '300px' }}>
  <img
    slot="image"
    src="https://images.unsplash.com/photo-1559209172-0ff8f6d49ff7?w=400&fit=crop"
    alt="Product"
  />
  <strong>Product Name</strong><br />
  A brief description of the product.<br />
  <small style={{ color: 'var(--sl-color-neutral-500)' }}>$29.99</small>

  <div slot="footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <SlButton variant="primary" pill>Add to Cart</SlButton>
    <SlRating value={4} readonly />
  </div>
</SlCard>
```

### Header Card

A card with a title and action icon button in the header.

**Components**: `SlCard`, `SlIconButton`

```tsx
import { SlCard, SlIconButton } from '@stoovles/shoelace-make-kit';

<SlCard style={{ maxWidth: '400px' }}>
  <div
    slot="header"
    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
  >
    <strong>Settings</strong>
    <SlIconButton name="gear" label="Settings" />
  </div>
  Card body content goes here.
</SlCard>
```

### Confirmation Dialog

A modal that asks the user to confirm or cancel an action, controlled via React state.

**Components**: `SlDialog`, `SlButton`

```tsx
import { useState } from 'react';
import { SlDialog, SlButton } from '@stoovles/shoelace-make-kit';

function ConfirmDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SlButton variant="danger" onClick={() => setOpen(true)}>Delete Item</SlButton>

      <SlDialog
        label="Confirm Deletion"
        open={open}
        onSlRequestClose={() => setOpen(false)}
      >
        Are you sure you want to delete this item? This action cannot be undone.
        <div slot="footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <SlButton variant="default" onClick={() => setOpen(false)}>Cancel</SlButton>
          <SlButton variant="danger" onClick={() => { handleDelete(); setOpen(false); }}>Delete</SlButton>
        </div>
      </SlDialog>
    </>
  );
}
```

**Key notes**:
- Always control `open` via React state
- Handle `onSlRequestClose` to close on overlay click, Escape, or close button
- Place action buttons in the `footer` slot

### Form Dialog

A dialog containing form inputs with initial focus on the first field.

**Components**: `SlDialog`, `SlInput`, `SlSelect`, `SlOption`, `SlButton`

```tsx
import { useState } from 'react';
import { SlDialog, SlInput, SlSelect, SlOption, SlButton } from '@stoovles/shoelace-make-kit';

function FormDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SlButton onClick={() => setOpen(true)}>New Contact</SlButton>

      <SlDialog label="Add Contact" open={open} onSlRequestClose={() => setOpen(false)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <SlInput label="Name" placeholder="Full name" autofocus />
          <SlInput label="Email" type="email" placeholder="you@example.com" />
          <SlSelect label="Role" placeholder="Choose one">
            <SlOption value="admin">Admin</SlOption>
            <SlOption value="editor">Editor</SlOption>
            <SlOption value="viewer">Viewer</SlOption>
          </SlSelect>
        </div>
        <div slot="footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <SlButton variant="default" onClick={() => setOpen(false)}>Cancel</SlButton>
          <SlButton variant="primary" onClick={() => { handleSave(); setOpen(false); }}>Save</SlButton>
        </div>
      </SlDialog>
    </>
  );
}
```

**Key notes**:
- Add `autofocus` to the first input so it receives focus when the dialog opens
- Stack form controls vertically with `gap` for consistent spacing

### Dialog with Header Actions

A dialog with extra action buttons alongside the close button.

**Components**: `SlDialog`, `SlIconButton`, `SlButton`

```tsx
import { useState } from 'react';
import { SlDialog, SlIconButton, SlButton } from '@stoovles/shoelace-make-kit';

function DialogHeaderActions() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SlButton onClick={() => setOpen(true)}>Open</SlButton>

      <SlDialog label="Preview" open={open} onSlRequestClose={() => setOpen(false)}>
        <SlIconButton
          slot="header-actions"
          name="box-arrow-up-right"
          label="Open in new window"
          onClick={() => window.open(location.href)}
        />
        Dialog content here.
        <SlButton slot="footer" variant="primary" onClick={() => setOpen(false)}>Done</SlButton>
      </SlDialog>
    </>
  );
}
```

### Slide-out Panel

A drawer that slides in from any edge, used for supplementary content or settings.

**Components**: `SlDrawer`, `SlButton`

```tsx
import { useState } from 'react';
import { SlDrawer, SlButton } from '@stoovles/shoelace-make-kit';

function SlideOutPanel() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SlButton onClick={() => setOpen(true)}>Open Panel</SlButton>

      <SlDrawer label="Settings" placement="end" open={open} onSlRequestClose={() => setOpen(false)}>
        <p>Panel content — forms, settings, or details.</p>
        <SlButton slot="footer" variant="primary" onClick={() => setOpen(false)}>Done</SlButton>
      </SlDrawer>
    </>
  );
}
```

**Key notes**:
- `placement` accepts `start`, `end`, `top`, `bottom` (`start`/`end` are locale-aware)
- Same controlled state pattern as `SlDialog`

### Collapsible Sections

Stacked details panels for accordion-like grouping of related content.

**Components**: `SlDetails`

```tsx
import { SlDetails } from '@stoovles/shoelace-make-kit';

<div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
  <SlDetails summary="Personal Information">
    Name, email, and phone fields go here.
  </SlDetails>
  <SlDetails summary="Shipping Address">
    Street, city, state, and zip fields go here.
  </SlDetails>
  <SlDetails summary="Payment Method">
    Card number, expiration, and CVV fields go here.
  </SlDetails>
</div>
```

---

## Menu & Action Patterns

### Dropdown Menu

The standard dropdown pattern: a trigger button that opens a menu of actions.

**Components**: `SlDropdown`, `SlButton`, `SlMenu`, `SlMenuItem`, `SlDivider`

```tsx
import { SlDropdown, SlButton, SlMenu, SlMenuItem, SlDivider } from '@stoovles/shoelace-make-kit';

<SlDropdown>
  <SlButton slot="trigger" caret>Actions</SlButton>
  <SlMenu>
    <SlMenuItem>Edit</SlMenuItem>
    <SlMenuItem>Duplicate</SlMenuItem>
    <SlDivider />
    <SlMenuItem style={{ color: 'var(--sl-color-danger-600)' }}>Delete</SlMenuItem>
  </SlMenu>
</SlDropdown>
```

**Key notes**:
- The trigger must have `slot="trigger"`
- Use `caret` on the trigger button for a dropdown arrow
- Use `SlDivider` to visually separate groups of items

### Grouped Menu

A menu with labeled sections and dividers.

**Components**: `SlMenu`, `SlMenuItem`, `SlMenuLabel`, `SlDivider`, `SlIcon`

```tsx
import { SlMenu, SlMenuItem, SlMenuLabel, SlDivider, SlIcon } from '@stoovles/shoelace-make-kit';

<SlMenu style={{ maxWidth: '200px' }}>
  <SlMenuLabel>File</SlMenuLabel>
  <SlMenuItem>
    <SlIcon slot="prefix" name="file-earmark" />
    New
  </SlMenuItem>
  <SlMenuItem>
    <SlIcon slot="prefix" name="folder2-open" />
    Open
  </SlMenuItem>
  <SlDivider />
  <SlMenuLabel>Edit</SlMenuLabel>
  <SlMenuItem>Cut</SlMenuItem>
  <SlMenuItem>Copy</SlMenuItem>
  <SlMenuItem>Paste</SlMenuItem>
</SlMenu>
```

### Checkbox Menu

A dropdown where items can be toggled on/off, staying open between selections.

**Components**: `SlDropdown`, `SlButton`, `SlMenu`, `SlMenuItem`

```tsx
import { SlDropdown, SlButton, SlMenu, SlMenuItem } from '@stoovles/shoelace-make-kit';

<SlDropdown stayOpenOnSelect>
  <SlButton slot="trigger" caret>View Options</SlButton>
  <SlMenu>
    <SlMenuItem type="checkbox" checked>Sidebar</SlMenuItem>
    <SlMenuItem type="checkbox">Minimap</SlMenuItem>
    <SlMenuItem type="checkbox" checked>Word Wrap</SlMenuItem>
    <SlMenuItem type="checkbox">Line Numbers</SlMenuItem>
  </SlMenu>
</SlDropdown>
```

**Key notes**:
- `type="checkbox"` is required before using `checked`
- `stayOpenOnSelect` keeps the dropdown open after each toggle

### Nested Submenus

Menu items that expand into nested menus.

**Components**: `SlMenu`, `SlMenuItem`

```tsx
import { SlMenu, SlMenuItem, SlDivider } from '@stoovles/shoelace-make-kit';

<SlMenu style={{ maxWidth: '200px' }}>
  <SlMenuItem>Undo</SlMenuItem>
  <SlMenuItem>Redo</SlMenuItem>
  <SlDivider />
  <SlMenuItem>
    Find
    <SlMenu slot="submenu">
      <SlMenuItem>Find...</SlMenuItem>
      <SlMenuItem>Find and Replace...</SlMenuItem>
      <SlMenuItem>Find in Files...</SlMenuItem>
    </SlMenu>
  </SlMenuItem>
  <SlMenuItem>
    Transform
    <SlMenu slot="submenu">
      <SlMenuItem>Uppercase</SlMenuItem>
      <SlMenuItem>Lowercase</SlMenuItem>
      <SlMenuItem>Title Case</SlMenuItem>
    </SlMenu>
  </SlMenuItem>
</SlMenu>
```

### Context Toolbar

A row of grouped icon buttons with tooltips, suitable for editor-style toolbars.

**Components**: `SlButtonGroup`, `SlButton`, `SlIconButton`, `SlTooltip`

```tsx
import { SlButtonGroup, SlButton, SlTooltip } from '@stoovles/shoelace-make-kit';

<div style={{ display: 'flex', gap: 'var(--sl-spacing-x-small)' }}>
  <SlButtonGroup label="History">
    <SlTooltip content="Undo">
      <SlButton><sl-icon name="arrow-counterclockwise" /></SlButton>
    </SlTooltip>
    <SlTooltip content="Redo">
      <SlButton><sl-icon name="arrow-clockwise" /></SlButton>
    </SlTooltip>
  </SlButtonGroup>

  <SlButtonGroup label="Formatting">
    <SlTooltip content="Bold">
      <SlButton><sl-icon name="type-bold" /></SlButton>
    </SlTooltip>
    <SlTooltip content="Italic">
      <SlButton><sl-icon name="type-italic" /></SlButton>
    </SlTooltip>
    <SlTooltip content="Underline">
      <SlButton><sl-icon name="type-underline" /></SlButton>
    </SlTooltip>
  </SlButtonGroup>
</div>
```

---

## Notification Patterns

### Inline Alert

A persistent, visible message using variant-specific icons.

**Components**: `SlAlert`, `SlIcon`

```tsx
import { SlAlert, SlIcon } from '@stoovles/shoelace-make-kit';

<SlAlert variant="success" open>
  <SlIcon slot="icon" name="check2-circle" />
  <strong>Changes saved!</strong><br />
  Your settings have been updated successfully.
</SlAlert>
```

Standard icon pairings per variant:
- `primary` — `info-circle`
- `success` — `check2-circle`
- `neutral` — `gear`
- `warning` — `exclamation-triangle`
- `danger` — `exclamation-octagon`

### Closable Alert

An alert the user can dismiss, with state control to optionally re-show it.

**Components**: `SlAlert`, `SlIcon`

```tsx
import { useState } from 'react';
import { SlAlert, SlIcon } from '@stoovles/shoelace-make-kit';

function ClosableAlert() {
  const [open, setOpen] = useState(true);

  return (
    <SlAlert variant="primary" open={open} closable onSlAfterHide={() => setOpen(false)}>
      <SlIcon slot="icon" name="info-circle" />
      You can close this alert any time.
    </SlAlert>
  );
}
```

### Toast Notification

A temporary notification that appears at the top of the viewport, triggered imperatively via a ref.

**Components**: `SlAlert`, `SlIcon`, `SlButton`

```tsx
import { useRef } from 'react';
import { SlAlert, SlIcon, SlButton } from '@stoovles/shoelace-make-kit';

function ToastExample() {
  const alertRef = useRef<HTMLElement>(null);

  return (
    <>
      <SlButton
        variant="primary"
        onClick={() => (alertRef.current as any)?.toast()}
      >
        Show Toast
      </SlButton>

      <SlAlert ref={alertRef} variant="success" duration={3000} closable>
        <SlIcon slot="icon" name="check2-circle" />
        <strong>Saved!</strong><br />
        Your changes have been saved successfully.
      </SlAlert>
    </>
  );
}
```

**Key notes**:
- The `SlAlert` element must exist in the DOM but does not need `open`
- `.toast()` moves the alert to a fixed toast stack at the top-right of the viewport
- Set `duration` for auto-dismiss; use `closable` for a manual close button

### Auto-dismissing Alert

An alert that closes itself after a set duration, with an optional countdown indicator.

**Components**: `SlAlert`, `SlIcon`

```tsx
import { useState } from 'react';
import { SlAlert, SlIcon, SlButton } from '@stoovles/shoelace-make-kit';

function AutoDismiss() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SlButton onClick={() => setOpen(true)}>Show Alert</SlButton>
      <SlAlert
        variant="primary"
        duration={5000}
        countdown="rtl"
        open={open}
        closable
        onSlAfterHide={() => setOpen(false)}
      >
        <SlIcon slot="icon" name="info-circle" />
        This alert will auto-close in 5 seconds.
      </SlAlert>
    </>
  );
}
```

---

## Navigation Patterns

### Breadcrumb Trail

A navigation path showing the user's location, with icon prefix on the home item.

**Components**: `SlBreadcrumb`, `SlBreadcrumbItem`, `SlIcon`

```tsx
import { SlBreadcrumb, SlBreadcrumbItem, SlIcon } from '@stoovles/shoelace-make-kit';

<SlBreadcrumb>
  <SlBreadcrumbItem href="/">
    <SlIcon slot="prefix" name="house" />
    Home
  </SlBreadcrumbItem>
  <SlBreadcrumbItem href="/products">Products</SlBreadcrumbItem>
  <SlBreadcrumbItem href="/products/shoes">Shoes</SlBreadcrumbItem>
  <SlBreadcrumbItem>Running Shoes</SlBreadcrumbItem>
</SlBreadcrumb>
```

**Key notes**:
- The last item has no `href` (current page)
- Use the `separator` slot on `SlBreadcrumb` to change the default chevron

### Tabbed Content

Sections of content navigated via tabs, with panel content linked by name.

**Components**: `SlTabGroup`, `SlTab`, `SlTabPanel`

```tsx
import { SlTabGroup, SlTab, SlTabPanel } from '@stoovles/shoelace-make-kit';

<SlTabGroup>
  <SlTab slot="nav" panel="overview">Overview</SlTab>
  <SlTab slot="nav" panel="specs">Specifications</SlTab>
  <SlTab slot="nav" panel="reviews">Reviews</SlTab>

  <SlTabPanel name="overview">Product overview content.</SlTabPanel>
  <SlTabPanel name="specs">Technical specifications.</SlTabPanel>
  <SlTabPanel name="reviews">Customer reviews.</SlTabPanel>
</SlTabGroup>
```

**Key notes**:
- Every `SlTab` must have `slot="nav"` and a `panel` value
- Every `SlTabPanel` must have a `name` matching a tab's `panel`
- Use `placement` for vertical or bottom tab layouts (`top`, `bottom`, `start`, `end`)

### File Tree

A hierarchical tree with custom expand/collapse icons, suitable for file browsers or nested data.

**Components**: `SlTree`, `SlTreeItem`, `SlIcon`

```tsx
import { SlTree, SlTreeItem, SlIcon } from '@stoovles/shoelace-make-kit';

<SlTree>
  <SlTreeItem expanded>
    <SlIcon name="folder" slot="expand-icon" />
    <SlIcon name="folder2-open" slot="collapse-icon" />
    src
    <SlTreeItem>
      <SlIcon name="file-earmark-code" /> index.ts
    </SlTreeItem>
    <SlTreeItem expanded>
      <SlIcon name="folder" slot="expand-icon" />
      <SlIcon name="folder2-open" slot="collapse-icon" />
      components
      <SlTreeItem><SlIcon name="file-earmark-code" /> App.tsx</SlTreeItem>
      <SlTreeItem><SlIcon name="file-earmark-code" /> Header.tsx</SlTreeItem>
    </SlTreeItem>
  </SlTreeItem>
  <SlTreeItem>
    <SlIcon name="file-earmark" /> README.md
  </SlTreeItem>
</SlTree>
```

---

## Form Patterns

### Controlled Input

A text input with real-time value tracking via React state.

**Components**: `SlInput`

```tsx
import { useState } from 'react';
import { SlInput } from '@stoovles/shoelace-make-kit';

function ControlledInput() {
  const [value, setValue] = useState('');

  return (
    <SlInput
      label="Username"
      placeholder="Enter username"
      helpText={`${value.length} characters`}
      clearable
      value={value}
      onSlInput={(e: Event) => setValue((e.target as HTMLInputElement).value)}
      onSlClear={() => setValue('')}
    />
  );
}
```

**Key notes**:
- Use `onSlInput` for real-time tracking (fires on every keystroke)
- Use `onSlChange` for committed values (fires on blur)
- Use `onSlClear` alongside `clearable` to reset state

### Select with Groups

A select dropdown with options organized into labeled groups.

**Components**: `SlSelect`, `SlOption`, `SlDivider`

```tsx
import { SlSelect, SlOption, SlDivider } from '@stoovles/shoelace-make-kit';

<SlSelect label="Food" placeholder="Choose a food">
  <small>Fruits</small>
  <SlOption value="apple">Apple</SlOption>
  <SlOption value="banana">Banana</SlOption>
  <SlOption value="orange">Orange</SlOption>
  <SlDivider />
  <small>Vegetables</small>
  <SlOption value="broccoli">Broccoli</SlOption>
  <SlOption value="carrot">Carrot</SlOption>
  <SlOption value="spinach">Spinach</SlOption>
</SlSelect>
```

### Toggle Group

A set of mutually exclusive options displayed as toggle buttons with icons.

**Components**: `SlRadioGroup`, `SlRadioButton`, `SlIcon`

```tsx
import { useState } from 'react';
import { SlRadioGroup, SlRadioButton } from '@stoovles/shoelace-make-kit';

function ViewToggle() {
  const [view, setView] = useState('list');

  return (
    <SlRadioGroup
      label="View"
      value={view}
      onSlChange={(e: Event) => setView((e.target as any).value)}
    >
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
  );
}
```

### Form Layout

A card-based form with stacked controls and action buttons in the footer. This pattern synthesizes the container and input patterns into a complete form.

**Components**: `SlCard`, `SlInput`, `SlTextarea`, `SlSelect`, `SlOption`, `SlCheckbox`, `SlButton`

```tsx
import { SlCard, SlInput, SlTextarea, SlSelect, SlOption, SlCheckbox, SlButton } from '@stoovles/shoelace-make-kit';

<SlCard style={{ maxWidth: '500px' }}>
  <div slot="header"><strong>Create Account</strong></div>

  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sl-spacing-medium)' }}>
    <SlInput label="Full Name" placeholder="Jane Doe" required />
    <SlInput label="Email" type="email" placeholder="jane@example.com" required />
    <SlSelect label="Role" placeholder="Select a role">
      <SlOption value="designer">Designer</SlOption>
      <SlOption value="developer">Developer</SlOption>
      <SlOption value="manager">Manager</SlOption>
    </SlSelect>
    <SlTextarea label="Bio" placeholder="Tell us about yourself" rows={3} resize="auto" />
    <SlCheckbox required>I agree to the terms and conditions</SlCheckbox>
  </div>

  <div slot="footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
    <SlButton variant="default">Cancel</SlButton>
    <SlButton variant="primary">Create Account</SlButton>
  </div>
</SlCard>
```

**Key notes**:
- Use `SlCard` as the form container with `header` and `footer` slots
- Stack form controls vertically with `var(--sl-spacing-medium)` gap for consistent spacing
- Place Cancel/Submit buttons in the footer, right-aligned
- Use Shoelace spacing tokens (`--sl-spacing-*`) for consistency with the design system
