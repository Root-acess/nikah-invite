import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles.css';
import './reception.css';
import { ReceptionApp } from './ReceptionApp';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <ReceptionApp />
  </StrictMode>,
);
