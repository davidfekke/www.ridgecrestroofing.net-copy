import { useState, useEffect, useCallback } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { ReviewCard } from "@/sections/ReviewsSection/components/ReviewCard";

const reviews = [
  {
    review: "Chris with RidgeCrest Roofing was great. He helped us get our roof replaced through our insurance and was excellent at communicating with us through every step of the process.",
  },
  {
    review: "RidgeCrest Roofing did a great job. Cole made the process seamless, and to top it off they got the roof installed in a day.",
    author: "",
  },
  {
    review: "Great price. Great execution. Would recommend.",
    author: "",
  },
  {
    review: "We had filed a claim that was only quoted for a minor repair. Cole and Chris had the expertise to help us get our claim turned into a full roof replacement.",
    author: "",
  }
];

export const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (animating) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 250);
    },
    [animating],
  );

  const prev = () => goTo((current - 1 + reviews.length) % reviews.length);
  const next = () => goTo((current + 1) % reviews.length);

  const r = reviews[current];

  return (
    <section
      id="testimonials"
      className="box-border caret-transparent outline-[3px] w-[345px] mx-auto py-[72px] md:w-[1120px]"
    >
      <SectionHeader
        label="Client Reviews"
        title="Homeowners Across Jacksonville &amp; St. Marys Trust RidgeCrest"
      />

      <div className="relative mt-10 flex flex-col items-center">
        {/* Card */}
        <div
          className="w-full max-w-2xl transition-opacity duration-250"
          style={{ opacity: animating ? 0 : 1 }}
        >
          <ReviewCard review={r.review} author={r.author} />
        </div>

        {/* Arrow controls */}
        <div className="flex items-center gap-6 mt-6">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="w-10 h-10 rounded-full border border-stone-300 bg-white/80 flex items-center justify-center text-cyan-900 hover:bg-cyan-900 hover:text-white transition-colors shadow-sm"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-5 h-2.5 bg-cyan-900"
                    : "w-2.5 h-2.5 bg-stone-300 hover:bg-stone-400"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next review"
            className="w-10 h-10 rounded-full border border-stone-300 bg-white/80 flex items-center justify-center text-cyan-900 hover:bg-cyan-900 hover:text-white transition-colors shadow-sm"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Counter */}
        <p className="mt-3 text-sm text-stone-400">
          {current + 1} / {reviews.length}
        </p>
      </div>
    </section>
  );
};
