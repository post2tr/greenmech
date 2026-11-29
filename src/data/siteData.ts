export const SITE_URL = "https://greenmech.in";
export const SITE_NAME = "GreenMech Automation";
export const SITE_TITLE = "GreenMech Automation | VMC & CNC Machining Coimbatore";
export const SITE_DESC =
  "ISO 9001 certified CNC & VMC precision machining in Coimbatore — aerospace, oil & gas, automotive components. Surface grinding specialists. TUV India certified.";
export const LAST_UPDATED = "2026-11-28";
export const FOUNDED_YEAR = 2010;
export const YEARS_EXPERIENCE = Math.max(16, new Date().getFullYear() - FOUNDED_YEAR);

export const CONTACT_INFO = {
  streetAddress: "No: 37, Athipalayam Road, Chinnavedampatti",
  addressLocality: "Coimbatore",
  addressRegion: "Tamil Nadu",
  postalCode: "641049",
  addressCountry: "IN",
  phones: [
    { display: "+91 95666 57428", href: "tel:+919566657428", schema: "+919566657428" },
    { display: "+91 93849 47902", href: "tel:+919384947902", schema: "+919384947902" },
  ],
  email: "greenmechcbe@gmail.com",
  gstin: "33AAXFG6115F1ZC",
  geo: {
    latitude: 11.0508172,
    longitude: 76.9833319,
  },
  googleMapsUrl:
    "https://www.google.com/maps/place/GreenMech+Automation/@11.0508172,76.9833319,17z/data=!4m6!3m5!1s0x3ba85b1ea3278a01:0xf905623c3ec98acc!8m2!3d11.0508172!4d76.9833319!16s%2Fg%2F11jzp5nv06",
  profilePdfUrl: "/greenmech-automation-company-profile.pdf",
} as const;

export const SOCIAL_LINKS = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596884857047",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/greenmech.automation/",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/919566657428",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Industries", href: "industries" },
  { label: "Capabilities", href: "capabilities" },
  { label: "Machinery", href: "machinery" },
  { label: "Quality", href: "quality" },
  { label: "Why Us", href: "why-us" },
  { label: "Portfolio", href: "portfolio" },
  { label: "FAQ", href: "faq" },
  { label: "Contact", href: "contact" },
] as const;

export const INDUSTRIES = [
  { name: "Automation", desc: "Precision components for automation systems.", img: "/indus-automation.jpeg" },
  { name: "Wind Energy", desc: "High-precision parts for wind turbine applications.", img: "/indus-windenergy.jpeg" },
  { name: "Jigs & Fixtures", desc: "Custom jigs and fixtures for manufacturing processes.", img: "/indus-jigs.jpeg" },
  { name: "Precision Surface Grinding", desc: "Components requiring precise surface grinding.", img: "/indus-precision.jpeg" },
  { name: "Oil & Gas", desc: "Durable components for the oil and gas industry.", img: "/indus-oilgas.jpeg" },
  { name: "Valve Components", desc: "Precision-engineered valve components.", img: "/indus-valve.jpeg" },
  { name: "Aerospace", desc: "High-precision parts for aerospace applications.", img: "/indus-aerospace.jpeg" },
  { name: "Automobiles", desc: "Precision components for automobile parts.", img: "/indus-automobiles.jpeg" },
] as const;

export interface MachineItem {
  no: number;
  name: string;
  make: string;
  size: string;
  qty: number;
  img?: string;
}

export interface MachineryCategory {
  id: string;
  label: string;
  watermark: string;
  desc: string;
  color: string;
  machines: MachineItem[];
}

