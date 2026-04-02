import { useState } from 'react';
import { ButtonDemo } from './demos/ButtonDemo';
import { FormInputDemo } from './demos/FormInputDemo';
import { SelectionDemo } from './demos/SelectionDemo';
import { AlertDemo } from './demos/AlertDemo';
import { OverlayDemo } from './demos/OverlayDemo';
import { NavigationDemo } from './demos/NavigationDemo';
import { DataDisplayDemo } from './demos/DataDisplayDemo';
import { FormatDemo } from './demos/FormatDemo';
import { MediaDemo } from './demos/MediaDemo';

interface NavItem {
  label: string;
  id: string;
  children?: { label: string; id: string }[];
}

const nav: NavItem[] = [
  {
    label: 'General',
    id: 'general',
    children: [
      { label: 'Button', id: 'button' },
      { label: 'Button Group', id: 'button-group' },
      { label: 'Icon Button', id: 'icon-button' },
      { label: 'Icon', id: 'icon' },
    ],
  },
  {
    label: 'Form Controls',
    id: 'forms',
    children: [
      { label: 'Input', id: 'input' },
      { label: 'Textarea', id: 'textarea' },
      { label: 'Select', id: 'select' },
      { label: 'Checkbox', id: 'checkbox' },
      { label: 'Switch', id: 'switch' },
      { label: 'Radio & Radio Group', id: 'radio' },
      { label: 'Rating', id: 'rating' },
      { label: 'Range', id: 'range' },
      { label: 'Color Picker', id: 'color-picker' },
    ],
  },
  {
    label: 'Feedback',
    id: 'feedback',
    children: [
      { label: 'Alert', id: 'alert' },
      { label: 'Badge', id: 'badge' },
      { label: 'Tag', id: 'tag' },
      { label: 'Progress Bar', id: 'progress-bar' },
      { label: 'Progress Ring', id: 'progress-ring' },
      { label: 'Spinner', id: 'spinner' },
      { label: 'Skeleton', id: 'skeleton' },
    ],
  },
  {
    label: 'Overlays',
    id: 'overlays',
    children: [
      { label: 'Dialog', id: 'dialog' },
      { label: 'Drawer', id: 'drawer' },
      { label: 'Dropdown', id: 'dropdown' },
      { label: 'Tooltip', id: 'tooltip' },
    ],
  },
  {
    label: 'Navigation',
    id: 'navigation',
    children: [
      { label: 'Breadcrumb', id: 'breadcrumb' },
      { label: 'Tab Group', id: 'tab-group' },
      { label: 'Menu', id: 'menu' },
      { label: 'Tree', id: 'tree' },
    ],
  },
  {
    label: 'Data Display',
    id: 'data',
    children: [
      { label: 'Avatar', id: 'avatar' },
      { label: 'Card', id: 'card' },
      { label: 'Details', id: 'details' },
      { label: 'Divider', id: 'divider' },
      { label: 'QR Code', id: 'qr-code' },
      { label: 'Copy Button', id: 'copy-button' },
    ],
  },
  {
    label: 'Media & Layout',
    id: 'media',
    children: [
      { label: 'Carousel', id: 'carousel' },
      { label: 'Image Comparer', id: 'image-comparer' },
      { label: 'Split Panel', id: 'split-panel' },
      { label: 'Animation', id: 'animation' },
    ],
  },
  {
    label: 'Formatting',
    id: 'formatting',
    children: [
      { label: 'Format Bytes', id: 'format-bytes' },
      { label: 'Format Date', id: 'format-date' },
      { label: 'Format Number', id: 'format-number' },
      { label: 'Relative Time', id: 'relative-time' },
    ],
  },
];

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? 'sl-theme-dark' : ''} style={{ display: 'flex', minHeight: '100vh' }}>
      <aside className="sidebar">
        <div className="sidebar-header">
          <strong>Shoelace Make Kit</strong>
          <button className="theme-toggle" onClick={() => setDark(!dark)} title="Toggle dark mode">
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
        <nav>
          {nav.map((group) => (
            <div key={group.id} className="nav-group">
              <div className="nav-group-label">{group.label}</div>
              {group.children?.map((item) => (
                <a key={item.id} className="nav-link" href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <h1>Shoelace Make Kit — Component Gallery</h1>
        <p style={{ color: 'var(--sl-color-neutral-500)', marginBottom: '2rem' }}>
          All 58 Shoelace components wrapped for React, showcasing variants, sizes, states, and slots.
        </p>

        <ButtonDemo />
        <FormInputDemo />
        <SelectionDemo />
        <AlertDemo />
        <DataDisplayDemo />
        <OverlayDemo />
        <NavigationDemo />
        <MediaDemo />
        <FormatDemo />
      </main>
    </div>
  );
}

export default App;
