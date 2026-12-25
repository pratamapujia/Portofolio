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
  const [isOpen, setIsOpen] = useState(false);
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
    setIsOpen(false);
    if (lenis) {
      lenis.scrollTo(`#${id}`, {
        offset: -80,
        duration: 1.2,
      });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex flex-col items-center px-4 sm:px-0 pointer-events-none">
      {/* Bar Utama */}
      <nav
        className={`pointer-events-auto glass-strong flex items-center justify-between sm:justify-center gap-1.5 rounded-full px-4 sm:px-2.5 py-2.5 sm:py-2 w-full sm:w-auto max-w-full shadow-glass transition-shadow duration-500 ${
          scrolled ? "shadow-glass-lg" : ""
        }`}
      >
        {/* Logo / Brand */}
        <button
          onClick={() => handleClick("home")}
          className="flex items-center gap-2 sm:pl-3 sm:pr-4 font-mono text-xs text-gold/90 sm:border-r sm:border-white/10 sm:mr-1 shrink-0"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-teal animate-blink" />
          PPA
        </button>

        {/* Menu Desktop */}
        <div className="hidden sm:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={`relative shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
                active === item.id
                  ? "text-ink"
                  : "text-ivory/70 hover:text-ivory"
              }`}
            >
              {active === item.id && (
                <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold to-gold-soft" />
              )}
              {item.label}
            </button>
          ))}
        </div>

        {/* Tombol Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
          className="sm:hidden flex h-8 w-8 items-center justify-center rounded-full text-ivory/90 hover:bg-white/10 transition-colors"
        >
          {isOpen ? (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <div className="pointer-events-auto sm:hidden mt-2.5 w-full glass-strong rounded-3xl p-2 shadow-glass-lg border border-white/10">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`w-full text-left rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  active === item.id
                    ? "bg-gradient-to-r from-gold to-gold-soft text-ink"
                    : "text-ivory/80 hover:bg-white/10 hover:text-ivory"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
