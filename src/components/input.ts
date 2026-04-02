import React from 'react';
import { createComponent } from '@lit/react';
import SlInputElement from '@shoelace-style/shoelace/dist/components/input/input.js';

export const SlInput = createComponent({
  tagName: 'sl-input',
  elementClass: SlInputElement as unknown as CustomElementConstructor,
  react: React,
  events: {
    onSlBlur: 'sl-blur',
    onSlChange: 'sl-change',
    onSlClear: 'sl-clear',
    onSlFocus: 'sl-focus',
    onSlInput: 'sl-input',
    onSlInvalid: 'sl-invalid',
  },
});
