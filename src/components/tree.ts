import React from 'react';
import { createComponent } from '@lit/react';
import SlTreeElement from '@shoelace-style/shoelace/dist/components/tree/tree.js';

export const SlTree = createComponent({
  tagName: 'sl-tree',
  elementClass: SlTreeElement,
  react: React,
  events: {
    onSlSelectionChange: 'sl-selection-change',
  },
});
