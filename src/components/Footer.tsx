import { MessageCircle, Phone, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function Footer() {
  const whatsappLink = `https://wa.me/${siteContent.contact.whatsapp}?text=${encodeURIComponent(siteContent.contact.whatsappMessage)}`;

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-16">
        {/* CTA Section */}
        <div className="text-center mb-12 pb-12 border-b border-white/20">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Ready to taste Lola's cooking?
          </h2>
          <p className="text-lg text-white/80 mb-6">
            {siteContent.footer.tagline}
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-white rounded-full px-8 py-4 text-lg font-medium hover:bg-accent-dark transition-all shadow-lg hover:shadow-xl"
          >
            <MessageCircle size={22} />
            Order Now on WhatsApp →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              {siteContent.brandName}
            </h3>
            <p className="text-white/80 leading-relaxed">
              {siteContent.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#menu"
                  onClick={(e) => scrollToSection(e, '#menu')}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => scrollToSection(e, '#about')}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => scrollToSection(e, '#reviews')}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Reviews
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  onClick={(e) => scrollToSection(e, '#location')}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Location
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteContent.contact.phone}`}
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <Phone size={16} />
                  {siteContent.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/80">
                <MapPin size={16} className="flex-shrink-0 mt-1" />
                <span>{siteContent.contact.address}</span>
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <Clock size={16} />
                {siteContent.contact.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-white/20">
          <p className="text-white/60 text-sm">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
