import { useState, useRef } from 'react';
import { SlAlert, SlButton, SlIcon } from '@stoovles/shoelace-make-kit';

const variants = ['primary', 'success', 'neutral', 'warning', 'danger'] as const;
const variantIcons: Record<string, string> = {
  primary: 'info-circle',
  success: 'check2-circle',
  neutral: 'gear',
  warning: 'exclamation-triangle',
  danger: 'exclamation-octagon',
};
const variantMessages: Record<string, [string, string]> = {
  primary: ['This is super informative', 'You can tell by how pretty the alert is.'],
  success: ['Your changes have been saved', 'You can safely exit the app now.'],
  neutral: ['Your settings have been updated', 'Settings will take effect on next login.'],
  warning: ['Your session has ended', 'Please login again to continue.'],
  danger: ['Your account has been deleted', "We're very sorry to see you go!"],
};

export function AlertDemo() {
  const [closableOpen, setClosableOpen] = useState(true);
  const [durationOpen, setDurationOpen] = useState(false);
  const toastRefs = useRef<Record<string, HTMLElement | null>>({});

  return (
    <section>
      <h2 id="alert">Alert</h2>

      <h3>Variants</h3>
      <div className="demo-stack">
        {variants.map((v) => (
          <SlAlert key={v} variant={v} open>
            <SlIcon slot="icon" name={variantIcons[v]} />
            <strong>{variantMessages[v][0]}</strong><br />
            {variantMessages[v][1]}
          </SlAlert>
        ))}
      </div>

      <h3>Closable</h3>
      <div className="demo-stack">
        <SlAlert
          variant="primary"
          open={closableOpen}
          closable
          onSlAfterHide={() => {
            setClosableOpen(false);
            setTimeout(() => setClosableOpen(true), 2000);
          }}
        >
          <SlIcon slot="icon" name="info-circle" />
          You can close this alert any time!
        </SlAlert>
      </div>

      <h3>Without Icons</h3>
      <div className="demo-stack">
        <SlAlert variant="primary" open>
          Nothing fancy here, just a simple alert.
        </SlAlert>
      </div>

      <h3>Duration</h3>
      <div className="demo-stack">
        <SlButton variant="primary" onClick={() => setDurationOpen(true)}>Show Alert</SlButton>
        <SlAlert
          variant="primary"
          duration={3000}
          open={durationOpen}
          closable
          onSlAfterHide={() => setDurationOpen(false)}
          style={{ marginTop: 'var(--sl-spacing-medium)' }}
        >
          <SlIcon slot="icon" name="info-circle" />
          This alert will automatically hide itself after three seconds.
        </SlAlert>
      </div>

      <h3>Toast Notifications</h3>
      <div className="demo">
        {variants.map((v) => (
          <SlButton
            key={v}
            variant={v}
            onClick={() => {
              const el = toastRefs.current[v];
              if (el && 'toast' in el) (el as any).toast();
            }}
          >
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </SlButton>
        ))}
        {variants.map((v) => (
          <SlAlert
            key={v}
            ref={(el: HTMLElement | null) => { toastRefs.current[v] = el; }}
            variant={v}
            duration={3000}
            closable
          >
            <SlIcon slot="icon" name={variantIcons[v]} />
            <strong>{variantMessages[v][0]}</strong><br />
            {variantMessages[v][1]}
          </SlAlert>
        ))}
      </div>
    </section>
  );
}
