import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import { navigation, siteConfig, stores } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-maroon-dark text-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/images/anugraha-logo.png"
              alt="Anugraha Textiles logo"
              width={200}
              height={64}
              className="h-14 sm:h-16 w-auto object-contain brightness-0 invert mb-6"
            />
            <p className="text-cream/80 text-sm leading-relaxed mb-4">
              {siteConfig.tagline}
            </p>
            <p className="text-gold text-sm italic">
              Tradition meets contemporary fashion.
              <br />
              Quality meets affordability.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-lg mb-6 text-gold">Navigation</h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-cream/70 hover:text-cream text-sm transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Locations */}
          <div>
            <h3 className="font-display text-lg mb-6 text-gold">
              Store Locations
            </h3>
            <ul className="space-y-4">
              {stores.map((store) => (
                <li key={store.id} className="text-sm">
                  <p className="text-cream font-medium mb-1">{store.name}</p>
                  <a
                    href={`tel:${store.phoneTel}`}
                    className="text-cream/70 hover:text-gold flex items-center gap-2 transition-colors"
                  >
                    <Phone size={14} />
                    {store.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-display text-lg mb-6 text-gold">Follow Us</h3>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-cream/70 hover:text-gold transition-colors duration-300 group"
            >
              <InstagramIcon size={20} className="group-hover:scale-110 transition-transform" />
              <span className="text-sm">{siteConfig.instagram.handle}</span>
            </a>
            <div className="mt-6">
              <Link
                href="/stores"
                className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors"
              >
                <MapPin size={16} />
                Find Our Stores
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 text-center">
          <p className="text-cream/50 text-sm">
            © 2026 {siteConfig.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
