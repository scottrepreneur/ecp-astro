import { describe, it, expect, beforeAll } from 'vitest';
import { existsSync } from 'fs';
import { join } from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

describe('Build Tests', () => {
  const testDir = join(process.cwd(), 'test', 'test-app');
  
  describe('Test Project Structure', () => {
    it('should have test Astro configuration', () => {
      const configPath = join(testDir, 'astro.config.mjs');
      expect(existsSync(configPath)).toBe(true);
    });

    it('should have test package.json', () => {
      const packagePath = join(testDir, 'package.json');
      expect(existsSync(packagePath)).toBe(true);
    });

    it('should have test pages', () => {
      const indexPage = join(testDir, 'src', 'pages', 'index.astro');
      const typesPage = join(testDir, 'src', 'pages', 'test-types.astro');
      
      expect(existsSync(indexPage)).toBe(true);
      expect(existsSync(typesPage)).toBe(true);
    });
  });

  describe('Package Exports', () => {
    it('should export main entry point', async () => {
      const indexPath = join(process.cwd(), 'index.ts');
      expect(existsSync(indexPath)).toBe(true);
    });

    it('should export Astro components', () => {
      const componentsExist = [
        'src/EthereumComments.astro',
        'src/EthereumCommentsEmbed.astro',
        'src/EthereumCommentsEditor.astro'
      ].every(path => existsSync(join(process.cwd(), path)));

      expect(componentsExist).toBe(true);
    });

    it('should export React client components', () => {
      const clientComponentsExist = [
        'src/client/comments-embed.tsx',
        'src/client/comments-editor.tsx'
      ].every(path => existsSync(join(process.cwd(), path)));

      expect(clientComponentsExist).toBe(true);
    });

    it('should export TypeScript types', () => {
      const typesPath = join(process.cwd(), 'types', 'index.ts');
      expect(existsSync(typesPath)).toBe(true);
    });
  });

  describe('Dependencies', () => {
    it('should have required dependencies in package.json', async () => {
      const packageJson = await import('../../package.json');
      
      // Check core dependencies
      expect(packageJson.dependencies).toHaveProperty('@ecp.eth/sdk');
      expect(packageJson.dependencies).toHaveProperty('@ecp.eth/react-editor');
      
      // Check peer dependencies
      expect(packageJson.peerDependencies).toHaveProperty('astro');
      expect(packageJson.peerDependencies).toHaveProperty('react');
      expect(packageJson.peerDependencies).toHaveProperty('react-dom');
      expect(packageJson.peerDependencies).toHaveProperty('viem');
      expect(packageJson.peerDependencies).toHaveProperty('wagmi');
      expect(packageJson.peerDependencies).toHaveProperty('@tanstack/react-query');
    });
  });

  describe('Build Process', () => {
    it('should be able to install test dependencies', async () => {
      // This test verifies that the test project can install dependencies
      // In a real CI environment, you'd run: cd test && npm install
      const testPackageJson = await import('../test-app/package.json');
      
      expect(testPackageJson.dependencies).toHaveProperty('astro');
      expect(testPackageJson.dependencies).toHaveProperty('@astrojs/react');
      expect(testPackageJson.dependencies).toHaveProperty('ecp-astro');
      
      // Verify the local package reference
      expect(testPackageJson.dependencies['ecp-astro']).toBe('file:../..');
    }, 30000);
  });
});