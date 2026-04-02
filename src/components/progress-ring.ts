import React from 'react';
import { createComponent } from '@lit/react';
import SlProgressRingElement from '@shoelace-style/shoelace/dist/components/progress-ring/progress-ring.js';

export const SlProgressRing = createComponent({
  tagName: 'sl-progress-ring',
  elementClass: SlProgressRingElement,
  react: React,
});
