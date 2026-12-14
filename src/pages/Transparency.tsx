import { PageHead } from '../components/layout/PageHead';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { FootShard, PanelShards } from '../components/ui/Shards';
import { links } from '../lib/links';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

const card = 'relative h-full overflow-hidden rounded-card border border-line bg-card p-6 md:p-[30px]';
const body = 'leading-[1.6] text-muted';

const flow = [
  { title: 'Alguém apoia', body: 'Pessoas doam e empresas patrocinam. Toda doação entra pelo HCB, a plataforma financeira do Hack Club.' },
  { title: 'Fica registrado', body: 'Cada centavo aparece publicamente no HCB, com data e descrição. Qualquer pessoa pode conferir.' },
  { title: 'Vira evento', body: 'Alimentação, prêmios e infraestrutura, para que adolescentes de diversas origens participem de graça.' },
];

export function Transparency() {
  usePageTitle('Transparência');
  return (
    <>
      <PageHead
        center
        label="transparência"
        title={
          <>
            Tudo de graça. E <span className="text-red">tudo à mostra</span>.
          </>
        }
        lead="O Hack SP é fiscalmente patrocinado pelo Hack Club, uma organização sem fins lucrativos 501(c)(3). O Hack Club cuida da conformidade legal, das doações, da contabilidade e da supervisão de governança. A gente foca 100% em fazer eventos incríveis."
      >
        <div className="mt-[30px] flex flex-wrap justify-center gap-3">
          <Button href={links.hcbTransactions}>Ver nossas finanças no HCB →</Button>
          <Button href="#apoie" variant="outline">
            Apoiar o Hack SP
          </Button>
        </div>
      </PageHead>

      <section className="shell pb-24">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          <div className={`${card} !border-red !bg-red`}>
            <FootShard className="h-[38%] w-[70%]" />
            <div className="relative pb-10">
              <p className="font-mono text-[13px]">pra participar</p>
              <p className="mt-1.5 text-[64px] max-md:text-[44px] font-bold leading-none tracking-tightest">R$ 0</p>
              <p className="mt-2.5">Inscrição, comida, materiais e prêmios. Sempre.</p>
            </div>
          </div>
          <div className={card}>
            <p className="font-mono text-[13px] text-faint">das transações</p>
            <p className="mt-1.5 text-[64px] max-md:text-[44px] font-bold leading-none tracking-tightest">100%</p>
            <p className={`mt-2.5 ${body}`}>são públicas no HCB: cada entrada e cada saída.</p>
          </div>
          <div className={card}>
            <p className="font-mono text-[13px] text-faint">patrocinador fiscal</p>
            <p className="mt-1.5 text-[clamp(40px,4.4vw,64px)] max-md:text-[32px] font-bold leading-none tracking-tightest">Hack Club</p>
            <p className={`mt-2.5 ${body}`}>organização sem fins lucrativos 501(c)(3).</p>
          </div>
        </div>
      </section>

      <section className="shell pb-24">
        <div className="mx-auto mb-9 max-w-[720px] text-center">
          <p className="label mb-2.5">// o dinheiro</p>
          <h2 className="h-section">De onde vem e pra onde vai</h2>
          <p className="mt-3.5 text-lg text-[#bdbdbd] max-md:text-base">Todo evento é gratuito porque pessoas e empresas decidem financiar. Esse dinheiro passa por um caminho só, e ele é público.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          {flow.map((step, i) => (
            <Reveal key={step.title} delay={i * 80}>
              <div className={card}>
                <span className="mb-[18px] inline-flex h-11 w-11 items-center justify-center rounded-full bg-red font-mono font-bold">{i + 1}</span>
                <h3 className="mb-2.5 text-[23px] max-md:text-xl font-bold">{step.title}</h3>
                <p className={body}>{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-card border border-line bg-deep px-[30px] py-[26px]">
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute right-0 top-0 h-full w-[30%]">
            <polygon points="100,0 100,100 40,100" fill="#FA1629" />
          </svg>
          <div className="relative">
            <p className="font-mono text-[13px] text-faint">extrato público</p>
            <p className="mt-1.5 break-all font-mono text-xl max-md:text-base font-bold">hcb.hackclub.com/hack-sp</p>
          </div>
          <Button href={links.hcbTransactions} variant="light" className="relative">
            Abrir o extrato →
          </Button>
        </div>
      </section>

      <section className="shell pb-24">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
          <div className={card}>
            <p className="label mb-2.5">// patrocínio fiscal</p>
            <h3 className="mb-2.5 text-[23px] max-md:text-xl font-bold">O que isso quer dizer</h3>
            <p className={`${body} mb-3`}>
              Patrocínio fiscal (<i>fiscal sponsorship</i>) é um arranjo jurídico e financeiro em que uma organização sem fins lucrativos reconhecida estende seu status de isenção fiscal a um projeto alinhado à sua missão.
            </p>
            <p className={`${body} mb-3`}>
              Assim, o Hack SP opera como iniciativa de caráter público enquanto o Hack Club, que incentiva mais de 100.000 adolescentes no mundo a programar, cuida de conformidade, doações, contabilidade e governança.
            </p>
            <p className={body}>Ser sem fins lucrativos é o nosso compromisso de manter o Hack SP livre e aberto para todo mundo, com proteções legais para quem participa.</p>
          </div>
          <div className="grid gap-4">
            <div className={card}>
              <p className="label mb-2.5">// código aberto</p>
              <h3 className="mb-2.5 text-[23px] max-md:text-xl font-bold">Pode olhar tudo</h3>
              <p className={`${body} mb-[18px]`}>Este site e nossas ferramentas são públicos. Qualquer pessoa pode auditar, reutilizar e contribuir. O que a gente constrói continua acessível à comunidade.</p>
              <Button href={links.github} variant="outline">
                Nosso código no GitHub →
              </Button>
            </div>
            <div className={card}>
              <p className="label mb-2.5">// seus dados</p>
              <h3 className="mb-2.5 text-[23px] max-md:text-xl font-bold">A gente não vende dados. Nunca.</h3>
              <p className={`${body} mb-[18px]`}>Pedimos só o mínimo para o evento acontecer, e você pode pedir acesso ou exclusão quando quiser.</p>
              <Button to={paths.terms} variant="outline">
                Ler termos e privacidade →
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="apoie" className="scroll-mt-24 px-4 pb-24">
        <div className="relative overflow-hidden rounded-panel bg-red text-center">
          <PanelShards />
          <div className="relative flex flex-col items-center px-6 pb-[120px] pt-[100px] max-md:pb-[90px] max-md:pt-[80px]">
            <p className="mb-3 font-mono text-sm">// apoie</p>
            <h2 className="h-section max-w-[760px]">A gente não faz isso sem você</h2>
            <p className="mt-[18px] max-w-[620px] text-lg leading-[1.55] max-md:text-base">
              Seu apoio viabiliza comida, prêmios e infraestrutura para adolescentes de diversas origens. Patrocinando, você se conecta com a próxima geração de talentos em tecnologia em São Paulo.
            </p>
            <div className="mt-[30px] flex flex-wrap justify-center gap-3">
              <Button href={links.hcbDonate} variant="dark">
                Fazer uma doação
              </Button>
              <Button href={links.sponsorship} variant="light" className="!text-red">
                Falar sobre patrocínio
              </Button>
              <Button to={paths.volunteer} variant="outline" className="!border-white">
                Ser voluntário
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
