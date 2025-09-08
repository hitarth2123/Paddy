import { createTheme } from '@mui/material/styles';

// Define common theme properties
const commonThemeProps = {
  typography: {
    fontFamily: '"Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2rem',
      fontWeight: 500,
    },
    h2: {
      fontSize: '1.75rem',
      fontWeight: 500,
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 500,
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.1rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
    },
    body1: {
      fontSize: '0.875rem',
    },
    body2: {
      fontSize: '0.75rem',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: '1px solid',
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '48px !important',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          padding: 8,
        },
        sizeSmall: {
          padding: 4,
        },
      },
    },
  },
};

// Light theme
export const lightTheme = createTheme({
  ...commonThemeProps,
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#9c27b0',
      light: '#ba68c8',
      dark: '#7b1fa2',
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
      titlebar: '#f5f5f5',
      tabs: '#f5f5f5',
      tab: '#e0e0e0',
      activeTab: '#ffffff',
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
    },
    divider: 'rgba(0, 0, 0, 0.12)',
  },
  components: {
    ...commonThemeProps.components,
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#f5f5f5',
          borderBottomColor: 'rgba(0, 0, 0, 0.12)',
        },
      },
    },
  },
});

// Dark theme
export const darkTheme = createTheme({
  ...commonThemeProps,
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
      light: '#e3f2fd',
      dark: '#42a5f5',
    },
    secondary: {
      main: '#ce93d8',
      light: '#f3e5f5',
      dark: '#ab47bc',
    },
    background: {
      default: '#303030',
      paper: '#424242',
      titlebar: '#424242',
      tabs: '#424242',
      tab: '#383838',
      activeTab: '#303030',
    },
    text: {
      primary: '#ffffff',
      secondary: '#cccccc',
    },
    divider: 'rgba(255, 255, 255, 0.12)',
  },
  components: {
    ...commonThemeProps.components,
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#424242',
          borderBottomColor: 'rgba(255, 255, 255, 0.12)',
        },
      },
    },
  },
});

// Function to get the appropriate theme based on dark mode setting
export const getTheme = (darkMode) => {
  return darkMode ? darkTheme : lightTheme;
};