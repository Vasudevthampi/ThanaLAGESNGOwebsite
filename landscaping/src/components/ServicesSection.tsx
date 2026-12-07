import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Droplets,
  Hammer,
  Layers,
  Sprout,
  SunMedium,
} from 'lucide-react';

const services = [
  {
    index: '01',
    title: 'Landscape Architecture & Masterplanning',
    icon: Compass,
    tag: 'Design & Spatial Planning',
    description:
      'Comprehensive 3D topographical site modeling, micro-climate orientation analysis, solar trajectory study, and sensory zoning for private residences and estates.',
    deliverables: [
      'Detailed 3D Masterplan & Cadastre',
      'Sun & Wind Microclimate Simulation',
      'Comprehensive Horticultural Planting Palette',
      'Material Specifications & Civil BOQ',
    ],
    timeline: '2–3 Weeks Design Phase',
  },
  {
    index: '02',
    title: 'Precision Natural Stone Hardscaping',
    icon: Hammer,
    tag: 'Civil Craftsmanship',
    description:
      'Artisanal hand-chiseled Malabar granite steps, dry-stack boulder retaining walls, permeable gravel pathways, and architectural limestone terraces crafted to weather gracefully.',
    deliverables: [
      'Dry-Stack Stone & Boulder Retaining Walls',
      'Permeable Flagstone Stepping Pathways',
      'Sunken Granite Fire Lounges & Amphitheaters',
      'Anti-Slip Honed Limestone Decking',
    ],
    timeline: 'Executed in Tandem with Civil Works',
  },
  {
    index: '03',
    title: 'Water Features & Living Bio-Pools',
    icon: Droplets,
    tag: 'Aquatic Architecture',
    description:
      'Hand-carved monolithic stone fountains, tranquil reflection rills, bubbling basalt basins, and chemical-free biological swimming ponds filtered by wetland flora.',
    deliverables: [
      'Submerged Natural Water Rills',
      'Monolithic Hand-Carved Water Basins',
      'Quiet Energy-Efficient Circulation Pumps',
      'Natural Biological Wetland Filtration',
    ],
    timeline: '3–4 Weeks Construction',
  },
  {
    index: '04',
    title: 'Courtyard Lightwells & Micro-Climate Gardens',
    icon: SunMedium,
    tag: 'Interior-Exterior Harmony',
    description:
      'Transforming central lightwells into lush indoor sanctuaries that naturally drop ambient interior temperatures by 3–5°C while creating private meditative focal points.',
    deliverables: [
      'Micro-Misting & Passive Evaporative Cooling',
      'Shade-Tolerant Native Understory Flora',
      'Acoustic Sound Dampening Basalt Buffers',
      'Internal Automated Sub-Soil Drainage',
    ],
    timeline: '2–3 Weeks Installation',
  },
  {
    index: '05',
    title: 'Terrace & Rooftop Living Sanctuaries',
    icon: Layers,
    tag: 'Structural Greenery',
    description:
      'Engineered lightweight growing media, thermal insulation barriers, powder-coated steel planter systems, and wind-tolerant tropical plantings for luxury apartments and sky villas.',
    deliverables: [
      'Engineered Ultra-Lightweight Soil Matrix',
      'High-Spec Multi-Layer Waterproofing Membrane',
      'Architectural Timber or Steel Shade Pergolas',
      'Automated Wind-Resistant Fertigation',
    ],
    timeline: '3–5 Weeks Installation',
  },
  {
    index: '06',
    title: 'Sustainable Horticultural Care & Irrigation',
    icon: Sprout,
    tag: 'Long-term Stewardship',
    description:
      'Automated weather-adaptive drip irrigation networks paired with dedicated quarterly botanical audits, organic fertilization, and seasonal pruning schedules.',
    deliverables: [
      'Smart IoT Rain-Sensing Controllers',
      'Root-Zone Drip Emitter Networks',
      'Quarterly Horticultural Health Audits',
      '3-Year Plant Replacement Warranty',
    ],
    timeline: 'Included 12 Months Complimentary',
  },
];

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="services-section"
    >
      <div className="section-shell">
        <div className="services-heading">
          <div>
            <p className="section-eyebrow">
              <span>Disciplines &amp; Craft</span>
              <span aria-hidden="true">·</span>
              <span>End-to-End Execution</span>
            </p>
            <h2 id="services-heading">
              Disciplined Landscape Architecture &amp; Living Craft
            </h2>
          </div>
          <p>
            From initial topographical grading and civil stone masonry to
            specimen sourcing and smart irrigation, Thanal oversees every stage
            with meticulous architectural oversight.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            const isExpanded = selectedService === service.index;
            const detailsId = `service-deliverables-${service.index}`;

            return (
              <article className="service-item" key={service.index}>
                <div className="service-item-top">
                  <span>{service.index}</span>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="service-item-tag">{service.tag}</p>
                <h3>{service.title}</h3>
                <p className="service-item-description">{service.description}</p>

                <button
                  type="button"
                  className="service-disclosure"
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  onClick={() =>
                    setSelectedService(isExpanded ? null : service.index)
                  }
                >
                  <span>
                    {isExpanded
                      ? 'Hide Specifications & Deliverables'
                      : 'View Specifications & Deliverables'}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform ${
                      isExpanded ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={detailsId}
                  className="service-deliverables"
                  hidden={!isExpanded}
                >
                  <p>Key Deliverables</p>
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="service-timeline">
                    Typical Timeline: {service.timeline}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
