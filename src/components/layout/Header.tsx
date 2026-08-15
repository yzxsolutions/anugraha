"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navigation } from "@/lib/data";
import Button from "@/components/ui/Button";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const hasDarkHero = pathname === "/" || pathname === "/about" || pathname === "/collections" || pathname === "/stores" || pathname === "/contact";
  const useLightNav = hasDarkHero && !isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-xl shadow-sm border-b border-warm-border/80"
          : "bg-maroon-dark/25 backdrop-blur-xl border-b border-cream/15"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[4.5rem] md:h-24">
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/images/anugraha-logo.png"
              alt="Anugraha Textiles logo"
              width={220}
              height={70}
              className={`h-14 sm:h-16 md:h-[4.5rem] w-auto object-contain transition-all duration-500 ${
                useLightNav
                  ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]"
                  : ""
              }`}
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold tracking-wide transition-colors duration-300 ${
                  useLightNav
                    ? "text-cream hover:text-gold-light drop-shadow-sm"
                    : "text-charcoal hover:text-maroon"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block shrink-0">
            <Button
              href="/stores"
              variant={useLightNav ? "secondary" : "primary"}
              size="sm"
            >
              Visit a Store
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2.5 rounded-sm transition-colors ${
              useLightNav
                ? "text-cream hover:bg-cream/10"
                : "text-maroon hover:bg-maroon/5"
            }`}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[4.5rem] md:top-24 bg-cream/98 backdrop-blur-xl z-40 transition-all duration-500 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="flex flex-col px-4 sm:px-6 py-4 gap-0 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-base sm:text-lg font-semibold text-charcoal hover:text-maroon py-4 border-b border-warm-border transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-6 pb-8">
            <Button href="/stores" variant="primary" size="lg" className="w-full">
              Visit a Store
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
