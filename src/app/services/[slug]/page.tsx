import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import NavbarClient from "@/components/NavbarClient";
import {
  CAPABILITIES,
  CONTACT_INFO,
  QUALITY_INSTRUMENTS,
  SITE_NAME,
  SITE_URL,
  getAllMachines,
  getServiceBySlug,
} from "@/data/siteData";

const DISPLAY = { fontFamily: "var(--font-rajdhani)", textWrap: "balance" as const } as const;

export function generateStaticParams() {
  return CAPABILITIES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: SITE_NAME,
      title: `${service.metaTitle} | ${SITE_NAME}`,
      description: service.metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.metaTitle} | ${SITE_NAME}`,
      description: service.metaDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const allMachines = getAllMachines();
  const relatedMachines = allMachines.filter((m) => service.machineNumbers.includes(m.no));
  const otherServices = CAPABILITIES.filter((c) => c.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.headline,
    serviceType: service.name,
    description: service.longDesc,
    url: `${SITE_URL}/services/${service.slug}`,
    image: `${SITE_URL}${service.img}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
    },
    areaServed: { "@type": "Country", name: "India" },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Capabilities", item: `${SITE_URL}/#capabilities` },
      { "@type": "ListItem", position: 3, name: service.name, item: `${SITE_URL}/services/${service.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <NavbarClient />

      <main id="main-content" className="bg-white">
        {/* Hero Banner */}
        <section className="pt-32 pb-20 bg-[#071523] text-white relative overflow-hidden">
          <div className="absolute inset-0 hero-grid opacity-30" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs text-white/70 mb-6 flex items-center gap-2">
              <Link href="/" className="hover:text-[#F47920] transition-colors">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#capabilities" className="hover:text-[#F47920] transition-colors">Capabilities</Link>
              <span aria-hidden="true">/</span>
              <span className="text-white">{service.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-[#F47920] text-xs font-bold tracking-widest uppercase mb-3">
                  ISO 9001 Certified · Coimbatore, Tamil Nadu
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={DISPLAY}>
                  {service.headline}
                </h1>
                <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-8">
                  {service.longDesc}
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {service.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3.5 py-2 rounded-lg bg-[#1B72B8]/25 border border-[#1B72B8]/40 font-mono text-xs text-white/90"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/#contact"
                    className="px-6 py-3.5 bg-[#F47920] text-[#071523] font-bold rounded-lg hover:bg-[#D36410] transition-colors text-sm tracking-wider"
                    style={DISPLAY}
                  >
                    REQUEST A QUOTE
                  </Link>
                  <a
                    href={CONTACT_INFO.phones[0].href}
                    className="px-6 py-3.5 border border-white/25 text-white font-semibold rounded-lg hover:border-[#F47920] hover:text-[#F47920] transition-colors text-sm"
                  >
                    Call {CONTACT_INFO.phones[0].display}
                  </a>
                  <a
                    href={CONTACT_INFO.profilePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 border border-white/15 text-white/85 font-medium rounded-lg hover:border-white/40 hover:text-white transition-colors text-sm"
                  >
                    Company Profile (PDF) ↓
                  </a>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src={service.img}
                  alt={service.alt}
                  width={800}
                  height={450}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Key Highlights & Applications */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-[#0C1826] mb-6 section-title" style={DISPLAY}>
                Key Capabilities &amp; Advantages
              </h2>
              <ul className="space-y-4">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#385578] leading-relaxed">
                    <span className="mt-2 w-2 h-2 rounded-full bg-[#F47920] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#EFF7FF] rounded-2xl p-7 border border-[#C4D9EE]">
              <h2 className="text-2xl font-bold text-[#0C1826] mb-4" style={DISPLAY}>
                Target Industries
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {service.applications.map((app) => (
                  <span
                    key={app}
                    className="px-3 py-1.5 rounded-full bg-white border border-[#C4D9EE] text-xs font-semibold text-[#1A2C40]"
                  >
                    {app}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#4A6B8C] leading-relaxed">
                Every machined part is inspected under our ISO 9001 (TUV India) quality management system using{" "}
                {QUALITY_INSTRUMENTS.slice(0, 4).map((q) => q.name.toLowerCase()).join(", ")}, and calibrated gauges.
              </p>
            </div>
          </div>
        </section>

        {/* Dedicated Machine Fleet */}
        <section className="py-20 bg-[#EFF7FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0C1826] mb-10 section-title" style={DISPLAY}>
              Dedicated Machine Fleet for {service.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedMachines.map((m) => (
                <div key={m.no} className="bg-white rounded-xl overflow-hidden border border-[#C4D9EE] shadow-sm flex flex-col">
                  {m.img && (
                    <div className="relative aspect-16/10 bg-[#071523] overflow-hidden border-b border-[#C4D9EE]">
                      <Image
                        src={m.img}
                        alt={`${m.make} ${m.name} machine at GreenMech Automation Coimbatore`}
                        width={400}
                        height={250}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-xs font-bold text-[#1B72B8] uppercase tracking-widest mb-2 tabular-nums">
                      Machine #{String(m.no).padStart(2, "0")}
                    </div>
                    <h3 className="text-lg font-bold text-[#0C1826] mb-1" style={DISPLAY}>{m.make}</h3>
                    <p className="text-xs text-[#4A6B8C] mb-4">{m.name}</p>
                    <div className="mt-auto pt-4 border-t border-[#E4F0FF] space-y-1.5 text-xs">
                      <div className="font-mono text-[#2A4262]">Size: {m.size}</div>
                      <div className="text-[#4A6B8C] tabular-nums">Quantity: {m.qty} {m.qty === 1 ? "unit" : "units"}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#0C1826] mb-8 section-title" style={DISPLAY}>
              Explore Other Machining Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="p-6 rounded-xl border border-[#C4D9EE] hover:border-[#1B72B8] hover:shadow-lg transition-[border-color,box-shadow] block"
                >
                  <h3 className="font-bold text-[#0C1826] text-lg mb-2" style={DISPLAY}>{other.name}</h3>
                  <p className="text-xs text-[#4A6B8C] leading-relaxed mb-3">{other.desc}</p>
                  <span className="text-xs font-semibold text-[#1B72B8]">View specifications →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#050D16] border-t border-white/10 py-10 text-white/70 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} {SITE_NAME} · Coimbatore, Tamil Nadu, India</span>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-[#F47920] transition-colors">Home</Link>
            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#F47920] transition-colors">{CONTACT_INFO.email}</a>
            <Link href="/#contact" className="hover:text-[#F47920] transition-colors">Get a Quote</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
