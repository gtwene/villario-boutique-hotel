'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CONCIERGE_CONTACT, SOCIAL_LINKS, SUITES } from '@/data/hotelData';
import { LUXURY_EASE } from './MotionPrimitives';

interface BookingModalProps {
  open: boolean;
  mode: 'booking' | 'contact';
  suiteName?: string;
  onClose: () => void;
}

export function BookingModal({
  open,
  mode,
  suiteName,
  onClose,
}: BookingModalProps) {
  const [selectedSuite, setSelectedSuite] = useState(
    suiteName || SUITES[0].name
  );

  useEffect(() => {
    if (open) {
      setSelectedSuite(suiteName || SUITES[0].name);
    }
  }, [open, mode, suiteName]);

  const isContact = mode === 'contact';
  const activeSuite = SUITES.find((s) => s.name === selectedSuite) ?? SUITES[0];

  const whatsappMessage = isContact
    ? 'Hello Villa Rio Boutique Hotel, I would like to get in touch with the concierge.'
    : `Hello Villa Rio Boutique Hotel, I would like to reserve the ${activeSuite.name} (${activeSuite.rate}).`;

  const whatsappHref = `https://wa.me/${CONCIERGE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const emailSubject = isContact
    ? 'Concierge Inquiry — Villa Rio Boutique Hotel'
    : `Suite Reservation Request — ${activeSuite.name}`;

  const emailBody = isContact
    ? 'Hello Villa Rio Concierge,\n\nI would like to inquire about...'
    : `Hello Villa Rio Concierge,\n\nI would like to reserve the ${activeSuite.name}.\nPreferred dates:\nNumber of guests:\n`;

  const mailtoHref = `mailto:${CONCIERGE_CONTACT.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop open"
          aria-hidden={false}
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.36, ease: LUXURY_EASE }}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={onClose}
            >
              &times;
            </button>

            <span className="section-eyebrow">
              {isContact ? 'CONCIERGE DESK' : 'DIRECT RESERVATION'}
            </span>
            <h3 className="modal-title">
              {isContact ? 'CONTACT VILLA RIO' : 'RESERVE YOUR STAY'}
            </h3>
            <p className="modal-intro">
              {isContact
                ? 'Reach our team directly for event enquiries, dining, airport transfers, or any question about your stay.'
                : 'Reservations are handled personally. Choose a room below and reach us via WhatsApp, phone, or email. Payment is made as you book (cash, MoMo or bank transfer).'}
            </p>

            {!isContact && (
              <div className="modal-suite-picker">
                <label htmlFor="modalSuiteSelect">SELECTED SUITE</label>
                <select
                  id="modalSuiteSelect"
                  value={selectedSuite}
                  onChange={(e) => setSelectedSuite(e.target.value)}
                >
                  {SUITES.map((suite) => (
                    <option key={suite.name} value={suite.name}>
                      {suite.name} ({suite.rate})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>CHAT ON WHATSAPP</span>
            </motion.a>

            <div className="contact-details-card">
              <div className="contact-detail-row">
                <span className="contact-detail-label">TELEPHONE</span>
                <a
                  href={CONCIERGE_CONTACT.phoneHref}
                  className="contact-detail-value"
                >
                  {CONCIERGE_CONTACT.phoneDisplay}
                </a>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-label">EMAIL</span>
                <a href={mailtoHref} className="contact-detail-value">
                  {CONCIERGE_CONTACT.email}
                </a>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-label">ADDRESS</span>
                <span className="contact-detail-value">
                  {CONCIERGE_CONTACT.address}
                </span>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-label">CONTACT HOURS</span>
                <span className="contact-detail-value">
                  {CONCIERGE_CONTACT.hours}
                </span>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-label">SOCIAL</span>
                <span className="modal-social-links">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-social-link"
                    >
                      {social.name}
                    </a>
                  ))}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