export const MACHINERY_CATEGORIES: MachineryCategory[] = [
  {
    id: "vmc",
    label: "VMC Machining Centers",
    watermark: "VMC",
    desc: "High-precision vertical machining centers for complex multi-axis milling operations with exceptional positional accuracy.",
    color: "#1B72B8",
    machines: [
      { no: 1, name: "VMC", make: "COSMOS CVM 800", size: "800 × 500 × 500 mm", qty: 7, img: "/01-VMC-CVM-800.webp" },
      { no: 2, name: "VMC", make: "COSMOS CVM 1160", size: "1100 × 650 × 600 mm", qty: 4, img: "/02-VMC-CVM-1160.webp" },
      { no: 3, name: "VMC", make: "BFW MODEL – BMV-70", size: "1600 × 840 × 800 mm", qty: 1, img: "/03-BFW-Model-BMV-70.webp" },
      { no: 4, name: "VMC", make: "HURCO VMX-42", size: "1060 × 610 × 600 mm", qty: 1, img: "/04-VMC-HURCO-VMX-42.png" },
    ],
  },
  {
    id: "turning-grinding",
    label: "Turning & Surface Grinding",
    watermark: "CNC",
    desc: "Precision CNC turning centers and HMI-controlled surface grinding machines delivering superior flatness and finish quality.",
    color: "#F47920",
    machines: [
      { no: 5, name: "CNC Turning", make: "LMW LL 20T L5", size: "Dia. 250 × 500 mm L", qty: 1, img: "/05-LMW-LL-20T-L5.png" },
      { no: 6, name: "Surface Grinding", make: "LIVNICA KIKINDA – YUGOSLAVIA", size: "1500 × 600 × 500 mm", qty: 1, img: "/06-SG-Livnica-Kikinda.webp" },
      { no: 7, name: "Surface Grinding", make: "COSMOS", size: "1000 × 500 × 400 mm", qty: 1, img: "/07-SG-Cosmos.webp" },
      { no: 8, name: "Surface Grinding", make: "ELB", size: "1000 × 350 × 400 mm", qty: 1, img: "/08-SG-ELB.webp" },
      { no: 9, name: "Surface Grinding", make: "HITACHI – JAPAN", size: "1000 × 300 × 300 mm", qty: 1, img: "/09-SG-Hitachi-Japan.webp" },
    ],
  },
  {
    id: "milling",
    label: "Milling Machines",
    watermark: "MILL",
    desc: "Versatile DRO-equipped and conventional milling machines for precise and repeatable component manufacture.",
    color: "#10B981",
    machines: [
      { no: 10, name: "M1TR DRO Milling", make: "ESTEEM – TAIWAN", size: "850 × 400 × 300 mm", qty: 4, img: "/10-M1TR-Esteem-Taiwan.webp" },
      { no: 11, name: "Vertical Milling", make: "OKK – Japan", size: "1000 × 450 × 400 mm", qty: 1, img: "/11-VM-OKK-Japan.webp" },
      { no: 12, name: "Universal Milling", make: "HMT", size: "1000 × 450 × 400 mm", qty: 1, img: "/12-UM-HMT.webp" },
      { no: 13, name: "Horizontal Milling", make: "TOYODA – JAPAN", size: "800 × 400 × 350 mm", qty: 1, img: "/13-HM-Toyoda-Japan.webp" },
      { no: 14, name: "Vertical Milling", make: "HOWA SANGYO – JAPAN", size: "700 × 350 × 300 mm", qty: 1, img: "/14-VM-Howa-Sangyo-Japan.webp" },
    ],
  },
];

export interface ServiceItem {
  slug: string;
  name: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  specs: string[];
  desc: string;
  longDesc: string;
  highlights: string[];
  img: string;
  alt: string;
  machineNumbers: number[];
  applications: string[];
}

