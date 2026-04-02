import React from 'react';
import { createComponent } from '@lit/react';
import SlFormatBytesElement from '@shoelace-style/shoelace/dist/components/format-bytes/format-bytes.js';

export const SlFormatBytes = createComponent({
  tagName: 'sl-format-bytes',
  elementClass: SlFormatBytesElement,
  react: React,
});
