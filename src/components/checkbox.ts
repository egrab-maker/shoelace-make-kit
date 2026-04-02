import React from 'react';
import { createComponent } from '@lit/react';
import SlCheckboxElement from '@shoelace-style/shoelace/dist/components/checkbox/checkbox.js';

export const SlCheckbox = createComponent({
  tagName: 'sl-checkbox',
  elementClass: SlCheckboxElement,
  react: React,
  events: {
    onSlChange: 'sl-change',
    onSlBlur: 'sl-blur',
    onSlInput: 'sl-input',
    onSlInvalid: 'sl-invalid',
    onSlFocus: 'sl-focus',
  },
});