export const CAPABILITIES: ServiceItem[] = [
  {
    slug: "vmc-machining",
    name: "VMC Machining",
    headline: "VMC Machining Services in Coimbatore",
    metaTitle: "VMC Machining Coimbatore",
    metaDescription:
      "Precision Vertical Machining Center (VMC) machined parts in Coimbatore up to 1600 × 840 × 800 mm across 13 VMC units. ISO 9001 TUV India certified.",
    specs: ["800 × 500 × 500 mm", "1100 × 650 × 600 mm", "1600 × 840 × 800 mm"],
    desc: "Vertical Machining Centers for complex multi-axis milling operations with exceptional positional accuracy.",
    longDesc:
      "GreenMech Automation operates 13 high-precision Vertical Machining Centers (COSMOS CVM 800, COSMOS CVM 1160, HURCO VMX-42, and BFW BMV-70) in Coimbatore to manufacture non-standard, made-to-order components for aerospace, oil & gas, automation, wind energy, and automotive OEMs.",
    highlights: [
      "13 dedicated VMC machines for scalable batch and custom machined parts capacity",
      "Large envelope machining up to 1600 × 840 × 800 mm on BFW BMV-70",
      "ISO 9001 quality control certified by TUV India with calibrated inspection",
      "Specialized in complex pockets, precision bores, jigs, fixtures, and valve bodies",
    ],
    img: "/vmc-machining-coimbatore.png",
    alt: "VMC vertical machining center operations at GreenMech Automation Coimbatore",
    machineNumbers: [1, 2, 3, 4],
    applications: ["Aerospace", "Oil & Gas", "Automation", "Jigs & Fixtures", "Valve Components"],
  },
  {
    slug: "surface-grinding",
    name: "Surface Grinding with HMI",
    headline: "Precision Surface Grinding Services in Coimbatore",
    metaTitle: "Surface Grinding with HMI",
    metaDescription:
      "HMI-controlled precision surface grinding in Coimbatore up to 1500 × 600 × 600 mm on Livnica Kikinda, Cosmos, ELB & Hitachi grinders. ISO 9001 certified.",
    specs: ["1500 × 600 × 600 mm", "1200 × 400 × 400 mm", "900 × 300 × 300 mm"],
    desc: "HMI-controlled precision surface grinding delivering superior flatness and surface finish quality.",
    longDesc:
      "Our dedicated grinding bay features four precision surface grinders — including Livnica Kikinda, Cosmos, ELB, and Hitachi (Japan) — delivering superior flatness, parallelism, and fine surface finish for heavy plates, dies, precision fixtures, and wear-critical industrial parts.",
    highlights: [
      "Large-bed surface grinding capacity up to 1500 × 600 × 600 mm",
      "HMI-controlled precision feed for repeatable flatness and finish quality",
      "Trusted European & Japanese grinding machines (Livnica Kikinda, ELB, Hitachi)",
      "Verified on calibrated granite surface tables with 2D height master & micrometers",
    ],
    img: "/surface-grinding-hmi.png",
    alt: "HMI-controlled precision surface grinding at GreenMech Automation Coimbatore",
    machineNumbers: [6, 7, 8, 9],
    applications: ["Precision Surface Grinding", "Jigs & Fixtures", "Automation", "Automobiles", "Wind Energy"],
  },
  {
    slug: "cnc-turning",
    name: "CNC Machining",
    headline: "CNC Turning & Precision Machining in Coimbatore",
    metaTitle: "CNC Turning Coimbatore",
    metaDescription:
      "Precision CNC turning in Coimbatore up to Dia. 250 × 500 mm length (65 mm chuck bore) on LMW LL 20T L5. ISO 9001 certified machining for global industries.",
    specs: ["Dia. 250 × 500 mm Length", "Chuck Bore Dia. 65 mm"],
    desc: "CNC turning for precise cylindrical components, profiles, and complex rotational geometries.",
    longDesc:
      "We deliver repeatable CNC turning on our LMW LL 20T L5 turning center for shafts, bushings, hydraulic valve stems, flanges, and tight-tolerance cylindrical profiles required by oil & gas, automotive, medical, and industrial automation clients.",
    highlights: [
      "Turning envelope up to Dia. 250 mm × 500 mm length with 65 mm chuck bore",
      "High concentricity and thread accuracy verified with plain & thread plug gauges",
      "Seamless integration with secondary VMC milling and surface grinding under one roof",
      "Flexible support for prototypes, non-standard custom parts, and production batches",
    ],
    img: "/cnc-turning-machining.png",
    alt: "CNC turning precision cylindrical components at GreenMech Automation Coimbatore",
    machineNumbers: [5],
    applications: ["Valve Components", "Oil & Gas", "Automobiles", "Aerospace", "Automation"],
  },
  {
    slug: "heavy-rough-milling",
    name: "Heavy Rough Milling",
    headline: "Heavy Rough Milling Services in Coimbatore",
    metaTitle: "Heavy Rough Milling Coimbatore",
    metaDescription:
      "Heavy-duty rough milling in Coimbatore for large industrial workpieces up to 1600 × 400 × 400 mm. Rigid vertical, horizontal & universal milling machines.",
    specs: ["1600 × 400 × 400 mm"],
    desc: "Heavy-duty milling capability for large workpieces requiring significant material removal.",
    longDesc:
      "GreenMech Automation handles high stock-removal roughing on large structural plates, blocks, and castings using rigid Japanese and HMT vertical, horizontal, and universal milling machines before finish VMC or surface grinding operations.",
    highlights: [
      "Workpiece capacity up to 1600 × 400 × 400 mm for heavy stock removal",
      "Dedicated roughing fleet (OKK Japan, HMT, Toyoda Japan, Howa Sangyo Japan)",
      "Reduces cycle time and cost before precision VMC finishing or grinding",
      "Ideal for wind energy structures, heavy machine bases, and large fixtures",
    ],
    img: "/heavy-rough-milling.png",
    alt: "Heavy rough milling of large industrial steel workpieces in Coimbatore",
    machineNumbers: [11, 12, 13, 14],
    applications: ["Wind Energy", "Oil & Gas", "Jigs & Fixtures", "Automation"],
  },
  {
    slug: "m1tr-machining",
    name: "M1TR Machining",
    headline: "M1TR DRO Milling Services in Coimbatore",
    metaTitle: "M1TR DRO Milling Coimbatore",
    metaDescription:
      "Precision M1TR DRO milling in Coimbatore up to 850 × 400 × 300 mm across 4 Esteem Taiwan turret milling machines. Fast turnaround for custom parts & fixtures.",
    specs: ["850 × 400 × 300 mm"],
    desc: "DRO-equipped milling machines for versatile, precise machining of complex components.",
    longDesc:
      "With four Esteem (Taiwan) M1TR DRO milling machines, GreenMech Automation delivers rapid, cost-effective machining for secondary operations, slotting, keyways, custom jigs, brackets, and low-volume engineering components.",
    highlights: [
      "4 Esteem (Taiwan) DRO-equipped M1TR machines for agile turnaround",
      "Work envelope up to 850 × 400 × 300 mm with digital readout accuracy",
      "Ideal for custom fixtures, prototype modifications, drilling, and secondary ops",
      "Backed by full dimensional inspection with digital calipers and bore gauges",
    ],
    img: "/m1tr-dro-milling.png",
    alt: "M1TR DRO precision turret milling operations in Coimbatore",
    machineNumbers: [10],
    applications: ["Jigs & Fixtures", "Automation", "Automobiles", "Valve Components"],
  },
];

