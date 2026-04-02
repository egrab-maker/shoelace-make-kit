import React from 'react';
import { createComponent } from '@lit/react';
import SlIconButtonElement from '@shoelace-style/shoelace/dist/components/icon-button/icon-button.js';

export const SlIconButton = createComponent({
  tagName: 'sl-icon-button',
  elementClass: SlIconButtonElement,
  react: React,
  events: {
    onSlBlur: 'sl-blur',
    onSlFocus: 'sl-focus',
  },
});
