import React from 'react';
import { createComponent } from '@lit/react';
import SlMutationObserverElement from '@shoelace-style/shoelace/dist/components/mutation-observer/mutation-observer.js';

export const SlMutationObserver = createComponent({
  tagName: 'sl-mutation-observer',
  elementClass: SlMutationObserverElement,
  react: React,
  events: {
    onSlMutation: 'sl-mutation',
  },
});
