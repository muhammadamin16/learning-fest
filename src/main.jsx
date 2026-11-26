import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { App } from './app/App';
import { SessionProvider } from './features/auth/Session';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <SessionProvider><App /></SessionProvider>
    </HashRouter>
  </StrictMode>,
);
