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
    title: 'Garden planning',
    icon: Compass,
    tag: 'Start with the site',
    description:
      'We look at the slope, soil, sun and how you want to use the space before suggesting a layout.',
    deliverables: [
      'A site visit and conversation about your needs',
      'A practical layout for planting and access',
      'Plant and material suggestions',
      'An estimate based on the agreed scope',
    ],
    timeline: 'Timing agreed after the first discussion',
  },
  {
    index: '02',
    title: 'Paths, steps & walls',
    icon: Hammer,
    tag: 'Built for everyday use',
    description:
      'Paths and level changes should feel natural to walk through and suit the ground they sit on.',
    deliverables: [
      'Path and step layout',
      'Stone and surface options',
      'Drainage and edge details',
      'Work coordinated with the site team',
    ],
    timeline: 'Timing agreed after the first discussion',
  },
  {
    index: '03',
    title: 'Water features',
    icon: Droplets,
    tag: 'A quieter corner',
    description:
      'From a small basin to a garden pond, we help plan a feature that fits the space and its upkeep.',
    deliverables: [
      'Feature and location options',
      'Material and planting choices',
      'Water movement and drainage plan',
      'Care guidance for the finished feature',
    ],
    timeline: 'Timing agreed after the first discussion',
  },
  {
    index: '04',
    title: 'Courtyards & small gardens',
    icon: SunMedium,
    tag: 'Make room for green',
    description:
      'A courtyard can bring light and greenery into the middle of a home. We plan around the space and the light it gets.',
    deliverables: [
      'Planting plan for sun or shade',
      'Pots, paths and seating ideas',
      'Watering and drainage considerations',
      'A phased plan where needed',
    ],
    timeline: 'Timing agreed after the first discussion',
  },
  {
    index: '05',
    title: 'Terraces & rooftops',
    icon: Layers,
    tag: 'Plan before planting',
    description:
      'Rooftop gardens need a little extra planning. We consider exposure, access, drainage and the building’s requirements.',
    deliverables: [
      'A layout that works with roof access',
      'Planter and planting suggestions',
      'Drainage and watering considerations',
      'Coordination with the building team',
    ],
    timeline: 'Timing agreed after the first discussion',
  },
  {
    index: '06',
    title: 'Planting & garden care',
    icon: Sprout,
    tag: 'Keep it growing',
    description:
      'The right plants and a workable watering plan make a garden easier to look after as it grows.',
    deliverables: [
      'Plant choices suited to the site',
      'Watering and irrigation options',
      'Seasonal maintenance suggestions',
      'Follow-up support by arrangement',
    ],
    timeline: 'Timing agreed after the first discussion',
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
              <span>What we can work on together</span>
              <span aria-hidden="true">·</span>
              <span>Homes, farms &amp; shared spaces</span>
            </p>
            <h2 id="services-heading">
              From a first idea to work on site
            </h2>
          </div>
          <p>
            AGES helps with outreach and project coordination. Thanal brings
            landscape planning and site delivery. We agree on the scope and
            who is doing what before work begins.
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
                      ? 'Show less'
                      : 'What this can include'}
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
                  <p>Possible next steps</p>
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="service-timeline">
                    {service.timeline}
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
