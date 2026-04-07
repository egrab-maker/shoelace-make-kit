# Component Catalog

All components are imported from `@stoovles/shoelace-make-kit`:

```tsx
import { SlButton, SlInput, SlSelect, SlOption, SlDialog, SlCard } from '@stoovles/shoelace-make-kit';
```

## Available Components

### General

| Component | Purpose | Key Events |
|-----------|---------|------------|
| `SlButton` | Actions, links — 7 variants, 3 sizes, pill, circle, outline | `onSlBlur`, `onSlFocus`, `onSlInvalid` |
| `SlButtonGroup` | Groups related buttons into a row | — |
| `SlIcon` | Displays icons from the Bootstrap Icons library | `onSlLoad`, `onSlError` |
| `SlIconButton` | Clickable icon with no visible label | `onSlBlur`, `onSlFocus` |

### Form Controls

| Component | Purpose | Key Events |
|-----------|---------|------------|
| `SlInput` | Text input with label, help text, clearable, password toggle | `onSlInput`, `onSlChange`, `onSlClear`, `onSlFocus`, `onSlBlur`, `onSlInvalid` |
| `SlTextarea` | Multi-line text input, supports resize modes | `onSlInput`, `onSlChange`, `onSlFocus`, `onSlBlur`, `onSlInvalid` |
| `SlSelect` | Dropdown select — single or multi-select | `onSlChange`, `onSlClear`, `onSlInput`, `onSlFocus`, `onSlBlur`, `onSlShow`, `onSlHide`, `onSlInvalid` |
| `SlOption` | Option inside `SlSelect` | — |
| `SlCheckbox` | Boolean checkbox with indeterminate state | `onSlChange`, `onSlInput`, `onSlFocus`, `onSlBlur`, `onSlInvalid` |
| `SlSwitch` | Boolean toggle switch | `onSlChange`, `onSlInput`, `onSlFocus`, `onSlBlur`, `onSlInvalid` |
| `SlRadio` | Radio button (use inside `SlRadioGroup`) | `onSlBlur`, `onSlFocus` |
| `SlRadioButton` | Toggle-button style radio (use inside `SlRadioGroup`) | `onSlBlur`, `onSlFocus` |
| `SlRadioGroup` | Groups radios/radio-buttons, manages selection | `onSlChange`, `onSlInput`, `onSlInvalid` |
| `SlRange` | Slider range input | `onSlChange`, `onSlInput`, `onSlFocus`, `onSlBlur`, `onSlInvalid` |
| `SlRating` | Star rating control | `onSlChange`, `onSlHover` |
| `SlColorPicker` | Color picker with optional opacity and swatches | `onSlChange`, `onSlInput`, `onSlFocus`, `onSlBlur`, `onSlInvalid` |

### Feedback

| Component | Purpose | Key Events |
|-----------|---------|------------|
| `SlAlert` | Inline or toast notifications — 5 variants | `onSlShow`, `onSlAfterShow`, `onSlHide`, `onSlAfterHide` |
| `SlBadge` | Small status indicator — 5 variants, pill, pulsating | — |
| `SlTag` | Removable label — 5 variants, 3 sizes, pill | `onSlRemove` |
| `SlProgressBar` | Horizontal progress indicator, supports indeterminate | — |
| `SlProgressRing` | Circular progress indicator | — |
| `SlSpinner` | Loading spinner, sizes via CSS font-size | — |
| `SlSkeleton` | Placeholder loading animation — sheen, pulse, none | — |

### Data Display

| Component | Purpose | Key Events |
|-----------|---------|------------|
| `SlCard` | Content container with header, footer, and image slots | — |
| `SlAvatar` | User avatar — image, initials, or icon; 3 shapes | `onSlError` |
| `SlDetails` | Collapsible content panel | `onSlShow`, `onSlAfterShow`, `onSlHide`, `onSlAfterHide` |
| `SlDivider` | Horizontal or vertical separator | — |
| `SlQrCode` | QR code generator | — |
| `SlCopyButton` | One-click copy to clipboard | `onSlCopy`, `onSlError` |

### Overlays

| Component | Purpose | Key Events |
|-----------|---------|------------|
| `SlDialog` | Modal dialog with overlay and scroll lock | `onSlShow`, `onSlAfterShow`, `onSlHide`, `onSlAfterHide`, `onSlRequestClose`, `onSlInitialFocus` |
| `SlDrawer` | Slide-out panel — start, end, top, bottom | `onSlShow`, `onSlAfterShow`, `onSlHide`, `onSlAfterHide`, `onSlRequestClose`, `onSlInitialFocus` |
| `SlDropdown` | Dropdown menu trigger + panel | `onSlShow`, `onSlAfterShow`, `onSlHide`, `onSlAfterHide` |
| `SlTooltip` | Tooltip on hover/click — all placement options | `onSlShow`, `onSlAfterShow`, `onSlHide`, `onSlAfterHide` |
| `SlPopup` | Low-level anchored positioning primitive | `onSlReposition` |

### Navigation

