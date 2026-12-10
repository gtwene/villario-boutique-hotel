'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '@/data/hotelData';
import { BrandMonogram } from './BrandMonogram';
import { LUXURY_EASE } from './MotionPrimitives';

interface NavbarProps {
  onOpenModal: (mode: 'booking' | 'contact', suiteName?: string) => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('home');
      const threshold = hero ? hero.offsetHeight - 80 : 40;
      setScrolled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const solid = scrolled || !isHome;

  return (
    <motion.nav
      className={`site-nav${solid ? ' is-scrolled' : ''}`}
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

          <Link
            href="/"
            className="nav-brand"
            aria-label="Villa Rio Boutique Hotel Home"
          >
            <BrandMonogram />
          </Link>
        </div>

        <div className="nav-links" role="menubar">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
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
              </Link>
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
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28 }}
            >
              <Link href="/" className="drawer-link">
                HOME
              </Link>
            </motion.div>
            {NAV_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (idx + 1) * 0.05, duration: 0.28 }}
              >
                <Link href={item.href} className="drawer-link">
                  {item.label}
                </Link>
              </motion.div>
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
