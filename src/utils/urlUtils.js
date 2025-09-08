import normalizeUrl from 'normalize-url';
import { parse } from 'tldjs';

/**
 * Format a URL for display in the address bar
 * @param {string} url - The URL to format
 * @returns {string} - The formatted URL
 */
export const formatUrl = (url) => {
  if (!url) return '';
  
  try {
    // Remove protocol for display
    return url
      .replace(/^https?:\/\//, '')
      .replace(/\/$/, ''); // Remove trailing slash
  } catch (error) {
    return url;
  }
};

/**
 * Process a URL input for navigation
 * @param {string} input - User input from address bar
 * @returns {string} - Processed URL for navigation
 */
export const processUrlInput = (input) => {
  if (!input) return 'about:blank';
  
  let url = input.trim();
  
  try {
    // Try to normalize the URL
    const normalizedUrl = normalizeUrl(url, { stripWWW: false });
    const parsed = parse(normalizedUrl);
    
    // If it's a valid domain
    if (parsed.domain && parsed.isValid) {
      // Make sure it has a protocol
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }
    } else {
      // If not a valid URL, search with DuckDuckGo
      url = `https://duckduckgo.com/?q=${encodeURIComponent(url)}`;
    }
  } catch (error) {
    // If normalization fails, search with DuckDuckGo
    url = `https://duckduckgo.com/?q=${encodeURIComponent(url)}`;
  }
  
  return url;
};

/**
 * Check if a URL is internal (about: pages, etc)
 * @param {string} url - The URL to check
 * @returns {boolean} - True if the URL is internal
 */
export const isInternalUrl = (url) => {
  if (!url) return false;
  return url.startsWith('about:') || url.startsWith('paddy:');
};