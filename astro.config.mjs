// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

// https://astro.build/config
export default defineConfig({
  vite: {
      css: {
          preprocessorOptions: {
              scss: {
                  // scss @use root
                  loadPaths: ['./src/styles'],
                  // prepend před všechny scss
                  additionalData: `@use "vars" as *;`,
              },
          },
          modules: {
              // převádí CSS kebab-case na JS camelCase
              localsConvention: 'camelCase',
          },
      },
  },

  integrations: [preact()],
});