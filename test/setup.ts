// Test setup file for Vitest
import { vi } from 'vitest';

// Mock window.location if needed
Object.defineProperty(window, 'location', {
  value: {
    href: 'http://localhost:4321',
    origin: 'http://localhost:4321',
    protocol: 'http:',
    host: 'localhost:4321',
    hostname: 'localhost',
    port: '4321',
    pathname: '/',
    search: '',
    hash: ''
  },
  writable: true
});

// Mock crypto for tests that might need it
Object.defineProperty(globalThis, 'crypto', {
  value: {
    randomUUID: () => `test-uuid-${Math.random().toString(36).substr(2, 9)}`,
    getRandomValues: (arr: any) => {
      for (let i = 0; i < arr.length; i++) {
        arr[i] = Math.floor(Math.random() * 256);
      }
      return arr;
    }
  }
});