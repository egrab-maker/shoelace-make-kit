# Carousel

`SlCarousel`, `SlCarouselItem` — Slide carousel.

## Import

```tsx
import { SlCarousel, SlCarouselItem } from '@stoovles/shoelace-make-kit';
```

## Carousel Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `loop` | `boolean` | `false` | Infinite loop |
| `navigation` | `boolean` | `false` | Show prev/next arrows |
| `pagination` | `boolean` | `false` | Show dot indicators |
| `autoplay` | `boolean` | `false` | Auto-advance slides |
| `autoplayInterval` | `number` | `3000` | Autoplay interval in ms |
| `slidesPerPage` | `number` | `1` | Visible slides at once |
| `slidesPerMove` | `number` | `1` | Slides to advance per step |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Slide direction |
| `mouseScrolling` | `boolean` | `false` | Enable mouse drag to scroll |

## Events

| Event | Description |
|-------|-------------|
| `onSlSlideChange` | Active slide changed. `e.detail.index` and `e.detail.slide`. |

## Examples

### Basic with navigation

```tsx
<SlCarousel pagination navigation loop>
  <SlCarouselItem>
    <img src="/slide-1.jpg" alt="Slide 1" />
  </SlCarouselItem>
  <SlCarouselItem>
    <img src="/slide-2.jpg" alt="Slide 2" />
  </SlCarouselItem>
  <SlCarouselItem>
    <img src="/slide-3.jpg" alt="Slide 3" />
  </SlCarouselItem>
</SlCarousel>
```

### Multiple slides per page

```tsx
<SlCarousel navigation slidesPerPage={3} slidesPerMove={1}>
  {items.map((item) => (
    <SlCarouselItem key={item.id}>
      <div>{item.content}</div>
    </SlCarouselItem>
  ))}
</SlCarousel>
```

### Autoplay

```tsx
<SlCarousel autoplay autoplayInterval={2000} loop pagination>
  ...
</SlCarousel>
```

## Rules

- Each slide must be wrapped in `SlCarouselItem`
- Use `mouseScrolling` for touch/mouse drag interactions
- Autoplay pauses on hover/focus
