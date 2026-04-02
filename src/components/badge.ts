import React from 'react';
import { createComponent } from '@lit/react';
import SlBadgeElement from '@shoelace-style/shoelace/dist/components/badge/badge.js';

export const SlBadge = createComponent({
  tagName: 'sl-badge',
  elementClass: SlBadgeElement,
  react: React,
});
