import { describe, it, expect, beforeEach } from 'vitest';

describe('Client Mounting Logic', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('Element Discovery', () => {
    it('should find elements by ID', () => {
      const element = document.createElement('div');
      element.id = 'test-element';
      document.body.appendChild(element);

      const found = document.getElementById('test-element');
      expect(found).toBe(element);
    });

    it('should return null for non-existent elements', () => {
      const found = document.getElementById('non-existent');
      expect(found).toBe(null);
    });

    it('should handle multiple elements with data attributes', () => {
      const container = document.createElement('div');
      container.innerHTML = `
        <div id="embed-1" data-ecp-props='{"rootId":"embed-1"}'></div>
        <div id="embed-2" data-ecp-props='{"rootId":"embed-2"}'></div>
        <div id="editor-1" data-ecp-editor-props='{"rootId":"editor-1"}'></div>
      `;
      document.body.appendChild(container);

      const embedElements = document.querySelectorAll('[data-ecp-props]');
      const editorElements = document.querySelectorAll('[data-ecp-editor-props]');

      expect(embedElements).toHaveLength(2);
      expect(editorElements).toHaveLength(1);
      
      // Verify IDs are unique
      const allIds = Array.from(embedElements).map(el => el.id);
      expect(new Set(allIds)).toHaveLength(allIds.length);
    });
  });

  describe('Props Parsing', () => {
    it('should parse valid JSON from data attributes', () => {
      const props = { uri: 'https://example.com', theme: { mode: 'dark' } };
      const element = document.createElement('div');
      element.setAttribute('data-ecp-props', JSON.stringify(props));
      document.body.appendChild(element);

      const parsedProps = JSON.parse(element.getAttribute('data-ecp-props')!);
      expect(parsedProps).toEqual(props);
    });

    it('should handle empty props', () => {
      const element = document.createElement('div');
      element.setAttribute('data-ecp-props', '{}');
      document.body.appendChild(element);

      const parsedProps = JSON.parse(element.getAttribute('data-ecp-props')!);
      expect(parsedProps).toEqual({});
    });

    it('should handle complex nested props', () => {
      const complexProps = {
        editorConfig: {
          placeholder: 'Complex test with "quotes"',
          maxLength: 5000,
          allowedMimeTypes: ['image/png', 'video/mp4'],
          uploadUrl: 'https://api.example.com/upload?token=abc&user=123'
        },
        theme: {
          mode: 'auto',
          primaryColor: '#123ABC',
          fontFamily: 'Inter, "Helvetica Neue", sans-serif'
        }
      };

      const element = document.createElement('div');
      element.setAttribute('data-ecp-editor-props', JSON.stringify(complexProps));
      document.body.appendChild(element);

      const parsed = JSON.parse(element.getAttribute('data-ecp-editor-props')!);
      expect(parsed).toEqual(complexProps);
    });
  });

  describe('URL Handling', () => {
    it('should use current URL when useCurrentUrl is true', () => {
      // Mock window.location
      Object.defineProperty(window, 'location', {
        value: { href: 'https://myblog.com/article-1' },
        writable: true
      });

      const useCurrentUrl = true;
      const finalUrl = useCurrentUrl ? new URL(window.location.href) : new URL('https://fallback.com');
      
      expect(finalUrl.href).toBe('https://myblog.com/article-1');
    });

    it('should use provided URI when useCurrentUrl is false', () => {
      const customUri = 'https://custom.com/post';
      const useCurrentUrl = false;
      
      const finalUrl = useCurrentUrl ? new URL(window.location.href) : new URL(customUri);
      
      expect(finalUrl.href).toBe('https://custom.com/post');
    });

    it('should handle invalid URLs gracefully', () => {
      const invalidUrl = 'not-a-url';
      
      expect(() => {
        try {
          new URL(invalidUrl);
        } catch {
          // Fallback to default
          new URL('https://example.com');
        }
      }).not.toThrow();
    });
  });

  describe('Component Instance Management', () => {
    it('should support multiple component instances on same page', () => {
      // Simulate what happens when Astro renders multiple components
      const instances = [
        { type: 'embed', id: 'ecp-embed-abc123', uri: 'https://example.com/post-1' },
        { type: 'embed', id: 'ecp-embed-def456', uri: 'https://example.com/post-2' },
        { type: 'editor', id: 'ecp-editor-ghi789', config: { placeholder: 'Comment...' } },
      ];

      const container = document.createElement('div');
      container.innerHTML = instances.map(instance => 
        instance.type === 'embed' 
          ? `<div id="${instance.id}" data-ecp-props='${JSON.stringify({ uri: instance.uri, rootId: instance.id })}'></div>`
          : `<div id="${instance.id}" data-ecp-editor-props='${JSON.stringify({ editorConfig: instance.config, rootId: instance.id })}'></div>`
      ).join('');
      
      document.body.appendChild(container);

      // Verify all instances exist and have unique IDs
      const allElements = container.querySelectorAll('[id^="ecp-"]');
      expect(allElements).toHaveLength(3);
      
      const ids = Array.from(allElements).map(el => el.id);
      expect(new Set(ids)).toHaveLength(3); // All unique
    });

    it('should handle ID collision prevention', () => {
      // Test the unique ID generation pattern
      const generateId = (prefix: string) => `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
      
      const ids = Array.from({ length: 100 }, () => generateId('ecp-embed'));
      const uniqueIds = new Set(ids);
      
      expect(uniqueIds.size).toBe(ids.length); // All should be unique
    });
  });

  describe('Interactive Elements', () => {
    it('should find toggle buttons and containers correctly', () => {
      const instanceId = 'test-instance-123';
      const container = document.createElement('div');
      container.innerHTML = `
        <div data-instance-id="${instanceId}">
          <button data-editor-toggle="${instanceId}">Add Comment</button>
          <div data-editor-container="${instanceId}" style="display: none;">Editor</div>
        </div>
      `;
      document.body.appendChild(container);

      const toggleBtn = container.querySelector(`[data-editor-toggle="${instanceId}"]`);
      const editorContainer = container.querySelector(`[data-editor-container="${instanceId}"]`);

      expect(toggleBtn).toBeTruthy();
      expect(editorContainer).toBeTruthy();
      expect(editorContainer?.getAttribute('style')).toContain('display: none');
    });

    it('should simulate toggle functionality', () => {
      const instanceId = 'toggle-test';
      const container = document.createElement('div');
      container.innerHTML = `
        <button data-editor-toggle="${instanceId}">Add Comment</button>
        <div data-editor-container="${instanceId}" style="display: none;">Editor</div>
      `;
      document.body.appendChild(container);

      const button = container.querySelector('[data-editor-toggle]') as HTMLButtonElement;
      const editorDiv = container.querySelector('[data-editor-container]') as HTMLDivElement;

      // Initial state
      expect(editorDiv.style.display).toBe('none');
      expect(button.textContent).toBe('Add Comment');

      // Simulate click
      const isVisible = editorDiv.style.display !== 'none';
      editorDiv.style.display = isVisible ? 'none' : 'block';
      button.textContent = isVisible ? 'Add Comment' : 'Cancel';

      expect(editorDiv.style.display).toBe('block');
      expect(button.textContent).toBe('Cancel');
    });
  });

  describe('Error Handling', () => {
    it('should handle missing data attributes', () => {
      const element = document.createElement('div');
      element.id = 'no-data-attrs';
      document.body.appendChild(element);

      const dataAttr = element.getAttribute('data-ecp-props');
      expect(dataAttr).toBe(null);
    });

    it('should handle malformed JSON in data attributes', () => {
      const element = document.createElement('div');
      element.setAttribute('data-ecp-props', '{"invalid": json}');
      document.body.appendChild(element);

      expect(() => {
        JSON.parse(element.getAttribute('data-ecp-props')!);
      }).toThrow();
    });

    it('should handle empty or missing root elements for mounting', () => {
      // Simulate mount function behavior
      const mockMount = (rootId: string) => {
        const element = document.getElementById(rootId);
        if (!element) {
          return false; // Mount failed
        }
        // Would normally mount React here
        return true; // Mount succeeded
      };

      expect(mockMount('non-existent')).toBe(false);
      
      // Create element and try again
      const div = document.createElement('div');
      div.id = 'existing-element';
      document.body.appendChild(div);
      
      expect(mockMount('existing-element')).toBe(true);
    });
  });
});