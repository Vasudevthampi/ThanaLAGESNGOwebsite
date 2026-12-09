
import React, { useEffect, useState } from 'react';
import { MinimalNavbar } from './components/MinimalNavbar';
import { MinimalHero } from './components/MinimalHero';
import { CompanyIntro } from './components/CompanyIntro';
import { ServicesSection } from './components/ServicesSection';
import { PhilosophySection } from './components/PhilosophySection';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { PortfolioGallery } from './components/PortfolioGallery';
import { PhotoGallery } from './components/PhotoGallery';
import { InteractiveBeforeAfter } from './components/InteractiveBeforeAfter';
import { ClientsSection } from './components/ClientsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LandscapeStudio } from './components/LandscapeStudio';
import { MinimalContact } from './components/MinimalContact';
import { MinimalFooter } from './components/MinimalFooter';
import { AssetManagerModal } from './components/AssetManagerModal';
import { PartnershipPage } from './components/PartnershipPage';
import { ProductsPage } from './components/ProductsPage';
import { GardenAssistantWidget } from './components/GardenAssistantWidget';
import { LandscapePhoto } from './data/photos';
import { sectionIdByPath } from './data/sectionRoutes';
import { BrandMediaState, DEFAULT_HERO_IMAGE, getStoredBrandMedia } from './utils/brandMedia';

export default function App() {
  const [brandMedia, setBrandMedia] = useState<BrandMediaState>(getStoredBrandMedia);
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [selectedPhotoForModal, setSelectedPhotoForModal] =
    useState<LandscapePhoto | null>(null);
  const [studioReferencePhoto, setStudioReferencePhoto] =
    useState<LandscapePhoto | null>(null);

  const [contactInitialNotes, setContactInitialNotes] = useState('');

  useEffect(() => {
    const scrollToCurrentRoute = () => {
      const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
      const isContactLanding = pathname === '/contact';
      const sectionId = isContactLanding
        ? 'home'
        : sectionIdByPath[pathname];

      if (isContactLanding) {
        window.history.replaceState(null, '', `/${window.location.search}`);
      }

      if (sectionId) {
        const scroll = () => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: 'instant' });
        };
        requestAnimationFrame(() => requestAnimationFrame(scroll));
      }
    };

    scrollToCurrentRoute();
    window.addEventListener('popstate', scrollToCurrentRoute);
    return () => window.removeEventListener('popstate', scrollToCurrentRoute);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireAboutDesign = (designTitle: string) => {
    setContactInitialNotes(
      `I am interested in a landscaping design concept similar to "${designTitle}".`
    );
    scrollTo('inquire');
  };

  const handleRequestQuote = (brief: string) => {
    setContactInitialNotes(brief);
    scrollTo('inquire');
  };

  const handleSelectPhotoForStudio = (photo: LandscapePhoto) => {
    setStudioReferencePhoto(photo);
    scrollTo('studio');
  };

  if (window.location.pathname.replace(/\/+$/, '') === '/partnership') {
    return <PartnershipPage />;
  }

  if (window.location.pathname.replace(/\/+$/, '') === '/products') {
    return (
      <>
        <ProductsPage />
        <GardenAssistantWidget />
      </>
    );
  }

  return (
    <div className="site-app min-h-screen flex flex-col antialiased">

      <MinimalNavbar
        customLogoUrl={brandMedia.logoUrl}
        onNavigateToSection={scrollTo}
      />

      {/* Main Content Sections */}
      <main className="flex-1">

        <MinimalHero
          onExploreProjects={() => scrollTo('showcase')}
          onOpenStudio={() => scrollTo('studio')}
          onContact={() => scrollTo('inquire')}
          customPosterImage={
            brandMedia.heroImage === DEFAULT_HERO_IMAGE ? undefined : brandMedia.heroImage
          }
        />

        <CompanyIntro />
        <ServicesSection />
        <PhilosophySection />

        <InteractiveShowcase
          onSelectForStudio={handleSelectPhotoForStudio}
          onInquireAboutDesign={handleInquireAboutDesign}
          selectedPhotoForModal={selectedPhotoForModal}
          onClosePhotoModal={() => setSelectedPhotoForModal(null)}
          onOpenPhotoModal={(photo) => setSelectedPhotoForModal(photo)}
        />

        <PortfolioGallery
          projects={brandMedia.customProjects}
          onOpenAssetModal={() => setIsAssetModalOpen(true)}
          onSelectProjectForInquiry={handleInquireAboutDesign}
        />

        <PhotoGallery />

        <ClientsSection />
        <InteractiveBeforeAfter />
        <TestimonialsSection />

        <LandscapeStudio
          onRequestQuote={handleRequestQuote}
          inspirationPhoto={studioReferencePhoto}
          onClearInspiration={() => setStudioReferencePhoto(null)}
        />

        <MinimalContact initialNotes={contactInitialNotes} />

      </main>

      {/* Minimal Footer */}
      <MinimalFooter customLogoUrl={brandMedia.logoUrl} />

      <AssetManagerModal
        isOpen={isAssetModalOpen}
        onClose={() => setIsAssetModalOpen(false)}
        brandMedia={brandMedia}
        onUpdateMedia={setBrandMedia}
      />
      <GardenAssistantWidget />
    </div>
  );
}
