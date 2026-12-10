import React, { useState } from 'react';
import { ArrowRight, Droplet, Sprout, Sun, Trees } from 'lucide-react';

const ecologicalPillars = [
  {
    number: '01',
    title: 'Sun & shade',
    icon: Sun,
    description:
      'We note where the sun falls through the day and choose planting that suits those conditions.',
    siteCheck:
      'Morning vs. afternoon glare, roof overhang shade, and breezy open pockets.',
  },
  {
    number: '02',
    title: 'Rain & drainage',
    icon: Droplet,
    description:
      'Kerala rain needs somewhere to go. We look at the slope, runoff and drainage before placing paths or plants.',
    siteCheck:
      'Monsoon runoff paths, permeable stone joints, and slope stabilization.',
  },
  {
    number: '03',
    title: 'Soil & existing trees',
    icon: Trees,
    description:
      'We work with the ground and trees already there wherever the project allows.',
    siteCheck:
      'Root protection zones, laterite or sandy soil texture, and natural shade canopies.',
  },
  {
    number: '04',
    title: 'Plant choices',
    icon: Sprout,
    description:
      'The best planting is the planting that fits the place and the time you can give it.',
    siteCheck:
      'Hardy Kerala natives, seasonal flowering borders, and practical watering routines.',
  },
];

export const PhilosophySection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<string>('01');

  return (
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
            <span>Thanal &amp; AGES Consortium</span>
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
              Thanal and AGES Consortium bring complementary experience to that
              conversation. We agree on the work together, keep the plan
              practical, and make choices with future care in mind.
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
            const isSelected = activePillar === pillar.number;

            return (
              <button
                type="button"
                key={pillar.number}
                aria-pressed={isSelected}
                onClick={() => setActivePillar(pillar.number)}
                className={`philosophy-pillar text-left cursor-pointer ${
                  isSelected ? 'is-active' : ''
                }`}
              >
                <div className="philosophy-pillar-meta">
                  <span>{pillar.number}</span>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                {isSelected && (
                  <div className="mt-3 border-t border-[#c5d0bf] pt-2.5">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#904b33]">
                      What we check on site
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#1f3a2c]">
                      {pillar.siteCheck}
                    </span>
                    <a
                      href="#studio"
                      onClick={(event) => event.stopPropagation()}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#294a34] hover:text-[#904b33] transition-colors"
                    >
                      Plan around this
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
