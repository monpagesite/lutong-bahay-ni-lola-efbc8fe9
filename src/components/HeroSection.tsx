import { MessageCircle, Phone, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function HeroSection() {
  const whatsappLink = `https://wa.me/${siteContent.contact.whatsapp}?text=${encodeURIComponent(siteContent.contact.whatsappMessage)}`;

  return (
    <section id="hero" className="relative bg-surface pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Content - 60% */}
          <div className="lg:col-span-3 space-y-6">
            {/* Badge */}
            <div className="inline-block">
              <span className="inline-block bg-secondary/20 text-secondary text-sm font-medium rounded-full px-4 py-1.5">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary leading-[1.1] tracking-tight">
                {siteContent.hero.headline}
              </h1>
              <p className="font-heading text-4xl md:text-6xl font-bold text-secondary mt-2 leading-[1.1] tracking-tight">
                {siteContent.hero.subheadline}
              </p>
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-text leading-relaxed max-w-[540px]">
              {siteContent.hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent text-white rounded-full px-8 py-4 text-lg font-medium hover:bg-accent-dark transition-all shadow-lg hover:shadow-xl"
              >
                <MessageCircle size={22} />
                {siteContent.hero.ctaPrimary} →
              </a>
              <a
                href={`tel:${siteContent.contact.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-primary text-primary rounded-full px-8 py-4 text-lg font-medium hover:bg-primary hover:text-white transition-all"
              >
                <Phone size={22} />
                {siteContent.hero.ctaSecondary}: {siteContent.contact.phone}
              </a>
            </div>

            {/* Hours Badge */}
            <div className="flex items-center gap-2 text-sm text-text-muted pt-2">
              <Clock size={18} />
              <span>{siteContent.contact.hours}</span>
            </div>
          </div>

          {/* Right Image - 40% */}
          <div className="lg:col-span-2">
            <div className="relative aspect-[4/5] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl transform lg:rotate-2">
              <img
                src={siteContent.hero.image}
                alt="Lola's delicious Filipino cooking"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
