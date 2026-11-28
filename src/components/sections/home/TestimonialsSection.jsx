import { lazy, Suspense } from "react";
import { GOOGLE_REVIEWS_URL, testimonials } from "@/data/testimonials";
import LazyMount from "@/components/common/LazyMount";

// cobe (WebGL globe) loads only with this section.
const TestimonialGlobe = lazy(() => import("@/components/ui/TestimonialGlobe"));

const hasSamples = testimonials.some((t) => t.sample);

/** Home page testimonials (in the former FAQ spot): guest reviews pinned on a spinning globe. */
export default function TestimonialsSection() {
  return (
    <div className="amg-testimonials">
      <LazyMount minHeight={560}>
      <Suspense fallback={<div className="amg-testimonials-fallback" />}>
        <TestimonialGlobe
          items={testimonials}
          eyebrow={hasSamples ? "Sample reviews · replace with real Google reviews" : "Google reviews"}
          heading="What our guests say"
          caption="Families, friends and teams on their day out, night stay and adventures by the Arkavathi river."
          autoplay
          interval={4000}
          action={
            <a className="amg-reviews-btn" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
              Read all reviews
              <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h9.5M8.5 4l4 4-4 4" />
              </svg>
            </a>
          }
        />
      </Suspense>
      </LazyMount>
    </div>
  );
}
