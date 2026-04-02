import React from 'react';
import { createComponent } from '@lit/react';
import SlDialogElement from '@shoelace-style/shoelace/dist/components/dialog/dialog.js';

export const SlDialog = createComponent({
  tagName: 'sl-dialog',
  elementClass: SlDialogElement,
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
