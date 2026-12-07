import React from 'react';
import { ArrowUp, Image, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface MinimalFooterProps {
  customLogoUrl?: string | null;
  onOpenAssetModal: () => void;
}

const disciplines = [
  'Landscape Masterplanning',
  'Stone Hardscaping & Walls',
  'Reflecting Rills & Water',
  'Courtyard Microclimates',
  'Sky Terraces & Louvers',
  'Native Horticulture',
];

const exploreLinks = [
  { href: '#portfolio', label: 'Villa Portfolio' },
  { href: '#gallery', label: 'Project Gallery' },
  { href: '#clients', label: 'Clients' },
  { href: '#transformation', label: 'Site Transformations' },
  { href: '#philosophy', label: 'The Thanal Ethos' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#studio', label: 'Garden Planner' },
  { href: '#inquire', label: 'Book Consultation' },
];

export const MinimalFooter: React.FC<MinimalFooterProps> = ({
  customLogoUrl,
  onOpenAssetModal,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer redesigned-footer">
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLogo
              customLogoUrl={customLogoUrl}
              emblemUrl="/images/thanal-nav-logo.png"
              size="lg"
              light
              showSubtitle={false}
              showTagline={false}
            />
            <p className="footer-tagline">
              &ldquo;A canopy to protect the nature.&rdquo;
            </p>
            <p className="footer-description">
              Thanal creates bespoke landscape architecture, serene courtyard
              lightwells, and sustainable outdoor environments rooted in
              microclimate cooling and enduring granite craftsmanship.
            </p>
            <p className="footer-credentials">
              Registered Society T.889/03 · (A VHSS Passed Outs Venture).
              Pioneers in sustainable landscaping, Mexican carpet lawns,
              natural stone pathways, and courtyard micro-gardening.
            </p>
          </div>

          <div className="footer-column">
            <h2>Disciplines</h2>
            <ul>
              {disciplines.map((discipline) => (
                <li key={discipline}>
                  <a href="#services">{discipline}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h2>Explore</h2>
            <ul>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-office">
            <h2>Registered Office</h2>
            <div className="footer-address">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <p>
                Thanal Landscapes
                <br />
                Anra 22, Kaimanam P.O.
                <br />
                Thiruvananthapuram, Kerala – 695040
              </p>
            </div>
            <a href="tel:+919446394165">
              <Phone className="h-4 w-4" aria-hidden="true" />
              +91 9446394165
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=thanaltvm%40gmail.com">
              <Mail className="h-4 w-4" aria-hidden="true" />
              thanaltvm@gmail.com
            </a>
            <p className="footer-service-area">
              Kerala · Karnataka · Tamil Nadu
              <br />
              www.thanaltvm.com
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <p>
              © {new Date().getFullYear()} Thanal Landscapes (Registered
              Society T.889/03). All rights reserved. All architectural
              copyrights reserved.
            </p>
            <p>
              License: Architectural Proprietary · Zero-Pesticide Ecological
              Commitment
            </p>
          </div>

          <div className="footer-tools">
            <button type="button" onClick={onOpenAssetModal}>
              <Image className="h-4 w-4" aria-hidden="true" />
              Manage photos &amp; logo
            </button>
            <button type="button" onClick={scrollToTop}>
              Back to top
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
