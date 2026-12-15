import { useEffect, useState, type ReactNode } from 'react';
import { OTHER, masks, type Field } from '../../content/registration';
import { STATES, fetchCities } from '../../lib/ibge';

/**
 * Inputs for the sign-up form, driven by the field lists in
 * src/content/registration.ts. Values live in one `Record<string, string>`
 * owned by the page; "Outro" in a select keeps its free text under
 * `${name}_other`.
 */
export type Values = Record<string, string>;

const inputClass =
  'min-h-[52px] w-full rounded-[14px] border border-[#3a3a3a] bg-card px-4 font-mono text-base text-white placeholder:text-[#6f6f6f] focus:border-red';

export function FieldInput({ field, values, onChange }: { field: Field; values: Values; onChange: (name: string, value: string) => void }) {
  const value = values[field.name] ?? '';
  const id = `field-${field.name}`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold">
        {field.label} {field.optional && <span className="font-normal text-faint">(opcional)</span>}
      </label>
      {field.type === 'select' ? (
        <>
          <select id={id} required={!field.optional} value={value} onChange={(e) => onChange(field.name, e.target.value)} className={inputClass}>
            <option value="" disabled>
              Selecione
            </option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {value === OTHER && (
            <input
              aria-label={`${field.label}: especifique`}
              required
              placeholder="Especifique"
              value={values[`${field.name}_other`] ?? ''}
              onChange={(e) => onChange(`${field.name}_other`, e.target.value)}
              className={inputClass}
            />
          )}
        </>
      ) : (
        <input
          id={id}
          type={field.type}
          required={!field.optional}
          placeholder={field.placeholder}
          value={value}
          inputMode={field.mask ? 'numeric' : undefined}
          autoComplete={field.type === 'email' ? 'email' : field.name === 'full_name' ? 'name' : field.type === 'tel' ? 'tel' : undefined}
          onChange={(e) => onChange(field.name, field.mask ? masks[field.mask](e.target.value) : e.target.value)}
          className={inputClass}
        />
      )}
    </div>
  );
}

/** State and city. The city list comes from IBGE once a state is picked; both optional. */
export function LocationFields({ values, onChange }: { values: Values; onChange: (name: string, value: string) => void }) {
  const uf = values.uf ?? '';
  const [cities, setCities] = useState<{ uf: string; list: string[] | null; failed: boolean }>({ uf: '', list: null, failed: false });

  useEffect(() => {
    if (!uf) return;
    const controller = new AbortController();
    fetchCities(uf, controller.signal)
      .then((list) => setCities({ uf, list, failed: false }))
      .catch((error: unknown) => {
        if ((error as Error).name !== 'AbortError') setCities({ uf, list: null, failed: true });
      });
    return () => controller.abort();
  }, [uf]);

  const ready = cities.uf === uf;
  return (
    <>
      <div className="flex flex-col gap-2">
        <label htmlFor="field-uf" className="text-sm font-bold">
          Estado <span className="font-normal text-faint">(opcional)</span>
        </label>
        <select
          id="field-uf"
          value={uf}
          onChange={(e) => {
            onChange('uf', e.target.value);
            onChange('city', '');
          }}
          className={inputClass}
        >
          <option value="">Selecione</option>
          {STATES.map((s) => (
            <option key={s.uf} value={s.uf}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="field-city" className="text-sm font-bold">
          Cidade <span className="font-normal text-faint">(opcional)</span>
        </label>
        {ready && cities.failed ? (
          <input id="field-city" placeholder="Digite o nome da cidade" value={values.city ?? ''} onChange={(e) => onChange('city', e.target.value)} className={inputClass} />
        ) : (
          <select id="field-city" disabled={!uf || !ready} value={values.city ?? ''} onChange={(e) => onChange('city', e.target.value)} className={`${inputClass} disabled:opacity-50`}>
            <option value="">{!uf ? 'Escolha o estado primeiro' : ready ? 'Selecione' : 'Carregando…'}</option>
            {ready &&
              cities.list?.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
          </select>
        )}
      </div>
    </>
  );
}

export function Alert({ tone, children }: { tone: 'error' | 'notice'; children: ReactNode }) {
  return (
    <p role={tone === 'error' ? 'alert' : 'status'} className={`rounded-[14px] border px-4 py-3 text-[15px] leading-normal ${tone === 'error' ? 'border-red bg-[#1a0b0d] text-red-pale' : 'border-line bg-card text-muted'}`}>
      {children}
    </p>
  );
}
