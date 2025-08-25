import { describe, it, expect } from 'vitest';
import type { 
  EthereumCommentsProps,
  EthereumCommentsEmbedProps,
  EthereumCommentsEditorProps,
  ThemeConfig,
  EditorConfig 
} from '../../types';

describe('Type Definitions', () => {
  describe('ThemeConfig', () => {
    it('should accept valid theme configurations', () => {
      const lightTheme: ThemeConfig = {
        mode: 'light'
      };

      const darkTheme: ThemeConfig = {
        mode: 'dark',
        primaryColor: '#000000',
        backgroundColor: '#1a1a1a'
      };

      const autoTheme: ThemeConfig = {
        mode: 'auto',
        primaryColor: '#3b82f6',
        backgroundColor: '#ffffff',
        textColor: '#1f2937',
        borderColor: '#e5e7eb',
        fontFamily: 'Inter, system-ui, sans-serif'
      };

      expect(lightTheme.mode).toBe('light');
      expect(darkTheme.mode).toBe('dark');
      expect(autoTheme.mode).toBe('auto');
    });
  });

  describe('EditorConfig', () => {
    it('should accept valid editor configurations', () => {
      const minimalConfig: EditorConfig = {};

      const fullConfig: EditorConfig = {
        placeholder: 'Write a comment...',
        autoFocus: true,
        maxLength: 5000,
        allowUploads: true,
        uploadUrl: 'https://api.example.com/upload',
        pinataGatewayUrl: 'https://gateway.pinata.cloud',
        allowedMimeTypes: ['image/png', 'image/jpeg', 'video/mp4'],
        maxFileSize: 10 * 1024 * 1024
      };

      expect(minimalConfig).toBeDefined();
      expect(fullConfig.placeholder).toBe('Write a comment...');
      expect(fullConfig.maxFileSize).toBe(10485760);
    });
  });

  describe('Component Props', () => {
    it('should accept valid EthereumCommentsProps', () => {
      const props: EthereumCommentsProps = {
        uri: 'https://example.com/article',
        useCurrentUrl: false,
        theme: { mode: 'dark' },
        showEditor: true,
        editorConfig: {
          placeholder: 'Share your thoughts...'
        },
        className: 'custom-comments',
        containerStyle: {
          padding: '1rem',
          border: '1px solid #ccc'
        }
      };

      expect(props.uri).toBe('https://example.com/article');
      expect(props.showEditor).toBe(true);
      expect(props.theme?.mode).toBe('dark');
    });

    it('should accept valid EthereumCommentsEmbedProps', () => {
      const props: EthereumCommentsEmbedProps = {
        uri: 'https://example.com/post',
        useCurrentUrl: true,
        theme: {
          mode: 'light',
          primaryColor: '#3b82f6'
        },
        className: 'embed-class'
      };

      expect(props.uri).toBe('https://example.com/post');
      expect(props.useCurrentUrl).toBe(true);
      expect(props.className).toBe('embed-class');
    });

    it('should accept valid EthereumCommentsEditorProps', () => {
      const mockSubmit = (content: any, references: any[]) => {
        console.log('Submitted:', content, references);
      };

      const props: EthereumCommentsEditorProps = {
        editorConfig: {
          placeholder: 'Add a comment...',
          maxLength: 1000
        },
        onSubmit: mockSubmit,
        className: 'editor-class'
      };

      expect(props.editorConfig?.placeholder).toBe('Add a comment...');
      expect(props.editorConfig?.maxLength).toBe(1000);
      expect(props.onSubmit).toBe(mockSubmit);
    });

    it('should accept minimal props', () => {
      const embedProps: EthereumCommentsEmbedProps = {};
      const editorProps: EthereumCommentsEditorProps = {};
      const fullProps: EthereumCommentsProps = {};

      expect(embedProps).toBeDefined();
      expect(editorProps).toBeDefined();
      expect(fullProps).toBeDefined();
    });
  });
});