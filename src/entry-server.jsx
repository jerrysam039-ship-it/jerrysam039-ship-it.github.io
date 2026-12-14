import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import SiteNav from './components/ui/SiteNav';
import { AppRoutes } from './App';

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <SiteNav />
        <div className="app-content">
          <AppRoutes introFinished={true} setIntroFinished={() => {}} />
        </div>
      </StaticRouter>
    </HelmetProvider>
  );

  return { html, helmet: helmetContext.helmet };
}
