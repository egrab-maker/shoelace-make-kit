import React from 'react';
import { createComponent } from '@lit/react';
import SlSwitchElement from '@shoelace-style/shoelace/dist/components/switch/switch.js';

export const SlSwitch = createComponent({
  tagName: 'sl-switch',
  elementClass: SlSwitchElement,
  react: React,
  events: {
    onSlBlur: 'sl-blur',
    onSlInput: 'sl-input',
    onSlInvalid: 'sl-invalid',
    onSlChange: 'sl-change',
    onSlFocus: 'sl-focus',
  },
});
