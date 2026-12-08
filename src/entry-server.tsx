import { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Navigate, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ServerStyleSheet } from 'styled-components';

import GlobalStyles from './styles/GlobalStyles';
import { LandingPage } from './pages/MainPage';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { InsightsPage } from './pages/InsightsPage';
import { WorkPage } from './pages/WorkPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BookPage } from './pages/BookPage';

export function render(url: string): {
  html: string;
  styleTags: string;
  headTags: string;
} {
  const sheet = new ServerStyleSheet();
  const helmetContext: Record<string, unknown> = {};

  let html = '';
  let styleTags = '';
  try {
    html = renderToString(
      sheet.collectStyles(
        <HelmetProvider context={helmetContext}>
          <StaticRouter location={url}>
            <GlobalStyles />
            {/* Must mirror main.tsx: hydration fails without this boundary. */}
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/insights/:slug" element={<ResourceDetailPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/fractional-cmo" element={<Navigate to="/" replace />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/book" element={<BookPage />} />
              </Routes>
            </Suspense>
          </StaticRouter>
        </HelmetProvider>
      )
    );
    // getStyleTags() must be called before seal()
    styleTags = sheet.getStyleTags();
  } finally {
    sheet.seal();
  }

  const ctx = helmetContext as {
    helmet?: {
      title?: { toString(): string };
      meta?: { toString(): string };
      link?: { toString(): string };
    };
  };

  const headTags = [
    ctx.helmet?.title?.toString() ?? '',
    ctx.helmet?.meta?.toString() ?? '',
    ctx.helmet?.link?.toString() ?? '',
  ]
    .filter(Boolean)
    .join('\n    ');

  return { html, styleTags, headTags };
}
