import React from 'react';
import { createComponent } from '@lit/react';
import SlVisuallyHiddenElement from '@shoelace-style/shoelace/dist/components/visually-hidden/visually-hidden.js';

export const SlVisuallyHidden = createComponent({
  tagName: 'sl-visually-hidden',
  elementClass: SlVisuallyHiddenElement,
  react: React,
});
