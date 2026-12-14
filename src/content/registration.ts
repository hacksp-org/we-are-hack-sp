/**
 * What the sign-up form asks, per profile. The form renders these lists; to
 * add or change a field, change it here. `name` is the key the API receives.
 *
 * For selects, the API receives the option's *label* (or the person's own
 * words when they pick "Outro"), not the code.
 */
export type Category = 'student' | 'guardian' | 'teacher' | 'school' | 'partner';

export interface Field {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'date' | 'select';
  placeholder?: string;
  optional?: boolean;
  mask?: 'cpf' | 'cnpj';
  options?: string[];
}

export const OTHER = 'Outro';

export const categories: { id: Category; label: string; description: string }[] = [
  { id: 'student', label: 'Aluno(a)', description: 'Quero participar dos hackathons.' },
  { id: 'guardian', label: 'Pai, mãe ou responsável', description: 'Vou inscrever um ou mais filhos.' },
  { id: 'teacher', label: 'Professor(a)', description: 'Quero levar o Hack SP para os meus alunos.' },
  { id: 'school', label: 'Escola', description: 'Represento uma escola ou instituição de ensino.' },
  { id: 'partner', label: 'Parceiro', description: 'Quero apoiar o Hack SP como organização.' },
];

export const commonFields: Field[] = [
  { name: 'email', label: 'E-mail', type: 'email', placeholder: 'seu@email.com' },
  { name: 'full_name', label: 'Nome completo', type: 'text', placeholder: 'Seu nome completo' },
  { name: 'phone', label: 'Telefone', type: 'tel', placeholder: '+55 11 91234-5678', optional: true },
];

const studentFields: Field[] = [
  { name: 'birth_date', label: 'Data de nascimento', type: 'date' },
  { name: 'school_name', label: 'Escola', type: 'text', placeholder: 'Nome da escola' },
];

export const categoryFields: Record<Category, Field[]> = {
  student: studentFields,
  guardian: [
    { name: 'cpf', label: 'CPF', type: 'text', placeholder: '000.000.000-00', mask: 'cpf' },
    {
      name: 'relationship',
      label: 'Parentesco',
      type: 'select',
      options: ['Mãe', 'Pai', 'Avó', 'Avô', 'Tio(a)', 'Responsável legal', OTHER],
    },
  ],
  teacher: [
    { name: 'school_name', label: 'Escola', type: 'text', placeholder: 'Nome da escola' },
    {
      name: 'subject',
      label: 'Disciplina',
      type: 'select',
      options: [
        'Matemática', 'Português', 'Física', 'Química', 'Biologia', 'História', 'Geografia',
        'Inglês', 'Artes', 'Educação Física', 'Informática / Computação', OTHER,
      ],
    },
  ],
  school: [
    { name: 'institution_name', label: 'Nome da instituição', type: 'text', placeholder: 'Escola Estadual Exemplo' },
    { name: 'cnpj', label: 'CNPJ', type: 'text', placeholder: '00.000.000/0000-00', mask: 'cnpj' },
    {
      name: 'contact_role',
      label: 'Seu cargo',
      type: 'select',
      options: ['Diretor(a)', 'Coordenador(a) pedagógico(a)', 'Secretário(a)', 'Professor(a)', OTHER],
    },
  ],
  partner: [
    { name: 'organization_name', label: 'Nome da organização', type: 'text', placeholder: 'Sua empresa ou coletivo' },
    { name: 'cnpj', label: 'CNPJ', type: 'text', placeholder: '00.000.000/0000-00', mask: 'cnpj' },
    {
      name: 'partnership_type',
      label: 'Tipo de parceria',
      type: 'select',
      options: ['Patrocínio', 'Mentoria', 'Cessão de espaço', 'Divulgação', 'Doação de materiais', OTHER],
    },
  ],
};

/** A guardian's dependents are sent as students with no e-mail of their own. */
export const dependentFields: Field[] = [
  { name: 'full_name', label: 'Nome completo', type: 'text', placeholder: 'Nome de quem vai participar' },
  ...studentFields,
];

const digits = (v: string) => v.replace(/\D/g, '');
export const masks: Record<NonNullable<Field['mask']>, (v: string) => string> = {
  cpf: (v) =>
    digits(v).slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
  cnpj: (v) =>
    digits(v)
      .slice(0, 14)
      .replace(/(\d{2})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1/$2')
      .replace(/(\d{4})(\d{1,2})$/, '$1-$2'),
};

/** What the API receives for a field: the typed text, the chosen option, or the "Outro" text. */
export function resolveValue(field: Field, values: Record<string, string>): string {
  const raw = values[field.name]?.trim() ?? '';
  if (field.type === 'select' && raw === OTHER) return values[`${field.name}_other`]?.trim() ?? '';
  return raw;
}
