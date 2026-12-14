import { steps } from '../../content/site';
import { Reveal } from '../ui/Reveal';
import { CodeSnippet } from '../ui/Typing';

/** The four steps of a hackathon, as cards. Used on the home and on "Como funciona". */
export function StepCards() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-[18px]">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <Reveal key={step.title} delay={i * 80}>
            <div className={`h-full rounded-3xl p-7 text-center ${last ? 'bg-white text-ink' : 'bg-ink'}`}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-red font-mono font-bold text-white">{i + 1}</span>
              <h3 className="mb-1.5 mt-[18px] text-[21px] font-bold">{step.title}</h3>
              <p className={`text-base leading-normal ${last ? 'text-[#333]' : 'text-muted'}`}>{step.body}</p>
              {step.snippet && <CodeSnippet code={step.snippet} className="mt-4" />}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
