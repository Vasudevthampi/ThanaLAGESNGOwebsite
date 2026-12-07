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

    document.title = 'Partnership | Thanal Landscapes and AGES';
    if (description) {
      description.content =
        'Learn about the collaboration between Thanal Landscapes and Agriculture and Ecosystem Management Group (AGES).';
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
            <span>Back to Thanal</span>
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
          <div className="partnership-logos" aria-label="AGES and Thanal">
            <div className="partnership-logo-card partnership-logo-ages">
              <img
                src="/images/ages-logo.svg"
                alt="Agriculture and Ecosystem Management Group (AGES)"
              />
            </div>
            <span className="partnership-times" aria-hidden="true">
              ×
            </span>
            <div className="partnership-logo-card partnership-logo-thanal">
              <img src="/images/thanal-nav-logo.png" alt="Thanal Landscapes" />
            </div>
          </div>

          <p className="partnership-eyebrow">Consortium collaboration</p>
          <h1 id="partnership-title">Growing better places, together.</h1>
          <p className="partnership-lead">
            AGES and Thanal bring complementary strengths to shared work in
            landscaping, agriculture and allied environmental activities.
            AGES contributes its organizational network and marketing
            capabilities; Thanal brings technical expertise and implementation
            capabilities.
          </p>
          <a className="partnership-contact-link" href="/estimate">
            Talk to Thanal
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <section className="partnership-areas" aria-labelledby="partnership-areas-title">
          <div className="partnership-section-heading">
            <p className="partnership-eyebrow">Shared focus</p>
            <h2 id="partnership-areas-title">Areas of collaboration</h2>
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
            <h2 id="partnership-roles-title">Complementary expertise</h2>
          </div>
          <div className="partnership-role-grid">
            <article className="partnership-role">
              <p className="partnership-role-label">AGES</p>
              <h3>Network, outreach and development</h3>
              <ul>
                {agesResponsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
            <article className="partnership-role">
              <p className="partnership-role-label">THANAL</p>
              <h3>Technical planning and implementation</h3>
              <ul>
                {thanalResponsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <aside className="partnership-legal-note">
          The agreement describes this relationship as a contractual
          collaboration; it does not create a separate legal partnership or
          joint-venture entity.
        </aside>
      </main>
    </div>
  );
};
