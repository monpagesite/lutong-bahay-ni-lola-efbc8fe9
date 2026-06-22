import { useEffect, useRef } from 'react';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function LocationSection() {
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

  const whatsappLink = `https://wa.me/${siteContent.contact.whatsapp}?text=${encodeURIComponent(siteContent.contact.whatsappMessage)}`;

  return (
    <section id="location" className="py-16 md:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div ref={sectionRef} className="reveal text-center mb-12 space-y-3">
          <p className="text-sm uppercase tracking-widest text-secondary font-medium">
            {siteContent.location.overline}
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {siteContent.location.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.location.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left - Contact Info */}
          <div className="space-y-6">
            {/* Address Card */}
            <div className="bg-background rounded-2xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <MapPin size={24} className="text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-primary mb-2">
                    Address
                  </h3>
                  <p className="text-text leading-relaxed">
                    {siteContent.contact.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-background rounded-2xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Clock size={24} className="text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-primary mb-2">
                    Hours
                  </h3>
                  <p className="text-text leading-relaxed">
                    {siteContent.contact.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-background rounded-2xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Phone size={24} className="text-secondary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-primary mb-3">
                    Contact Us
                  </h3>
                  <div className="space-y-2">
                    <a
                      href={`tel:${siteContent.contact.phone}`}
                      className="flex items-center gap-2 text-text hover:text-secondary transition-colors"
                    >
                      <Phone size={16} />
                      {siteContent.contact.phone}
                    </a>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-text hover:text-secondary transition-colors"
                    >
                      <MessageCircle size={16} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Note */}
            <div className="bg-accent/10 rounded-2xl p-6 border border-accent/20">
              <p className="text-sm text-accent font-medium text-center">
                {siteContent.location.deliveryNote}
              </p>
            </div>
          </div>

          {/* Right - Map */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src={siteContent.contact.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location Map"
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
