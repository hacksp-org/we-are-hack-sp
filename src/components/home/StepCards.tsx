import { steps } from '../../content/site';
import { Reveal } from '../ui/Reveal';
import { CodeSnippet } from '../ui/Typing';

/**
 * The four steps of a hackathon. From md up: four cards. On phones: a vertical
 * timeline (white numbered dots joined by a line, no boxes), so the screen is not
 * four identical cards. Used on the home and on "Como funciona".
 */
export function StepCards() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-[18px] max-md:flex max-md:flex-col max-md:gap-0">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <Reveal key={step.title} delay={i * 80}>
            <div
              className={`h-full rounded-3xl p-7 text-center ${last ? 'bg-white text-ink' : 'bg-ink'} max-md:relative max-md:grid max-md:grid-cols-[44px_1fr] max-md:gap-x-4 max-md:rounded-none max-md:bg-transparent max-md:p-0 max-md:text-left max-md:text-white ${
                last ? '' : 'max-md:pb-7 max-md:after:absolute max-md:after:bottom-1 max-md:after:left-[21px] max-md:after:top-[48px] max-md:after:w-px max-md:after:bg-white/40'
              }`}
            >
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-red font-mono font-bold text-white max-md:row-span-3 max-md:self-start max-md:bg-white max-md:text-red`}>
                {i + 1}
              </span>
              <h3 className="mb-1.5 mt-[18px] text-[21px] font-bold max-md:mt-2.5 max-md:text-lg">{step.title}</h3>
              <p className={`text-base leading-normal ${last ? 'text-[#333]' : 'text-muted'} max-md:text-white/85`}>{step.body}</p>
              {step.snippet && <CodeSnippet code={step.snippet} className="mt-4 max-md:col-start-2 max-md:self-start" />}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
