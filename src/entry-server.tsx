import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';

export { allRoutes, metaFor, url } from './lib/routes';

export const render = (location: string) =>
  renderToString(<StrictMode><StaticRouter location={location}><App /></StaticRouter></StrictMode>);
