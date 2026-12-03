'use client';

import { useEffect, useState } from 'react';
import { HERO_SLIDES, HERO_THUMBS, NAV_ITEMS } from '@/data/hotelData';
import { BrandMonogram } from './BrandMonogram';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'contact', suiteName?: string) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      let nextActive = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop) {
          nextActive = id;
        }
      }

      setActiveNav(nextActive);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <header id="home" className="hero">
      <div className="hero-ambient-glow" aria-hidden="true" />

      {/* Left Column */}
      <div className="hero-left">
        <nav className="top-nav" aria-label="Primary Navigation">
          <a
            href="#home"
            className="brand-monogram"
            aria-label="Villario Boutique Hotel Home"
          >
            <BrandMonogram />
          </a>

          <div className="nav-pills" role="menubar">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-pill${activeNav === item.id ? ' active' : ''}`}
                role="menuitem"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </nav>

        {/* Mobile Drawer */}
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
            className="btn-bronze drawer-cta"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenModal('booking');
            }}
          >
            BOOK YOUR STAY
          </button>
        </div>

        <div className="hero-centerpiece">
          <div className="hero-thumbs" aria-label="Preview Highlights">
            {HERO_THUMBS.map((thumb) => (
              <button
                key={thumb.slideIndex}
                type="button"
                className={`thumb-card${currentSlide === thumb.slideIndex ? ' active' : ''}`}
                aria-label={thumb.ariaLabel}
                onClick={() => goToSlide(thumb.slideIndex)}
              >
                <img src={thumb.src} alt={thumb.alt} />
              </button>
            ))}
          </div>

          <h1 className="hero-title">
            VILLARIO
            <br />
            <span>BOUTIQUE HOTEL</span>
          </h1>

          <p className="hero-subtitle">Your Sanctuary of Timeless Serenity</p>

          <button
            type="button"
            className="btn-bronze hero-cta"
            onClick={() => onOpenModal('booking')}
          >
            BOOK YOUR STAY
          </button>
        </div>

        <a href="#suites" className="scroll-down">
          <span>SCROLL DOWN</span>
        </a>
      </div>

      {/* Right Column (Hero Showcase Card) */}
      <div className="hero-right">
        <div className="hero-card">
          <div className="hero-slides">
            {HERO_SLIDES.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                className={`hero-slide${currentSlide === index ? ' active' : ''}`}
              />
            ))}
          </div>

          <div className="hero-card-vignette" aria-hidden="true" />

          <button
            type="button"
            className="contact-pill"
            onClick={() => onOpenModal('contact')}
          >
            CONTACT US
          </button>

          <div className="hero-card-footer">
            <div className="slide-caption">
              <span className="slide-number">{activeSlide.number}</span>
              <p className="slide-label">
                {activeSlide.labelLine1}
                <br />
                {activeSlide.labelLine2}
              </p>
            </div>

            <div className="slide-controls">
              <button
                type="button"
                className="circle-arrow"
                aria-label="Previous image"
                onClick={() => goToSlide(currentSlide - 1)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
              <button
                type="button"
                className="circle-arrow"
                aria-label="Next image"
                onClick={() => goToSlide(currentSlide + 1)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
