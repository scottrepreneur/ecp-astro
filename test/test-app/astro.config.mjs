import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],
  vite: {
    ssr: {
      noExternal: ['@ecp.eth/sdk', '@ecp.eth/react-editor', '@ecp.eth/shared']
    }
  }
});