"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { name: "Solutions", href: "#solutions" },
  { name: "Agents", href: "#agents" },
  { name: "Products", href: "#products" },
  { name: "Resources", href: "#resources" },
  { name: "Pricing", href: "#pricing" },
];

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-navy-900/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
          : "bg-transparent pt-6"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded bg-white text-navy-900">
            <span className="material-symbols-outlined text-xl">
              deployed_code
            </span>
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-display">
            FractalGrid
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navigationItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-sm font-semibold text-white nav-link transition-colors hover:text-sage-200"
              aria-label={`Navigate to ${item.name}`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Button className="inline-flex h-10 items-center justify-center rounded bg-white px-5 text-sm font-bold text-navy-900 shadow-sm transition-all hover:bg-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-200 focus:ring-offset-2 focus:ring-offset-navy-900">
            Request Demo
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-white">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] bg-navy-900 border-white/10"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                <div className="flex size-8 items-center justify-center rounded bg-white text-navy-900">
                  <span className="material-symbols-outlined text-xl">
                    deployed_code
                  </span>
                </div>
                <span className="text-xl font-bold text-white font-display">
                  FractalGrid
                </span>
              </div>
              <nav className="flex flex-col gap-2">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="rounded-md px-3 py-2 text-left text-sm font-medium text-white hover:bg-white/10 transition-colors"
                    aria-label={`Navigate to ${item.name}`}
                  >
                    {item.name}
                  </a>
                ))}
              </nav>
              <Button
                className="mt-4 w-full bg-white text-navy-900 hover:bg-sage-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request Demo
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
