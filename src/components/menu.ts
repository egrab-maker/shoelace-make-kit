import React from 'react';
import { createComponent } from '@lit/react';
import SlMenuElement from '@shoelace-style/shoelace/dist/components/menu/menu.js';

export const SlMenu = createComponent({
  tagName: 'sl-menu',
  elementClass: SlMenuElement,
  react: React,
  events: {
    onSlSelect: 'sl-select',
  },
});
