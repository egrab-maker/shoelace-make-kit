import React from 'react';
import { createComponent } from '@lit/react';
import SlCardElement from '@shoelace-style/shoelace/dist/components/card/card.js';

export const SlCard = createComponent({
  tagName: 'sl-card',
  elementClass: SlCardElement,
  react: React,
});
