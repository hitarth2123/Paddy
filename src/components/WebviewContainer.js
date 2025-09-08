import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { useBrowser } from '../utils/BrowserContext';

const WebviewContainer = () => {
  const { tabs, activeTabId, updateTab } = useBrowser();
  const webviewRefs = useRef({});

  useEffect(() => {
    // Initialize webview event listeners for each tab
    tabs.forEach(tab => {
      const webview = webviewRefs.current[tab.id];
      if (webview && !webview.hasListeners) {
        // Set up event listeners
        webview.addEventListener('did-start-loading', () => {
          updateTab(tab.id, { isLoading: true });
        });

        webview.addEventListener('did-stop-loading', () => {
          updateTab(tab.id, { isLoading: false });
        });

        webview.addEventListener('page-title-updated', (e) => {
          updateTab(tab.id, { title: e.title });
        });

        webview.addEventListener('page-favicon-updated', (e) => {
          if (e.favicons && e.favicons.length > 0) {
            updateTab(tab.id, { favicon: e.favicons[0] });
          }
        });

        webview.addEventListener('did-navigate', (e) => {
          updateTab(tab.id, { url: e.url });
        });

        webview.addEventListener('new-window', (e) => {
          // Handle new window requests
          const { disposition } = e;
          if (
            disposition === 'new-window' ||
            disposition === 'foreground-tab' ||
            disposition === 'background-tab'
          ) {
            // Create a new tab with the target URL
            // This would need to be implemented in the parent component
            // For now, we'll just navigate the current tab
            webview.loadURL(e.url);
          }
        });

        // Mark this webview as having listeners
        webview.hasListeners = true;
      }
    });
  }, [tabs, updateTab]);

  // Handle navigation to a URL
  const navigateToUrl = (webview, url) => {
    if (!url) return;

    try {
      if (url === 'about:blank') {
        // Load a blank page
        webview.loadURL('about:blank');
      } else if (url.startsWith('file://')) {
        // Load a local file
        webview.loadURL(url);
      } else {
        // Load a web URL
        webview.loadURL(url);
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  // Update webview src when tab URL changes
  useEffect(() => {
    tabs.forEach(tab => {
      const webview = webviewRefs.current[tab.id];
      if (webview && tab.url && webview.src !== tab.url) {
        navigateToUrl(webview, tab.url);
      }
    });
  }, [tabs]);

  return (
    <Box className="webview-container">
      {tabs.map(tab => (
        <webview
          key={tab.id}
          ref={el => { if (el) webviewRefs.current[tab.id] = el; }}
          src={tab.url || 'about:blank'}
          className={`webview ${activeTabId === tab.id ? '' : 'hidden'}`}
          allowpopups="true"
          webpreferences="nodeIntegration=no, contextIsolation=yes"
        />
      ))}
    </Box>
  );
};

export default WebviewContainer;