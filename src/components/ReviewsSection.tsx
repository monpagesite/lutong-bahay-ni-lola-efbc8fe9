import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  rating: number;
  delay: number;
}

function TestimonialCard({ name, role, text, rating, delay }: TestimonialCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('reveal-visible');
            }, delay);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className="reveal bg-background rounded-3xl p-6 md:p-8 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Rating Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={18} className="fill-accent text-accent" />
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="text-base md:text-lg text-text leading-relaxed mb-6">
        "{text}"
      </p>

      {/* Author */}
      <div className="border-t border-border pt-4">
        <p className="font-heading font-semibold text-primary">{name}</p>
        <p className="text-sm text-text-muted mt-0.5">{role}</p>
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="reviews" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div ref={sectionRef} className="reveal text-center mb-12 space-y-3">
          <p className="text-sm uppercase tracking-widest text-secondary font-medium">
            {siteContent.reviews.overline}
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {siteContent.reviews.heading}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {siteContent.reviews.testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              role={testimonial.role}
              text={testimonial.text}
              rating={testimonial.rating}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
