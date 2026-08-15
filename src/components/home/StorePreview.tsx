import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StoreCard from "@/components/ui/StoreCard";
import Button from "@/components/ui/Button";
import { stores } from "@/lib/data";

export default function StorePreview() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Stores"
          title="Visit Anugraha Textiles"
          subtitle="Experience our collections in person at one of our Bengaluru stores."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {stores.map((store, index) => (
            <StoreCard key={store.id} store={store} index={index} variant="compact" />
          ))}
        </div>

        <div className="text-center">
          <Button href="/stores" variant="outline" size="lg">
            View All Stores
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
