import React from 'react';
import { createComponent } from '@lit/react';
import SlRatingElement from '@shoelace-style/shoelace/dist/components/rating/rating.js';

export const SlRating = createComponent({
  tagName: 'sl-rating',
  elementClass: SlRatingElement,
  react: React,
  events: {
    onSlChange: 'sl-change',
    onSlHover: 'sl-hover',
  },
});
