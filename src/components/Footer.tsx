import { CONCIERGE_CONTACT } from '@/data/hotelData';
import { BrandMonogram } from './BrandMonogram';

export function Footer() {
  const whatsappHref = `https://wa.me/${CONCIERGE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Villa Rio Boutique Hotel, I would like to inquire about a stay.'
  )}`;

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-monogram">
            <BrandMonogram />
          </div>
          <h3>Villa Rio Boutique Hotel</h3>
          <p className="footer-tagline">
            ... Run and tell them what you have seen.
          </p>
          <p>
            An intimate sanctuary of modern comfort, timeless architecture, and
            curated hospitality.
          </p>
        </div>

        <div className="footer-col">
          <h4>EXPLORE</h4>
          <a href="#rooms">Rooms &amp; Suites</a>
          <a href="#about">About Us</a>
          <a href="#dining">Dining Terrace</a>
          <a href="#events">Events &amp; Moments</a>
          <a href="#reviews">Guest Reviews</a>
        </div>

        <div className="footer-col">
          <h4>CONCIERGE</h4>
          <p>{CONCIERGE_CONTACT.address}</p>
          <a href={CONCIERGE_CONTACT.phoneHref}>{CONCIERGE_CONTACT.phoneDisplay}</a>
          <a href={`mailto:${CONCIERGE_CONTACT.email}`}>{CONCIERGE_CONTACT.email}</a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp Concierge
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; 2026 Villa Rio Boutique Hotel. All rights reserved.</span>
        <span>Modern Comfort, Timeless Style</span>
      </div>
    </footer>
  );
}
