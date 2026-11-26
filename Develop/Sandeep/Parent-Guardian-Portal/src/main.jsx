import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PortalProvider } from './context/PortalContext';
import App from './App';
import './styles/tailwind.css';
import './styles/portal.css';
import './styles/app.css';
createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><PortalProvider><App /></PortalProvider></BrowserRouter></React.StrictMode>
);
