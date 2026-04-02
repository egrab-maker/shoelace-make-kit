import React from 'react';
import { createComponent } from '@lit/react';
import SlSkeletonElement from '@shoelace-style/shoelace/dist/components/skeleton/skeleton.js';

export const SlSkeleton = createComponent({
  tagName: 'sl-skeleton',
  elementClass: SlSkeletonElement,
  react: React,
});
