import React from 'react';
import { createComponent } from '@lit/react';
import SlAlertElement from '@shoelace-style/shoelace/dist/components/alert/alert.js';

export const SlAlert = createComponent({
  tagName: 'sl-alert',
  elementClass: SlAlertElement,
  react: React,
  events: {
    onSlShow: 'sl-show',
    onSlAfterShow: 'sl-after-show',
    onSlHide: 'sl-hide',
    onSlAfterHide: 'sl-after-hide',
  },
});
