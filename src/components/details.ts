import React from 'react';
import { createComponent } from '@lit/react';
import SlDetailsElement from '@shoelace-style/shoelace/dist/components/details/details.js';

export const SlDetails = createComponent({
  tagName: 'sl-details',
  elementClass: SlDetailsElement,
  react: React,
  events: {
    onSlShow: 'sl-show',
    onSlAfterShow: 'sl-after-show',
    onSlHide: 'sl-hide',
    onSlAfterHide: 'sl-after-hide',
  },
});
