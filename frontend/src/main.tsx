import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './app/App';
import './shared/presentation/styles/global.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('No se encontró el contenedor raíz de la aplicación.');
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
