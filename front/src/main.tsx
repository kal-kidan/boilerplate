import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initThemeFromStorage } from './contexts/ThemeContext';
import { syncAppDocumentBranding } from './lib/syncAppDocument';
import './styles.css';
import { App } from './app';

initThemeFromStorage();
syncAppDocumentBranding();

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root container missing');

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
);
