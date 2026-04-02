import React from 'react';
import { createComponent } from '@lit/react';
import SlRadioButtonElement from '@shoelace-style/shoelace/dist/components/radio-button/radio-button.js';

export const SlRadioButton = createComponent({
  tagName: 'sl-radio-button',
  elementClass: SlRadioButtonElement,
  react: React,
  events: {
    onSlBlur: 'sl-blur',
    onSlFocus: 'sl-focus',
  },
});
