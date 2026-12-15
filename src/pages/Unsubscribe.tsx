import { useEffect, useState, type ReactNode } from 'react';
import { Button } from '../components/ui/Button';
import { Mascot } from '../components/ui/Mascot';
import { newsletterStatus, resubscribe, unsubscribe } from '../lib/api';
import { contactEmail } from '../lib/links';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

/**
 * Opened from the "sair da lista" link in campaign e-mails (`?id=&sig=`).
 *
 * It reads the state first and only changes it on a click: mail scanners and
 * link previews open every link in an inbox, so unsubscribing on load would
 * remove people who never clicked.
 */
type State =
  | { kind: 'loading' }
  | { kind: 'invalid' }
  | { kind: 'failed' }
  | { kind: 'ready'; optedIn: boolean; email: string | null };

export function Unsubscribe() {
  usePageTitle('Lista de e-mails');
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const sig = params.get('sig');
  const [state, setState] = useState<State>(() => (id && sig ? { kind: 'loading' } : { kind: 'invalid' }));
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id || !sig) return;
    let active = true;
    newsletterStatus(id, sig)
      .then((res) => {
        if (!active) return;
        if (res.status === 400 || res.status === 404) setState({ kind: 'invalid' });
        else if (!res.ok || !res.data) setState({ kind: 'failed' });
        else setState({ kind: 'ready', optedIn: res.data.newsletter_opt_in, email: res.data.email ?? null });
      })
      .catch(() => active && setState({ kind: 'failed' }));
    return () => {
      active = false;
    };
  }, [id, sig]);

  const change = async (optIn: boolean) => {
    if (!id || !sig) return;
    setBusy(true);
    try {
      const res = await (optIn ? resubscribe(id, sig) : unsubscribe(id, sig));
      if (!res.ok || !res.data) setState({ kind: 'failed' });
      else setState({ kind: 'ready', optedIn: res.data.newsletter_opt_in, email: res.data.email ?? null });
    } catch {
      setState({ kind: 'failed' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="mx-auto max-w-[640px] px-7 pb-[110px] pt-[150px] text-center">
      <Mascot kind="hoodie" className="mx-auto mb-5 w-[200px]" />
      <p className="label mb-3">// lista de e-mails</p>

      {state.kind === 'loading' && <p className="text-lg text-muted">Carregando…</p>}

      {state.kind === 'invalid' && (
        <Message title="Esse link não funciona" body={`Ele pode estar incompleto. Abre de novo pelo e-mail, ou escreve pra ${contactEmail} que a gente tira você da lista.`}>
          <Button to={paths.home} variant="outline">← Voltar para o site</Button>
        </Message>
      )}

      {state.kind === 'failed' && (
        <Message title="Algo deu errado" body={`Não conseguimos falar com o servidor agora. Tenta de novo em instantes, ou escreve pra ${contactEmail}.`}>
          <Button to={paths.home} variant="outline">← Voltar para o site</Button>
        </Message>
      )}

      {state.kind === 'ready' && state.optedIn && (
        <Message
          title="Quer parar de receber nossos e-mails?"
          body={`${state.email ? `${state.email} deixa` : 'Você deixa'} de receber as novidades do Hack SP. Sua conta continua intacta: nada de eventos, crachás ou certificados se perde.`}
        >
          <button type="button" disabled={busy} onClick={() => change(false)} className="inline-flex min-h-[52px] items-center rounded-full bg-red px-[26px] font-bold disabled:opacity-60">
            {busy ? 'Saindo…' : 'Sim, quero sair da lista'}
          </button>
          <Button to={paths.home} variant="outline">← Voltar para o site</Button>
        </Message>
      )}

      {state.kind === 'ready' && !state.optedIn && (
        <Message title="Pronto, você saiu da lista" body="Não vamos mais te mandar novidades. Se foi sem querer, dá pra voltar agora mesmo.">
          <button type="button" disabled={busy} onClick={() => change(true)} className="inline-flex min-h-[52px] items-center rounded-full bg-red px-[26px] font-bold disabled:opacity-60">
            {busy ? 'Voltando…' : 'Voltar a receber'}
          </button>
          <Button to={paths.home} variant="outline">← Voltar para o site</Button>
        </Message>
      )}
    </section>
  );
}

function Message({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <>
      <h1 className="text-[40px] max-md:text-[30px] font-bold leading-[1.08] tracking-[-0.02em]">{title}</h1>
      <p className="mt-4 text-lg leading-[1.55] text-muted">{body}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>
    </>
  );
}
