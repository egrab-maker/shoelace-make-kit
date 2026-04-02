import React from 'react';
import { createComponent } from '@lit/react';
import SlCopyButtonElement from '@shoelace-style/shoelace/dist/components/copy-button/copy-button.js';

export const SlCopyButton = createComponent({
  tagName: 'sl-copy-button',
  elementClass: SlCopyButtonElement,
  react: React,
  events: {
    onSlError: 'sl-error',
    onSlCopy: 'sl-copy',
  },
});
