import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { LocaleProvider } from './features/locale/Locale';
import { App } from './app/App';
import { SessionProvider } from './features/auth/Session';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <LocaleProvider><SessionProvider><App /></SessionProvider></LocaleProvider>
    </HashRouter>
  </StrictMode>,
);
