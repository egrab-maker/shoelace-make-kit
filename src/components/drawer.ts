import React from 'react';
import { createComponent } from '@lit/react';
import SlDrawerElement from '@shoelace-style/shoelace/dist/components/drawer/drawer.js';

export const SlDrawer = createComponent({
  tagName: 'sl-drawer',
  elementClass: SlDrawerElement,
  react: React,
  events: {
    onSlRequestClose: 'sl-request-close',
    onSlShow: 'sl-show',
    onSlInitialFocus: 'sl-initial-focus',
    onSlAfterShow: 'sl-after-show',
    onSlHide: 'sl-hide',
    onSlAfterHide: 'sl-after-hide',
  },
});
