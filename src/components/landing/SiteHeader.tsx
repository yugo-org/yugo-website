import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { DASHBOARD_URL, downloadActions, navLinks } from "@/content/landing";
import { BrandLogo } from "./BrandLogo";
import { RippleButton } from "../ui/ripple-button";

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
          ? "border-border/90 bg-background/92 shadow-sm backdrop-blur-md"
          : "border-transparent bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between px-6 py-4 md:px-12">
        <Link to="/" aria-label="Yugo home">
          <BrandLogo priority className="h-8 w-auto md:h-9" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              activeProps={{
                className: "text-slate-950 after:scale-x-100 after:opacity-100",
              }}
              className="relative text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:text-slate-950 focus-visible:outline-none after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:opacity-0 after:transition-all after:duration-200 hover:after:scale-x-100 hover:after:opacity-70 focus-visible:after:scale-x-100 focus-visible:after:opacity-100"
            >
              {link.label}
            </Link>
          ))}
          <a href={downloadActions[0].href}>
            <RippleButton
              rippleColor="rgba(91,33,182,0.18)"
              className="min-w-40 border border-primary bg-transparent text-primary transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-primary before:transition-transform before:duration-300 before:ease-out hover:text-white hover:before:scale-x-100"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </RippleButton>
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
        <div className="fixed inset-0 z-50 bg-background p-6 md:hidden">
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
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setOpen(false)}
                activeProps={{ className: "text-primary underline underline-offset-8" }}
                className="focus-visible:text-primary focus-visible:underline focus-visible:underline-offset-8 focus-visible:outline-none"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={downloadActions[0].href}
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 w-fit"
            >
              Get Started
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
