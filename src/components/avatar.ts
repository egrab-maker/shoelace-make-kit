import React from 'react';
import { createComponent } from '@lit/react';
import SlAvatarElement from '@shoelace-style/shoelace/dist/components/avatar/avatar.js';

export const SlAvatar = createComponent({
  tagName: 'sl-avatar',
  elementClass: SlAvatarElement,
  react: React,
  events: {
    onSlError: 'sl-error',
  },
});
