import  { type ReactNode, useContext } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { teal, grey } from '@mui/material/colors';
import { DarkModeProvider, DarkModeContext } from '../contexts/DarkModeContext';

interface AppThemeProviderProps {
  children: ReactNode;
}

// Function to create MUI theme based on dark mode
const getTheme = (isDarkMode: boolean) => {
  const base = createTheme({
    palette: {
      mode: isDarkMode ? 'dark' : 'light',
      primary: {
        main: isDarkMode ? teal[200] : '#0B3D91',
      },
      secondary: {
        main: isDarkMode ? teal[400] : '#08306b',
      },
      background: {
        default: isDarkMode ? grey[900] : '#f5f5f5',
        paper: isDarkMode ? grey[800] : '#ffffff',
      },
      divider: isDarkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
    },
    typography: {
      fontFamily: 'Roboto, Arial',
    },
  });

  // apply component overrides that can reference the generated palette
  base.components = {
    ...(base.components || {}),
    MuiTypography: {
      ...(base.components?.MuiTypography || {}),
      styleOverrides: {
        ...(base.components?.MuiTypography?.styleOverrides || {}),
        h6: {
          color: isDarkMode ? base.palette.text.primary : base.palette.primary.main,
        },
      },
    },
  };

  return base;
};

// Internal provider that reads the DarkModeContext directly
const InnerThemeProvider = ({ children }: { children: ReactNode }) => {
  const context = useContext(DarkModeContext);
  if (!context) throw new Error('InnerThemeProvider must be used inside DarkModeProvider');

  const { isDarkMode } = context;
  const theme = getTheme(isDarkMode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

// Combined provider
export const AppThemeProvider = ({ children }: AppThemeProviderProps) => (
  <DarkModeProvider>
    <InnerThemeProvider>{children}</InnerThemeProvider>
  </DarkModeProvider>
);