import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import { AccessProvider } from './context/AccessContext';
import { DiscoveryProvider } from './context/DiscoveryContext';
import { MusicProvider } from './context/MusicContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <AccessProvider>
        <DiscoveryProvider>
          <MusicProvider>
            <App />
          </MusicProvider>
        </DiscoveryProvider>
      </AccessProvider>
    </ThemeProvider>
  </StrictMode>
);
