import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import './fonts';
import './styles.css';

const root = document.getElementById('root')!;
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>;

// Hydrate prerendered pages; render from scratch in dev and on the 404 page.
if (root.firstElementChild && root.dataset.path === location.pathname) hydrateRoot(root, app);
else createRoot(root).render(app);
