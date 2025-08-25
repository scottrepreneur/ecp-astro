import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

describe('Integration Tests (Simple)', () => {
  const testAppDir = join(process.cwd(), 'test', 'test-app');
  const distDir = join(testAppDir, 'dist');

  describe('Build Output', () => {
    it('should have built the test app', () => {
      expect(existsSync(distDir)).toBe(true);
    });

    it('should generate index.html', () => {
      const indexPath = join(distDir, 'index.html');
      expect(existsSync(indexPath)).toBe(true);
    });

    it('should generate test-types page', () => {
      const typesPath = join(distDir, 'test-types', 'index.html');
      expect(existsSync(typesPath)).toBe(true);
    });

    it('should include component CSS classes in output', () => {
      const indexPath = join(distDir, 'index.html');
      const content = readFileSync(indexPath, 'utf-8');
      
      // Check for component CSS classes
      expect(content).toContain('ethereum-comments-container');
      expect(content).toContain('ethereum-comments-embed');
      expect(content).toContain('ethereum-comments-editor');
      expect(content).toContain('ecp-add-comment-btn');
    });

    it('should include component data attributes', () => {
      const indexPath = join(distDir, 'index.html');
      const content = readFileSync(indexPath, 'utf-8');
      
      // Check for component data attributes
      expect(content).toContain('data-ecp-props');
      expect(content).toContain('data-ecp-editor-props');
      expect(content).toContain('data-instance-id');
    });

    it('should include React hydration scripts', () => {
      const indexPath = join(distDir, 'index.html');
      const content = readFileSync(indexPath, 'utf-8');
      
      // Check for bundled JavaScript
      expect(content).toContain('<script');
      expect(content).toContain('/_astro/');
    });

    it('should contain proper component markup structure', () => {
      const indexPath = join(distDir, 'index.html');
      const content = readFileSync(indexPath, 'utf-8');
      
      // Check for proper component structure
      expect(content).toContain('Loading comments...');
      expect(content).toContain('Initializing editor...');
      expect(content).toContain('Add Comment');
    });

    it('should have TypeScript types page working', () => {
      const typesPath = join(distDir, 'test-types', 'index.html');
      const content = readFileSync(typesPath, 'utf-8');
      
      expect(content).toContain('TypeScript Types Test');
      expect(content).toContain('custom-comments');
    });
  });
});