import React from 'react';
import { createComponent } from '@lit/react';
import SlButtonElement from '@shoelace-style/shoelace/dist/components/button/button.js';

export const SlButton = createComponent({
  tagName: 'sl-button',
  elementClass: SlButtonElement,
  react: React,
  events: {
    onSlBlur: 'sl-blur',
    onSlFocus: 'sl-focus',
    onSlInvalid: 'sl-invalid',
  },
});
