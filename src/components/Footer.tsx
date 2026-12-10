import Link from 'next/link';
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
            A private, serene retreat in Senchi, Akosombo, built around privacy,
            comfort and security.
          </p>
        </div>

        <div className="footer-col">
          <h4>EXPLORE</h4>
          <Link href="/rooms">Rooms &amp; Suites</Link>
          <Link href="/about">About Us</Link>
          <Link href="/dining">Dining</Link>
          <Link href="/events">Events &amp; Occasions</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/guest-info">Guest Information</Link>
        </div>

        <div className="footer-col">
          <h4>CONTACT &amp; RESERVATIONS</h4>
          <p>{CONCIERGE_CONTACT.address}</p>
          <a href={CONCIERGE_CONTACT.phoneHref}>{CONCIERGE_CONTACT.phoneDisplay}</a>
          <a href={`mailto:${CONCIERGE_CONTACT.email}`}>{CONCIERGE_CONTACT.email}</a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp Us
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; 2026 Villa Rio Boutique Hotel. All rights reserved.</span>
        <span>Privacy • Comfort • Security</span>
      </div>
    </footer>
  );
}
