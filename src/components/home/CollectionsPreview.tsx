import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CollectionCard from "@/components/ui/CollectionCard";
import Button from "@/components/ui/Button";
import { collections } from "@/lib/data";

export default function CollectionsPreview() {
  const previewCollections = collections.slice(0, 4);

  return (
    <section className="py-14 sm:py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Collections"
          title="Discover Our Collections"
          subtitle="Quality garments selected with experience, refreshed with today's fashion."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {previewCollections.map((collection, index) => (
            <CollectionCard
              key={collection.slug}
              title={collection.title}
              description={collection.description}
              image={collection.image}
              index={index}
              imagePosition={
                "imagePosition" in collection
                  ? collection.imagePosition
                  : undefined
              }
            />
          ))}
        </div>

        <div className="text-center">
          <Button href="/collections" variant="primary" size="lg">
            Explore Our Collections
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
