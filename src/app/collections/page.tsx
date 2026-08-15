import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CollectionCard from "@/components/ui/CollectionCard";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { collections } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Collections",
  description:
    "Explore Anugraha Textiles collections — Women's Wear, Men's Wear, Sarees, Traditional Wear, Fabrics and more. Quality garments refreshed monthly in Bengaluru.",
  path: "/collections",
  keywords: ["sarees Bangalore", "mens wear Bengaluru", "womens wear textiles"],
});

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        title="Discover Our Collections"
        subtitle="Quality garments selected with experience, refreshed with today's fashion."
        image="/images/collections/sarees-silk.jpg"
        imageAlt="Anugraha Textiles saree collection in Bengaluru"
      />

      <section className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {collections.map((collection, index) => (
              <CollectionCard
                key={collection.slug}
                title={collection.title}
                description={collection.description}
                image={collection.image}
                index={index}
                showButton={true}
                imagePosition={
                  "imagePosition" in collection
                    ? collection.imagePosition
                    : undefined
                }
              />
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div className="mt-16 p-8 md:p-10 bg-white border border-warm-border rounded-sm text-center">
              <p className="text-warm-gray text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
                Collections may vary by store and season. Visit your nearest
                Anugraha store for the latest selection.
              </p>
              <Button href="/stores" variant="primary" size="lg">
                <MapPin size={18} />
                Find Your Nearest Store
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
