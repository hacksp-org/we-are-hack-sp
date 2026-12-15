import { EditionTrail } from '../components/foton/EditionTrail';
import { PageHead } from '../components/layout/PageHead';
import { Button } from '../components/ui/Button';
import { partnership } from '../content/foton';
import { images } from '../content/images';
import { sponsors } from '../content/sponsors';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

const noic = sponsors.find((s) => s.name === 'NOIC');

/**
 * The page of the whole Fóton series (the header's "Fóton"). Each edition has
 * its own event page; this is where they are lined up, including the ones
 * that do not exist yet. It is also where hacksp.org/foton, printed on the
 * Refratar posters, lands.
 */
export function FotonPage() {
  usePageTitle('Fóton');
  return (
    <>
      <PageHead
        label="fóton"
        title="Fóton: hackathons de ciência e tecnologia."
        lead="Uma série de hackathons gratuitos para estudantes do Ensino Médio, de 14 a 18 anos, com temas de ciência e tecnologia. O nome vem do fóton, a partícula de luz: cada edição é um comportamento da luz."
      />

      <section className="shell pb-20">
        <EditionTrail />
      </section>

      <section className="shell pb-24">
        <div className="mx-auto flex max-w-[920px] flex-wrap items-center justify-between gap-6 rounded-card border border-line bg-deep p-7 md:p-9">
          <div className="min-w-[260px] flex-1">
            <p className="label mb-2.5">// parceria</p>
            <h2 className="text-[clamp(26px,3vw,36px)] font-bold leading-tight tracking-tightest">Hack SP e NOIC, até {partnership.until}.</h2>
            <p className="mt-3 leading-[1.6] text-muted">
              O Fóton é feito em conjunto com o NOIC (Núcleo Olímpico de Incentivo ao Conhecimento), iniciativa estudantil sem fins lucrativos de apoio às olimpíadas científicas.
            </p>
          </div>
          <div className="flex items-center gap-7" aria-label="Hack SP e NOIC">
            <img src={images.logoWhite} alt="Hack SP" className="h-7 w-auto" />
            {noic && <img src={noic.logo} alt="NOIC" style={{ height: noic.height + 6 }} className="w-auto max-w-[140px] object-contain brightness-0 invert" />}
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-[920px] flex-wrap gap-3">
          <Button to={paths.join}>Quero saber das próximas edições</Button>
          <Button to={paths.hackathons} variant="outline">
            Ver todos os hackathons
          </Button>
        </div>
      </section>
    </>
  );
}
