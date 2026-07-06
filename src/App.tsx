import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WelcomeSection } from './components/WelcomeSection';
import { ExperiencesCarouselSection } from './components/ExperiencesCarouselSection';
import { GallerySection } from './components/GallerySection';
import { BungalowModal } from './components/BungalowModal';
import { AssociateModal } from './components/AssociateModal';
import { InquiryModal } from './components/InquiryModal';
import { InfoModal } from './components/InfoModal';
import { AllActivitiesModal } from './components/AllActivitiesModal';
import { FooterSimple } from './components/FooterSimple';
import { ModalType } from './types';

export default function App() {
  const [modalType, setModalType] = useState<ModalType>(null);
  const [modalPayload, setModalPayload] = useState<any>(null);

  const handleOpenModal = (type: ModalType, payload?: any) => {
    setModalType(type);
    setModalPayload(payload || null);
  };

  const handleCloseModal = () => {
    setModalType(null);
    setModalPayload(null);
  };

  return (
    <div className="min-h-screen bg-cream-50 text-forest-950 font-sans selection:bg-gold-400 selection:text-forest-950 antialiased">
      
      {/* Navigation Header */}
      <Navbar onOpenModal={handleOpenModal} />

      {/* Sección 1: Hero */}
      <HeroSection onOpenModal={handleOpenModal} />

      {/* Sección 2: Bienvenida */}
      <WelcomeSection onOpenModal={handleOpenModal} />

      {/* Sección 3: Experiencias & Actividades (Carrusel Coverflow 3D) */}
      <ExperiencesCarouselSection onOpenModal={handleOpenModal} />

      {/* Sección 4: Momentos que inspiran (Galería Bento Grid) */}
      <GallerySection onOpenModal={handleOpenModal} />

      {/* Footer */}
      <FooterSimple onOpenModal={handleOpenModal} />

      {/* Interactive Modals */}
      <BungalowModal
        isOpen={modalType === 'bungalow'}
        onClose={handleCloseModal}
      />

      <AssociateModal
        isOpen={modalType === 'associate'}
        onClose={handleCloseModal}
        onOpenPayments={() => handleOpenModal('payments')}
      />

      <InquiryModal
        isOpen={modalType === 'inquiry'}
        onClose={handleCloseModal}
      />

      <InfoModal
        isOpen={modalType === 'payments' || modalType === 'info'}
        type={modalType}
        payload={modalPayload}
        onClose={handleCloseModal}
      />

      <AllActivitiesModal
        isOpen={modalType === 'all-activities'}
        payload={modalPayload}
        onClose={handleCloseModal}
        onOpenInquiry={() => handleOpenModal('inquiry')}
      />

    </div>
  );
}
