import React from 'react';
import { createComponent } from '@lit/react';
import SlProgressBarElement from '@shoelace-style/shoelace/dist/components/progress-bar/progress-bar.js';

export const SlProgressBar = createComponent({
  tagName: 'sl-progress-bar',
  elementClass: SlProgressBarElement,
  react: React,
});
