import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useCallback, useEffect, useState } from "react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { googleReviews } from "@/data/trustContent";

export function TestimonialsCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi || isPaused) {
      return undefined;
    }

    const intervalId = window.setInterval(() => emblaApi.scrollNext(), 4500);

    return () => window.clearInterval(intervalId);
  }, [emblaApi, isPaused]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      scrollPrev();
    }

    if (event.key === "ArrowRight") {
      scrollNext();
    }
  };

  return (
    <section className="trust-page-section testimonial-carousel-section" aria-labelledby="testimonial-carousel-title">
      <div className="trust-page-container">
        <SectionHeader
          eyebrow="Testimonials"
          title="A carousel of"
          highlight="confidence."
          description="The testimonials are repeated from the profile-backed Google Reviews and presented with carousel controls, keyboard support, touch support, and pause on hover."
          titleId="testimonial-carousel-title"
        />
        <Reveal>
          <div
            className="testimonial-carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-label="Testimonials carousel"
          >
            <div className="testimonial-viewport" ref={emblaRef}>
              <div className="testimonial-track">
                {googleReviews.map((review) => (
                  <article className="testimonial-slide" key={review.id}>
                    <Quote aria-hidden className="testimonial-quote-icon" />
                    <div className="review-stars" aria-label={`${review.rating} out of 5 rating`}>
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star aria-hidden className="size-4" fill="currentColor" key={starIndex} />
                      ))}
                    </div>
                    <blockquote>{review.quote}</blockquote>
                    <footer>
                      <span>{review.name}</span>
                      <small>{review.company ?? review.role ?? review.businessType}</small>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
            <div className="testimonial-controls">
              <Button aria-label="Previous testimonial" onClick={scrollPrev} size="icon" type="button" variant="secondary">
                <ArrowLeft aria-hidden className="size-5" />
              </Button>
              <Button aria-label="Next testimonial" onClick={scrollNext} size="icon" type="button" variant="secondary">
                <ArrowRight aria-hidden className="size-5" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
