"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/data/siteData";

const DISPLAY = { fontFamily: "var(--font-rajdhani)", textWrap: "balance" as const } as const;

function IconMenu({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}
function IconClose({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

export default function NavbarClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMenuOpen(false);
    if (window.location.pathname === "/") {
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      }
    }
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,border-color] duration-300 ${scrolled
        ? "bg-[#071523]/95 backdrop-blur-md shadow-xl shadow-black/40 border-b border-white/5"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/#home"
            onClick={(e) => handleNavClick(e, "home")}
            aria-label="GreenMech Automation – home"
            className="flex items-center gap-2.5 group"
          >
            <Image
              src="/greenmech-logo.png"
              alt="GreenMech Automation logo"
              width={72}
              height={72}
              priority
              className="w-[72px] h-[72px] shrink-0 object-cover rounded-full overflow-hidden drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]"
            />
            <div className="text-left">
              <span className="block text-[#1B72B8] font-bold text-2xl md:text-3xl leading-none" style={DISPLAY}>GreenMech</span>
              <span className="block text-[#F47920] text-sm md:text-base font-bold tracking-widest uppercase leading-tight">Automation</span>
              <span className="block text-white/75 text-[10px] md:text-[11px] font-medium tracking-[0.12em] leading-tight mt-0.5">We Build What Builds</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={`/#${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-2 text-sm text-white/80 hover:text-[#F47920] transition-colors duration-200 font-medium tracking-wide"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="ml-3 px-5 py-2.5 bg-[#F47920] text-[#071523] text-sm font-bold rounded-lg hover:bg-[#D36410] transition-colors duration-200 tracking-wider"
              style={DISPLAY}
            >
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="lg:hidden text-white p-2 rounded-lg"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden bg-[#071523]/98 backdrop-blur-md border-t border-white/10 px-5 pb-5 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={`/#${link.href}`}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block w-full text-left py-3.5 text-white/85 hover:text-[#F47920] transition-colors border-b border-white/5 text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="mt-5 block w-full text-center py-3.5 bg-[#F47920] text-[#071523] font-bold rounded-lg text-sm tracking-wider"
            style={DISPLAY}
          >
            GET A QUOTE
          </Link>
        </div>
      )}
    </nav>
  );
}
