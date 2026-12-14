import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { paths } from './lib/paths';
import { EventPage } from './pages/Event';
import { FotonPage } from './pages/Foton';
import { Hackathons } from './pages/Hackathons';
import { HowItWorks } from './pages/HowItWorks';
import { Home } from './pages/Home';
import { Join } from './pages/Join';
import { ProjectPage } from './pages/Project';
import { LegalRoute } from './pages/LegalRoute';
import { NotFound, Volunteer } from './pages/Simple';
import { Transparency } from './pages/Transparency';
import { Unsubscribe } from './pages/Unsubscribe';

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
