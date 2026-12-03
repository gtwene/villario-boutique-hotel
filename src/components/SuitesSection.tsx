import { SUITES } from '@/data/hotelData';

interface SuitesSectionProps {
  onReserveSuite: (suiteName: string) => void;
}

export function SuitesSection({ onReserveSuite }: SuitesSectionProps) {
  return (
    <section id="suites" className="section suites-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 / ACCOMMODATIONS</span>
          <h2 className="section-title">CURATED SUITES &amp; SANCTUARIES</h2>
          <p className="section-desc">
            Designed with hand-troweled lime plaster, travertine stone, and private arched
            loggias, each suite at Villario Boutique Hotel is a quiet retreat bathed in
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
                  className="btn-outline"
                  onClick={() => onReserveSuite(suite.name)}
                >
                  RESERVE SUITE
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
