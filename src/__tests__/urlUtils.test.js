import { formatUrl, processUrlInput, isInternalUrl } from '../utils/urlUtils';

describe('urlUtils', () => {
  describe('formatUrl', () => {
    test('should format URLs for display', () => {
      expect(formatUrl('https://www.example.com')).toBe('example.com');
      expect(formatUrl('http://example.com')).toBe('example.com');
      expect(formatUrl('https://example.com/path')).toBe('example.com/path');
      expect(formatUrl('https://subdomain.example.com')).toBe('subdomain.example.com');
    });

    test('should handle empty or invalid URLs', () => {
      expect(formatUrl('')).toBe('');
      expect(formatUrl(null)).toBe('');
      expect(formatUrl(undefined)).toBe('');
    });
  });

  describe('processUrlInput', () => {
    test('should normalize valid URLs', () => {
      expect(processUrlInput('example.com')).toBe('http://example.com');
      expect(processUrlInput('https://example.com')).toBe('https://example.com');
      expect(processUrlInput('http://example.com')).toBe('http://example.com');
    });

    test('should convert search terms to DuckDuckGo search URLs', () => {
      expect(processUrlInput('search term')).toBe('https://duckduckgo.com/?q=search+term');
      expect(processUrlInput('react js')).toBe('https://duckduckgo.com/?q=react+js');
    });

    test('should handle special cases', () => {
      expect(processUrlInput('localhost:3000')).toBe('http://localhost:3000');
      expect(processUrlInput('192.168.1.1')).toBe('http://192.168.1.1');
    });
  });

  describe('isInternalUrl', () => {
    test('should identify internal URLs', () => {
      expect(isInternalUrl('paddy://home')).toBe(true);
      expect(isInternalUrl('paddy://error')).toBe(true);
      expect(isInternalUrl('paddy://settings')).toBe(true);
    });

    test('should identify external URLs', () => {
      expect(isInternalUrl('https://example.com')).toBe(false);
      expect(isInternalUrl('http://example.com')).toBe(false);
      expect(isInternalUrl('file:///path/to/file')).toBe(false);
    });

    test('should handle edge cases', () => {
      expect(isInternalUrl('')).toBe(false);
      expect(isInternalUrl(null)).toBe(false);
      expect(isInternalUrl(undefined)).toBe(false);
    });
  });
});