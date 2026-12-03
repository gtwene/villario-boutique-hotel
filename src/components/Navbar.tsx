'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '@/data/hotelData';
import { BrandMonogram } from './BrandMonogram';
import { LUXURY_EASE } from './MotionPrimitives';

interface NavbarProps {
  onOpenModal: (mode: 'booking' | 'contact', suiteName?: string) => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('home');
      const heroHeight = heroEl ? heroEl.offsetHeight - 80 : 520;
      setScrolled(window.scrollY > heroHeight);

      const scrollPos = window.scrollY + 200;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && scrollPos >= el.offsetTop) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`site-nav${scrolled ? ' is-scrolled' : ''}`}
      aria-label="Primary Navigation"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: LUXURY_EASE }}
    >
      <div className="nav-inner">
        <div className="nav-left-group">
          <button
            type="button"
            className="nav-menu-cell"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <a
            href="#home"
            className="nav-brand"
            aria-label="Villa Rio Boutique Hotel Home"
          >
            <BrandMonogram />
          </a>
        </div>

        <div className="nav-links" role="menubar">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link${isActive ? ' active' : ''}`}
                role="menuitem"
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <motion.button
            type="button"
            className="nav-book-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenModal('booking')}
          >
            Book Now
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile / Quick Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-drawer open"
            aria-hidden={false}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: LUXURY_EASE }}
          >
            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                key={item.id}
                href={item.href}
                className="drawer-link"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.28 }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </motion.a>
            ))}
            <button
              type="button"
              className="drawer-book-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('booking');
              }}
            >
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
