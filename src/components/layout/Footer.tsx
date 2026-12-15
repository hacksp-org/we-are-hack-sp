import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { tagline } from '../../content/site';
import { images } from '../../content/images';
import { links } from '../../lib/links';
import { paths } from '../../lib/paths';
import { Button } from '../ui/Button';
import { CopyEmail } from './CopyEmail';

// Phones: each link is a 43px-tall touch target; the spacing comes from the padding, not the gap.
const linkClass = 'text-[#c9c9c9] hover:text-white max-md:block max-md:py-2.5';

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 max-md:gap-0">
      <b className="max-md:pb-1">{title}</b>
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <div className="bg-ink px-4 pb-4">
      <footer className="relative overflow-hidden rounded-panel border border-[#2c2c2c] bg-card py-14 pb-8 text-white">
        <svg aria-hidden="true" viewBox="0 0 1000 200" preserveAspectRatio="none" className="pointer-events-none absolute right-0 top-0 h-[70px] w-[38%]">
          <polygon points="1000,0 1000,120 260,0" fill="#FA1629" />
        </svg>
        <div className="shell relative flex flex-wrap justify-between gap-10">
          <div className="max-w-[340px] flex-[1_1_280px]">
            <img src={images.logoWhite} alt="Hack SP" className="block h-[30px]" />
            <p className="mt-4 text-[15px] leading-normal text-[#b5b5b5]">{tagline} Sem fins lucrativos, código aberto.</p>
            <Button to={paths.join} className="mt-[22px]">
              Quero participar
            </Button>
          </div>
          <div className="grid flex-[2_1_460px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-6 text-[15px]">
            <Column title="Site">
              <Link to={paths.hackathons} className={linkClass}>Hackathons</Link>
              <Link to={paths.event('foton-noic')} className={linkClass}>Fóton Refratar</Link>
              <Link to={paths.transparency} className={linkClass}>Transparência</Link>
              <a href={links.account} className={linkClass}>Minha conta</a>
            </Column>
            <Column title="Regras">
              <Link to={paths.conduct} className={linkClass}>Código de conduta</Link>
              <Link to={paths.safeguarding} className={linkClass}>Proteção de menores</Link>
              <Link to={paths.terms} className={linkClass}>Termos e privacidade</Link>
              <a href={links.hcbTransactions} className={linkClass}>Finanças no HCB</a>
            </Column>
            <Column title="Fala com a gente">
              <CopyEmail className={linkClass} />
              <a href={links.discord} className={linkClass}>Discord</a>
              <a href={links.instagram} className={linkClass}>Instagram</a>
              <a href={links.github} className={linkClass}>GitHub</a>
              <Link to={paths.volunteer} className={linkClass}>Ser voluntário</Link>
            </Column>
          </div>
        </div>
        <p className="shell relative mt-10 font-mono text-xs text-[#8a8a8a]">
          São Paulo, Brasil · fiscalmente patrocinado pelo{' '}
          <a href={links.hackClub} className="underline hover:text-white">Hack Club</a>
        </p>
      </footer>
    </div>
  );
}
