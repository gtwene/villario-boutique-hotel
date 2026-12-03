import { REVIEWS } from '@/data/hotelData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="section reviews-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / GUEST REFLECTIONS</span>
          <h2 className="section-title">WORDS FROM OUR GUESTS</h2>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review) => (
            <blockquote key={review.author} className="review-card">
              <div className="review-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="review-quote">{review.quote}</p>
              <footer className="review-author">
                <strong>{review.author}</strong>
                <span>{review.stayInfo}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
