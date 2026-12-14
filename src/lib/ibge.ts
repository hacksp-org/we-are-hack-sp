/**
 * Cities of a Brazilian state, straight from IBGE. Fetched instead of bundled:
 * the list changes by law and has 5,570 names. Cached per state for the tab.
 */
const ENDPOINT = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados';
const cache = new Map<string, string[]>();

export async function fetchCities(uf: string, signal?: AbortSignal): Promise<string[]> {
  const key = uf.toUpperCase();
  const hit = cache.get(key);
  if (hit) return hit;
  const response = await fetch(`${ENDPOINT}/${key}/municipios`, { signal });
  if (!response.ok) throw new Error(`IBGE: HTTP ${response.status}`);
  const names = ((await response.json()) as { nome: string }[])
    .map((item) => item.nome)
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));
  cache.set(key, names);
  return names;
}

export const STATES: { uf: string; name: string }[] = [
  ['AC', 'Acre'], ['AL', 'Alagoas'], ['AP', 'Amapá'], ['AM', 'Amazonas'], ['BA', 'Bahia'],
  ['CE', 'Ceará'], ['DF', 'Distrito Federal'], ['ES', 'Espírito Santo'], ['GO', 'Goiás'],
  ['MA', 'Maranhão'], ['MT', 'Mato Grosso'], ['MS', 'Mato Grosso do Sul'], ['MG', 'Minas Gerais'],
  ['PA', 'Pará'], ['PB', 'Paraíba'], ['PR', 'Paraná'], ['PE', 'Pernambuco'], ['PI', 'Piauí'],
  ['RJ', 'Rio de Janeiro'], ['RN', 'Rio Grande do Norte'], ['RS', 'Rio Grande do Sul'],
  ['RO', 'Rondônia'], ['RR', 'Roraima'], ['SC', 'Santa Catarina'], ['SP', 'São Paulo'],
  ['SE', 'Sergipe'], ['TO', 'Tocantins'],
].map(([uf, name]) => ({ uf, name }));
