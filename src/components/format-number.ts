import React from 'react';
import { createComponent } from '@lit/react';
import SlFormatNumberElement from '@shoelace-style/shoelace/dist/components/format-number/format-number.js';

export const SlFormatNumber = createComponent({
  tagName: 'sl-format-number',
  elementClass: SlFormatNumberElement,
  react: React,
});
