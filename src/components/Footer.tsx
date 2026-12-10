import Link from 'next/link';
import { CONCIERGE_CONTACT, SOCIAL_LINKS } from '@/data/hotelData';
import { BrandMonogram } from './BrandMonogram';

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]['id'] }) {
  if (id === 'instagram') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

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

          <div className="social-links" aria-label="Social Media">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-pill"
              >
                <SocialIcon id={social.id} />
                <span>{social.name}</span>
              </a>
            ))}
          </div>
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

      <div className="container footer-map-wrap">
        <div className="footer-map-header">
          <h4>FIND US IN SENCHI, AKOSOMBO</h4>
          <a
            href="https://maps.google.com/?q=Villa+Rio+Boutique+Hotel+Senchi+Ferry+Road+Akosombo+Ghana"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps &rarr;
          </a>
        </div>
        <div className="footer-map">
          <iframe
            title="Villa Rio Boutique Hotel Location Map"
            src="https://maps.google.com/maps?q=Villa%20Rio%20Boutique%20Hotel%20Senchi%20Ferry%20Road%20Akosombo%20Ghana&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; 2026 Villa Rio Boutique Hotel. All rights reserved.</span>
        <span>Privacy • Comfort • Security</span>
      </div>
    </footer>
  );
}
