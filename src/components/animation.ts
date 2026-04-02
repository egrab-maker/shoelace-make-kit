import React from 'react';
import { createComponent } from '@lit/react';
import SlAnimationElement from '@shoelace-style/shoelace/dist/components/animation/animation.js';

export const SlAnimation = createComponent({
  tagName: 'sl-animation',
  elementClass: SlAnimationElement,
  react: React,
  events: {
    onSlFinish: 'sl-finish',
    onSlCancel: 'sl-cancel',
    onSlStart: 'sl-start',
  },
});
