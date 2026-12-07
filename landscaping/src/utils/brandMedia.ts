/**
 * Brand media state and default assets for Thanal Landscapes
 * Grounded in authentic Thanal project portfolio photography from Kerala.
 */

export interface ProjectItem {
  id: string;
  title: string;
  category: 'villas' | 'courtyards' | 'terraces' | 'water';
  categoryLabel: string;
  location: string;
  area: string;
  duration: string;
  description: string;
  image: string;
  plantPalette: string[];
  materials: string[];
  beforeImage?: string;
}

// Authentic project assets from user attachments in public/assets/aistudio/
export const DEFAULT_HERO_IMAGE = '/assets/aistudio/index-8_b197b6cc.jpg';
export const DEFAULT_HERO_VIDEO_POSTER = '/videos/tropical-garden-broll-poster.jpeg';
export const DEFAULT_BEFORE_IMAGE = '/assets/aistudio/photo_1__3__1fbf574c.JPG';
export const DEFAULT_AFTER_IMAGE = '/assets/aistudio/photo_2__2__400f61e6.JPG';
export const DEFAULT_COURTYARD_IMAGE = '/assets/aistudio/index_11_f3a8271c.jpg';
export const DEFAULT_VILLA_IMAGE = '/assets/aistudio/photo_2_c688fdbc.JPG';
export const DEFAULT_TERRACE_IMAGE = '/assets/aistudio/index_17_4e9cc61e.jpg';
export const DEFAULT_POOL_IMAGE = '/assets/aistudio/index13_1f051231.jpg';
export const DEFAULT_PEBBLE_IMAGE = '/assets/aistudio/index_0f10740b.jpg';
export const DEFAULT_LIGHTWELL_IMAGE = '/assets/aistudio/index-10_e196da10.jpg';
export const DEFAULT_TREE_SURROUND = '/assets/aistudio/index_12_25f4d54f.jpg';
export const DEFAULT_BALCONY_WALL = '/assets/aistudio/index_13_bf9141de.jpg';
export const DEFAULT_AGAVE_DRIVEWAY = '/assets/aistudio/photo_4_20a979ba.JPG';

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'project-1',
    title: 'The Deodate Villa Estate & Curving Stepping Lawn',
    category: 'villas',
    categoryLabel: 'Residential Villa Estate',
    location: 'Kaimanam, Thiruvananthapuram',
    area: '5,200 sq.ft',
    duration: '6 Weeks',
    description: 'Emerald natural turf lawn with chiseled white granite stepping paths, sculptural terracotta amphora urns, trimmed topiary shrubs, and acclimatized royal palm trees framing the two-storey residence.',
    image: DEFAULT_HERO_IMAGE,
    plantPalette: ['Roystonea Regia (Royal Palms)', 'Ficus Benjamina Topiary', 'Golden Duranta Borders', 'Zoysia Matrella Velvet Lawn', 'Bougainvillea Spectabilis'],
    materials: ['Chiseled White Granite Steppers', 'Handcrafted Terracotta Urns', 'Cobblestone Retaining Curb', 'Sub-Surface Micro-Drip Irrigation'],
  },
  {
    id: 'project-2',
    title: 'Resort Swimming Pool Island Sanctuary',
    category: 'villas',
    categoryLabel: 'Poolside & Villa',
    location: 'Ashtamudi Lakefront, Kollam',
    area: '3,400 sq.ft',
    duration: '5 Weeks',
    description: 'Geometric swimming pool planter island bordered with cobalt blue mosaic tile, blooming pink frangipani / plumeria trees, smooth river pebbles, and surrounding non-slip honed granite paving.',
    image: DEFAULT_POOL_IMAGE,
    plantPalette: ['Plumeria Rubra (Pink Frangipani)', 'Dwarf Jade (Portulacaria)', 'Bermuda Grass Island', 'Bromeliad Clusters'],
    materials: ['Cobalt Blue Glass Mosaic Tile', 'Honed Non-Slip Granite Coping', 'Snow White River Pebbles', 'Concealed Aeration Pump'],
  },
  {
    id: 'project-3',
    title: 'Multi-Tier Commercial Vertical Living Wall',
    category: 'terraces',
    categoryLabel: 'Vertical Garden & Architecture',
    location: 'Trivandrum Tech Hub, Kerala',
    area: '1,800 sq.ft Wall Surface',
    duration: '4 Weeks',
    description: 'High-density modular pocket vertical green wall engineered with automated fertigation, micro-emitters, and alternating shade-tolerant foliage bands creating natural thermal insulation for the structure.',
    image: DEFAULT_TERRACE_IMAGE,
    plantPalette: ['Chlorophytum Comosum (Spider Plant)', 'Philodendron Brasil', 'Golden Pothos', 'Tradescantia Zebrina', 'Nephrolepis Exaltata Ferns'],
    materials: ['UV-Stabilized Geotextile Modular Cells', 'Automated Micro-Drip Fertigation System', 'Powder-Coated Structural Sub-Frame'],
  },
  {
    id: 'project-4',
    title: 'Monolithic Timber & River Stone Zen Courtyard',
    category: 'courtyards',
    categoryLabel: 'Courtyard Sanctuary',
    location: 'Fort Kochi Heritage Villa',
    area: '850 sq.ft',
    duration: '3 Weeks',
    description: 'Geometric interlocking hardwood timber framing filled with contrasting white quartz gravel, tumbled river basalt stones, and slate partitions creating an inward-facing meditative sanctuary.',
    image: DEFAULT_COURTYARD_IMAGE,
    plantPalette: ['Miniature Bamboo (Bambusa Vulgaris)', 'Bird’s Nest Fern', 'Japanese Mondo Grass', 'Zamioculcas Zamiifolia (ZZ Plant)'],
    materials: ['Seasoned Teak Timber Partitions', 'Snow White Quartz Pebbles', 'Smooth Black River Basalt', 'Textured Granite Cladding'],
  },
  {
    id: 'project-5',
    title: 'Pebble Mosaic Walkway & Succulent Ribbon',
    category: 'villas',
    categoryLabel: 'Garden Pathway & Hardscape',
    location: 'Alappuzha Waterway Residence',
    area: '1,600 sq.ft',
    duration: '3 Weeks',
    description: 'Curvilinear dual-tone pebble mosaic walkway flanked by square sandstone stepping stones, dark volcanic river pebbles, white marble gravel, and drought-tolerant Agave specimens.',
    image: DEFAULT_PEBBLE_IMAGE,
    plantPalette: ['Agave Americana Marginata', 'Sansevieria Trifasciata', 'Velvet Grass Matting', 'Golden Cane Palm'],
    materials: ['Square Sandstone Steppers', 'White Marble Cobbles', 'Black Volcanic River Stones', 'Crushed Red Terracotta Chip'],
  },
  {
    id: 'project-6',
    title: 'Indoor Lightwell & Under-Staircase Atrium',
    category: 'courtyards',
    categoryLabel: 'Indoor Lightwell',
    location: 'Kozhikode Contemporary Home',
    area: '320 sq.ft',
    duration: '2 Weeks',
    description: 'Architectural indoor atrium pocket beneath a sweeping curved staircase featuring dense evergreen turf, river stone drainage border, and shade-thriving tropical Aglaonema specimens.',
    image: DEFAULT_LIGHTWELL_IMAGE,
    plantPalette: ['Aglaonema Silver Queen', 'Dracaena Reflexa (Song of India)', 'Philodendron Ceylon Gold', 'Dwarf Snake Plant'],
    materials: ['High-Density 40mm Evergreen Turf', 'Golden Ochre River Gravel', 'Polished Stainless Steel Balustrade', 'Sub-Slab Moisture Membrane'],
  },
  {
    id: 'project-7',
    title: 'Modern Kerala Villa Forecourt & Agave Drive',
    category: 'villas',
    categoryLabel: 'Residential Villa',
    location: 'Attingal Luxury Residence',
    area: '4,200 sq.ft',
    duration: '5 Weeks',
    description: 'Modern geometric driveway with interlocking concrete pavers, gentle grass knolls, variegated Agave focal points, and staggered stepping stone paths leading to the portico.',
    image: DEFAULT_AGAVE_DRIVEWAY,
    plantPalette: ['Variegated Agave Americana', 'Areca Palms', 'Miniature Boxwood Edging', 'Bermuda Turf'],
    materials: ['Interlocking Heavy-Duty Pavers', 'Granite Stepping Slabs', 'Sub-Grade Geotextile Underlay'],
  },
  {
    id: 'project-8',
    title: 'Penthouse Balcony Living Bio-Wall',
    category: 'terraces',
    categoryLabel: 'Terrace & Rooftop',
    location: 'Marine Drive Penthouse, Kochi',
    area: '180 sq.ft Wall Surface',
    duration: '10 Days',
    description: 'Multi-tier living wall installed against timber tile decking, featuring a tapestry of pink Syngonium, variegated Pothos, and orchids with automated timer-based misting.',
    image: DEFAULT_BALCONY_WALL,
    plantPalette: ['Syngonium Neon Robusta', 'Epipremnum Aureum', 'Dendrobium Orchids', 'Calathea Zebrina'],
    materials: ['Modular Living Wall Grid', 'Weather-Resistant Ceramic Wood Plank Tiles', 'Micro-Misting System'],
  },
];

