import React from 'react';
import { createComponent } from '@lit/react';
import SlAnimatedImageElement from '@shoelace-style/shoelace/dist/components/animated-image/animated-image.js';

export const SlAnimatedImage = createComponent({
  tagName: 'sl-animated-image',
  elementClass: SlAnimatedImageElement,
  react: React,
  events: {
    onSlLoad: 'sl-load',
    onSlError: 'sl-error',
  },
});
