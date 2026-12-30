import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import '@/styles/globals.css';
import { initGoogleSeoIntegrations } from '@/utils/analytics';
import { registerWebMcpTools } from '@/utils/registerWebMcpTools';

initGoogleSeoIntegrations();
registerWebMcpTools();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
