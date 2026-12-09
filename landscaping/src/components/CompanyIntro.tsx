import React from 'react';

const companyMetrics = [
  {
    value: 'AGES',
    title: 'Community & project outreach',
    detail: 'Connecting people, organisations and ideas',
  },
  {
    value: 'Thanal',
    title: 'Landscape planning & delivery',
    detail: 'Turning site plans into working outdoor spaces',
  },
  {
    value: 'Homes',
    title: 'Gardens & courtyards',
    detail: 'Places to gather, rest and spend time outside',
  },
  {
    value: 'Shared',
    title: 'Agriculture & environment',
    detail: 'Projects shaped around local needs and conditions',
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
          Thanal Landscapes &amp; AGES
          <span aria-hidden="true">/</span>
          Working together across Kerala
        </p>
        <h2 id="company-intro-heading">
          Different strengths. Shared work on the ground.
        </h2>
        <p className="company-intro-description">
          The Agriculture and Ecosystem Management Group (AGES) brings
          community outreach and project coordination. Thanal brings landscape
          planning and delivery. We work together on gardens, agricultural
          projects and greener public spaces, starting with what each place
          needs.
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