export const QUALITY_INSTRUMENTS = [
  { name: "Plain & Thread Plug Gauges", desc: "Used to check the lower size limit of a hole. Precise and reliable accuracy of internal threads — essential for all threaded parts." },
  { name: "Micrometers", desc: "Standard & Digital options for fine measurements (0–150 mm) with superior repeatability and accuracy." },
  { name: "2D Height Master", desc: "For calibrating and inspecting vertical measurements. High precision guaranteed across all setups." },
  { name: "Surface Table", desc: "Provides a flat reference plane for dimensional measurement and inspection of all machined components." },
  { name: "Digital Calipers", desc: "Versatile tool for measuring internal and external dimensions with instant digital accuracy readout." },
  { name: "Bore Dial Gauges", desc: "Ensuring internal bore precision across a measurement range of 6–150 mm." },
] as const;

export const FAQS = [
  {
    question: "Is GreenMech Automation ISO certified?",
    answer:
      "Yes. GreenMech Automation is ISO 9001 certified by TUV India, with multi-stage dimensional inspection using calibrated micrometers, 2D height master, bore dial gauges, surface tables, digital calipers, and plain & thread plug gauges.",
  },
  {
    question: "What are your maximum VMC and surface grinding machining sizes?",
    answer:
      "Our VMC fleet handles workpieces up to 1600 × 840 × 800 mm (BFW BMV-70) alongside 11 COSMOS VMC units and a HURCO VMX-42. Our HMI-controlled surface grinding capacity reaches up to 1500 × 600 × 600 mm, and CNC turning supports up to Dia. 250 × 500 mm length.",
  },
  {
    question: "Do you handle custom, non-standard, and made-to-order CNC & VMC machined parts?",
    answer:
      "Yes. We specialize in non-standard, made-to-order precision components as well as production batches for aerospace, oil & gas, wind energy, automotive, valve components, medical equipment, and industrial automation.",
  },
  {
    question: "Where is GreenMech Automation located and do you supply outside Coimbatore?",
    answer:
      "Our manufacturing facility is located at No: 37, Athipalayam Road, Chinnavedampatti, Coimbatore, Tamil Nadu – 641049, and we supply precision-machined components to leading OEMs and manufacturers across India.",
  },
  {
    question: "How quickly can I get a quotation for my machining drawings?",
    answer:
      "Send your requirements, drawings, material, and quantity via our contact form or email greenmechcbe@gmail.com. Our engineering team responds within 24 business hours.",
  },
] as const;

