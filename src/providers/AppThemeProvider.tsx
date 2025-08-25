import  { type ReactNode, useContext } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { purple, teal } from '@mui/material/colors';
import { DarkModeProvider, DarkModeContext } from '../contexts/DarkModeContext';

interface AppThemeProviderProps {
  children: ReactNode;
}

// Function to create MUI theme based on dark mode
const getTheme = (isDarkMode: boolean) =>
  createTheme({
    palette: {
      mode: isDarkMode ? 'dark' : 'light',
      primary: {
        main: isDarkMode ? teal[200] : purple[500],
      },
      secondary: {
        main: isDarkMode ? teal[400] : purple[300],
      },
    },
    typography: {
      fontFamily: 'Roboto, Arial',
    },
  });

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