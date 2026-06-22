import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function AboutSection() {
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
    <section id="about" className="py-16 md:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Image - 40% */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={siteContent.about.image}
                alt="Lola cooking in her kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Content - 60% */}
          <div ref={sectionRef} className="reveal lg:col-span-3 space-y-6 order-1 lg:order-2">
            {/* Section Header */}
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-secondary font-medium">
                {siteContent.about.overline}
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary leading-tight">
                {siteContent.about.heading}
              </h2>
            </div>

            {/* Paragraphs */}
            <div className="space-y-4">
              {siteContent.about.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base md:text-lg text-text leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {siteContent.about.features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-background/50 rounded-2xl p-5 border border-border"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center mt-0.5">
                      <Check size={14} className="text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-primary mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-text-muted leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
