import React from 'react';
import { createComponent } from '@lit/react';
import SlMenuItemElement from '@shoelace-style/shoelace/dist/components/menu-item/menu-item.js';

export const SlMenuItem = createComponent({
  tagName: 'sl-menu-item',
  elementClass: SlMenuItemElement,
  react: React,
});
