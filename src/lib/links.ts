/**
 * Every external address the site links to. Components use `links.x`, never a
 * raw URL, so a changed Discord invite or HCB slug is one edit here.
 */
export const contactEmail = 'contact@hacksp.org';
export const conductEmail = 'lucas@hacksp.org';

export const links = {
  account: 'https://account.hacksp.org',
  discord: 'https://discord.gg/kN4aTeVezX',
  github: 'https://github.com/hacksp-org',
  instagram: 'https://www.instagram.com/hacksp-org/',
  hcbTransactions: 'https://hcb.hackclub.com/hack-sp/transactions',
  hcbDonate: 'https://hcb.hackclub.com/donations/start/hack-sp',
  volunteerForm: 'https://forms.gle/8hrBcmLVd3mJqwR27',
  hackClub: 'https://hackclub.com',
  // Literal on purpose (not built from contactEmail): the site-check skill reads these values.
  contact: 'mailto:contact@hacksp.org',
  sponsorship: 'mailto:contact@hacksp.org?subject=Patroc%C3%ADnio',
  conduct: 'mailto:lucas@hacksp.org',
} as const;
