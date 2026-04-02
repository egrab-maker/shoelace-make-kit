import React from 'react';
import { createComponent } from '@lit/react';
import SlTextareaElement from '@shoelace-style/shoelace/dist/components/textarea/textarea.js';

export const SlTextarea = createComponent({
  tagName: 'sl-textarea',
  elementClass: SlTextareaElement as unknown as CustomElementConstructor,
  react: React,
  events: {
    onSlBlur: 'sl-blur',
    onSlChange: 'sl-change',
    onSlFocus: 'sl-focus',
    onSlInput: 'sl-input',
    onSlInvalid: 'sl-invalid',
  },
});
