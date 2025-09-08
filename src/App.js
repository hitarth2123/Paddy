import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Titlebar from './components/Titlebar';
import Tabs from './components/Tabs';
import WebviewContainer from './components/WebviewContainer';
import { BrowserProvider, useBrowser } from './utils/BrowserContext';
import { getTheme } from './utils/theme';

const AppContent = () => {
  const { 
    tabs, 
    activeTabId, 
    darkMode, 
    setActiveTabId, 
    closeTab, 
    createTab, 
    navigate, 
    updateTab,
    toggleDarkMode 
  } = useBrowser();

  const theme = getTheme(darkMode);
  const activeTab = tabs.find(tab => tab.id === activeTabId);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app-container">
        <Titlebar />
        <Tabs />
        <WebviewContainer />
      </div>
    </ThemeProvider>
  );
};

function App() {
  return (
    <BrowserProvider>
      <AppContent />
    </BrowserProvider>
  );
}

export default App;