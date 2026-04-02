import React from 'react';
import { createComponent } from '@lit/react';
import SlImageComparerElement from '@shoelace-style/shoelace/dist/components/image-comparer/image-comparer.js';

export const SlImageComparer = createComponent({
  tagName: 'sl-image-comparer',
  elementClass: SlImageComparerElement,
  react: React,
  events: {
    onSlChange: 'sl-change',
  },
});
