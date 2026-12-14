import { useState } from 'react';
import { Link } from 'react-router-dom';
import { prizesByEvent } from '../../content/awards';
import { themeFor } from '../../content/eventThemes';
import { projects, type Project } from '../../content/projects';
import { paths } from '../../lib/paths';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHead } from '../ui/SectionHead';

/**
 * Winning projects, one tab per hackathon and one card per prize in
 * content/awards.ts. A prize with no project yet shows "a divulgar"; the
 * whole section stays hidden until `projects.ts` has an entry. On phones the
 * cards sit in a sideways scroller instead of a tall stack.
 */
export function ProjectsGallery() {
  const eventIds = Object.keys(prizesByEvent).filter((id) => projects.some((p) => p.eventId === id));
  const [selected, setSelected] = useState(eventIds[0]);
  if (!eventIds.length) return null;

  const eventId = eventIds.includes(selected) ? selected : eventIds[0];
  const theme = themeFor(eventId, eventId);
  const winners = slotsFor(eventId);

  return (
    <section id="projetos" className="shell relative z-[1] pb-16 pt-24">
      <SectionHead label="galeria" title="Olha o que a galera já construiu" lead="Projetos premiados nos nossos hackathons, feitos em um dia por gente de 14 a 18 anos.">
        <div role="tablist" aria-label="Hackathon" className="mt-[22px] flex flex-wrap justify-center gap-2">
          {eventIds.map((id) => (
            <button
              key={id}
              id={`tab-${id}`}
              role="tab"
              type="button"
              aria-selected={id === eventId}
              aria-controls="premiados"
              onClick={() => setSelected(id)}
              className={`min-h-10 rounded-full border px-4 text-sm font-bold ${id === eventId ? 'border-red bg-red' : 'border-white/30'}`}
            >
              {themeFor(id, id).title || id}
            </button>
          ))}
        </div>
      </SectionHead>
      <div id="premiados" role="tabpanel" aria-labelledby={`tab-${eventId}`} className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[18px] max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-5 max-md:gap-3 max-md:overflow-x-auto max-md:px-5 max-md:py-1 max-md:[scrollbar-width:none]">
        {winners.map(({ prize, project }, i) => (
          <Reveal key={`${eventId}-${i}`} delay={i * 80} className="max-md:w-[72%] max-md:shrink-0 max-md:snap-start">
            {project ? <WinnerCard project={project} prize={prize} tone={theme.bg} eventTitle={theme.title} /> : <PendingCard prize={prize} />}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** The prizes of an event in order, each with its project if there is one. Repeated labels take projects in list order. */
function slotsFor(eventId: string): { prize: string; project?: Project }[] {
  const taken = new Set<Project>();
  return prizesByEvent[eventId].map((prize) => {
    const project = projects.find((p) => p.eventId === eventId && p.prize === prize && !taken.has(p));
    if (project) taken.add(project);
    return { prize, project };
  });
}

function WinnerCard({ project, prize, tone, eventTitle }: { project: Project; prize: string; tone: string; eventTitle: string }) {
  return (
    <Link to={paths.project(project.slug)} className="block h-full overflow-hidden rounded-[22px] border border-line bg-card transition-transform hover:-translate-y-1">
      {project.image && (
        <div className="relative aspect-[16/10]">
          <Photo src={project.image} tone={tone} alt={`Tela do projeto ${project.name}`} />
        </div>
      )}
      <div className="px-5 pb-5 pt-[18px]">
        <span className="inline-block rounded-full bg-red px-2.5 py-1 font-mono text-xs font-bold">{prize}</span>
        <h3 className="mb-1 mt-2.5 text-xl font-bold">{project.name}</h3>
        <p className="font-mono text-[13px] text-faint">
          {project.team ?? project.members.join(', ')} · {eventTitle}
        </p>
      </div>
    </Link>
  );
}

function PendingCard({ prize }: { prize: string }) {
  return (
    <div className="flex h-full min-h-[150px] flex-col justify-end rounded-[22px] border border-dashed border-white/25 px-5 pb-5 pt-[18px]">
      <span className="mb-2.5 inline-block self-start rounded-full border border-white/30 px-2.5 py-1 font-mono text-xs font-bold">{prize}</span>
      <p className="font-mono text-[13px] text-faint">a divulgar</p>
    </div>
  );
}
