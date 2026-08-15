import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

interface CollectionCardProps {
  title: string;
  description: string;
  image: string;
  index?: number;
  showButton?: boolean;
  imagePosition?: string;
}

export default function CollectionCard({
  title,
  description,
  image,
  index = 0,
  showButton = true,
  imagePosition = "object-center",
}: CollectionCardProps) {
  return (
    <FadeIn delay={index * 0.08}>
      <article className="group relative overflow-hidden rounded-sm bg-white border border-warm-border shadow-sm hover:shadow-xl transition-all duration-500">
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={image}
            alt={`${title} collection at Anugraha Textiles`}
            fill
            className={`object-cover ${imagePosition} group-hover:scale-105 transition-transform duration-700`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/90 via-maroon-dark/30 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <h3 className="font-display text-2xl md:text-3xl text-cream mb-2">
            {title}
          </h3>
          <p className="text-cream/80 text-sm leading-relaxed mb-4 line-clamp-2">
            {description}
          </p>
          {showButton && (
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-gold text-sm font-medium hover:gap-3 transition-all duration-300"
            >
              View Collection
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </article>
    </FadeIn>
  );
}
