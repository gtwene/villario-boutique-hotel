import { CONCIERGE_CONTACT } from '@/data/hotelData';
import { BrandMonogram } from './BrandMonogram';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand-monogram footer-monogram">
            <BrandMonogram />
          </div>
          <h3>VILLARIO BOUTIQUE HOTEL</h3>
          <p>
            An intimate sanctuary of sunlit limestone arches, private suites, and curated
            hospitality.
          </p>
        </div>

        <div className="footer-col">
          <h4>EXPLORE</h4>
          <a href="#home">Home</a>
          <a href="#suites">Suites &amp; Villas</a>
          <a href="#dining">Dining Terrace</a>
          <a href="#gallery">Gallery</a>
          <a href="#reviews">Guest Reviews</a>
        </div>

        <div className="footer-col">
          <h4>CONCIERGE</h4>
          <p>{CONCIERGE_CONTACT.address}</p>
          <a href={CONCIERGE_CONTACT.phoneHref}>{CONCIERGE_CONTACT.phoneDisplay}</a>
          <a href={`mailto:${CONCIERGE_CONTACT.email}`}>{CONCIERGE_CONTACT.email}</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; 2026 Villario Boutique Hotel. All rights reserved.</span>
        <span>Crafted for serene stays</span>
      </div>
    </footer>
  );
}
