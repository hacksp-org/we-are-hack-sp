import { useParams } from 'react-router-dom';
import { Button, TextLink } from '../components/ui/Button';
import { BrokenGithub } from '../components/ui/BrokenGithub';
import { Crown } from '../components/ui/Crown';
import { WinnerBackdrop } from '../components/ui/WinnerBackdrop';
import { Photo } from '../components/ui/Photo';
import { themeFor } from '../content/eventThemes';
import { projectBySlug, type Project } from '../content/projects';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';
import { NotFound } from './Simple';

/**
 * The page of one award-winning project (`/projetos/<slug>`): banner, short
 * description, who built it and the GitHub link. The data is in
 * content/projects.ts; a slug that is not there shows the 404 page.
 */
export function ProjectPage() {
  const project = projectBySlug(useParams().slug ?? '');
  return project ? <ProjectView project={project} /> : <NotFound />;
}

function ProjectView({ project }: { project: Project }) {
  usePageTitle(project.name);
  const theme = themeFor(project.eventId, project.eventId);

  return (
    <div className="relative overflow-hidden">
      <WinnerBackdrop />
      <section className="shell relative pb-24 pt-[130px]">
      <div className="mx-auto max-w-[920px]">
        <TextLink to={paths.event(project.eventId)}>← {theme.title}</TextLink>

        {project.image && (
          <div className="relative mt-5 aspect-[16/8] overflow-hidden rounded-card">
            <Photo src={project.image} tone={theme.bg} alt={`Banner do projeto ${project.name}`} />
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded-full bg-red px-2.5 py-1 font-bold">{project.prize}</span>
          {project.extraPrizes?.map((p) => (
            <span key={p} className="rounded-full border border-[#ffd75e]/60 px-2.5 py-1 font-bold text-[#ffd75e]">
              {p}
            </span>
          ))}
          <span className="rounded-full border border-white/30 px-2.5 py-1">{theme.title}</span>
        </div>
        <div className={`relative ${project.prize === '1º lugar' ? 'mt-14 max-md:mt-12' : 'mt-4'}`}>
          {project.prize === '1º lugar' && <Crown className="win-crown absolute -top-9 -left-3 h-10 w-12 max-md:-top-7 max-md:h-8 max-md:w-10" />}
          <h1 className="h-display text-[clamp(38px,5.5vw,72px)]">{project.name}</h1>
        </div>
        <p className="mt-5 max-w-[680px] text-[19px] leading-[1.6] text-[#d0d0d0]">{project.description}</p>

        {project.members.length > 0 && (
          <>
            <h2 className="label mb-3 mt-10">// {project.members.length === 1 ? 'participante' : 'participantes'}</h2>
            <ul className="flex flex-wrap gap-2">
              {project.members.map((name) => (
                <li key={name} className="rounded-full border border-line bg-card px-4 py-2 font-bold">
                  {name}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          {project.demo && <Button href={project.demo}>Ver a demo</Button>}
          {project.github ? (
            <Button href={project.github} variant={project.demo ? 'outline' : undefined}>
              Ver no GitHub
            </Button>
          ) : (
            <span className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-line px-4 py-2 font-mono text-[13px] text-faint">
              <BrokenGithub className="h-7 w-7 text-[#8a8a8a]" />
              sem GitHub por enquanto
            </span>
          )}
          <Button to={paths.event(project.eventId)} variant="outline">
            Ver o hackathon
          </Button>
        </div>
      </div>
      </section>
    </div>
  );
}
