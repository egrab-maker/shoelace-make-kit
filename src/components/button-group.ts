import React from 'react';
import { createComponent } from '@lit/react';
import SlButtonGroupElement from '@shoelace-style/shoelace/dist/components/button-group/button-group.js';

export const SlButtonGroup = createComponent({
  tagName: 'sl-button-group',
  elementClass: SlButtonGroupElement,
  react: React,
});
