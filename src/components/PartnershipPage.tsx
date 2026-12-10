import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import './partnership.css';

const collaborationAreas = [
  'Landscaping and gardening',
  'Agricultural land development',
  'Farm tourism and agricultural entrepreneurship',
  'Afforestation and tree transplantation',
  'Vertical gardening, indoor gardening and patio development',
  'Agricultural training and skill development',
  'Marketing of plants, agricultural products and gardening accessories',
  'NRK / CSR investment facilitation and agricultural project development',
  'Other mutually agreed agricultural, environmental and allied activities',
];

const agesResponsibilities = [
  'Marketing and business development',
  'Identifying customers, institutions and project opportunities',
  'Community outreach and training programmes',
  'Digital marketing and promotional activities',
  'Project planning and financial monitoring',
];

const thanalResponsibilities = [
  'Technical planning and project design',
  'Site inspection and estimate preparation',
  'Procurement coordination and material management',
  'Project implementation, supervision and quality control',
  'Agricultural and landscaping training programmes',
];

export const PartnershipPage: React.FC = () => {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    const previousDescription = description?.content;

    document.title = 'Consortium | Thanal Landscapes and AGES';
    if (description) {
      description.content =
        'Learn how Thanal Landscapes and the Agriculture and Ecosystem Management Group (AGES) work together on landscape, agriculture and environmental projects.';
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
    };
  }, []);

  return (
    <div className="partnership-page">
      <header className="partnership-header">
        <div className="partnership-header-inner">
          <a className="partnership-back-link" href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </a>
          <a
            className="partnership-ages-link"
            href="https://www.agesindia.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit AGES
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        <section className="partnership-intro" aria-labelledby="partnership-title">
          <div className="partnership-logos" aria-label="Thanal and AGES Consortium">
            <div className="partnership-logo-card partnership-logo-thanal">
              <img src="/images/thanal-nav-logo.png" alt="Thanal Landscapes" />
            </div>
            <span className="partnership-times" aria-hidden="true">
              ×
            </span>
            <div className="partnership-logo-card partnership-logo-ages">
              <img
                src="/images/ages-logo.svg"
                alt="Agriculture and Ecosystem Management Group (AGES)"
              />
            </div>
          </div>

          <p className="partnership-eyebrow">The Thanal &amp; AGES Consortium</p>
          <h1 id="partnership-title">Two teams working on shared projects.</h1>
          <p className="partnership-lead">
            Thanal Landscapes and the Agriculture and Ecosystem Management Group
            (AGES) bring different strengths to the same table. Thanal leads
            landscape planning and site delivery, while AGES supports outreach
            and project coordination. The scope and responsibilities are agreed
            for each project.
          </p>
          <a className="partnership-contact-link" href="/estimate">
            Talk to our team
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <section className="partnership-areas" aria-labelledby="partnership-areas-title">
          <div className="partnership-section-heading">
            <p className="partnership-eyebrow">Shared focus</p>
            <h2 id="partnership-areas-title">Work we can take on together</h2>
          </div>
          <ul className="partnership-area-list">
            {collaborationAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </section>

        <section className="partnership-roles" aria-labelledby="partnership-roles-title">
          <div className="partnership-section-heading">
            <p className="partnership-eyebrow">Working together</p>
            <h2 id="partnership-roles-title">Who brings what</h2>
          </div>
          <div className="partnership-role-grid">
            <article className="partnership-role">
              <p className="partnership-role-label">THANAL LANDSCAPES</p>
              <h3>Landscape planning &amp; delivery</h3>
              <ul>
                {thanalResponsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
            <article className="partnership-role">
              <p className="partnership-role-label">AGES</p>
              <h3>Outreach &amp; project coordination</h3>
              <ul>
                {agesResponsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <aside className="partnership-legal-note">
          The consortium works through a contractual collaboration. It does
          not create a separate legal partnership or joint-venture entity.
        </aside>
      </main>
    </div>
  );
};
