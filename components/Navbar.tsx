"use client";

import { useEffect, useState } from "react";
import { useLenis } from "./SmoothScroll";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "My Project" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleClick = (id: string) => {
    if (lenis) {
      lenis.scrollTo(`#${id}`, {
        offset: -80, // Jarak aman agar judul section tidak tertutup navbar fixed
        duration: 1.2,
      });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex justify-center px-3 sm:px-0 pointer-events-none">
      <nav
        className={`pointer-events-auto glass-strong flex items-center justify-between sm:justify-center gap-0.5 sm:gap-1.5 rounded-full px-1.5 sm:px-2.5 py-1.5 sm:py-2 max-w-full w-full sm:w-auto overflow-x-auto shadow-glass transition-shadow duration-500 ${
          scrolled ? "shadow-glass-lg" : ""
        }`}
      >
        <span className="hidden sm:flex items-center gap-2 pl-3 pr-4 font-mono text-xs text-gold/90 border-r border-white/10 mr-1 shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-teal animate-blink" />
          PPA
        </span>

        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className={`relative shrink-0 rounded-full px-2 sm:px-4 py-1.5 text-[10px] min-[390px]:text-[11px] sm:text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
              active === item.id ? "text-ink" : "text-ivory/70 hover:text-ivory"
            }`}
          >
            {active === item.id && (
              <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold to-gold-soft" />
            )}
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
