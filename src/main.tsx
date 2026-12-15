import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { preloadEvents } from './lib/events';
import { router } from './routes';
import './styles.css';

// Start fetching events.json before the first render so the pages that need it find it ready (or cached).
preloadEvents();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
