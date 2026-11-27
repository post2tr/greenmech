import Link from "next/link";
import NavbarClient from "@/components/NavbarClient";
import { CAPABILITIES, CONTACT_INFO } from "@/data/siteData";

const DISPLAY = { fontFamily: "var(--font-rajdhani)", textWrap: "balance" as const } as const;

export default function NotFound() {
  return (
    <>
      <NavbarClient />
      <main id="main-content" className="min-h-screen bg-[#071523] text-white pt-32 pb-24 flex items-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <p className="text-[#F47920] font-mono text-xs font-bold tracking-[0.2em] uppercase mb-3">
            Error 404 · Page Not Found
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold mb-5 leading-tight" style={DISPLAY}>
            We couldn&apos;t find that page.
          </h1>
          <p className="text-white/75 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
            The link you followed may have moved or expired. Explore our ISO 9001 certified CNC, VMC, and surface
            grinding capabilities in Coimbatore below, or return to the homepage.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <Link
              href="/"
              className="px-6 py-3.5 bg-[#F47920] text-[#071523] font-bold rounded-lg hover:bg-[#D36410] transition-colors text-sm tracking-wider"
              style={DISPLAY}
            >
              BACK TO HOMEPAGE
            </Link>
            <Link
              href="/#contact"
              className="px-6 py-3.5 border border-white/25 text-white font-semibold rounded-lg hover:border-[#F47920] hover:text-[#F47920] transition-colors text-sm"
            >
              Request a Quote →
            </Link>
            <a
              href={CONTACT_INFO.phones[0].href}
              className="px-6 py-3.5 border border-white/15 text-white/80 font-medium rounded-lg hover:text-white hover:border-white/40 transition-colors text-sm"
            >
              Call {CONTACT_INFO.phones[0].display}
            </a>
          </div>

          <div className="border-t border-white/10 pt-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-white/70 mb-5" style={DISPLAY}>
              Precision Machining Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CAPABILITIES.map((cap) => (
                <Link
                  key={cap.slug}
                  href={`/services/${cap.slug}`}
                  className="p-4 rounded-xl bg-[#0A1628] border border-white/10 hover:border-[#F47920]/60 transition-[border-color] block"
                >
                  <div className="font-bold text-white text-base mb-1" style={DISPLAY}>{cap.name}</div>
                  <div className="text-xs text-white/70">{cap.specs[0]}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