const PORTFOLIO_ALT_LABELS = [
  "VMC machined precision aluminum housing component",
  "CNC machined industrial automation manifold block",
  "Precision surface-ground steel fixture plate",
  "Multi-axis VMC milled aerospace bracket component",
  "High-precision valve body machined in Coimbatore",
  "CNC turned and milled stainless steel shaft assembly",
  "Custom precision jig and fixture base plate",
  "Heavy milled oil and gas flange component",
  "Tight-tolerance VMC machined mechanical mounting block",
  "Precision ground and slotted steel die component",
  "Custom made-to-order VMC machined automation part",
  "CNC precision turned cylindrical sleeve and bore",
  "Complex pocket-milled VMC engineering component",
] as const;

// Intrinsic pixel size of each /public/designportfolio image, in order (01 → 39).
// Keeps the masonry grid free of layout shift. Update if a photo is replaced.
const L: [number, number] = [2048, 1536]; // landscape 4:3
const P: [number, number] = [1536, 2048]; // portrait 3:4
const PORTFOLIO_DIMENSIONS: ReadonlyArray<[number, number]> = [
  L, P, L, [1280, 576], P, L, P, L, L, L,
  P, L, L, P, P, [720, 1280], P, L, P, P,
  P, P, P, L, P, [2048, 1410], L, P, L, L,
  P, P, L, L, L, L, L, [2048, 1152], P,
];

export const PORTFOLIO_ITEMS = PORTFOLIO_DIMENSIONS.map(([width, height], index) => {
  const num = String(index + 1).padStart(2, "0");
  const label = PORTFOLIO_ALT_LABELS[index % PORTFOLIO_ALT_LABELS.length];
  return {
    src: `/designportfolio/precision-machined-component-${num}.jpeg`,
    alt: `${label} – GreenMech Automation Coimbatore (#${num})`,
    caption: label,
    num,
    width,
    height,
  };
});

export function getAllMachines(): MachineItem[] {
  return MACHINERY_CATEGORIES.flatMap((c) => c.machines);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return CAPABILITIES.find((s) => s.slug === slug);
}
