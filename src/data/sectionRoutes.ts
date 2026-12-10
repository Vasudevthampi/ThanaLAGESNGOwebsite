export const sectionLinks = [
  { id: 'services', path: '/services', label: 'Services' },
  { id: 'showcase', path: '/projects', label: 'Garden ideas' },
  { id: 'clients', path: '/clients', label: 'Our Clients' },
  { id: 'transformation', path: '/before-after', label: 'Before & After' },
  { id: 'about', path: '/about', label: 'About the consortium' },
  { id: 'philosophy', path: '/philosophy', label: 'Our approach' },
  { id: 'how-we-work', path: '/how-we-work', label: 'How we work' },
  { id: 'studio', path: '/garden-planner', label: 'Garden Planner' },
  { id: 'inquire', path: '/contact', label: 'Contact' },
] as const;

export const sectionIdByPath: Record<string, string> = {
  '/services': 'services',
  '/estimate': 'inquire',
  '/designs': 'showcase',
  '/portfolio': 'showcase',
  '/gallery': 'showcase',
  '/testimonials': 'how-we-work',
  ...Object.fromEntries(sectionLinks.map(({ id, path }) => [path, id])),
};

export const sectionPathById: Record<string, string> = {
  home: '/',
  ...Object.fromEntries(sectionLinks.map(({ id, path }) => [id, path])),
};
