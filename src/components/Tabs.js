import React, { useRef, useEffect } from 'react';
import { Box, IconButton, Tooltip } from '@mui/material';
import { Add, Close } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useBrowser } from '../utils/BrowserContext';

const TabsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: theme.palette.mode === 'dark' ? '#424242' : '#f5f5f5',
  overflowX: 'auto',
  overflowY: 'hidden',
  whiteSpace: 'nowrap',
  height: '36px',
  '&::-webkit-scrollbar': {
    height: '3px',
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: 'transparent',
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: theme.palette.mode === 'dark' ? '#666' : '#ccc',
    borderRadius: '3px',
  },
}));

const Tab = styled(Box)(({ theme, active }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: '0 8px',
  minWidth: '100px',
  maxWidth: '200px',
  height: '32px',
  margin: '2px 2px 0 0',
  borderRadius: '4px 4px 0 0',
  backgroundColor: active 
    ? theme.palette.mode === 'dark' ? '#303030' : '#ffffff'
    : theme.palette.mode === 'dark' ? '#383838' : '#e0e0e0',
  color: active
    ? theme.palette.mode === 'dark' ? '#ffffff' : '#000000'
    : theme.palette.mode === 'dark' ? '#cccccc' : '#666666',
  cursor: 'pointer',
  transition: 'background-color 0.2s',
  '&:hover': {
    backgroundColor: active
      ? theme.palette.mode === 'dark' ? '#303030' : '#ffffff'
      : theme.palette.mode === 'dark' ? '#404040' : '#eeeeee',
  },
  '&:hover .close-button': {
    opacity: 1,
  },
}));

const TabTitle = styled(Box)({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  flexGrow: 1,
  fontSize: '13px',
  userSelect: 'none',
});

const TabIcon = styled('img')({
  width: '16px',
  height: '16px',
  marginRight: '6px',
  flexShrink: 0,
});

const CloseButton = styled(IconButton)({
  padding: '2px',
  marginLeft: '4px',
  opacity: 0.7,
  transition: 'opacity 0.2s',
  '&:hover': {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    opacity: 1,
  },
});

const AddButton = styled(IconButton)(({ theme }) => ({
  padding: '4px',
  marginLeft: '4px',
  color: theme.palette.mode === 'dark' ? '#cccccc' : '#666666',
  '&:hover': {
    backgroundColor: theme.palette.mode === 'dark' ? '#404040' : '#e0e0e0',
  },
}));

const Tabs = () => {
  const { tabs, activeTabId, setActiveTabId, closeTab, createTab } = useBrowser();
  const tabsContainerRef = useRef(null);

  // Scroll to active tab when it changes
  useEffect(() => {
    if (tabsContainerRef.current && activeTabId) {
      const activeTabElement = document.getElementById(`tab-${activeTabId}`);
      if (activeTabElement) {
        const container = tabsContainerRef.current;
        const tabRect = activeTabElement.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        
        // If tab is not fully visible in the container
        if (tabRect.left < containerRect.left || tabRect.right > containerRect.right) {
          // Calculate scroll position to center the tab
          const scrollLeft = activeTabElement.offsetLeft - (container.clientWidth / 2) + (tabRect.width / 2);
          container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
        }
      }
    }
  }, [activeTabId]);

  const handleTabClick = (tabId) => {
    setActiveTabId(tabId);
  };

  const handleCloseTab = (e, tabId) => {
    e.stopPropagation();
    closeTab(tabId);
  };

  return (
    <TabsContainer ref={tabsContainerRef}>
      {tabs.map((tab) => (
        <Tab
          key={tab.id}
          id={`tab-${tab.id}`}
          active={tab.id === activeTabId}
          onClick={() => handleTabClick(tab.id)}
        >
          {tab.favicon && <TabIcon src={tab.favicon} alt="" />}
          <TabTitle>{tab.title || 'New Tab'}</TabTitle>
          <CloseButton
            className="close-button"
            size="small"
            onClick={(e) => handleCloseTab(e, tab.id)}
          >
            <Close fontSize="small" />
          </CloseButton>
        </Tab>
      ))}
      <Tooltip title="New Tab">
        <AddButton size="small" onClick={() => createTab()}>
          <Add />
        </AddButton>
      </Tooltip>
    </TabsContainer>
  );
};

export default Tabs;