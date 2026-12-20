// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  // Astro 7 default 'jsx' menghapus spasi antar elemen inline
  compressHTML: true
});