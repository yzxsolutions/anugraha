import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import StoreCard from "@/components/ui/StoreCard";
import FadeIn from "@/components/ui/FadeIn";
import { stores } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Our Stores",
  description:
    "Find Anugraha Textiles stores in Bengaluru — Adugodi and Nagarbhavi locations. Visit us for quality textiles, garments and fashion.",
  path: "/stores",
  keywords: [
    "Anugraha Textiles Adugodi",
    "Anugraha Textiles Nagarbhavi",
    "textile store near me Bangalore",
  ],
});

export default function StoresPage() {
  return (
    <>
      <PageHero
        title="Find Anugraha Near You"
        subtitle="Visit one of our Bengaluru stores and experience Anugraha in person."
        image="/images/stores/store-interior.jpg"
        imageAlt="Anugraha Textiles store in Bengaluru"
      />

      <section className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {stores.map((store, index) => (
              <StoreCard key={store.id} store={store} index={index} />
            ))}
          </div>

          {/* Map Section */}
          <FadeIn>
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl md:text-4xl text-maroon-dark mb-4">
                Store Locations Map
              </h2>
              <p className="text-warm-gray max-w-xl mx-auto">
                All our Bengaluru stores are marked below. Click on any location
                to get directions.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {stores.map((store, index) => (
              <FadeIn key={`map-${store.id}`} delay={index * 0.1}>
                <div className="bg-white border border-warm-border rounded-sm overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-warm-border">
                    <h3 className="font-display text-lg text-maroon-dark">
                      {store.name}
                    </h3>
                  </div>
                  <div className="relative aspect-video">
                    <iframe
                      title={`Map of ${store.name}`}
                      src={`https://maps.google.com/maps?q=${store.embedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      className="absolute inset-0 w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-4">
                    <a
                      href={store.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-maroon hover:text-maroon-dark font-medium transition-colors"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
