import { Star } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { HoverCard } from "@/components/ui/HoverCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { googleReviews } from "@/data/trustContent";

export function GoogleReviewsShowcase() {
  return (
    <section className="trust-page-section google-reviews-section" aria-labelledby="google-reviews-title">
      <div className="trust-page-container">
        <SectionHeader
          eyebrow="Google Reviews"
          title="Client words carry"
          highlight="the proof."
          description="These reviews come from the company profile. Dates are labeled transparently because the source profile does not include review dates."
          titleId="google-reviews-title"
        />
        <div className="google-review-grid">
          {googleReviews.map((review, index) => (
            <Reveal delay={index * 0.04} direction="scale" key={review.id}>
              <HoverCard className="google-review-card">
                <div className="google-review-top">
                  <div className="google-avatar" aria-hidden>
                    {review.name.slice(0, 1)}
                  </div>
                  <div>
                    <h3>{review.name}</h3>
                    <p>{review.role ?? review.businessType}</p>
                  </div>
                  <span className="google-mark">G</span>
                </div>
                <div className="review-stars" aria-label={`${review.rating} out of 5 rating`}>
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star aria-hidden className="size-4" fill="currentColor" key={starIndex} />
                  ))}
                </div>
                <blockquote>{review.quote}</blockquote>
                <div className="review-meta">
                  <span>{review.businessType}</span>
                  <span>{review.reviewDate}</span>
                </div>
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
