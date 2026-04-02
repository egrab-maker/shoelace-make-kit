import React from 'react';
import { createComponent } from '@lit/react';
import SlPopupElement from '@shoelace-style/shoelace/dist/components/popup/popup.js';

export const SlPopup = createComponent({
  tagName: 'sl-popup',
  elementClass: SlPopupElement,
  react: React,
  events: {
    onSlReposition: 'sl-reposition',
  },
});
