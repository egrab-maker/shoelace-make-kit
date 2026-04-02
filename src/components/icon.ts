import React from 'react';
import { createComponent } from '@lit/react';
import SlIconElement from '@shoelace-style/shoelace/dist/components/icon/icon.js';

export const SlIcon = createComponent({
  tagName: 'sl-icon',
  elementClass: SlIconElement,
  react: React,
  events: {
    onSlError: 'sl-error',
    onSlLoad: 'sl-load',
  },
});
