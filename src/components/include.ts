import React from 'react';
import { createComponent } from '@lit/react';
import SlIncludeElement from '@shoelace-style/shoelace/dist/components/include/include.js';

export const SlInclude = createComponent({
  tagName: 'sl-include',
  elementClass: SlIncludeElement,
  react: React,
  events: {
    onSlError: 'sl-error',
    onSlLoad: 'sl-load',
  },
});
