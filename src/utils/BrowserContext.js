import React, { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

// Create context
const BrowserContext = createContext();

// Custom hook to use the browser context
export const useBrowser = () => useContext(BrowserContext);

// Provider component
export const BrowserProvider = ({ children }) => {
  // State for tabs
  const [tabs, setTabs] = useState([]);
  const [activeTabId, setActiveTabId] = useState(null);
  
  // State for history
  const [history, setHistory] = useState({}); // Map of tabId -> array of history entries
  const [historyIndex, setHistoryIndex] = useState({}); // Map of tabId -> current history index
  
  // State for theme
  const [darkMode, setDarkMode] = useState(false);
  
  // Initialize with a default tab
  useEffect(() => {
    if (tabs.length === 0) {
      createTab('about:blank');
    }
  }, []);

  // Update body class when dark mode changes
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);
  
  // Create a new tab
  const createTab = (url = 'about:blank') => {
    const newTabId = uuidv4();
    
    setTabs(prevTabs => [
      ...prevTabs,
      {
        id: newTabId,
        url,
        title: 'New Tab',
        favicon: '',
        isLoading: true
      }
    ]);
    
    setActiveTabId(newTabId);
    
    // Initialize history for this tab
    setHistory(prev => ({
      ...prev,
      [newTabId]: [{ url, title: 'New Tab' }]
    }));
    
    setHistoryIndex(prev => ({
      ...prev,
      [newTabId]: 0
    }));
    
    return newTabId;
  };
  
  // Close a tab
  const closeTab = (tabId) => {
    setTabs(prevTabs => {
      const tabIndex = prevTabs.findIndex(tab => tab.id === tabId);
      if (tabIndex === -1) return prevTabs;
      
      const newTabs = [...prevTabs];
      newTabs.splice(tabIndex, 1);
      
      // If we're closing the active tab, activate another tab
      if (tabId === activeTabId) {
        if (newTabs.length > 0) {
          // Activate the tab to the left, or the first tab if there is no tab to the left
          const newActiveIndex = Math.max(0, tabIndex - 1);
          setActiveTabId(newTabs[newActiveIndex].id);
        } else {
          setActiveTabId(null);
        }
      }
      
      return newTabs;
    });
    
    // Clean up history for this tab
    setHistory(prev => {
      const newHistory = { ...prev };
      delete newHistory[tabId];
      return newHistory;
    });
    
    setHistoryIndex(prev => {
      const newIndex = { ...prev };
      delete newIndex[tabId];
      return newIndex;
    });
  };
  
  // Update a tab
  const updateTab = (tabId, updates) => {
    setTabs(prevTabs =>
      prevTabs.map(tab =>
        tab.id === tabId ? { ...tab, ...updates } : tab
      )
    );
    
    // Update history if URL changed
    if (updates.url) {
      const tab = tabs.find(t => t.id === tabId);
      if (tab && tab.url !== updates.url) {
        addToHistory(tabId, updates.url, updates.title || tab.title);
      }
    }
  };
  
  // Navigate to a URL in the active tab
  const navigate = (url) => {
    if (activeTabId) {
      updateTab(activeTabId, { url, isLoading: true });
    }
  };
  
  // Navigate to home page
  const navigateToHome = () => {
    navigate('about:blank');
  };
  
  // Add an entry to the history of a tab
  const addToHistory = (tabId, url, title) => {
    setHistory(prev => {
      const tabHistory = prev[tabId] || [];
      const currentIndex = historyIndex[tabId] || 0;
      
      // Remove any forward history
      const newHistory = tabHistory.slice(0, currentIndex + 1);
      
      // Add the new entry
      newHistory.push({ url, title });
      
      return {
        ...prev,
        [tabId]: newHistory
      };
    });
    
    setHistoryIndex(prev => ({
      ...prev,
      [tabId]: (prev[tabId] || 0) + 1
    }));
  };
  
  // Go back in history
  const goBack = () => {
    if (!activeTabId) return;
    
    const tabHistory = history[activeTabId];
    const currentIndex = historyIndex[activeTabId];
    
    if (tabHistory && currentIndex > 0) {
      const newIndex = currentIndex - 1;
      const { url, title } = tabHistory[newIndex];
      
      setHistoryIndex(prev => ({
        ...prev,
        [activeTabId]: newIndex
      }));
      
      // Update tab without adding to history
      setTabs(prevTabs =>
        prevTabs.map(tab =>
          tab.id === activeTabId ? { ...tab, url, title, isLoading: true } : tab
        )
      );
    }
  };
  
  // Go forward in history
  const goForward = () => {
    if (!activeTabId) return;
    
    const tabHistory = history[activeTabId];
    const currentIndex = historyIndex[activeTabId];
    
    if (tabHistory && currentIndex < tabHistory.length - 1) {
      const newIndex = currentIndex + 1;
      const { url, title } = tabHistory[newIndex];
      
      setHistoryIndex(prev => ({
        ...prev,
        [activeTabId]: newIndex
      }));
      
      // Update tab without adding to history
      setTabs(prevTabs =>
        prevTabs.map(tab =>
          tab.id === activeTabId ? { ...tab, url, title, isLoading: true } : tab
        )
      );
    }
  };
  
  // Check if can go back
  const canGoBack = (tabId) => {
    if (!tabId) return false;
    const currentIndex = historyIndex[tabId];
    return currentIndex > 0;
  };
  
  // Check if can go forward
  const canGoForward = (tabId) => {
    if (!tabId) return false;
    const tabHistory = history[tabId];
    const currentIndex = historyIndex[tabId];
    return tabHistory && currentIndex < tabHistory.length - 1;
  };
  
  // Reload the current tab
  const reload = () => {
    if (activeTabId) {
      const tab = tabs.find(t => t.id === activeTabId);
      if (tab) {
        updateTab(activeTabId, { isLoading: true });
        // The actual reload will be handled by the webview component
      }
    }
  };
  
  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };
  
  return (
    <BrowserContext.Provider
      value={{
        tabs,
        activeTabId,
        darkMode,
        setActiveTabId,
        createTab,
        closeTab,
        updateTab,
        navigate,
        navigateToHome,
        goBack,
        goForward,
        canGoBack,
        canGoForward,
        reload,
        toggleDarkMode
      }}
    >
      {children}
    </BrowserContext.Provider>
  );
};