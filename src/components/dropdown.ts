import React from 'react';
import { createComponent } from '@lit/react';
import SlDropdownElement from '@shoelace-style/shoelace/dist/components/dropdown/dropdown.js';

export const SlDropdown = createComponent({
  tagName: 'sl-dropdown',
  elementClass: SlDropdownElement,
  react: React,
  events: {
    onSlShow: 'sl-show',
    onSlAfterShow: 'sl-after-show',
    onSlHide: 'sl-hide',
    onSlAfterHide: 'sl-after-hide',
  },
});
