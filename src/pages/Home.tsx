import { Hero } from '../components/home/Hero';
import { Community, EventsStrip, FinalCta, HomeFaq, HowItWorks, TransparencyTeaser } from '../components/home/HomeSections';
import { PartnersMarquee } from '../components/home/PartnersMarquee';
import { PlaneTrack } from '../components/home/PlaneTrack';
import { ProjectsGallery } from '../components/home/ProjectsGallery';
import { usePageTitle } from '../lib/usePageTitle';

/** The home is a stack of sections; the plane flies behind all of them after the hero. */
export function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <PlaneTrack>
        <PartnersMarquee />
        <ProjectsGallery />
        <EventsStrip />
        <HowItWorks />
        <Community />
        <HomeFaq />
        <TransparencyTeaser />
        <FinalCta />
      </PlaneTrack>
    </>
  );
}
