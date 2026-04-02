import React from 'react';
import { createComponent } from '@lit/react';
import SlBreadcrumbItemElement from '@shoelace-style/shoelace/dist/components/breadcrumb-item/breadcrumb-item.js';

export const SlBreadcrumbItem = createComponent({
  tagName: 'sl-breadcrumb-item',
  elementClass: SlBreadcrumbItemElement,
  react: React,
});
