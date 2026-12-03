'use client';

import { useEffect, useState } from 'react';
import { BookingModal } from './BookingModal';
import { DiningSection } from './DiningSection';
import { Footer } from './Footer';
import { GallerySection } from './GallerySection';
import { HeroSection } from './HeroSection';
import { Lightbox } from './Lightbox';
import { ReviewsSection } from './ReviewsSection';
import { SuitesSection } from './SuitesSection';

interface ModalState {
  open: boolean;
  mode: 'booking' | 'contact';
  suite?: string;
}

export function HotelLanding() {
  const [modalState, setModalState] = useState<ModalState>({
    open: false,
    mode: 'booking',
  });
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const openModal = (mode: 'booking' | 'contact', suite?: string) => {
    setModalState({ open: true, mode, suite });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        setLightboxSrc(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <HeroSection onOpenModal={openModal} />
      <main>
        <SuitesSection
          onReserveSuite={(suiteName) => openModal('booking', suiteName)}
        />
        <DiningSection onReserveTable={() => openModal('contact')} />
        <GallerySection onOpenLightbox={(src) => setLightboxSrc(src)} />
        <ReviewsSection />
      </main>
      <Footer />
      <BookingModal
        open={modalState.open}
        mode={modalState.mode}
        suiteName={modalState.suite}
        onClose={closeModal}
      />
      <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </>
  );
}
