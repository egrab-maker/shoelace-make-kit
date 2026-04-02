import React from 'react';
import { createComponent } from '@lit/react';
import SlRadioGroupElement from '@shoelace-style/shoelace/dist/components/radio-group/radio-group.js';

export const SlRadioGroup = createComponent({
  tagName: 'sl-radio-group',
  elementClass: SlRadioGroupElement,
  react: React,
  events: {
    onSlChange: 'sl-change',
    onSlInput: 'sl-input',
    onSlInvalid: 'sl-invalid',
  },
});
