import {
  SlBreadcrumb, SlBreadcrumbItem, SlTabGroup, SlTab, SlTabPanel,
  SlMenu, SlMenuItem, SlMenuLabel, SlDivider, SlTree, SlTreeItem,
  SlIcon,
} from '@stoovles/shoelace-make-kit';

export function NavigationDemo() {
  return (
    <section>
      <h2 id="breadcrumb">Breadcrumb</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlBreadcrumb>
          <SlBreadcrumbItem>Catalog</SlBreadcrumbItem>
          <SlBreadcrumbItem>Clothing</SlBreadcrumbItem>
          <SlBreadcrumbItem>Women&apos;s</SlBreadcrumbItem>
          <SlBreadcrumbItem>Shirts &amp; Tops</SlBreadcrumbItem>
        </SlBreadcrumb>
      </div>

      <h3>Links</h3>
      <div className="demo-stack">
        <SlBreadcrumb>
          <SlBreadcrumbItem href="https://example.com">Home</SlBreadcrumbItem>
          <SlBreadcrumbItem href="https://example.com">Products</SlBreadcrumbItem>
          <SlBreadcrumbItem>Current Page</SlBreadcrumbItem>
        </SlBreadcrumb>
      </div>

      <h3>Custom Separator</h3>
      <div className="demo-stack">
        <SlBreadcrumb>
          <SlBreadcrumbItem>First</SlBreadcrumbItem>
          <SlBreadcrumbItem>Second</SlBreadcrumbItem>
          <SlBreadcrumbItem>Third</SlBreadcrumbItem>
          <span slot="separator">/</span>
        </SlBreadcrumb>
      </div>

      <h3>Prefix Icons</h3>
      <div className="demo-stack">
        <SlBreadcrumb>
          <SlBreadcrumbItem>
            <SlIcon slot="prefix" name="house" />
            Home
          </SlBreadcrumbItem>
          <SlBreadcrumbItem>Settings</SlBreadcrumbItem>
          <SlBreadcrumbItem>Profile</SlBreadcrumbItem>
        </SlBreadcrumb>
      </div>

      <h2 id="tab-group">Tab Group</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlTabGroup>
          <SlTab slot="nav" panel="general">General</SlTab>
          <SlTab slot="nav" panel="custom">Custom</SlTab>
          <SlTab slot="nav" panel="advanced">Advanced</SlTab>
          <SlTab slot="nav" panel="disabled" disabled>Disabled</SlTab>

          <SlTabPanel name="general">This is the general tab panel.</SlTabPanel>
          <SlTabPanel name="custom">This is the custom tab panel.</SlTabPanel>
          <SlTabPanel name="advanced">This is the advanced tab panel.</SlTabPanel>
          <SlTabPanel name="disabled">This panel is for the disabled tab.</SlTabPanel>
        </SlTabGroup>
      </div>

      <h3>Bottom Placement</h3>
      <div className="demo-stack">
        <SlTabGroup placement="bottom">
          <SlTab slot="nav" panel="general">General</SlTab>
          <SlTab slot="nav" panel="custom">Custom</SlTab>
          <SlTab slot="nav" panel="advanced">Advanced</SlTab>

          <SlTabPanel name="general">General content (bottom tabs).</SlTabPanel>
          <SlTabPanel name="custom">Custom content (bottom tabs).</SlTabPanel>
          <SlTabPanel name="advanced">Advanced content (bottom tabs).</SlTabPanel>
        </SlTabGroup>
      </div>

      <h3>Start Placement</h3>
      <div className="demo-stack">
        <SlTabGroup placement="start">
          <SlTab slot="nav" panel="general">General</SlTab>
          <SlTab slot="nav" panel="custom">Custom</SlTab>
          <SlTab slot="nav" panel="advanced">Advanced</SlTab>

          <SlTabPanel name="general">General content (start tabs).</SlTabPanel>
          <SlTabPanel name="custom">Custom content (start tabs).</SlTabPanel>
          <SlTabPanel name="advanced">Advanced content (start tabs).</SlTabPanel>
        </SlTabGroup>
      </div>

      <h3>End Placement</h3>
      <div className="demo-stack">
        <SlTabGroup placement="end">
          <SlTab slot="nav" panel="general">General</SlTab>
          <SlTab slot="nav" panel="custom">Custom</SlTab>
          <SlTab slot="nav" panel="advanced">Advanced</SlTab>

          <SlTabPanel name="general">General content (end tabs).</SlTabPanel>
          <SlTabPanel name="custom">Custom content (end tabs).</SlTabPanel>
          <SlTabPanel name="advanced">Advanced content (end tabs).</SlTabPanel>
        </SlTabGroup>
      </div>

      <h3>Closable Tabs</h3>
      <div className="demo-stack">
        <SlTabGroup>
          <SlTab slot="nav" panel="tab1" closable>Tab 1</SlTab>
          <SlTab slot="nav" panel="tab2" closable>Tab 2</SlTab>
          <SlTab slot="nav" panel="tab3" closable>Tab 3</SlTab>

          <SlTabPanel name="tab1">Tab 1 content — try closing these tabs.</SlTabPanel>
          <SlTabPanel name="tab2">Tab 2 content.</SlTabPanel>
          <SlTabPanel name="tab3">Tab 3 content.</SlTabPanel>
        </SlTabGroup>
      </div>

      <h3>Scrolling Tabs</h3>
      <div className="demo-stack">
        <SlTabGroup>
          {Array.from({ length: 20 }, (_, i) => (
            <SlTab key={i} slot="nav" panel={`scroll-${i}`}>Tab {i + 1}</SlTab>
          ))}
          {Array.from({ length: 20 }, (_, i) => (
            <SlTabPanel key={i} name={`scroll-${i}`}>Content for tab {i + 1}</SlTabPanel>
          ))}
        </SlTabGroup>
      </div>

      <h2 id="menu">Menu</h2>

      <h3>Basic</h3>
      <div className="demo-stack" style={{ maxWidth: 240 }}>
        <SlMenu>
          <SlMenuItem>Cut</SlMenuItem>
          <SlMenuItem>Copy</SlMenuItem>
          <SlMenuItem>Paste</SlMenuItem>
          <SlDivider />
          <SlMenuItem>Find</SlMenuItem>
          <SlMenuItem>Replace</SlMenuItem>
        </SlMenu>
      </div>

      <h3>Prefix &amp; Suffix</h3>
      <div className="demo-stack" style={{ maxWidth: 240 }}>
        <SlMenu>
          <SlMenuItem>
            <SlIcon slot="prefix" name="house" />
            Home
          </SlMenuItem>
          <SlMenuItem>
            <SlIcon slot="prefix" name="envelope" />
            Messages
            <SlIcon slot="suffix" name="badge" />
          </SlMenuItem>
          <SlDivider />
          <SlMenuItem>
            <SlIcon slot="prefix" name="gear" />
            Settings
          </SlMenuItem>
        </SlMenu>
      </div>

      <h3>Checked</h3>
      <div className="demo-stack" style={{ maxWidth: 240 }}>
        <SlMenu>
          <SlMenuLabel>View</SlMenuLabel>
          <SlMenuItem type="checkbox" checked>Sidebar</SlMenuItem>
          <SlMenuItem type="checkbox">Minimap</SlMenuItem>
          <SlMenuItem type="checkbox" checked>Word Wrap</SlMenuItem>
        </SlMenu>
      </div>

      <h3>Disabled</h3>
      <div className="demo-stack" style={{ maxWidth: 240 }}>
        <SlMenu>
          <SlMenuItem>Option 1</SlMenuItem>
          <SlMenuItem disabled>Option 2 (disabled)</SlMenuItem>
          <SlMenuItem>Option 3</SlMenuItem>
        </SlMenu>
      </div>

      <h3>Submenus</h3>
      <div className="demo-stack" style={{ maxWidth: 240 }}>
        <SlMenu>
          <SlMenuItem>Undo</SlMenuItem>
          <SlMenuItem>Redo</SlMenuItem>
          <SlDivider />
          <SlMenuItem>
            More
            <SlMenu slot="submenu">
              <SlMenuItem>Item A</SlMenuItem>
              <SlMenuItem>Item B</SlMenuItem>
              <SlMenuItem>
                Even More
                <SlMenu slot="submenu">
                  <SlMenuItem>Nested A</SlMenuItem>
                  <SlMenuItem>Nested B</SlMenuItem>
                </SlMenu>
              </SlMenuItem>
            </SlMenu>
          </SlMenuItem>
        </SlMenu>
      </div>

      <h2 id="tree">Tree</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlTree>
          <SlTreeItem>
            Item 1
            <SlTreeItem>Item 1-1</SlTreeItem>
            <SlTreeItem>
              Item 1-2
              <SlTreeItem>Item 1-2-1</SlTreeItem>
              <SlTreeItem>Item 1-2-2</SlTreeItem>
            </SlTreeItem>
            <SlTreeItem>Item 1-3</SlTreeItem>
          </SlTreeItem>
          <SlTreeItem>Item 2</SlTreeItem>
          <SlTreeItem>
            Item 3
            <SlTreeItem>Item 3-1</SlTreeItem>
            <SlTreeItem>Item 3-2</SlTreeItem>
          </SlTreeItem>
        </SlTree>
      </div>

      <h3>Selection — Multiple</h3>
      <div className="demo-stack">
        <SlTree selection="multiple">
          <SlTreeItem>
            Documents
            <SlTreeItem>Readme.md</SlTreeItem>
            <SlTreeItem>Notes.txt</SlTreeItem>
          </SlTreeItem>
          <SlTreeItem>
            Photos
            <SlTreeItem>vacation.jpg</SlTreeItem>
            <SlTreeItem>birthday.png</SlTreeItem>
          </SlTreeItem>
        </SlTree>
      </div>

      <h3>Selection — Leaf</h3>
      <div className="demo-stack">
        <SlTree selection="leaf">
          <SlTreeItem>
            Folder A
            <SlTreeItem>File 1</SlTreeItem>
            <SlTreeItem>File 2</SlTreeItem>
          </SlTreeItem>
          <SlTreeItem>
            Folder B
            <SlTreeItem>File 3</SlTreeItem>
          </SlTreeItem>
        </SlTree>
      </div>

      <h3>Icons</h3>
      <div className="demo-stack">
        <SlTree>
          <SlTreeItem expanded>
            <SlIcon name="folder" slot="expand-icon" />
            <SlIcon name="folder2-open" slot="collapse-icon" />
            src
            <SlTreeItem>
              <SlIcon name="file-earmark-code" />
              index.ts
            </SlTreeItem>
            <SlTreeItem>
              <SlIcon name="file-earmark-code" />
              App.tsx
            </SlTreeItem>
          </SlTreeItem>
        </SlTree>
      </div>
    </section>
  );
}
