import React from 'react';
import { createComponent } from '@lit/react';
import SlDividerElement from '@shoelace-style/shoelace/dist/components/divider/divider.js';

export const SlDivider = createComponent({
  tagName: 'sl-divider',
  elementClass: SlDividerElement,
  react: React,
});
