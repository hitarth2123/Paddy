import React, { useState } from 'react';
import { Box, Typography, TextField, Paper } from '@mui/material';
import { processUrlInput } from '../utils/urlUtils';
import { useBrowser } from '../utils/BrowserContext';

const HomePage = () => {
  const { navigate } = useBrowser();
  const [searchInput, setSearchInput] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      const url = processUrlInput(searchInput);
      navigate(url);
    }
  };

  // Random welcome messages
  const welcomeMessages = [
    'Where would you like to go today?',
    'The web awaits!',
    'Ready to explore?',
    'What are we searching for?',
    'Type a URL or search term to begin',
    'Welcome to Paddy!'
  ];

  const randomMessage = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        padding: 3,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          borderRadius: 2,
          maxWidth: 600,
          width: '100%',
          textAlign: 'center',
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom>
          🌱 Paddy
        </Typography>
        
        <Typography variant="subtitle1" gutterBottom sx={{ mb: 4 }}>
          {randomMessage}
        </Typography>
        
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search or enter website name"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            autoFocus
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '20px',
              },
            }}
          />
        </form>
      </Paper>
    </Box>
  );
};

export default HomePage;