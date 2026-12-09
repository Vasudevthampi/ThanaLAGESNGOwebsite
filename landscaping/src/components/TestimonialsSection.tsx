import React from 'react';

const testimonials = [
  {
    name: 'Dr. Radhakrishnan Nair',
    role: 'Private Villa Owner',
    property: 'Hilltop Residence, Wayanad',
    quote:
      'Thanal transformed our steep, rocky slope into a multi-tiered sanctuary of native ferns and Malabar granite steps. The natural reflection rill has become the focal gathering point for our family. What impressed me most was their strict botanical warranty—two plants that didn’t adapt after monsoon were replaced within 48 hours without inquiry.',
    metric: '3.8°C cooler ambient veranda temperature',
  },
  {
    name: 'Ananya & Vikram Shenoy',
    role: 'Homeowners',
    property: 'Courtyard Lightwell, Kochi',
    quote:
      'Living in a dense city neighborhood, we were starved for natural light and green tranquility. Thanal carved out an internal atrium with a bubbling basalt water basin and sculpted frangipani. It feels as if a piece of peaceful tropical forest was placed directly at the core of our living room.',
    metric: '950 sq.ft private microclimate garden',
  },
  {
    name: 'Architect Harish Pillai',
    role: 'Principal Architect',
    property: 'Studio Terracotta Designs',
    quote:
      'As an architect, I dread landscapers who treat gardens like afterthought decorative carpets. Thanal works alongside our structural drawings from day one, ensuring soil drainage, load bearings for rooftop planters, and low-voltage lighting conduits are flawlessly integrated into the architecture.',
    metric: 'Partnered on 18 residential commissions',
  },
];

export const TestimonialsSection: React.FC = () => (
  <section
    id="testimonials"
    aria-labelledby="testimonials-heading"
    className="testimonials-section"
  >
    <div className="section-shell">
      <div className="testimonials-heading">
        <p className="section-eyebrow">
          <span>Client voices</span>
          <span aria-hidden="true">·</span>
          <span>Shared experiences</span>
        </p>
        <h2 id="testimonials-heading">What people have said about the work</h2>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <figure className="testimonial-item" key={item.name}>
            <span className="testimonial-mark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              <strong>{item.name}</strong>
              <span>
                {item.role} · {item.property}
              </span>
              <em>{item.metric}</em>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
