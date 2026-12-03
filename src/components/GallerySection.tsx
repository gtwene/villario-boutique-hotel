import { GALLERY_ITEMS } from '@/data/hotelData';

interface GallerySectionProps {
  onOpenLightbox: (src: string) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section id="events" className="section gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="pill-badge">03 / EVENTS &amp; MOMENTS</span>
          <h2 className="section-title">Moments at Villa Rio</h2>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => {
            const variantClass =
              item.variant === 'tall'
                ? ' gallery-tall'
                : item.variant === 'wide'
                  ? ' gallery-wide'
                  : '';

            return (
              <figure
                key={item.caption}
                className={`gallery-item${variantClass}`}
                onClick={() => onOpenLightbox(item.src)}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
