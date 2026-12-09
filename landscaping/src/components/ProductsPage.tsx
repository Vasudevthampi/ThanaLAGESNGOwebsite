import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Blocks, Droplets, Flower2, Lamp, Leaf, Mountain, Sprout, Waves } from 'lucide-react';
import './products.css';

const products = [
  {
    name: 'Tropical plants',
    description: 'Foliage, flowering plants and carefully selected greenery for Kerala gardens.',
    image: '/images/flowering-garden-border.jpg',
    icon: Flower2,
  },
  {
    name: 'Lawn & ground cover',
    description: 'Living ground-cover options to create a soft, welcoming green foundation.',
    image: '/images/walled-courtyard-lawn.jpg',
    icon: Sprout,
  },
  {
    name: 'Natural stone & pavers',
    description: 'Stone finishes and stepping elements for paths, courtyards and outdoor rooms.',
    image: '/images/geometric-steppers.jpg',
    icon: Blocks,
  },
  {
    name: 'Pebbles & garden accents',
    description: 'Natural textures and decorative aggregates that bring detail to planted spaces.',
    image: '/images/pebble-garden-path.jpg',
    icon: Mountain,
  },
  {
    name: 'Vertical garden systems',
    description: 'Green-wall planting and supporting systems for compact or feature spaces.',
    image: '/images/tropical-living-wall.jpg',
    icon: Leaf,
  },
  {
    name: 'Garden lighting',
    description: 'Thoughtful outdoor lighting to highlight planting, paths and gathering areas.',
    image: '/images/illuminated-living-wall.jpg',
    icon: Lamp,
  },
  {
    name: 'Water features',
    description: 'Calming water elements designed to complement the garden and its setting.',
    image: '/images/hero-stone-courtyard-16x9.jpg',
    icon: Waves,
  },
  {
    name: 'Irrigation & watering',
    description: 'Practical watering solutions planned around the planting and site conditions.',
    image: '/images/hero-public-landscape-16x9.jpg',
    icon: Droplets,
  },
];

export const ProductsPage: React.FC = () => {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    const previousDescription = description?.content;

    document.title = 'Garden Products & Materials | Thanal Landscapes';
    if (description) {
      description.content =
        'Explore plants, natural stone, pavers, garden lighting and other landscape materials selected by Thanal Landscapes in Kerala.';
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
    };
  }, []);

  return (
    <div className="products-page">
      <header className="products-header">
        <div className="products-header-inner">
          <a className="products-back-link" href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Thanal</span>
          </a>
          <a
            className="products-header-contact"
            href="/contact"
          >
            Plan a project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        <section className="products-intro" aria-labelledby="products-title">
          <p className="products-eyebrow">Materials for meaningful outdoor spaces</p>
          <h1 id="products-title">The details that bring a garden to life.</h1>
          <p className="products-lead">
            Explore the plants, finishes and features we work with to create
            enduring landscapes. We help you choose the right options for your
            site, style and budget.
          </p>
          <a className="products-primary-link" href="#product-categories">
            Explore categories
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="products-hero-image">
            <img
              src="/images/hero-stone-courtyard-16x9.jpg"
              alt="A landscaped stone courtyard with layered tropical planting"
            />
            <span>Selected for Kerala gardens</span>
          </div>
        </section>

        <section
          id="product-categories"
          className="products-catalog"
          aria-labelledby="products-catalog-title"
        >
          <div className="products-section-heading">
            <div>
              <p className="products-eyebrow">Browse our range</p>
              <h2 id="products-catalog-title">Garden products &amp; materials</h2>
            </div>
            <p>
              Every landscape is different. Ask us about suitable options and
              availability for your project.
            </p>
          </div>
          <div className="products-grid">
            {products.map(({ name, description, image, icon: Icon }) => (
              <article className="product-card" key={name}>
                <a
                  className="product-card-image"
                  href={`https://wa.me/919446394165?text=${encodeURIComponent(`Hello Thanal, I would like to know more about ${name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask Thanal about ${name}`}
                >
                  <img src={image} alt="" loading="lazy" />
                  <span className="product-card-icon">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>
                <div className="product-card-content">
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <a
                    className="product-card-link"
                    href={`https://wa.me/919446394165?text=${encodeURIComponent(`Hello Thanal, I would like to know more about ${name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask about this
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="products-note">
            Images are project examples for inspiration. Product selection,
            specifications, availability and pricing are confirmed with our
            team for each project.
          </p>
        </section>

        <section className="products-contact">
          <div>
            <p className="products-eyebrow">Not sure what you need?</p>
            <h2>Let’s find the right fit for your space.</h2>
            <p>
              Tell us about your garden and our team can help you choose
              materials and products that work beautifully together.
            </p>
          </div>
          <a
            className="products-contact-link"
            href="https://wa.me/919446394165?text=Hello%20Thanal%20Landscapes%2C%20I%20would%20like%20help%20choosing%20garden%20products%20and%20materials."
            target="_blank"
            rel="noopener noreferrer"
          >
            Talk to our team
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </main>
      <footer className="products-footer">
        <span>© {new Date().getFullYear()} Thanal Landscapes</span>
        <a href="/">Return to thanaltvm.com</a>
      </footer>
    </div>
  );
};