export interface BrandMediaState {
  logoUrl: string | null;
  companyName: string;
  tagline: string;
  heroImage: string;
  customProjects: ProjectItem[];
}

const STORAGE_KEY = 'thanal_brand_media_v3';

export function getStoredBrandMedia(): BrandMediaState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        logoUrl: parsed.logoUrl || null,
        companyName: parsed.companyName || 'Thanal Landscapes',
        tagline: parsed.tagline || 'Architectural Landscaping & Living Sanctuaries',
        heroImage: parsed.heroImage || DEFAULT_HERO_IMAGE,
        customProjects: Array.isArray(parsed.customProjects) && parsed.customProjects.length > 0 
          ? parsed.customProjects 
          : DEFAULT_PROJECTS,
      };
    }
  } catch (error) {
    console.error('Failed to restore saved brand media', error);
  }

  return {
    logoUrl: null,
    companyName: 'Thanal Landscapes',
    tagline: 'Architectural Landscaping & Living Sanctuaries',
    heroImage: DEFAULT_HERO_IMAGE,
    customProjects: DEFAULT_PROJECTS,
  };
}

export function saveBrandMedia(state: BrandMediaState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    console.error('Failed to save brand media to localStorage', err);
    return false;
  }
}

export function resetBrandMedia(): BrandMediaState {
  localStorage.removeItem(STORAGE_KEY);
  return {
    logoUrl: null,
    companyName: 'Thanal Landscapes',
    tagline: 'Architectural Landscaping & Living Sanctuaries',
    heroImage: DEFAULT_HERO_IMAGE,
    customProjects: DEFAULT_PROJECTS,
  };
}
