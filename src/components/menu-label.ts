import React from 'react';
import { createComponent } from '@lit/react';
import SlMenuLabelElement from '@shoelace-style/shoelace/dist/components/menu-label/menu-label.js';

export const SlMenuLabel = createComponent({
  tagName: 'sl-menu-label',
  elementClass: SlMenuLabelElement,
  react: React,
});
