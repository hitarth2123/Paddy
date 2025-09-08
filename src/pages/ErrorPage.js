import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { Error as ErrorIcon } from '@mui/icons-material';
import { useBrowser } from '../utils/BrowserContext';

const ErrorPage = ({ url, errorCode, errorDescription }) => {
  const { navigate, navigateToHome } = useBrowser();
  
  const handleRetry = () => {
    if (url) {
      navigate(url);
    }
  };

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
        <ErrorIcon color="error" sx={{ fontSize: 60, mb: 2 }} />
        
        <Typography variant="h5" component="h1" gutterBottom>
          Page not available
        </Typography>
        
        <Typography variant="body1" sx={{ mb: 2 }}>
          {errorDescription || 'The page could not be loaded.'}
        </Typography>
        
        {url && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            URL: {url}
          </Typography>
        )}
        
        {errorCode && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Error code: {errorCode}
          </Typography>
        )}
        
        <Button variant="contained" onClick={handleRetry} sx={{ mr: 1 }}>
          Retry
        </Button>
        
        <Button variant="outlined" onClick={navigateToHome}>
          Go Home
        </Button>
      </Paper>
    </Box>
  );
};

export default ErrorPage;