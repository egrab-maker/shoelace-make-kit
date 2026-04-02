import React from 'react';
import { createComponent } from '@lit/react';
import SlSplitPanelElement from '@shoelace-style/shoelace/dist/components/split-panel/split-panel.js';

export const SlSplitPanel = createComponent({
  tagName: 'sl-split-panel',
  elementClass: SlSplitPanelElement,
  react: React,
  events: {
    onSlReposition: 'sl-reposition',
  },
});
