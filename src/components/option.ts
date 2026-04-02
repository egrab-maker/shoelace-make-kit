import React from 'react';
import { createComponent } from '@lit/react';
import SlOptionElement from '@shoelace-style/shoelace/dist/components/option/option.js';

export const SlOption = createComponent({
  tagName: 'sl-option',
  elementClass: SlOptionElement,
  react: React,
});
