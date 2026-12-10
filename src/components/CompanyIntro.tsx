import React from 'react';

const companyMetrics = [
  {
    value: 'Thanal',
    title: 'Landscape planning & delivery',
    detail: 'Turning site plans into working gardens, farms and outdoor spaces',
  },
  {
    value: 'AGES',
    title: 'Community & project outreach',
    detail: 'Connecting people, institutions and consortium initiatives',
  },
  {
    value: 'Homes',
    title: 'Gardens, resorts & courtyards',
    detail: 'Places to gather, rest and spend time outdoors',
  },
  {
    value: 'Farms',
    title: 'Agriculture & agritech projects',
    detail: 'Land development, polyhouses, precision farming and consultancy',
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
          Thanal Landscapes &amp; AGES Consortium
          <span aria-hidden="true">/</span>
          Working together across Kerala
        </p>
        <h2 id="company-intro-heading">
          Different strengths. Shared work on the ground.
        </h2>
        <p className="company-intro-description">
          Thanal Landscapes brings technical planning, landscape design and site
          delivery, while the Agriculture and Ecosystem Management Group (AGES)
          supports outreach and project coordination. Together as a consortium, we
          deliver gardens, agricultural land development, farm tourism and greener
          public spaces shaped around what each place needs.
        </p>
        <p className="company-intro-meaning">
          <span>One consortium, two teams</span>
          Responsibilities are agreed for each project, from first conversation
          to on-site work.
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
