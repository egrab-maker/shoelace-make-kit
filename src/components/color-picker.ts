import React from 'react';
import { createComponent } from '@lit/react';
import SlColorPickerElement from '@shoelace-style/shoelace/dist/components/color-picker/color-picker.js';

export const SlColorPicker = createComponent({
  tagName: 'sl-color-picker',
  elementClass: SlColorPickerElement,
  react: React,
  events: {
    onSlFocus: 'sl-focus',
    onSlBlur: 'sl-blur',
    onSlChange: 'sl-change',
    onSlInput: 'sl-input',
    onSlInvalid: 'sl-invalid',
  },
});
