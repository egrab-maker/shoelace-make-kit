import { useState } from 'react';
import {
  SlAvatar, SlBadge, SlTag, SlProgressBar, SlProgressRing,
  SlSpinner, SlSkeleton, SlQrCode, SlCopyButton, SlIcon,
  SlButton, SlCard, SlDetails, SlDivider,
} from '@stoovles/shoelace-make-kit';

const tagVariants = ['primary', 'success', 'neutral', 'warning', 'danger'] as const;
const tagSizes = ['small', 'medium', 'large'] as const;

export function DataDisplayDemo() {
  const [removableTags, setRemovableTags] = useState(['Primary', 'Success', 'Neutral']);

  return (
    <section>
      <h2 id="avatar">Avatar</h2>

      <h3>Images</h3>
      <div className="demo">
        <SlAvatar image="https://i.pravatar.cc/100?img=1" label="User 1" />
        <SlAvatar image="https://i.pravatar.cc/100?img=2" label="User 2" />
        <SlAvatar image="https://i.pravatar.cc/100?img=3" label="User 3" />
      </div>

      <h3>Initials</h3>
      <div className="demo">
        <SlAvatar initials="SL" label="Shoelace" />
        <SlAvatar initials="AB" label="AB" style={{ '--size': '3rem' } as React.CSSProperties} />
        <SlAvatar initials="XY" label="XY" style={{ '--size': '4rem' } as React.CSSProperties} />
      </div>

      <h3>Shapes</h3>
      <div className="demo">
        <SlAvatar shape="circle" initials="CI" label="Circle" />
        <SlAvatar shape="square" initials="SQ" label="Square" />
        <SlAvatar shape="rounded" initials="RD" label="Rounded" />
      </div>

      <h3>Avatar Group</h3>
      <div className="demo" style={{ gap: 0 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <SlAvatar
            key={i}
            image={`https://i.pravatar.cc/100?img=${i + 10}`}
            label={`User ${i}`}
            style={{ marginLeft: i > 1 ? '-0.75rem' : '0', '--size': '2.5rem' } as React.CSSProperties}
          />
        ))}
      </div>

      <h2 id="badge">Badge</h2>

      <h3>Variants</h3>
      <div className="demo">
        {tagVariants.map((v) => (
          <SlBadge key={v} variant={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</SlBadge>
        ))}
      </div>

      <h3>Pill</h3>
      <div className="demo">
        {tagVariants.map((v) => (
          <SlBadge key={v} variant={v} pill>{v.charAt(0).toUpperCase() + v.slice(1)}</SlBadge>
        ))}
      </div>

      <h3>Pulsating</h3>
      <div className="demo">
        <SlBadge variant="primary" pulse>1</SlBadge>
        <SlBadge variant="success" pulse>2</SlBadge>
        <SlBadge variant="danger" pulse>3</SlBadge>
      </div>

      <h2 id="tag">Tag</h2>

      <h3>Variants</h3>
      <div className="demo">
        {tagVariants.map((v) => (
          <SlTag key={v} variant={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</SlTag>
        ))}
      </div>

      <h3>Sizes</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        {tagSizes.map((s) => (
          <SlTag key={s} size={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SlTag>
        ))}
      </div>

      <h3>Pill</h3>
      <div className="demo">
        {tagVariants.map((v) => (
          <SlTag key={v} variant={v} pill>{v.charAt(0).toUpperCase() + v.slice(1)}</SlTag>
        ))}
      </div>

      <h3>Removable</h3>
      <div className="demo">
        {removableTags.map((t) => (
          <SlTag
            key={t}
            variant="primary"
            removable
            onSlRemove={() => setRemovableTags((prev) => prev.filter((x) => x !== t))}
          >
            {t}
          </SlTag>
        ))}
        {removableTags.length === 0 && (
          <SlButton size="small" onClick={() => setRemovableTags(['Primary', 'Success', 'Neutral'])}>
            Reset Tags
          </SlButton>
        )}
      </div>

      <h2 id="progress-bar">Progress Bar</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlProgressBar value={50} />
      </div>

      <h3>Labels</h3>
      <div className="demo-stack">
        <SlProgressBar value={50} label="Upload progress">50%</SlProgressBar>
      </div>

      <h3>Custom Height</h3>
      <div className="demo-stack">
        <SlProgressBar value={50} style={{ '--height': '6px' } as React.CSSProperties} />
        <SlProgressBar value={50} style={{ '--height': '16px' } as React.CSSProperties}>50%</SlProgressBar>
      </div>

      <h3>Indeterminate</h3>
      <div className="demo-stack">
        <SlProgressBar indeterminate />
      </div>

      <h2 id="progress-ring">Progress Ring</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlProgressRing value={25}>25%</SlProgressRing>
        <SlProgressRing value={50}>50%</SlProgressRing>
        <SlProgressRing value={75}>75%</SlProgressRing>
        <SlProgressRing value={100}>100%</SlProgressRing>
      </div>

      <h3>Size</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlProgressRing value={50} style={{ '--size': '64px' } as React.CSSProperties} />
        <SlProgressRing value={50} style={{ '--size': '128px', '--track-width': '6px' } as React.CSSProperties}>50%</SlProgressRing>
        <SlProgressRing value={50} style={{ '--size': '200px', '--track-width': '10px' } as React.CSSProperties}>50%</SlProgressRing>
      </div>

      <h2 id="spinner">Spinner</h2>

      <h3>Basic</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlSpinner />
      </div>

      <h3>Size</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlSpinner style={{ fontSize: '1rem' }} />
        <SlSpinner style={{ fontSize: '2rem' }} />
        <SlSpinner style={{ fontSize: '3rem' }} />
      </div>

      <h3>Track Width</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlSpinner style={{ fontSize: '3rem', '--track-width': '6px' } as React.CSSProperties} />
      </div>

      <h3>Color</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlSpinner style={{ fontSize: '3rem', '--indicator-color': 'deeppink', '--track-color': 'pink' } as React.CSSProperties} />
      </div>

      <h2 id="skeleton">Skeleton</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlSkeleton />
        <SlSkeleton />
        <SlSkeleton />
      </div>

      <h3>Effects</h3>
      <div className="demo-stack">
        <p style={{ fontSize: 'var(--sl-font-size-small)', color: 'var(--sl-color-neutral-500)' }}>None</p>
        <SlSkeleton effect="none" />
        <p style={{ fontSize: 'var(--sl-font-size-small)', color: 'var(--sl-color-neutral-500)' }}>Sheen</p>
        <SlSkeleton effect="sheen" />
        <p style={{ fontSize: 'var(--sl-font-size-small)', color: 'var(--sl-color-neutral-500)' }}>Pulse</p>
        <SlSkeleton effect="pulse" />
      </div>

      <h3>Custom Shapes</h3>
      <div className="demo" style={{ alignItems: 'flex-start' }}>
        <SlSkeleton style={{ width: '50px', height: '50px', '--border-radius': '50%' } as React.CSSProperties} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <SlSkeleton style={{ width: '40%' } as React.CSSProperties} />
          <SlSkeleton />
          <SlSkeleton style={{ width: '80%' } as React.CSSProperties} />
        </div>
      </div>

      <h2 id="qr-code">QR Code</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlQrCode value="https://shoelace.style/" label="Shoelace website" />
      </div>

      <h3>Colors</h3>
      <div className="demo">
        <SlQrCode value="https://shoelace.style/" fill="deeppink" background="white" label="Colored QR" />
      </div>

      <h3>Size</h3>
      <div className="demo">
        <SlQrCode value="https://shoelace.style/" size={64} label="Small QR" />
        <SlQrCode value="https://shoelace.style/" size={128} label="Medium QR" />
        <SlQrCode value="https://shoelace.style/" size={200} label="Large QR" />
      </div>

      <h3>Radius</h3>
      <div className="demo">
        <SlQrCode value="https://shoelace.style/" radius={0} label="Sharp" />
        <SlQrCode value="https://shoelace.style/" radius={0.5} label="Rounded" />
      </div>

      <h2 id="copy-button">Copy Button</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlCopyButton value="Shoelace is awesome!" />
      </div>

      <h3>Custom Labels</h3>
      <div className="demo">
        <SlCopyButton
          value="Copied content"
          copyLabel="Click to copy"
          successLabel="Copied!"
          errorLabel="Error copying"
        />
      </div>

      <h3>Custom Icons</h3>
      <div className="demo">
        <SlCopyButton value="Custom icon copy">
          <SlIcon slot="copy-icon" name="clipboard" />
          <SlIcon slot="success-icon" name="clipboard-check" />
          <SlIcon slot="error-icon" name="clipboard-x" />
        </SlCopyButton>
      </div>

      <h2 id="icon">Icon</h2>

      <h3>Basic</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlIcon name="house" />
        <SlIcon name="gear" />
        <SlIcon name="envelope" />
        <SlIcon name="bell" />
        <SlIcon name="person" />
        <SlIcon name="search" />
        <SlIcon name="star" />
        <SlIcon name="heart" />
      </div>

      <h3>Sizing</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlIcon name="exclamation-triangle" style={{ fontSize: '1rem' }} />
        <SlIcon name="exclamation-triangle" style={{ fontSize: '1.5rem' }} />
        <SlIcon name="exclamation-triangle" style={{ fontSize: '2rem' }} />
        <SlIcon name="exclamation-triangle" style={{ fontSize: '2.5rem' }} />
        <SlIcon name="exclamation-triangle" style={{ fontSize: '3rem' }} />
      </div>

      <h3>Color</h3>
      <div className="demo" style={{ alignItems: 'center' }}>
        <SlIcon name="exclamation-triangle" style={{ fontSize: '2rem', color: 'var(--sl-color-primary-500)' }} />
        <SlIcon name="exclamation-triangle" style={{ fontSize: '2rem', color: 'var(--sl-color-success-500)' }} />
        <SlIcon name="exclamation-triangle" style={{ fontSize: '2rem', color: 'var(--sl-color-warning-500)' }} />
        <SlIcon name="exclamation-triangle" style={{ fontSize: '2rem', color: 'var(--sl-color-danger-500)' }} />
      </div>

      <h2 id="card">Card</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlCard style={{ maxWidth: '400px' }}>
          This is a basic card. No header, no footer, just body content.
        </SlCard>
      </div>

      <h3>Header &amp; Footer</h3>
      <div className="demo-stack">
        <SlCard style={{ maxWidth: '400px' }}>
          <div slot="header"><strong>Card Header</strong></div>
          This is the card body with some example content.
          <div slot="footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <SlButton variant="default" size="small">Cancel</SlButton>
            <SlButton variant="primary" size="small">Save</SlButton>
          </div>
        </SlCard>
      </div>

      <h3>With Image</h3>
      <div className="demo-stack">
        <SlCard style={{ maxWidth: '300px' }}>
          <img
            slot="image"
            src="https://images.unsplash.com/photo-1559209172-0ff8f6d49ff7?w=400&h=200&fit=crop"
            alt="A kitten"
          />
          <strong>Kitten</strong>
          <p style={{ fontSize: 'var(--sl-font-size-small)', color: 'var(--sl-color-neutral-500)' }}>
            This kitten is so cute that your eyes might water.
          </p>
          <div slot="footer">
            <SlButton variant="primary" size="small">More Info</SlButton>
          </div>
        </SlCard>
      </div>

      <h2 id="details">Details</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlDetails summary="Toggle Me">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </SlDetails>
      </div>

      <h3>Disabled</h3>
      <div className="demo-stack">
        <SlDetails summary="Disabled" disabled>
          This content cannot be toggled.
        </SlDetails>
      </div>

      <h3>Grouping</h3>
      <div className="demo-stack">
        <SlDetails summary="First">First panel content.</SlDetails>
        <SlDetails summary="Second">Second panel content.</SlDetails>
        <SlDetails summary="Third">Third panel content.</SlDetails>
      </div>

      <h2 id="divider">Divider</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <p>Content above</p>
        <SlDivider />
        <p>Content below</p>
      </div>

      <h3>Width</h3>
      <div className="demo-stack">
        <SlDivider style={{ '--width': '4px' } as React.CSSProperties} />
      </div>

      <h3>Color</h3>
      <div className="demo-stack">
        <SlDivider style={{ '--color': 'var(--sl-color-primary-500)', '--width': '2px' } as React.CSSProperties} />
      </div>

      <h3>Spacing</h3>
      <div className="demo-stack">
        <p>Tight spacing</p>
        <SlDivider style={{ '--spacing': '0.5rem' } as React.CSSProperties} />
        <p>Between dividers</p>
        <SlDivider style={{ '--spacing': '2rem' } as React.CSSProperties} />
        <p>Wide spacing</p>
      </div>

      <h3>Vertical</h3>
      <div className="demo" style={{ height: '2rem', alignItems: 'center' }}>
        <span>Left</span>
        <SlDivider vertical />
        <span>Center</span>
        <SlDivider vertical />
        <span>Right</span>
      </div>
    </section>
  );
}
