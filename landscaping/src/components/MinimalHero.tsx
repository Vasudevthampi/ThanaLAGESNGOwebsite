import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, MapPin } from 'lucide-react';
import { LandscapePhoto } from '../data/photos';

interface MinimalHeroProps {
  onExploreProjects: () => void;
  onOpenStudio: () => void;
  onContact: () => void;
  customHeroImage?: string;
  onSelectPhoto: (photo: LandscapePhoto) => void;
}

export const MinimalHero: React.FC<MinimalHeroProps> = ({
  onExploreProjects,
  onOpenStudio,
  onContact,
  customHeroImage,
  onSelectPhoto,
}) => {
  const heroPhotos: LandscapePhoto[] = [
    {
      id: 'hero-tropical-lawn',
      title: 'A Tropical Garden Lawn',
      category: 'lawn',
      categoryLabel: 'Tropical Garden Landscapes',
      src: '/images/hero-tropical-lawn-16x9.jpg',
      description: 'A spacious green lawn framed by palms, clipped hedges, and mature tropical trees.',
      aspect: 'landscape',
    },
    {
      id: 'hero-stone-courtyard',
      title: 'A Stone Courtyard Garden',
      category: 'paths',
      categoryLabel: 'Stone Courtyards',
      src: '/images/hero-stone-courtyard-16x9.jpg',
      description: 'A geometric stone courtyard surrounds a green island beneath Kerala palms.',
      aspect: 'landscape',
    },
    {
      id: 'hero-villa-garden',
      title: 'A Villa Garden Entrance',
      category: 'paths',
      categoryLabel: 'Villa Garden Design',
      src: '/images/hero-villa-garden-16x9.jpg',
      description: 'A spacious villa entrance with patterned paving and tropical planting.',
      aspect: 'landscape',
    },
    {
      id: 'hero-public-landscape',
      title: 'A Public Garden Landscape',
      category: 'nooks',
      categoryLabel: 'Public Landscapes',
      src: '/images/hero-public-landscape-16x9.jpg',
      description: 'Aerial view of a landscaped public space with curved pathways and lawn.',
      aspect: 'landscape',
    },
    {
      id: 'hero-sanctuary-garden',
      title: 'A Sanctuary Garden',
      category: 'nooks',
      categoryLabel: 'Sanctuary Gardens',
      src: '/images/hero-sanctuary-garden-16x9.jpg',
      description: 'Lush greenery and mature trees complement the architecture of a peaceful sanctuary.',
      aspect: 'landscape',
    },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  const activePhoto = heroPhotos[currentIndex];
  const featuredPhoto = customHeroImage
    ? { ...activePhoto, src: customHeroImage }
    : activePhoto;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? heroPhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % heroPhotos.length);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-stage group relative overflow-hidden"
    >
      <button
        type="button"
        aria-label={`View featured project: ${activePhoto.title}`}
        className="hero-stage-image-button"
        onClick={() => onSelectPhoto(featuredPhoto)}
      >
        <img
          src={customHeroImage || activePhoto.src}
          alt=""
          className="hero-stage-image"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </button>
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

          <div className="hero-stage-project">
            <span>{activePhoto.categoryLabel}</span>
            <button onClick={() => onSelectPhoto(activePhoto)}>
              {activePhoto.title}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="hero-stage-controls" aria-label="Featured project carousel">
        <span className="hero-stage-index">
          {String(currentIndex + 1).padStart(2, '0')}
          <span />
          {String(heroPhotos.length).padStart(2, '0')}
        </span>
        {heroPhotos.map((photo, idx) => (
          <button
            key={photo.id}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Show project ${idx + 1}: ${photo.title}`}
            aria-current={currentIndex === idx}
            className={`hero-stage-progress ${currentIndex === idx ? 'is-active' : ''}`}
          />
        ))}
        <button onClick={handlePrev} aria-label="Previous featured project" className="hero-stage-arrow">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button onClick={handleNext} aria-label="Next featured project" className="hero-stage-arrow">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
