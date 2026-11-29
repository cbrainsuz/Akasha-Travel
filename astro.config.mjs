// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://akashatravel.uz',
  build: { inlineStylesheets: 'never' },
  vite: {
    // keep classic @media (min-width:…) syntax so older iOS Safari (<16.4) gets the responsive layout
    build: { cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari13'] },
  },
});
