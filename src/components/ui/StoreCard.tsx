import Image from "next/image";
import { MapPin, Phone, ExternalLink, Navigation } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";

interface Store {
  id: string;
  name: string;
  address: string;
  phone: string;
  phoneTel: string;
  mapsUrl: string;
}

interface StoreCardProps {
  store: Store;
  index?: number;
  variant?: "default" | "compact";
}

export default function StoreCard({
  store,
  index = 0,
  variant = "default",
}: StoreCardProps) {
  return (
    <FadeIn delay={index * 0.1}>
      <article className="group bg-white border border-warm-border rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 h-full flex flex-col">
        {variant === "default" && (
          <div className="relative h-48 overflow-hidden">
            <Image
              src="/images/stores/store-interior.jpg"
              alt={`${store.name} store`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/60 to-transparent" />
          </div>
        )}

        <div className={`p-6 md:p-8 flex flex-col flex-1 ${variant === "compact" ? "" : ""}`}>
          <h3 className="font-display text-xl md:text-2xl text-maroon-dark mb-3">
            {store.name}
          </h3>

          <div className="flex items-start gap-3 text-warm-gray text-sm mb-4 flex-1">
            <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
            <p className="leading-relaxed">{store.address}</p>
          </div>

          <a
            href={`tel:${store.phoneTel}`}
            className="inline-flex items-center gap-2 text-maroon font-medium text-sm mb-6 hover:text-maroon-dark transition-colors"
          >
            <Phone size={16} />
            {store.phone}
          </a>

          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 mt-auto">
            <Button
              href={store.mapsUrl}
              variant="primary"
              size="sm"
              external
              className="w-full sm:w-auto justify-center"
            >
              <ExternalLink size={16} />
              Google Maps
            </Button>
            <Button
              href={store.mapsUrl}
              variant="outline"
              size="sm"
              external
              className="w-full sm:w-auto justify-center"
            >
              <Navigation size={16} />
              Get Directions
            </Button>
            <Button
              href={`tel:${store.phoneTel}`}
              variant="ghost"
              size="sm"
              className="w-full sm:w-auto justify-center"
            >
              <Phone size={16} />
              Call Now
            </Button>
          </div>
        </div>
      </article>
    </FadeIn>
  );
}
