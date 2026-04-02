import React from 'react';
import { createComponent } from '@lit/react';
import SlTabGroupElement from '@shoelace-style/shoelace/dist/components/tab-group/tab-group.js';

export const SlTabGroup = createComponent({
  tagName: 'sl-tab-group',
  elementClass: SlTabGroupElement,
  react: React,
  events: {
    onSlTabHide: 'sl-tab-hide',
    onSlTabShow: 'sl-tab-show',
  },
});
