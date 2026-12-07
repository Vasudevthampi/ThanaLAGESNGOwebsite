import React, { useEffect, useState } from 'react';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { DEFAULT_HERO_VIDEO_POSTER } from '../utils/brandMedia';

interface MinimalHeroProps {
  onExploreProjects: () => void;
  onOpenStudio: () => void;
  onContact: () => void;
  customPosterImage?: string;
}

const DESKTOP_HERO_VIDEO = '/videos/tropical-garden-broll-720p.mp4';
const MOBILE_HERO_VIDEO = '/videos/tropical-garden-mobile-360p.mp4';
const MOBILE_HERO_VIDEO_POSTER = '/videos/tropical-garden-mobile-poster.jpeg';

export const MinimalHero: React.FC<MinimalHeroProps> = ({
  onExploreProjects,
  onOpenStudio,
  onContact,
  customPosterImage,
}) => {
  const [isMobileViewport, setIsMobileViewport] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(max-width: 700px)').matches === true
  );
  useEffect(() => {
    const mobileViewport = window.matchMedia('(max-width: 700px)');
    const updateViewport = (event: MediaQueryListEvent) => {
      setIsMobileViewport(event.matches);
    };

    setIsMobileViewport(mobileViewport.matches);
    mobileViewport.addEventListener('change', updateViewport);
    return () => mobileViewport.removeEventListener('change', updateViewport);
  }, []);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-stage group relative overflow-hidden"
    >
      <video
        key={isMobileViewport ? 'mobile-hero-video' : 'desktop-hero-video'}
        className="hero-stage-video"
        aria-hidden="true"
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload={prefersReducedMotion ? 'none' : 'metadata'}
        poster={
          customPosterImage ||
          (isMobileViewport
            ? MOBILE_HERO_VIDEO_POSTER
            : DEFAULT_HERO_VIDEO_POSTER)
        }
      >
        <source
          src={isMobileViewport ? MOBILE_HERO_VIDEO : DESKTOP_HERO_VIDEO}
          type="video/mp4"
        />
      </video>
      <div className="hero-stage-shade absolute inset-0" />

      <div className="hero-stage-topline">
        <span>THANAL LANDSCAPES</span>
        <span className="hero-stage-location">
          <MapPin className="h-3.5 w-3.5" />
          KERALA · EST. 2003
        </span>
      </div>

      <div className="hero-stage-content">
        <p className="hero-stage-kicker">REGISTERED SOCIETY T.889/03</p>
        <h1 id="hero-heading" className="hero-stage-title">
          CANOPY
          <br />
          <span className="hero-stage-tagline">
            <span className="hero-stage-tagline-protect">TO PROTECT</span>
            <br />
            <span className="hero-stage-tagline-highlight">THE NATURE</span>
          </span>
        </h1>
        <div className="hero-stage-bottom">
          <div>
            <p className="hero-stage-description">
              Thoughtful landscapes, rooted in Kerala.
              <br className="hidden sm:block" /> Made for the way you live.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={onExploreProjects}
                className="editorial-button editorial-button-primary"
              >
                Explore our work <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onOpenStudio}
                className="editorial-button editorial-button-glass"
              >
                <Sparkles className="h-4 w-4" />
                Garden planner
              </button>
              <button
                onClick={onContact}
                className="editorial-button editorial-button-glass"
              >
                Start a project <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
