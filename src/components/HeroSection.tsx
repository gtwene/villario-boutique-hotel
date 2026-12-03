'use client';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'contact', suiteName?: string) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <header id="home" className="editorial-hero">
      <video
        className="editorial-hero-bg"
        autoPlay
        loop
        muted
        playsInline
        poster="/assets/hero-courtyard.jpg"
        aria-hidden="true"
      >
        <source src="/assets/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="editorial-hero-overlay" aria-hidden="true" />

      <div className="editorial-hero-content">
        <div className="hero-bottom-left">
          <div className="hero-location">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Based in Ghana</span>
          </div>

          <div className="hero-headline-row">
            <h1 className="editorial-hero-title">
              Modern Comfort,
              <br />
              Timeless Style
            </h1>
            <a
              href="#about"
              className="hero-scroll-circle"
              aria-label="Scroll to About section"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
          </div>
        </div>

        <button
          type="button"
          className="hero-floating-card"
          onClick={() => onOpenModal('booking', 'Courtyard Sanctuary')}
          aria-label="Explore Courtyard Sanctuary Suite"
        >
          <div className="hero-floating-img-wrap">
            <img
              src="/assets/luxury-suite.jpg"
              alt="Sunlit sanctuary suite at Villa Rio"
            />
          </div>
          <span className="hero-floating-caption">
            &ldquo;Views Worth Remembering&rdquo;
          </span>
        </button>
      </div>
    </header>
  );
}
