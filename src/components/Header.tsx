"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about/" },
  { name: "Experience", href: "/experience/" },
  { name: "Insights", href: "/insights/" },
  { name: "Contact", href: "/contact/" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function isActive(href: string) {
    const current = pathname.replace(/\/+$/, "") || "/";
    const target = href.replace(/\/+$/, "") || "/";

    return target === "/"
      ? current === "/"
      : current === target || current.startsWith(`${target}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-white/95 backdrop-blur-sm">
      <div className="site-container flex items-center justify-between gap-4 py-3 md:py-5">
        {/* Branding */}
        <Link href="/" className="group" onClick={() => setMenuOpen(false)}>
          <div className="font-display text-xl font-bold text-forest md:text-2xl">
            {siteConfig.name}
          </div>

          <div className="text-[9px] font-medium uppercase tracking-[0.18em] text-sage md:text-[10px]">
            {siteConfig.title}
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-medium md:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative py-2 transition-colors ${
                isActive(item.href)
                  ? "text-forest"
                  : "text-charcoal hover:text-sage"
              }`}
            >
              {item.name}

              {isActive(item.href) && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gold" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-md text-forest hover:bg-cream md:hidden"
        >
          {menuOpen ? (
            <X size={26} strokeWidth={1.8} />
          ) : (
            <Menu size={26} strokeWidth={1.8} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto border-t border-forest/10 bg-white shadow-lg md:hidden"
      >
        <div className="site-container flex flex-col gap-1 py-3">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-md border-l-2 px-4 py-3 text-sm font-medium ${
                isActive(item.href)
                  ? "border-gold bg-cream text-forest"
                  : "border-transparent text-charcoal hover:bg-cream"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
