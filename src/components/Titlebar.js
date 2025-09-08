import React, { useState, useEffect, useRef } from 'react';
import { 
  AppBar, 
  Toolbar, 
  IconButton, 
  InputBase, 
  Box, 
  Tooltip,
  CircularProgress
} from '@mui/material';
import { 
  ArrowBack, 
  ArrowForward, 
  Refresh, 
  Home, 
  Search,
  Brightness4, 
  Brightness7 
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { processUrlInput } from '../utils/urlUtils';
import { useBrowser } from '../utils/BrowserContext';

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: theme.spacing(1),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    },
    transition: theme.transitions.create('width'),
    width: '100%',
  },
}));

const Titlebar = () => {
  const { 
    activeTabId, 
    tabs, 
    navigate, 
    goBack, 
    goForward, 
    reload, 
    navigateToHome,
    canGoBack, 
    canGoForward,
    darkMode, 
    toggleDarkMode 
  } = useBrowser();
  
  const [inputUrl, setInputUrl] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef(null);

  const activeTab = tabs.find(tab => tab.id === activeTabId);

  // Update input URL when active tab changes
  useEffect(() => {
    if (activeTab && activeTab.url && !isEditing) {
      setInputUrl(activeTab.url);
    }
  }, [activeTab, isEditing]);

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    const processedUrl = processUrlInput(inputUrl);
    navigate(processedUrl);
    setIsEditing(false);
    inputRef.current.blur();
  };

  const handleInputFocus = () => {
    setIsEditing(true);
    inputRef.current.select();
  };

  const handleInputBlur = () => {
    setIsEditing(false);
    if (activeTab && activeTab.url) {
      setInputUrl(activeTab.url);
    }
  };

  return (
    <AppBar position="static" color="default" elevation={0} className="titlebar">
      <Toolbar variant="dense">
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <Tooltip title="Back">
            <span>
              <IconButton 
                size="small" 
                onClick={goBack} 
                disabled={!canGoBack(activeTabId)}
              >
                <ArrowBack />
              </IconButton>
            </span>
          </Tooltip>
          
          <Tooltip title="Forward">
            <span>
              <IconButton 
                size="small" 
                onClick={goForward} 
                disabled={!canGoForward(activeTabId)}
              >
                <ArrowForward />
              </IconButton>
            </span>
          </Tooltip>
          
          <Tooltip title="Reload">
            <span>
              <IconButton 
                size="small" 
                onClick={reload}
              >
                {activeTab && activeTab.isLoading ? 
                  <CircularProgress size={20} /> : 
                  <Refresh />}
              </IconButton>
            </span>
          </Tooltip>
          
          <Tooltip title="Home">
            <IconButton size="small" onClick={navigateToHome}>
              <Home />
            </IconButton>
          </Tooltip>
          
          <Box 
            component="form" 
            onSubmit={handleUrlSubmit} 
            sx={{ 
              flexGrow: 1, 
              mx: 1, 
              display: 'flex', 
              alignItems: 'center',
              borderRadius: 1,
              overflow: 'hidden',
              backgroundColor: theme => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
            }}
          >
            <StyledInputBase
              placeholder="Search or enter website name"
              inputProps={{ 'aria-label': 'search' }}
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              inputRef={inputRef}
              fullWidth
              endAdornment={
                <IconButton type="submit" size="small">
                  <Search />
                </IconButton>
              }
            />
          </Box>
          
          <Tooltip title={darkMode ? "Light Mode" : "Dark Mode"}>
            <IconButton onClick={toggleDarkMode} size="small">
              {darkMode ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Titlebar;