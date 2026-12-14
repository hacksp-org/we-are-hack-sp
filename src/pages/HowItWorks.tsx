import { FinalCta, HomeFaq } from '../components/home/HomeSections';
import { StepCards } from '../components/home/StepCards';
import { PageHead } from '../components/layout/PageHead';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

/** Before: what you do in the account. At the event: what to bring. */
const before = [
  { title: 'Cria sua conta', body: 'Leva 2 minutos e é de graça. Você confirma o e-mail com um código.' },
  { title: 'Escolhe o hackathon', body: 'Quando uma inscrição abre, ela aparece na sua conta e a gente avisa por e-mail.' },
  { title: 'Autorização, se tiver menos de 18', body: 'Um responsável assina pela conta do Hack SP. Tudo chega por e-mail.' },
];
const bring = ['Um notebook (quem não tiver, escreve pra gente antes)', 'Carregador', 'Vontade de aprender. O resto a gente cuida: comida o dia todo, mentores e prêmios'];

export function HowItWorks() {
  usePageTitle('Como funciona');
  return (
    <>
      <PageHead
        center
        label="como funciona"
        title="Um hackathon, do primeiro e-mail à demo final."
        lead="Hackathon é um evento onde times constroem um projeto em um dia. No nosso, você não precisa saber programar, só vontade de fazer."
      />

      <section className="shell pb-20">
        <div className="mx-auto mb-9 max-w-[720px] text-center">
          <p className="label mb-2.5">// antes</p>
          <h2 className="h-section">Como entrar</h2>
        </div>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4 max-md:gap-0">
          {before.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <li className="h-full rounded-card border border-line bg-card p-7 max-md:rounded-none max-md:border-0 max-md:border-t max-md:bg-transparent max-md:px-0 max-md:py-5">
                <span className="font-mono text-sm text-red">passo {i + 1}</span>
                <h3 className="mb-2 mt-2 text-[22px] font-bold">{item.title}</h3>
                <p className="leading-[1.6] text-muted">{item.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="shell pb-20">
        <div className="mx-auto mb-9 max-w-[720px] text-center">
          <p className="label mb-2.5">// no dia</p>
          <h2 className="h-section">O que acontece no hackathon</h2>
        </div>
        <StepCards />
      </section>

      <section className="shell pb-20">
        <div className="mx-auto max-w-[780px] rounded-card border border-line bg-deep p-7 md:p-9">
          <p className="label mb-2.5">// o que levar</p>
          <ul className="flex flex-col gap-3 text-lg leading-normal">
            {bring.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="font-bold text-red">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Button to={paths.hackathons} variant="outline">
              Ver os hackathons
            </Button>
          </div>
        </div>
      </section>

      <HomeFaq />
      <FinalCta />
    </>
  );
}
