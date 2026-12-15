import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Alert, FieldInput, LocationFields, type Values } from '../components/join/FormFields';
import { Button } from '../components/ui/Button';
import { Mascot } from '../components/ui/Mascot';
import { categories, categoryFields, commonFields, dependentFields, resolveValue, type Category } from '../content/registration';
import { addDependent, createRegistration, resendCode, verifyEmail } from '../lib/api';
import { contactEmail, links } from '../lib/links';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

/**
 * Sign-up: profile → details → 6-digit code → (guardians: dependents) → done.
 *
 * The registration exists on the server as soon as the details are sent, so
 * the id and capability are kept in localStorage: a reload on the code step
 * continues there instead of registering twice.
 */
type Step = 'perfil' | 'dados' | 'codigo' | 'dependentes' | 'pronto';
const STEP_ORDER: Step[] = ['perfil', 'dados', 'codigo', 'pronto'];
const STORAGE_KEY = 'hacksp:registration';

interface Pending {
  id: string;
  sig: string;
  email: string;
  category: Category;
}

const readPending = (): Pending | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Pending) : null;
  } catch {
    return null;
  }
};

const account = links.account.replace(/^https?:\/\//, '');

const createError: Record<number, string> = {
  409: `Esse e-mail já está inscrito. Se você ainda não confirmou, entre em ${account} com ele: o código que chega por lá conclui a confirmação.`,
  422: 'Confere os campos: algum dado não foi aceito.',
  429: 'Muitas tentativas seguidas. Espera um pouquinho e tenta de novo.',
};
const GENERIC = 'Não deu pra enviar agora. Tenta de novo em instantes.';

export function Join() {
  usePageTitle('Inscrição');
  const [pending, setPending] = useState<Pending | null>(readPending);
  const [step, setStep] = useState<Step>(() => (readPending() ? 'codigo' : 'perfil'));
  const [category, setCategory] = useState<Category>(() => readPending()?.category ?? 'student');
  const [values, setValues] = useState<Values>(() => {
    // A link may hand the address over (`/join?email=`) so nobody types it twice.
    const email = new URLSearchParams(window.location.search).get('email');
    const initial: Values = {};
    if (email) initial.email = email;
    return initial;
  });
  const [code, setCode] = useState('');
  const [dependent, setDependent] = useState<Values>({});
  const [dependents, setDependents] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const go = (next: Step) => {
    setStep(next);
    setError(null);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const setValue = (name: string, value: string) => setValues((prev) => ({ ...prev, [name]: value }));

  const finish = (verifiedCategory: Category) => {
    if (verifiedCategory === 'guardian') return go('dependentes');
    localStorage.removeItem(STORAGE_KEY);
    go('pronto');
  };

  const restart = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPending(null);
    setValues({});
    setCode('');
    setDependents([]);
    go('perfil');
  };

  // Runs a request with the busy flag and a catch-all for network errors.
  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await fn();
    } catch {
      setError(GENERIC);
    } finally {
      setBusy(false);
    }
  };

  const submitDetails = (event: FormEvent) => {
    event.preventDefault();
    run(async () => {
      const payload: Record<string, string> = { category };
      for (const field of [...commonFields, ...categoryFields[category]]) {
        const value = resolveValue(field, values);
        if (value || !field.optional) payload[field.name] = value;
      }
      if (values.uf) payload.uf = values.uf;
      if (values.city?.trim()) payload.city = values.city.trim();
      if (values.notes?.trim()) payload.notes = values.notes.trim();

      const res = await createRegistration(payload);
      if (res.ok && res.data) {
        const next = { id: res.data.id, sig: res.data.sig, email: payload.email, category };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setPending(next);
        go('codigo');
        // Saved, but the e-mail with the code did not go out: say so on the code step.
        if (res.data.email_delivered === false) setError('Sua inscrição foi salva, mas o e-mail com o código não saiu. Toca em "Reenviar código".');
        return;
      }
      setError(createError[res.status] ?? GENERIC);
    });
  };

  const submitCode = (event: FormEvent) => {
    event.preventDefault();
    if (!pending) return;
    run(async () => {
      const res = await verifyEmail(pending.id, code.trim());
      if (res.ok) return finish(pending.category);
      if (res.status === 400) setError('Código errado ou vencido. Confere e tenta de novo.');
      else if (res.status === 404) setError('Não achamos essa inscrição. Começa de novo, por favor.');
      else if (res.status === 429) setError('Muitas tentativas. Espera um pouquinho antes de tentar o código de novo.');
      else setError(GENERIC);
    });
  };

  const resend = () => {
    if (!pending) return;
    run(async () => {
      const res = await resendCode(pending.id);
      if (res.ok) setNotice('Código reenviado. Olha o e-mail (e o spam).');
      else if (res.status === 409) finish(pending.category);
      else if (res.status === 429) setError('Muitas tentativas. Espera um pouquinho.');
      else if (res.status === 404) setError('Não achamos essa inscrição. Começa de novo, por favor.');
      else setError(`Não deu pra reenviar. Escreve pra ${contactEmail} que a gente resolve.`);
    });
  };

  const submitDependent = (event: FormEvent) => {
    event.preventDefault();
    if (!pending) return;
    run(async () => {
      const fields = Object.fromEntries(dependentFields.map((field) => [field.name, resolveValue(field, dependent)]));
      const res = await addDependent(pending.id, pending.sig, fields);
      if (res.ok) {
        setDependents((prev) => [...prev, fields.full_name]);
        setDependent({});
        return;
      }
      if (res.status === 400) setError('Não deu pra validar sua inscrição. Começa de novo para adicionar dependentes.');
      else if (res.status === 403) setError('Confirma seu e-mail antes de adicionar dependentes.');
      else setError('Não deu pra adicionar. Tenta de novo.');
    });
  };

  const progressIndex = STEP_ORDER.indexOf(step === 'dependentes' ? 'codigo' : step);

  return (
    <section className="shell flex flex-wrap items-start gap-8 pb-24 pt-[140px] max-md:pt-[108px]">
      <div className="min-w-0 flex-[1_1_620px]">
        <p className="label mb-3">// inscrição</p>
        <div className="mb-8 flex gap-1.5" aria-hidden="true">
          {STEP_ORDER.map((s, i) => (
            <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= progressIndex ? 'bg-red' : 'bg-line'}`} />
          ))}
        </div>

        {error && <div className="mb-5"><Alert tone="error">{error}</Alert></div>}
        {notice && <div className="mb-5"><Alert tone="notice">{notice}</Alert></div>}

        {step === 'perfil' && (
          <>
            <h1 className="h-display text-[clamp(36px,4.6vw,56px)] max-md:text-[30px]">Quem é você nessa história?</h1>
            <p className="mt-3 text-lg text-muted max-md:text-base">Escolhe o que mais combina. Dá pra mudar depois.</p>
            <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3" role="radiogroup" aria-label="Perfil">
              {categories.map((c) => {
                const on = c.id === category;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setCategory(c.id)}
                    className={`rounded-[20px] border-2 p-5 text-left ${on ? 'border-red bg-[#1a0b0d]' : 'border-line bg-card hover:border-white/30'}`}
                  >
                    <span className="block text-lg font-bold">{c.label}</span>
                    <span className="mt-1.5 block text-[15px] leading-normal text-muted">{c.description}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-8">
              <button type="button" onClick={() => go('dados')} className="inline-flex min-h-[52px] items-center rounded-full bg-red px-7 font-bold">
                Continuar →
              </button>
            </div>
          </>
        )}

        {step === 'dados' && (
          <form onSubmit={submitDetails}>
            <h1 className="h-display text-[clamp(36px,4.6vw,56px)] max-md:text-[30px]">Seus dados</h1>
            <p className="mt-3 text-lg text-muted max-md:text-base">Pedimos só o necessário pro evento acontecer. Nada é vendido, nunca.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {commonFields.map((field) => (
                <div key={field.name} className="sm:col-span-2">
                  <FieldInput field={field} values={values} onChange={setValue} />
                </div>
              ))}
              <LocationFields values={values} onChange={setValue} />
              {categoryFields[category].map((field) => (
                <FieldInput key={field.name} field={field} values={values} onChange={setValue} />
              ))}
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label htmlFor="field-notes" className="text-sm font-bold">
                  Algo que a gente precisa saber? <span className="font-normal text-faint">(opcional)</span>
                </label>
                <textarea
                  id="field-notes"
                  rows={3}
                  value={values.notes ?? ''}
                  onChange={(e) => setValue('notes', e.target.value)}
                  className="w-full rounded-[14px] border border-[#3a3a3a] bg-card p-4 text-base text-white"
                />
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => go('perfil')} className="inline-flex min-h-[52px] items-center rounded-full border border-white/30 px-6 font-bold">
                ← Voltar
              </button>
              <button type="submit" disabled={busy} className="inline-flex min-h-[52px] items-center rounded-full bg-red px-7 font-bold disabled:opacity-60">
                {busy ? 'Enviando…' : 'Criar minha conta →'}
              </button>
            </div>
          </form>
        )}

        {step === 'codigo' && pending && (
          <form onSubmit={submitCode}>
            <h1 className="h-display text-[clamp(36px,4.6vw,56px)] max-md:text-[30px]">Confere seu e-mail</h1>
            <p className="mt-3 text-lg text-muted max-md:text-base">
              Mandamos um código de 6 dígitos para <b className="text-white">{pending.email}</b>.
            </p>
            <label htmlFor="field-code" className="mt-7 block text-sm font-bold">
              Código de 6 dígitos
            </label>
            <input
              id="field-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="\d{6}"
              maxLength={6}
              required
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              placeholder="000000"
              className="mt-2 min-h-[68px] w-full max-w-[360px] rounded-[14px] border border-[#3a3a3a] bg-card text-center font-mono text-[28px] tracking-[0.3em] text-white"
            />
            <p className="mt-3.5 font-mono text-[13px] text-faint">Não chegou? Olha o spam ou reenvia.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" disabled={busy} className="inline-flex min-h-[52px] items-center rounded-full bg-red px-7 font-bold disabled:opacity-60">
                {busy ? 'Confirmando…' : 'Confirmar código'}
              </button>
              <button type="button" disabled={busy} onClick={resend} className="inline-flex min-h-[52px] items-center rounded-full border border-white/30 px-6 font-bold disabled:opacity-60">
                Reenviar código
              </button>
              <button type="button" onClick={restart} className="inline-flex min-h-[52px] items-center px-2 font-mono text-sm text-faint underline">
                começar de novo
              </button>
            </div>
          </form>
        )}

        {step === 'dependentes' && pending && (
          <>
            <h1 className="h-display text-[clamp(36px,4.6vw,56px)] max-md:text-[30px]">Quem vai participar?</h1>
            <p className="mt-3 text-lg text-muted max-md:text-base">Cadastra cada filho ou dependente. Pode adicionar quantos quiser.</p>
            {dependents.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {dependents.map((name) => (
                  <li key={name} className="rounded-full bg-card px-4 py-2 font-bold">✓ {name}</li>
                ))}
              </ul>
            )}
            <form onSubmit={submitDependent} className="mt-6 grid gap-4 sm:grid-cols-2">
              {dependentFields.map((field) => (
                <div key={field.name} className={field.name === 'full_name' ? 'sm:col-span-2' : ''}>
                  <FieldInput field={field} values={dependent} onChange={(name, value) => setDependent((prev) => ({ ...prev, [name]: value }))} />
                </div>
              ))}
              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <button type="submit" disabled={busy} className="inline-flex min-h-[52px] items-center rounded-full border border-white/30 px-6 font-bold disabled:opacity-60">
                  {busy ? 'Adicionando…' : '+ Adicionar'}
                </button>
                <button type="button" onClick={() => finish('student')} className="inline-flex min-h-[52px] items-center rounded-full bg-red px-7 font-bold">
                  Concluir inscrição →
                </button>
              </div>
            </form>
          </>
        )}

        {step === 'pronto' && (
          <div className="flex flex-col items-start">
            <Mascot kind="plane" className="w-full max-w-[420px]" />
            <h1 className="h-display mt-6 text-[clamp(36px,4.6vw,56px)] max-md:text-[30px]">Conta criada. Bora!</h1>
            <p className="mt-3 text-lg text-muted max-md:text-base">Agora é só escolher o hackathon pela sua conta. No dia, mostra o QR do crachá na entrada.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={links.account}>Ir para minha conta</Button>
              <Button to={paths.hackathons} variant="outline">
                Ver os hackathons
              </Button>
            </div>
          </div>
        )}
      </div>

      <aside className="flex flex-[1_1_300px] flex-col gap-4">
        <div className="rounded-card border border-line bg-card p-6">
          <p className="label mb-2">// bom saber</p>
          <ul className="flex flex-col gap-2.5 leading-normal text-muted">
            <li>É de graça, sempre: inscrição, comida e prêmios.</li>
            <li>Menor de 18? Um responsável assina a autorização pela sua conta.</li>
            <li>
              Todo mundo segue o{' '}
              <Link to={paths.conduct} className="text-white underline decoration-red underline-offset-4">
                código de conduta
              </Link>
              .
            </li>
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-card bg-red p-6">
          <p className="font-mono text-sm">// comunidade</p>
          <h2 className="mt-2 text-2xl font-bold">Chega antes no Discord</h2>
          <p className="mt-2 leading-normal">Acha seu time e tira dúvida com quem já foi.</p>
          <Button href={links.discord} variant="light" className="mt-4 !text-red">
            Entrar no Discord
          </Button>
        </div>
      </aside>
    </section>
  );
}
