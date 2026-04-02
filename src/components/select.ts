import React from 'react';
import { createComponent } from '@lit/react';
import SlSelectElement from '@shoelace-style/shoelace/dist/components/select/select.js';

export const SlSelect = createComponent({
  tagName: 'sl-select',
  elementClass: SlSelectElement,
  react: React,
  events: {
    onSlChange: 'sl-change',
    onSlClear: 'sl-clear',
    onSlInput: 'sl-input',
    onSlFocus: 'sl-focus',
    onSlBlur: 'sl-blur',
    onSlShow: 'sl-show',
    onSlAfterShow: 'sl-after-show',
    onSlHide: 'sl-hide',
    onSlAfterHide: 'sl-after-hide',
    onSlInvalid: 'sl-invalid',
  },
});
