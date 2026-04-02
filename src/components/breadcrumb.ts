import React from 'react';
import { createComponent } from '@lit/react';
import SlBreadcrumbElement from '@shoelace-style/shoelace/dist/components/breadcrumb/breadcrumb.js';

export const SlBreadcrumb = createComponent({
  tagName: 'sl-breadcrumb',
  elementClass: SlBreadcrumbElement,
  react: React,
});
