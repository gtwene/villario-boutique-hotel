import { DINING_HIGHLIGHTS } from '@/data/hotelData';

interface DiningSectionProps {
  onReserveTable: () => void;
}

export function DiningSection({ onReserveTable }: DiningSectionProps) {
  return (
    <section id="dining" className="section dining-section">
      <div className="container dining-grid">
        <div className="dining-media">
          <div className="dining-image-frame">
            <img
              src="/assets/dining-terrace.jpg"
              alt="Candlelit rooftop dining terrace at Villa Rio Boutique Hotel"
              loading="lazy"
            />
          </div>
        </div>

        <div className="dining-content">
          <span className="pill-badge">02 / CULINARY EXPERIENCE</span>
          <h2 className="section-title">Candlelit Rooftop Dining</h2>
          <p className="section-desc">
            As dusk settles over the arches, our rooftop terrace comes alive with pierced
            brass lanterns and seasonal coastal-Mediterranean cuisine crafted from local
            organic harvests.
          </p>

          <ul className="dining-highlights">
            {DINING_HIGHLIGHTS.map((highlight) => (
              <li key={highlight.title}>
                <span className="highlight-title">{highlight.title}</span>
                <span className="highlight-detail">{highlight.detail}</span>
              </li>
            ))}
          </ul>

          <button type="button" className="btn-dark" onClick={onReserveTable}>
            Reserve a Table
          </button>
        </div>
      </div>
    </section>
  );
}
