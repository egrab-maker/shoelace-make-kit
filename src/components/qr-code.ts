import React from 'react';
import { createComponent } from '@lit/react';
import SlQrCodeElement from '@shoelace-style/shoelace/dist/components/qr-code/qr-code.js';

export const SlQrCode = createComponent({
  tagName: 'sl-qr-code',
  elementClass: SlQrCodeElement,
  react: React,
});
