import './GoogleReviewsAI.css';

// 1. Define TypeScript Interfaces
export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
}

export interface GoogleReviewsAIProps {
  reviews?: Review[];
  rating?: string;
  totalReviews?: number;
  businessUrl?: string;
}

// 2. eStop Driving School Real Review Data
const ESTOP_REVIEWS: Review[] = [
  {
    id: 1,
    author: 'Coco',
    rating: 5,
    text: 'He is kind and patient instructor that my girls is now confident drivers.',
  },
  {
    id: 2,
    author: 'Keith Parker',
    rating: 5,
    text: 'She enjoyed the trainings and has recommended to her friends.',
  },
  {
    id: 3,
    author: 'tsedal netserab',
    rating: 5,
    text: 'Tony is the best instructor ever, he build my confidence in the first day.',
  },
];

// Replace this with
// your exact "Ask for reviews" short link from your Google Business Profile
const DEFAULT_REVIEW_URL = 'https://g.page/r/CbeCdHhgkAWvEAE/review';

export default function GoogleReviewsAI({
                                          reviews = ESTOP_REVIEWS,
                                          rating = '5.0',
                                          totalReviews = 13, // Update this as your review count grows
                                          businessUrl = DEFAULT_REVIEW_URL,
                                        }: GoogleReviewsAIProps) {
  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <div className="reviews-header">
        <div>
          <span className="reviews-eyebrow">STUDENT TESTIMONIALS</span>
          <h2 id="reviews-heading" className="reviews-heading">
            TRUSTED BY
            MARIN &
            SONOMA
            COUNTY, SAN
            FRANCISCO &
            BAY AREA
            DRIVERS
          </h2>
          <div className="reviews-rating-row">
            <span
              role="img"
              className="reviews-stars reviews-summary-stars"
              aria-label={`${rating} out of 5 stars`}>
              ★★★★★
            </span>
            <strong className="reviews-score">{rating}</strong>
            <span className="reviews-count">
                        Based on {totalReviews} Google reviews
            </span>
          </div>
        </div>
        <a
          href={businessUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="reviews-cta"
          aria-label="Leave a review for eStop Driving School on Google"
        >
          Leave a Review
        </a>
      </div>

      {/* AI Summary Highlight Box */}
      <div className="reviews-ai-box">
        <div className="reviews-ai-header">
          <svg width="18"
               height="18"
               viewBox="0 0 24 24"
               fill="none"
               stroke="url(#ai-gradient)"
               strokeWidth="2"
               strokeLinecap="round"
               strokeLinejoin="round"
               aria-hidden="true">
            <defs>
              <linearGradient
                id="ai-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%">
                <stop
                  offset="0%"
                  stopColor="#3b82f6"/>
                <stop
                  offset="100%"
                  stopColor="#8b5cf6"/>
              </linearGradient>
            </defs>
            <path
              d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/>
          </svg>
          <span className="reviews-ai-title">Google AI Review Insights</span>
        </div>
        <p className="reviews-ai-text">
          Students and
          parents
          consistently
          highlight <strong>Tony's
          patience</strong> and
          calm demeanor
          during lessons.
          Reviewers
          frequently
          mention his
          ability to
          quickly <strong>build
          confidence</strong> in
          nervous
          beginners,
          ensuring teens
          become safe,
          road-ready
          drivers from
          their very
          first day
          behind the
          wheel.
        </p>
      </div>

      {/* Individual Review Cards */}
      <div className="reviews-grid">
        {reviews.map((review) => (
          <article key={review.id} className="reviews-card">
            <div className="reviews-card-top">
              <span
                role="img"
                className="reviews-stars"
                aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}
              </span>
              <span className="reviews-google-badge">Google</span>
            </div>
            <p className="reviews-quote">"{review.text}"</p>
            <footer className="reviews-author">— {review.author}</footer>
          </article>
        ))}
      </div>
    </section>
  );
}

