export interface LandscapePhoto {
  id: string;
  title: string;
  category: 'lawn' | 'pebbles' | 'vertical' | 'paths' | 'nooks';
  categoryLabel: string;
  src: string;
  description: string;
  aspect: 'landscape' | 'portrait' | 'square';
  highlight?: string;
}

export const THANAL_PHOTOS: LandscapePhoto[] = [
  {
    id: 'thanal-1',
    title: 'Stepping stones through a garden',
    category: 'paths',
    categoryLabel: 'Paths & paving',
    src: '/images/geometric-steppers.jpg',
    description: 'Large stone steps make a clear route through lawn and planting.',
    aspect: 'landscape',
    highlight: 'Stone path',
  },
  {
    id: 'thanal-2',
    title: 'A path edged with pebbles',
    category: 'pebbles',
    categoryLabel: 'Stone & gravel',
    src: '/images/pebble-garden-path.jpg',
    description: 'Stone pavers and pale pebbles bring texture to a garden path.',
    aspect: 'landscape',
    highlight: 'Pebble edge',
  },
  {
    id: 'thanal-3',
    title: 'A flowering garden border',
    category: 'nooks',
    categoryLabel: 'Courtyards',
    src: '/images/flowering-garden-border.jpg',
    description: 'Flowering plants add colour along the edge of a garden.',
    aspect: 'landscape',
    highlight: 'Flowering plants',
  },
  {
    id: 'thanal-4',
    title: 'Plants on a shaded wall',
    category: 'vertical',
    categoryLabel: 'Living walls',
    src: '/images/tropical-living-wall.jpg',
    description: 'Layered foliage makes use of a shaded wall.',
    aspect: 'landscape',
    highlight: 'Wall planting',
  },
  {
    id: 'thanal-5',
    title: 'A lawn in a courtyard',
    category: 'lawn',
    categoryLabel: 'Lawns',
    src: '/images/walled-courtyard-lawn.jpg',
    description: 'A small lawn sits between a curved planting bed and a boundary wall.',
    aspect: 'landscape',
    highlight: 'Courtyard',
  },
  {
    id: 'thanal-6',
    title: 'Square stones set in grass',
    category: 'paths',
    categoryLabel: 'Paths & paving',
    src: '/images/checkerboard-garden-path.jpg',
    description: 'Square pavers set into grass form a simple garden walkway.',
    aspect: 'landscape',
    highlight: 'Garden path',
  },
  {
    id: 'thanal-7',
    title: 'A planted wall with evening light',
    category: 'vertical',
    categoryLabel: 'Living walls',
    src: '/images/illuminated-living-wall.jpg',
    description: 'Planting and warm lights bring a garden wall into view after dark.',
    aspect: 'landscape',
    highlight: 'Garden lighting',
  },
];
