import React from 'react';
import { createComponent } from '@lit/react';
import SlResizeObserverElement from '@shoelace-style/shoelace/dist/components/resize-observer/resize-observer.js';

export const SlResizeObserver = createComponent({
  tagName: 'sl-resize-observer',
  elementClass: SlResizeObserverElement,
  react: React,
  events: {
    onSlResize: 'sl-resize',
  },
});
