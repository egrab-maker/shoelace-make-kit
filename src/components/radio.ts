import React from 'react';
import { createComponent } from '@lit/react';
import SlRadioElement from '@shoelace-style/shoelace/dist/components/radio/radio.js';

export const SlRadio = createComponent({
  tagName: 'sl-radio',
  elementClass: SlRadioElement,
  react: React,
  events: {
    onSlBlur: 'sl-blur',
    onSlFocus: 'sl-focus',
  },
});