| Component | Purpose | Key Events |
|-----------|---------|------------|
| `SlBreadcrumb` | Breadcrumb trail, supports custom separators | — |
| `SlBreadcrumbItem` | Single breadcrumb with optional link | — |
| `SlTabGroup` | Tabbed interface — top, bottom, start, end placement | `onSlTabShow`, `onSlTabHide` |
| `SlTab` | Individual tab header (use inside `SlTabGroup` with `slot="nav"`) | `onSlClose` |
| `SlTabPanel` | Tab content panel matched to a `SlTab` by `name` | — |
| `SlMenu` | Vertical menu container | `onSlSelect` |
| `SlMenuItem` | Menu option — supports checkbox type, prefix/suffix, submenus | — |
| `SlMenuLabel` | Non-interactive group label for menus | — |
| `SlTree` | Hierarchical tree — single, multiple, leaf selection | `onSlSelectionChange` |
| `SlTreeItem` | Tree node — expandable, lazy-loadable | `onSlExpand`, `onSlAfterExpand`, `onSlCollapse`, `onSlAfterCollapse`, `onSlLazyLoad`, `onSlLazyChange` |

### Media & Layout

| Component | Purpose | Key Events |
|-----------|---------|------------|
| `SlCarousel` | Slide carousel with pagination, navigation, autoplay | `onSlSlideChange` |
| `SlCarouselItem` | Individual slide | — |
| `SlImageComparer` | Before/after image comparison slider | `onSlChange` |
| `SlSplitPanel` | Resizable horizontal/vertical split | `onSlReposition` |
| `SlAnimatedImage` | Plays/pauses animated images (GIF, WebP) | `onSlLoad`, `onSlError` |
| `SlAnimation` | Applies Web Animations API to child elements | `onSlStart`, `onSlFinish`, `onSlCancel` |

### Formatting (Render-only)

| Component | Purpose |
|-----------|---------|
| `SlFormatBytes` | Formats byte values (e.g., 1200 → "1.2 kB") |
| `SlFormatDate` | Locale-aware date formatting |
| `SlFormatNumber` | Number, currency, and percentage formatting |
| `SlRelativeTime` | Relative time display (e.g., "3 days ago") |

### Utility

| Component | Purpose | Key Events |
|-----------|---------|------------|
| `SlInclude` | Loads and renders HTML from a URL | `onSlLoad`, `onSlError` |
| `SlMutationObserver` | Emits events when child DOM changes | `onSlMutation` |
| `SlResizeObserver` | Emits events when element resizes | `onSlResize` |
| `SlVisuallyHidden` | Hides content visually but keeps it accessible to screen readers | — |

## Component Selection Decision Trees

### User input

```
What kind of user input?
├── Short text / email / password / URL → SlInput
├── Long text → SlTextarea
├── Boolean toggle → SlSwitch
├── Boolean agreement → SlCheckbox
├── Selection from options
│   ├── Dropdown (single or multi) → SlSelect + SlOption
│   ├── Small set, always visible → SlRadioGroup + SlRadio
│   └── Button-style toggle group → SlRadioGroup + SlRadioButton
├── Numeric slider → SlRange
├── Star rating → SlRating
└── Color → SlColorPicker
```

### Feedback

```
What kind of feedback?
├── Inline message → SlAlert (open)
├── Toast notification → SlAlert (.toast() method)
├── Small count/status label → SlBadge
├── Removable label → SlTag (removable)
├── Loading progress (linear) → SlProgressBar
├── Loading progress (circular) → SlProgressRing
├── Generic loading state → SlSpinner
└── Content placeholder → SlSkeleton
```

### Overlays

```
What kind of overlay?
├── Focused task requiring user decision → SlDialog
├── Side panel with supplementary content → SlDrawer
├── Contextual menu → SlDropdown + SlMenu + SlMenuItem
├── Tooltip on hover → SlTooltip
└── Custom anchored positioning → SlPopup
```

### Navigation

```
How to navigate?
├── Path/location breadcrumbs → SlBreadcrumb + SlBreadcrumbItem
├── Tabbed sections → SlTabGroup + SlTab + SlTabPanel
├── Vertical menu → SlMenu + SlMenuItem + SlMenuLabel
└── Hierarchical tree → SlTree + SlTreeItem
```

### Actions

```
What kind of action?
├── Primary CTA → SlButton variant="primary"
├── Secondary action → SlButton variant="default"
├── Success action → SlButton variant="success"
├── Destructive action → SlButton variant="danger"
├── Warning action → SlButton variant="warning"
├── Text-style action → SlButton variant="text"
├── Grouped actions → SlButtonGroup
└── Icon-only action → SlIconButton
```

## Rules

- Always prefer Shoelace components over raw HTML elements (`SlButton` not `<button>`, `SlInput` not `<input>`)
- Read the component's guideline file before using it
- Do not invent prop values — only use values documented in the guidelines
- For overlays (Dialog, Drawer), manage `open` state in React and handle `onSlRequestClose` to close
- For form controls, prefer controlled patterns: listen to `onSlInput`/`onSlChange` and update state
