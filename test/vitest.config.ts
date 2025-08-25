import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['test/setup.ts'],
    include: ['test/unit/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      exclude: [
        'node_modules/',
        'test-app/',
        '*.config.*',
        'setup.ts'
      ]
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, '../src'),
      '@types': resolve(__dirname, '../types')
    }
  }
});