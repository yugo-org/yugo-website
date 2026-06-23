import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { navLinks } from "@/content/landing";
import { BrandLogo } from "./BrandLogo";

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

export function SiteHeader() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-[#ddd5ea]/90 bg-[#fcfbfe]/92 shadow-sm backdrop-blur-md"
          : "border-transparent bg-[#fcfbfe]/80 backdrop-blur-sm"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between px-6 py-4 md:px-12">
        <a href="#top" aria-label="Yugo home">
          <BrandLogo className="h-8 w-auto md:h-9" />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
            >
              {link.label}
            </a>
          ))}
          <a href="#download" className="btn-primary">
            Download App <ArrowRight className="h-4 w-4" />
          </a>
        </nav>

        <button
          className="rounded-md p-2 text-slate-700 md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-white p-6 md:hidden">
          <div className="flex items-center justify-between">
            <BrandLogo className="h-8 w-auto" />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-md p-2 text-slate-700"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="mt-16 flex flex-col gap-6 text-2xl font-semibold text-slate-950">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#download" onClick={() => setOpen(false)} className="btn-primary mt-4 w-fit">
              Download App
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
