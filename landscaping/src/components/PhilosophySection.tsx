import React from 'react';
import { Droplet, Sprout, Sun, Trees } from 'lucide-react';

const ecologicalPillars = [
  {
    number: '01',
    title: 'Sun & shade',
    icon: Sun,
    description:
      'We note where the sun falls through the day and choose planting that suits those conditions.',
  },
  {
    number: '02',
    title: 'Rain & drainage',
    icon: Droplet,
    description:
      'Kerala rain needs somewhere to go. We look at the slope, runoff and drainage before placing paths or plants.',
  },
  {
    number: '03',
    title: 'Soil & existing trees',
    icon: Trees,
    description:
      'We work with the ground and trees already there wherever the project allows.',
  },
  {
    number: '04',
    title: 'Plant choices',
    icon: Sprout,
    description:
      'The best planting is the planting that fits the place and the time you can give it.',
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
          <span>How we approach a site</span>
          <span aria-hidden="true">·</span>
          <span>AGES &amp; Thanal</span>
        </p>
        <h2 id="philosophy-heading">
          Start with the place, not a template.
        </h2>
        <div className="philosophy-prose">
          <p>
            Before suggesting a layout, we ask how you want to use the space.
            Then we look at the soil, slope, shade, water and plants already
            growing there. A good plan should fit the site and the people who
            live or work around it.
          </p>
          <p>
            AGES and Thanal bring different experience to that conversation.
            We agree on the work together, keep the plan practical, and make
            choices with future care in mind.
          </p>
        </div>

        <div className="philosophy-commitments">
          <div>
            <strong>Work with the weather</strong>
            <span>Plan for sun, shade and monsoon rain</span>
          </div>
          <div>
            <strong>Keep maintenance in mind</strong>
            <span>Choose materials and plants you can look after</span>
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
