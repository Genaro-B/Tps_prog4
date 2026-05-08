import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { FiltrosProvider } from './context/FiltrosContext';
import { ParticipantesProvider } from './context/ParticipantesContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <FiltrosProvider>
        <ParticipantesProvider>
          <App />
        </ParticipantesProvider>
      </FiltrosProvider>
    </BrowserRouter>
  </React.StrictMode>
);