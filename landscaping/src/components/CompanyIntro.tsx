import React from 'react';

const companyMetrics = [
  {
    value: '240+',
    title: 'Completed Landscapes',
    detail: 'Villas, courtyards & estates',
  },
  {
    value: '15 Years',
    title: 'Architectural Practice',
    detail: 'Founded on enduring stone craft',
  },
  {
    value: '100%',
    title: 'Acclimatized Native Flora',
    detail: 'Zero invasive ornamental species',
  },
  {
    value: '3 Years',
    title: 'Plant Growth Guarantee',
    detail: 'Complimentary quarterly audits',
  },
];

export const CompanyIntro: React.FC = () => (
  <section
    id="about"
    aria-labelledby="company-intro-heading"
    className="company-intro-section"
  >
    <div className="company-intro-inner">
      <div className="company-intro-copy">
        <p className="company-intro-eyebrow">
          Architectural Landscaping Studio
          <span aria-hidden="true">/</span>
          South India &amp; Tropical Living
        </p>
        <h2 id="company-intro-heading">
          Where Architecture Meets Nature&apos;s Sanctuary.
        </h2>
        <p className="company-intro-description">
          Thanal creates bespoke outdoor environments, serene courtyard
          lightwells, and sustainable estate gardens that bring enduring
          tranquility, micro-climate cooling, and architectural harmony to
          modern living.
        </p>
        <p className="company-intro-meaning">
          <span>&ldquo;തണൽ&rdquo; (Thanal)</span>
          The protective shade and living canopy that shelters life.
        </p>
      </div>

      <dl className="company-intro-metrics">
        {companyMetrics.map((metric, index) => (
          <div className="company-intro-metric" key={metric.title}>
            <dd>{metric.value}</dd>
            <dt>{metric.title}</dt>
            <p>{metric.detail}</p>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
