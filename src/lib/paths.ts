/**
 * Every internal path of the site, in one place.
 *
 * Pages and components link with `paths.x` instead of typing "/hackathons", so
 * renaming a route is one edit, and the site-check skill can read this file to
 * build the navigation graph and catch dead links. Keep the shapes it reads:
 * `key: '/literal'` or `key: (arg: string) => \`/template/${arg}\``.
 */
export const paths = {
  home: '/',
  howItWorks: '/como-funciona',
  faq: '/#faq',
  hackathons: '/hackathons',
  event: (slug: string) => `/hackathons/${slug}`,
  foton: '/foton',
  project: (slug: string) => `/projetos/${slug}`,
  join: '/join',
  transparency: '/transparencia',
  conduct: '/conduct',
  terms: '/terms',
  safeguarding: '/safeguarding',
  volunteer: '/volunteer',
  unsubscribe: '/unsubscribe',
} as const;
