import React from 'react';
import { createComponent } from '@lit/react';
import SlCarouselItemElement from '@shoelace-style/shoelace/dist/components/carousel-item/carousel-item.js';

export const SlCarouselItem = createComponent({
  tagName: 'sl-carousel-item',
  elementClass: SlCarouselItemElement,
  react: React,
});
