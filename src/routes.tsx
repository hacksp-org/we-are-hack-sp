import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { paths } from './lib/paths';
import { Home } from './pages/Home';
import { NotFound, Volunteer } from './pages/Simple';

// Everything but the home loads on demand, so the first visit downloads less.
const EventPage = lazy(() => import('./pages/Event').then((m) => ({ default: m.EventPage })));
const FotonPage = lazy(() => import('./pages/Foton').then((m) => ({ default: m.FotonPage })));
const Hackathons = lazy(() => import('./pages/Hackathons').then((m) => ({ default: m.Hackathons })));
const HowItWorks = lazy(() => import('./pages/HowItWorks').then((m) => ({ default: m.HowItWorks })));
const Join = lazy(() => import('./pages/Join').then((m) => ({ default: m.Join })));
const ProjectPage = lazy(() => import('./pages/Project').then((m) => ({ default: m.ProjectPage })));
const LegalRoute = lazy(() => import('./pages/LegalRoute').then((m) => ({ default: m.LegalRoute })));
const Transparency = lazy(() => import('./pages/Transparency').then((m) => ({ default: m.Transparency })));
const Unsubscribe = lazy(() => import('./pages/Unsubscribe').then((m) => ({ default: m.Unsubscribe })));

// Once the home is up and the browser is idle, fetch the pages people go to next, so the first click is instant.
const idle = (fn: () => void) => {
  if (window.requestIdleCallback) window.requestIdleCallback(fn);
  else setTimeout(fn, 2000);
};
idle(() => {
  void import('./pages/Join');
  void import('./pages/Hackathons');
  void import('./pages/Event');
  void import('./pages/Project');
});

/**
 * Every page of hacksp.org. `handle.nav` marks which header item is active.
 * Paths come from lib/paths.ts; the site-check skill reads this file, so keep
 * one `{ path: paths.x, element: <Page /> }` per route.
 */
export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: paths.home, element: <Home />, handle: { nav: 'home' } },
      { path: paths.hackathons, element: <Hackathons />, handle: { nav: 'hackathons' } },
      { path: paths.event(':slug'), element: <EventPage />, handle: { nav: 'hackathons' } },
      // The whole series; hacksp.org/foton is printed on the Refratar posters.
      { path: paths.foton, element: <FotonPage />, handle: { nav: 'evento' } },
      { path: paths.project(':slug'), element: <ProjectPage />, handle: { nav: 'hackathons' } },
      { path: paths.howItWorks, element: <HowItWorks />, handle: { nav: 'como' } },
      { path: paths.join, element: <Join />, handle: { nav: 'outro' } },
      { path: paths.transparency, element: <Transparency />, handle: { nav: 'transparencia' } },
      { path: paths.conduct, element: <LegalRoute doc="conduct" />, handle: { nav: 'regras' } },
      { path: paths.terms, element: <LegalRoute doc="terms" />, handle: { nav: 'regras' } },
      { path: paths.safeguarding, element: <LegalRoute doc="safeguarding" />, handle: { nav: 'regras' } },
      { path: paths.volunteer, element: <Volunteer /> },
      // Opened from the link in campaign e-mails; not linked from the site.
      { path: paths.unsubscribe, element: <Unsubscribe /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
