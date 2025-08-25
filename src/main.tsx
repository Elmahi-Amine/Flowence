import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { HelmetProvider } from 'react-helmet-async'
import  { AppThemeProvider } from './providers/AppThemeProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <AppThemeProvider>
        
        <App />
      </AppThemeProvider>
    </HelmetProvider>
  </StrictMode>,
)
