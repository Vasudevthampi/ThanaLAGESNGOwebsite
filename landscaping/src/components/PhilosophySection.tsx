import React from 'react';
import { Droplet, Sun, Trees, Wind } from 'lucide-react';

const ecologicalPillars = [
  {
    number: '01',
    title: 'Solar Orientation',
    icon: Sun,
    description:
      'We position multi-tiered canopies to block intense afternoon thermal radiation while welcoming gentle morning illumination.',
  },
  {
    number: '02',
    title: 'Wind Corridors',
    icon: Wind,
    description:
      'Strategic planting funnels prevailing breezes through open courtyards and residential verandas to establish natural cross-ventilation.',
  },
  {
    number: '03',
    title: 'Rainwater Recharging',
    icon: Droplet,
    description:
      'Zero rainwater runoff leaves our sites. Permeable hardscaping and bioswales replenish underground aquifers during monsoon rains.',
  },
  {
    number: '04',
    title: 'Native Biodiversity',
    icon: Trees,
    description:
      'By selecting 100% native and climate-adapted flora, our gardens require 70% less water while welcoming songbirds, butterflies, and pollinators.',
  },
];

export const PhilosophySection: React.FC = () => (
  <section
    id="philosophy"
    aria-labelledby="philosophy-heading"
    className="philosophy-section"
  >
    <div className="section-shell philosophy-layout">
      <div className="philosophy-copy">
        <p className="section-eyebrow">
          <span>The Thanal Ethos</span>
          <span aria-hidden="true">·</span>
          <span>Ecological Architecture</span>
        </p>
        <h2 id="philosophy-heading">
          &ldquo;തണൽ&rdquo; (Thanal) is Not Merely Shade. It is Sanctuary.
        </h2>
        <div className="philosophy-prose">
          <p>
            In our native landscape tradition, <em>Thanal</em> represents the
            relief of stepping beneath a grand banyan or mango canopy on a
            sweltering afternoon. It is where micro-climates cool the earth,
            where breezes channel naturally through stone, and where living
            architecture protects human well-being.
          </p>
          <p>
            Modern properties too often trade living earth for sterile pavers,
            exacerbating ambient heat. At Thanal Landscapes, we reverse this
            imbalance. Every landscape we design is an ecological heat-sink,
            engineered to drop ambient temperatures around your residence by
            3°C to 5°C through deep root-zone shade, living water evaporation,
            and porous granite grading.
          </p>
        </div>

        <div className="philosophy-commitments">
          <div>
            <strong>Microclimate Mitigation</strong>
            <span>Natural passive cooling without energy costs</span>
          </div>
          <div>
            <strong>Enduring Stone Masonry</strong>
            <span>Locally quarried granite that matures over decades</span>
          </div>
        </div>
      </div>

      <div className="philosophy-pillars">
        {ecologicalPillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article className="philosophy-pillar" key={pillar.number}>
              <div className="philosophy-pillar-meta">
                <span>{pillar.number}</span>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
