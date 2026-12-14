import { useState } from 'react';
import { themeFor } from '../../content/eventThemes';
import { projects } from '../../content/projects';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHead } from '../ui/SectionHead';

/** Winning projects, filterable by event. Renders nothing until `projects.ts` has entries. */
export function ProjectsGallery() {
  const [filter, setFilter] = useState('todos');
  if (!projects.length) return null;

  const eventIds = [...new Set(projects.map((p) => p.eventId))];
  const chips = [{ id: 'todos', label: 'Todos' }, ...eventIds.map((id) => ({ id, label: themeFor(id, id).title || id }))];
  const shown = projects.filter((p) => filter === 'todos' || p.eventId === filter);

  return (
    <section id="projetos" className="shell relative z-[1] pb-16 pt-24">
      <SectionHead label="galeria" title="Olha o que a galera já construiu" lead="Projetos premiados nos nossos hackathons, feitos em um dia por gente de 14 a 18 anos.">
        <div role="group" aria-label="Filtrar por evento" className="mt-[22px] flex flex-wrap justify-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setFilter(chip.id)}
              aria-pressed={filter === chip.id}
              className={`min-h-10 rounded-full border px-4 text-sm font-bold ${filter === chip.id ? 'border-red bg-red' : 'border-white/30'}`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </SectionHead>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[18px]">
        {shown.map((p, i) => {
          const theme = themeFor(p.eventId, p.eventId);
          const Card = p.url ? 'a' : 'div';
          return (
            <Reveal key={`${p.name}-${p.team}`} delay={i * 80}>
              <Card
                {...(p.url ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="block overflow-hidden rounded-[22px] border border-line bg-card transition-transform hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10]">
                  <Photo src={p.image} tone={theme.bg} alt={`Tela do projeto ${p.name}`} />
                </div>
                <div className="px-5 pb-5 pt-[18px]">
                  <span className="inline-block rounded-full bg-red px-2.5 py-1 font-mono text-xs font-bold">{p.prize}</span>
                  <h3 className="mb-1 mt-2.5 text-xl font-bold">{p.name}</h3>
                  <p className="font-mono text-[13px] text-faint">
                    {p.team} · {theme.title || p.eventId}
                  </p>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
