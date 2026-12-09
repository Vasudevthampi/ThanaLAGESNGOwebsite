import React from 'react';
import { ArrowRight } from 'lucide-react';

const projectSteps = [
  {
    number: '01',
    title: 'Start with the space',
    description:
      'Tell us where the site is, what you would like to change and how you hope to use it.',
  },
  {
    number: '02',
    title: 'Work out what fits',
    description:
      'We discuss the site, practical needs and a possible scope before recommending a direction.',
  },
  {
    number: '03',
    title: 'Agree the next steps',
    description:
      'For each project, the scope, timing and responsibilities are agreed before work begins.',
  },
];

export const ProjectProcessSection: React.FC = () => (
  <section
    id="how-we-work"
    aria-labelledby="project-process-heading"
    className="project-process-section"
  >
    <div className="section-shell">
      <div className="project-process-heading">
        <p className="section-eyebrow">
          <span>A straightforward start</span>
          <span aria-hidden="true">·</span>
          <span>AGES and Thanal</span>
        </p>
        <h2 id="project-process-heading">Good work starts with a clear conversation.</h2>
        <p>
          AGES helps with outreach and project coordination. Thanal brings
          landscape planning and site delivery. We agree who is responsible for
          what before a project moves ahead.
        </p>
      </div>

      <ol className="project-process-grid">
        {projectSteps.map((step) => (
          <li className="project-process-card" key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>

      <a className="project-process-link" href="#inquire">
        Tell us about your project
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </section>
);
