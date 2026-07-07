import React from 'react';
import type { Preview } from '@storybook/react';

// TypeScript may not have module declarations for CSS imports in this project setup.
// @ts-expect-error: Ignore missing type declarations for CSS side-effect imports
import '../src/app/globals.css';
// @ts-expect-error: Ignore missing type declarations for CSS side-effect imports
import './storybook.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      values: [
        // { name: 'dark', value: '#000000' },
        { name: 'light', value: 'ffffff' },
      ],
      default: 'light',
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    Story => (
      <div className='max-w-screen-md p-12 flex items-center justify-center'>
        <Story />
      </div>
    ),
  ],
};

export default preview;
