import React from 'react';
import { createComponent } from '@lit/react';
import SlSpinnerElement from '@shoelace-style/shoelace/dist/components/spinner/spinner.js';

export const SlSpinner = createComponent({
  tagName: 'sl-spinner',
  elementClass: SlSpinnerElement,
  react: React,
});
