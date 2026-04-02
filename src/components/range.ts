import React from 'react';
import { createComponent } from '@lit/react';
import SlRangeElement from '@shoelace-style/shoelace/dist/components/range/range.js';

export const SlRange = createComponent({
  tagName: 'sl-range',
  elementClass: SlRangeElement,
  react: React,
  events: {
    onSlChange: 'sl-change',
    onSlInput: 'sl-input',
    onSlBlur: 'sl-blur',
    onSlFocus: 'sl-focus',
    onSlInvalid: 'sl-invalid',
  },
});
