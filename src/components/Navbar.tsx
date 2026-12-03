'use client';

import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '@/data/hotelData';
import { BrandMonogram } from './BrandMonogram';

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
    <nav
      className={`site-nav${scrolled ? ' is-scrolled' : ''}`}
      aria-label="Primary Navigation"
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
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-link${activeSection === item.id ? ' active' : ''}`}
              role="menuitem"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-book-btn"
            onClick={() => onOpenModal('booking')}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Mobile / Quick Drawer */}
      <div
        className={`mobile-drawer${mobileMenuOpen ? ' open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="drawer-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            {item.label}
          </a>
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
      </div>
    </nav>
  );
}
