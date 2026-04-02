import React from 'react';
import { createComponent } from '@lit/react';
import SlTabPanelElement from '@shoelace-style/shoelace/dist/components/tab-panel/tab-panel.js';

export const SlTabPanel = createComponent({
  tagName: 'sl-tab-panel',
  elementClass: SlTabPanelElement,
  react: React,
});
