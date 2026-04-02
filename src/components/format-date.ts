import React from 'react';
import { createComponent } from '@lit/react';
import SlFormatDateElement from '@shoelace-style/shoelace/dist/components/format-date/format-date.js';

export const SlFormatDate = createComponent({
  tagName: 'sl-format-date',
  elementClass: SlFormatDateElement,
  react: React,
});
