import React from 'react';
import { createComponent } from '@lit/react';
import SlCarouselElement from '@shoelace-style/shoelace/dist/components/carousel/carousel.js';

export const SlCarousel = createComponent({
  tagName: 'sl-carousel',
  elementClass: SlCarouselElement,
  react: React,
  events: {
    onSlSlideChange: 'sl-slide-change',
  },
});
