import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  badge: string | null;
  delay: number;
}

function MenuCard({ name, description, price, image, badge, delay }: MenuCardProps) {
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
      className="reveal bg-surface rounded-3xl overflow-hidden border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
    >
      <div className="relative aspect-[4/3] bg-secondary/10 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <div className="absolute top-4 right-4 bg-accent text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-lg">
            {badge}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-heading text-2xl md:text-3xl font-semibold text-primary mb-2">
          {name}
        </h3>
        <p className="text-base text-text leading-relaxed mb-3 line-clamp-2">
          {description}
        </p>
        <p className="text-xl font-medium text-secondary">{price}</p>
      </div>
    </div>
  );
}

export function MenuSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const whatsappLink = `https://wa.me/${siteContent.contact.whatsapp}?text=${encodeURIComponent('Hi! I\'d like to order from the menu.')}`;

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
    <section id="menu" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div ref={sectionRef} className="reveal text-center mb-12 space-y-3">
          <p className="text-sm uppercase tracking-widest text-secondary font-medium">
            {siteContent.menu.overline}
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {siteContent.menu.heading}
          </h2>
          <p className="text-lg text-text-muted">
            {siteContent.menu.subtext}
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {siteContent.menu.items.map((item, index) => (
            <MenuCard
              key={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              badge={item.badge}
              delay={index * 100}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-white rounded-full px-8 py-3 text-lg font-medium hover:bg-accent-dark transition-all shadow-lg hover:shadow-xl"
          >
            {siteContent.menu.ctaText}
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
