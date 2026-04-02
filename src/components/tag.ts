import React from 'react';
import { createComponent } from '@lit/react';
import SlTagElement from '@shoelace-style/shoelace/dist/components/tag/tag.js';

export const SlTag = createComponent({
  tagName: 'sl-tag',
  elementClass: SlTagElement,
  react: React,
  events: {
    onSlRemove: 'sl-remove',
  },
});
