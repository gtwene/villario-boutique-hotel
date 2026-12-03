import { SUITES } from '@/data/hotelData';

interface SuitesSectionProps {
  onReserveSuite: (suiteName: string) => void;
}

export function SuitesSection({ onReserveSuite }: SuitesSectionProps) {
  return (
    <section id="rooms" className="section suites-section">
      <div className="container">
        <div className="section-header">
          <span className="pill-badge">01 / ROOMS &amp; SUITES</span>
          <h2 className="section-title">Curated Suites &amp; Sanctuaries</h2>
          <p className="section-desc">
            Designed with hand-troweled lime plaster, travertine stone, and private arched
            loggias, each suite at Villa Rio Boutique Hotel is a quiet retreat bathed in
            natural light.
          </p>
        </div>

        <div className="suites-grid">
          {SUITES.map((suite) => (
            <article key={suite.name} className="suite-card">
              <div className="suite-image-wrap">
                <img src={suite.image} alt={suite.imageAlt} loading="lazy" />
                <span className="suite-rate">{suite.rate}</span>
              </div>
              <div className="suite-body">
                <div className="suite-meta">{suite.meta}</div>
                <h3 className="suite-name">{suite.name}</h3>
                <p className="suite-text">{suite.description}</p>
                <button
                  type="button"
                  className="btn-dark btn-full"
                  onClick={() => onReserveSuite(suite.name)}
                >
                  Reserve Suite
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
