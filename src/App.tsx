import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { Layout } from './components/layout';
import PageLoader from './components/layout/PageLoader';
import { lazyRetry } from './lib/lazyRetry';

// Lazy load pages with retry mechanism for deployment updates
const Landing = React.lazy(() => lazyRetry(() => import('./pages/Landing')));
const Portfolio = React.lazy(() => lazyRetry(() => import('./pages/Portfolio')));
const Skills = React.lazy(() => lazyRetry(() => import('./pages/Skills')));
const About = React.lazy(() => lazyRetry(() => import('./pages/About')));
const Contact = React.lazy(() => lazyRetry(() => import('./pages/Contact')));

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="skills" element={<Skills />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </Suspense>
      <SpeedInsights />
      <Analytics />
    </Router>
  );
}

export default App;
