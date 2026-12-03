interface AboutSectionProps {
  onContactClick: () => void;
  onOpenLightbox: (src: string) => void;
}

export function AboutSection({
  onContactClick,
  onOpenLightbox,
}: AboutSectionProps) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-header">
          <span className="pill-badge">ABOUT US</span>

          <h2 className="about-statement">
            Where Every{' '}
            <span className="inline-photo">
              <img
                src="/assets/thumb-1.jpg"
                alt="Courtyard pool reflection"
              />
            </span>{' '}
            Moment
            <br />
            <span className="inline-photo">
              <img
                src="/assets/thumb-3.jpg"
                alt="Arched poolside sanctuary"
              />
            </span>{' '}
            Embodies Elegance
          </h2>

          <button
            type="button"
            className="btn-dark"
            onClick={onContactClick}
          >
            Contact Us
          </button>
        </div>

        <div className="about-triptych">
          <figure
            className="triptych-card triptych-side"
            onClick={() => onOpenLightbox('/assets/luxury-suite.jpg')}
          >
            <img
              src="/assets/luxury-suite.jpg"
              alt="Hand-crafted suite interior"
              loading="lazy"
            />
          </figure>

          <figure
            className="triptych-card triptych-center"
            onClick={() => onOpenLightbox('/assets/hero-courtyard.jpg')}
          >
            <img
              src="/assets/hero-courtyard.jpg"
              alt="Central palm courtyard"
              loading="lazy"
            />
          </figure>

          <figure
            className="triptych-card triptych-side"
            onClick={() => onOpenLightbox('/assets/dining-terrace.jpg')}
          >
            <img
              src="/assets/dining-terrace.jpg"
              alt="Evening rooftop dining terrace"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
