import { useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Mascot } from '../components/ui/Mascot';
import { links } from '../lib/links';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

/** `/volunteer` is a short link for flyers: it forwards to the volunteer form. */
export function Volunteer() {
  usePageTitle('Ser voluntário');
  useEffect(() => {
    window.location.replace(links.volunteerForm);
  }, []);
  return (
    <section className="shell flex flex-col items-center pb-24 pt-[160px] max-md:pt-[120px] text-center">
      <h1 className="h-display text-[clamp(36px,5vw,56px)] max-md:text-[30px]">Indo pro formulário de voluntários…</h1>
      <Button href={links.volunteerForm} className="mt-7">
        Abrir o formulário
      </Button>
    </section>
  );
}

export function NotFound() {
  usePageTitle('Página não encontrada');
  return (
    <section className="shell flex flex-col items-center pb-24 pt-[160px] max-md:pt-[120px] text-center">
      <Mascot kind="hoodie" className="w-[220px]" />
      <p className="label mt-6">// 404</p>
      <h1 className="h-display mt-3 text-[clamp(40px,6vw,72px)] max-md:text-[32px]">Essa página não existe.</h1>
      <p className="mt-4 text-lg text-muted">Mas o próximo hackathon existe.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button to={paths.home}>Voltar pro início</Button>
        <Button to={paths.hackathons} variant="outline">
          Ver os hackathons
        </Button>
      </div>
    </section>
  );
}
