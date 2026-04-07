import { useState } from 'react';
import {
  SlDialog, SlDrawer, SlDropdown, SlTooltip, SlButton,
  SlMenu, SlMenuItem, SlDivider,
} from '@stoovles/shoelace-make-kit';

type DrawerPlacement = 'start' | 'end' | 'top' | 'bottom';

export function OverlayDemo() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogScrollOpen, setDialogScrollOpen] = useState(false);
  const [dialogNoHeaderOpen, setDialogNoHeaderOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPlacement, setDrawerPlacement] = useState<DrawerPlacement>('end');

  return (
    <section>
      <h2 id="dialog">Dialog</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlButton variant="primary" onClick={() => setDialogOpen(true)}>Open Dialog</SlButton>
        <SlDialog
          label="Dialog Title"
          open={dialogOpen}
          onSlRequestClose={() => setDialogOpen(false)}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          <SlButton slot="footer" variant="primary" onClick={() => setDialogOpen(false)}>Close</SlButton>
        </SlDialog>
      </div>

      <h3>Scrolling</h3>
      <div className="demo">
        <SlButton variant="primary" onClick={() => setDialogScrollOpen(true)}>Long Content</SlButton>
        <SlDialog
          label="Scrollable Dialog"
          open={dialogScrollOpen}
          onSlRequestClose={() => setDialogScrollOpen(false)}
        >
          {Array.from({ length: 20 }, (_, i) => (
            <p key={i}>Scroll me! This is paragraph {i + 1} of 20.</p>
          ))}
          <SlButton slot="footer" variant="primary" onClick={() => setDialogScrollOpen(false)}>Close</SlButton>
        </SlDialog>
      </div>

      <h3>No Header</h3>
      <div className="demo">
        <SlButton variant="primary" onClick={() => setDialogNoHeaderOpen(true)}>No Header</SlButton>
        <SlDialog
          noHeader
          open={dialogNoHeaderOpen}
          onSlRequestClose={() => setDialogNoHeaderOpen(false)}
        >
          <p>This dialog has no header. Press Escape or click outside to close.</p>
          <SlButton slot="footer" variant="primary" onClick={() => setDialogNoHeaderOpen(false)}>Close</SlButton>
        </SlDialog>
      </div>

      <h2 id="drawer">Drawer</h2>

      <h3>Placement</h3>
      <div className="demo">
        {(['start', 'end', 'top', 'bottom'] as DrawerPlacement[]).map((p) => (
          <SlButton
            key={p}
            variant="default"
            onClick={() => { setDrawerPlacement(p); setDrawerOpen(true); }}
          >
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </SlButton>
        ))}
        <SlDrawer
          label={`Drawer — ${drawerPlacement}`}
          placement={drawerPlacement}
          open={drawerOpen}
          onSlRequestClose={() => setDrawerOpen(false)}
        >
          This drawer slides in from the {drawerPlacement}.
          <SlButton slot="footer" variant="primary" onClick={() => setDrawerOpen(false)}>Close</SlButton>
        </SlDrawer>
      </div>

      <h2 id="dropdown">Dropdown</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlDropdown>
          <SlButton slot="trigger" caret>Dropdown</SlButton>
          <SlMenu>
            <SlMenuItem>Dropdown Item 1</SlMenuItem>
            <SlMenuItem>Dropdown Item 2</SlMenuItem>
            <SlMenuItem>Dropdown Item 3</SlMenuItem>
            <SlDivider />
            <SlMenuItem type="checkbox" checked>Checked</SlMenuItem>
            <SlMenuItem disabled>Disabled</SlMenuItem>
            <SlDivider />
            <SlMenuItem>
              Prefix Icon
              <sl-icon slot="prefix" name="gear" />
            </SlMenuItem>
          </SlMenu>
        </SlDropdown>
      </div>

      <h3>Placement</h3>
      <div className="demo">
        {['top-start', 'top', 'top-end', 'bottom-start', 'bottom', 'bottom-end'].map((p) => (
          <SlDropdown key={p} placement={p as any}>
            <SlButton slot="trigger" size="small" caret>{p}</SlButton>
            <SlMenu>
              <SlMenuItem>Item 1</SlMenuItem>
              <SlMenuItem>Item 2</SlMenuItem>
              <SlMenuItem>Item 3</SlMenuItem>
            </SlMenu>
          </SlDropdown>
        ))}
      </div>

      <h3>Hover</h3>
      <div className="demo">
        <SlDropdown hoist>
          <SlButton slot="trigger" caret>Hoisted</SlButton>
          <SlMenu>
            <SlMenuItem>Item 1</SlMenuItem>
            <SlMenuItem>Item 2</SlMenuItem>
            <SlMenuItem>Item 3</SlMenuItem>
          </SlMenu>
        </SlDropdown>
      </div>

      <h2 id="tooltip">Tooltip</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlTooltip content="This is a tooltip">
          <SlButton>Hover Me</SlButton>
        </SlTooltip>
      </div>

      <h3>Placement</h3>
      <div className="demo" style={{ flexWrap: 'wrap' }}>
        {['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end', 'left', 'right'].map((p) => (
          <SlTooltip key={p} content={p} placement={p as any}>
            <SlButton size="small">{p}</SlButton>
          </SlTooltip>
        ))}
      </div>

      <h3>Trigger</h3>
      <div className="demo">
        <SlTooltip content="Click to see me" trigger="click">
          <SlButton>Click Me</SlButton>
        </SlTooltip>
      </div>

      <h3>HTML Content</h3>
      <div className="demo">
        <SlTooltip>
          <div slot="content">This tooltip has <strong>HTML</strong> content!</div>
          <SlButton>Hover Me</SlButton>
        </SlTooltip>
      </div>
    </section>
  );
}
