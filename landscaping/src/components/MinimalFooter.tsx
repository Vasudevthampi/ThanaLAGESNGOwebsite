import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface MinimalFooterProps {
  customLogoUrl?: string | null;
}

const disciplines = [
  'Garden planning',
  'Paths, steps & walls',
  'Courtyards & terraces',
  'Water features',
  'Planting',
  'Irrigation & garden care',
];

const exploreLinks = [
  { href: '#portfolio', label: 'Villa Portfolio' },
  { href: '#gallery', label: 'Project Gallery' },
  { href: '#clients', label: 'Clients' },
  { href: '#transformation', label: 'Site Transformations' },
  { href: '#philosophy', label: 'Our approach' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#studio', label: 'Garden Planner' },
  { href: '#inquire', label: 'Book Consultation' },
];

export const MinimalFooter: React.FC<MinimalFooterProps> = ({ customLogoUrl }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer redesigned-footer">
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-consortium-lockup" aria-label="Thanal and AGES">
              <BrandLogo
                customLogoUrl={customLogoUrl}
                emblemUrl="/images/thanal-nav-logo.png"
                size="lg"
                light
                showSubtitle={false}
                showTagline={false}
              />
              <span aria-hidden="true">×</span>
              <img src="/images/ages-logo.svg" alt="AGES" loading="lazy" />
            </div>
            <p className="footer-tagline">
              Thanal Landscapes × Agriculture and Ecosystem Management Group
              (AGES)
            </p>
            <p className="footer-description">
              AGES supports outreach and project coordination. Thanal brings
              landscape planning and site delivery. We work together on
              gardens, agricultural projects and shared spaces.
            </p>
            <p className="footer-credentials">
              Thanal Landscapes is a registered society (T.889/03). The
              consortium works through agreed, project-specific collaboration.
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
                Thanal Landscapes · Registered office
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
              Society T.889/03)
            </p>
            <p>
              Working with Agriculture and Ecosystem Management Group (AGES)
              through a contractual consortium collaboration.
            </p>
          </div>

          <div className="footer-tools">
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
