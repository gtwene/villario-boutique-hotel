'use client';

import { MotionConfig } from 'framer-motion';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { BookingModal } from './BookingModal';
import { Footer } from './Footer';
import { Lightbox } from './Lightbox';
import { Navbar } from './Navbar';
import { PageLoader } from './PageLoader';
import { ScrollProgress } from './ScrollProgress';

type ModalMode = 'booking' | 'contact';

interface SiteContextValue {
  openModal: (mode: ModalMode, suite?: string) => void;
  openLightbox: (src: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteShell>');
  return ctx;
}

interface ModalState {
  open: boolean;
  mode: ModalMode;
  suite?: string;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState>({
    open: false,
    mode: 'booking',
  });
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const openModal = useCallback((mode: ModalMode, suite?: string) => {
    setModal({ open: true, mode, suite });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => ({ ...prev, open: false }));
  }, []);

  const openLightbox = useCallback((src: string) => setLightboxSrc(src), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        setLightboxSrc(null);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeModal]);

  const value = useMemo(
    () => ({ openModal, openLightbox }),
    [openModal, openLightbox]
  );

  return (
    <SiteContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        <PageLoader />
        <ScrollProgress />
        <Navbar onOpenModal={openModal} />
        <main>{children}</main>
        <Footer />
        <BookingModal
          open={modal.open}
          mode={modal.mode}
          suiteName={modal.suite}
          onClose={closeModal}
        />
        <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
      </MotionConfig>
    </SiteContext.Provider>
  );
}
