import React from 'react';
import { createComponent } from '@lit/react';
import SlTreeItemElement from '@shoelace-style/shoelace/dist/components/tree-item/tree-item.js';

export const SlTreeItem = createComponent({
  tagName: 'sl-tree-item',
  elementClass: SlTreeItemElement,
  react: React,
  events: {
    onSlCollapse: 'sl-collapse',
    onSlAfterCollapse: 'sl-after-collapse',
    onSlExpand: 'sl-expand',
    onSlAfterExpand: 'sl-after-expand',
    onSlLazyLoad: 'sl-lazy-load',
    onSlLazyChange: 'sl-lazy-change',
  },
});
