import React from 'react';
import { createComponent } from '@lit/react';
import SlTooltipElement from '@shoelace-style/shoelace/dist/components/tooltip/tooltip.js';

export const SlTooltip = createComponent({
  tagName: 'sl-tooltip',
  elementClass: SlTooltipElement,
  react: React,
  events: {
    onSlShow: 'sl-show',
    onSlAfterShow: 'sl-after-show',
    onSlHide: 'sl-hide',
    onSlAfterHide: 'sl-after-hide',
  },
});
