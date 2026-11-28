import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { pageFromPath } from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Could not find root element to mount to');

const app = (
  <React.StrictMode>
    <App page={pageFromPath(window.location.pathname)} />
  </React.StrictMode>
);

// Pages are pre-rendered to static HTML at build time; hydrate when that markup is present.
if (rootElement.firstElementChild) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
