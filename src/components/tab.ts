import React from 'react';
import { createComponent } from '@lit/react';
import SlTabElement from '@shoelace-style/shoelace/dist/components/tab/tab.js';

export const SlTab = createComponent({
  tagName: 'sl-tab',
  elementClass: SlTabElement,
  react: React,
  events: {
    onSlClose: 'sl-close',
  },
});
