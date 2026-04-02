import React from 'react';
import { createComponent } from '@lit/react';
import SlRelativeTimeElement from '@shoelace-style/shoelace/dist/components/relative-time/relative-time.js';

export const SlRelativeTime = createComponent({
  tagName: 'sl-relative-time',
  elementClass: SlRelativeTimeElement,
  react: React,
});
