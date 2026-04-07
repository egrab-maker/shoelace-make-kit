import { useState } from 'react';
import {
  SlCarousel, SlCarouselItem, SlImageComparer, SlSplitPanel,
  SlAnimation,
  SlButton,
} from '@stoovles/shoelace-make-kit';

export function MediaDemo() {
  const [animPlay, setAnimPlay] = useState(true);

  return (
    <section>
      <h2 id="carousel">Carousel</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlCarousel pagination navigation mouseScrolling loop>
          {[1, 2, 3, 4, 5].map((i) => (
            <SlCarouselItem key={i}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: 200, background: `var(--sl-color-${['primary', 'success', 'warning', 'danger', 'neutral'][i - 1]}-100)`,
                fontSize: 'var(--sl-font-size-2x-large)', fontWeight: 'var(--sl-font-weight-semibold)',
                color: `var(--sl-color-${['primary', 'success', 'warning', 'danger', 'neutral'][i - 1]}-700)`,
              }}>
                Slide {i}
              </div>
            </SlCarouselItem>
          ))}
        </SlCarousel>
      </div>

      <h3>Slides Per Page</h3>
      <div className="demo-stack">
        <SlCarousel navigation slidesPerPage={2} slidesPerMove={1}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <SlCarouselItem key={i}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: 150, background: 'var(--sl-color-neutral-100)',
                border: '1px solid var(--sl-color-neutral-300)',
                borderRadius: 'var(--sl-border-radius-medium)',
              }}>
                Slide {i}
              </div>
            </SlCarouselItem>
          ))}
        </SlCarousel>
      </div>

      <h3>Autoplay</h3>
      <div className="demo-stack">
        <SlCarousel autoplay autoplayInterval={2000} loop pagination>
          {['primary', 'success', 'warning'].map((c) => (
            <SlCarouselItem key={c}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: 150, background: `var(--sl-color-${c}-100)`,
                color: `var(--sl-color-${c}-700)`, fontWeight: 'bold',
              }}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </div>
            </SlCarouselItem>
          ))}
        </SlCarousel>
      </div>

      <h2 id="image-comparer">Image Comparer</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <SlImageComparer>
          <img
            slot="before"
            src="https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&h=400&fit=crop&grayscale"
            alt="Grayscale"
          />
          <img
            slot="after"
            src="https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&h=400&fit=crop"
            alt="Color"
          />
        </SlImageComparer>
      </div>

      <h3>Initial Position</h3>
      <div className="demo-stack">
        <SlImageComparer position={25}>
          <img
            slot="before"
            src="https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&h=400&fit=crop&grayscale"
            alt="Grayscale"
          />
          <img
            slot="after"
            src="https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&h=400&fit=crop"
            alt="Color"
          />
        </SlImageComparer>
      </div>

      <h2 id="split-panel">Split Panel</h2>

      <h3>Horizontal</h3>
      <div className="demo-stack">
        <SlSplitPanel style={{ height: '200px', border: '1px solid var(--sl-color-neutral-300)', borderRadius: 'var(--sl-border-radius-medium)' }}>
          <div slot="start" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'var(--sl-color-primary-50)' }}>
            Start
          </div>
          <div slot="end" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'var(--sl-color-neutral-50)' }}>
            End
          </div>
        </SlSplitPanel>
      </div>

      <h3>Vertical</h3>
      <div className="demo-stack">
        <SlSplitPanel vertical style={{ height: '300px', border: '1px solid var(--sl-color-neutral-300)', borderRadius: 'var(--sl-border-radius-medium)' }}>
          <div slot="start" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'var(--sl-color-success-50)' }}>
            Top
          </div>
          <div slot="end" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'var(--sl-color-neutral-50)' }}>
            Bottom
          </div>
        </SlSplitPanel>
      </div>

      <h3>Snap</h3>
      <div className="demo-stack">
        <SlSplitPanel snap="25% 50% 75%" style={{ height: '200px', border: '1px solid var(--sl-color-neutral-300)', borderRadius: 'var(--sl-border-radius-medium)' }}>
          <div slot="start" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'var(--sl-color-warning-50)' }}>
            Snap at 25% / 50% / 75%
          </div>
          <div slot="end" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            End
          </div>
        </SlSplitPanel>
      </div>

      <h2 id="animation">Animation</h2>

      <h3>Basic</h3>
      <div className="demo">
        <SlAnimation name="bounce" duration={2000} iterations={Infinity} play={animPlay}>
          <div style={{
            width: 100, height: 100, background: 'var(--sl-color-primary-600)',
            borderRadius: 'var(--sl-border-radius-medium)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold',
          }}>
            Bounce
          </div>
        </SlAnimation>
        <SlButton size="small" onClick={() => setAnimPlay(!animPlay)}>
          {animPlay ? 'Pause' : 'Play'}
        </SlButton>
      </div>

      <h3>Animations Gallery</h3>
      <div className="demo" style={{ flexWrap: 'wrap' }}>
        {['bounce', 'flash', 'headShake', 'heartBeat', 'jello', 'pulse', 'rubberBand', 'shakeX', 'swing', 'tada', 'wobble'].map((name) => (
          <SlAnimation key={name} name={name} duration={2000} iterations={Infinity} play>
            <div style={{
              width: 80, height: 80, background: 'var(--sl-color-neutral-200)',
              borderRadius: 'var(--sl-border-radius-medium)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 'var(--sl-font-size-x-small)', textAlign: 'center',
            }}>
              {name}
            </div>
          </SlAnimation>
        ))}
      </div>
    </section>
  );
}
