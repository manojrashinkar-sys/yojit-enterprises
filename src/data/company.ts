/**
 * ---------------------------------------------------------------------------
 * COMPANY CONTENT
 * ---------------------------------------------------------------------------
 * Capabilities, timeline, process, industries served and About-page copy.
 *
 * Every factual claim here comes from the supplied brochure
 * ("Yojit Enterprises.pdf", pages 2 and 3). Where the brochure's wording made
 * a claim the website should not repeat as fact, the entry carries a comment
 * explaining how it has been handled.
 */

/* ===========================================================================
 * KEY CAPABILITIES  (homepage counters)
 * ---------------------------------------------------------------------------
 * Brochure-supported figures only. `value` is rendered as static text — the
 * numbers are not animated, because a manufacturing capability is a fact, not
 * an effect.
 *
 * ⚠️  ONE DELIBERATE DEPARTURE FROM THE BROCHURE: the facility size is stated
 * here as 8,000 sq. ft. The brochure prints 35,000 sq. ft. The smaller figure
 * was supplied directly by the client as the correction, and a client's
 * correction outranks the printed brochure. It is used consistently across the
 * homepage counters, the "why choose us" list and the About page — if it is
 * revised again, grep for "8,000" to catch every occurrence.
 * =========================================================================== */
export interface Capability {
  value: string;
  unit?: string;
  label: string;
  description: string;
  icon: "factory" | "gauge" | "container" | "shield";
}

export const capabilities: Capability[] = [
  {
    value: "8,000",
    unit: "sq. ft.",
    label: "Manufacturing facility",
    description: "Advanced fabrication and assembly facility.",
    icon: "factory",
  },
  {
    value: "20,000",
    unit: "LPH",
    label: "Equipment capacities up to",
    description: "Pasteurisation and Clean-in-Place systems.",
    icon: "gauge",
  },
  {
    value: "100",
    unit: "KL",
    label: "Storage silos up to",
    description: "Milk storage silos from 5 KL upwards.",
    icon: "container",
  },
  {
    value: "SS304 / SS316",
    label: "Construction",
    description: "Food-grade stainless steel throughout.",
    icon: "shield",
  },
];

/* ===========================================================================
 * WHY CHOOSE YOJIT ENTERPRISES  (brochure page 2)
 * ---------------------------------------------------------------------------
 * The brochure's bullet "Strong presence in Indian dairy industry" is rendered
 * as "Strong dairy-industry experience" — a statement about the company's own
 * experience rather than an unmeasurable market-position claim.
 * =========================================================================== */
export interface Differentiator {
  title: string;
  description: string;
  icon:
    | "factory"
    | "shield"
    | "users"
    | "settings"
    | "truck"
    | "headset"
    | "milk"
    | "sparkles";
}

export const differentiators: Differentiator[] = [
  {
    title: "8,000 sq. ft. manufacturing facility",
    description:
      "An advanced fabrication and assembly facility that keeps design, manufacturing and testing under one roof.",
    icon: "factory",
  },
  {
    title: "High-grade SS304 / SS316 construction",
    description:
      "Food-grade stainless steel throughout, for hygiene, corrosion resistance and a long service life.",
    icon: "shield",
  },
  {
    title: "Skilled engineers and fabricators",
    description:
      "An experienced engineering and fabrication team handling process design through to on-site assembly.",
    icon: "users",
  },
  {
    title: "Customised turnkey solutions",
    description:
      "Equipment and plant layouts customisable according to project requirements, from a single machine to a complete plant.",
    icon: "settings",
  },
  {
    title: "On-time delivery",
    description:
      "Project planning and manufacturing scheduled around the customer's commissioning date.",
    icon: "truck",
  },
  {
    title: "After-sales support",
    description:
      "Installation, commissioning, operator training and continued after-sales service.",
    icon: "headset",
  },
  {
    title: "Strong dairy-industry experience",
    description:
      "Focused entirely on dairy and allied food processing, from chilling centres to complete processing plants.",
    icon: "milk",
  },
  {
    title: "Hygiene-focused engineering",
    description:
      "Clean-in-Place compatible layouts, smooth internal finishes and fully welded, leak-free construction.",
    icon: "sparkles",
  },
];

/* ===========================================================================
 * TURNKEY WORKFLOW  (the company's service process)
 * ---------------------------------------------------------------------------
 * This is a description of how Yojit Enterprises delivers a project. It is not
 * a certification, an accreditation or an audited quality system, and the UI
 * labels it as the company's own process.
 * =========================================================================== */
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Requirement assessment",
    description:
      "Understanding the product range, throughput, utilities available and the automation level the plant needs.",
  },
  {
    number: "02",
    title: "Plant & process design",
    description:
      "Process flow, equipment sizing, layout drawings and utility requirements prepared for approval.",
  },
  {
    number: "03",
    title: "Engineering and manufacturing",
    description:
      "Detailed engineering, followed by fabrication and assembly in SS304 / SS316 at the company's facility.",
  },
  {
    number: "04",
    title: "Quality inspection",
    description:
      "In-house checks on welds, finish and assembly, with hydro, pressure and leak testing where applicable.",
  },
  {
    number: "05",
    title: "Installation",
    description:
      "Delivery to site, mechanical erection, pipeline connections and electrical termination.",
  },
  {
    number: "06",
    title: "Commissioning",
    description:
      "Cold and hot trials, instrument calibration, control-sequence checks and performance verification.",
  },
  {
    number: "07",
    title: "Training and after-sales support",
    description:
      "Operator and maintenance training, handover documentation, and continued after-sales service.",
  },
];

/* ===========================================================================
 * INDUSTRIES SERVED
 * =========================================================================== */
export interface Industry {
  name: string;
  icon:
    | "factory"
    | "snowflake"
    | "slice"
    | "iceCream"
    | "cup"
    | "package"
    | "users"
    | "tag";
}

export const industries: Industry[] = [
  { name: "Dairy plants", icon: "factory" },
  { name: "Milk chilling centres", icon: "snowflake" },
  { name: "Paneer and cheese manufacturers", icon: "slice" },
  { name: "Ice cream manufacturers", icon: "iceCream" },
  { name: "Beverage processors", icon: "cup" },
  { name: "Food-processing units", icon: "package" },
  { name: "Dairy cooperatives", icon: "users" },
  { name: "Private dairy brands", icon: "tag" },
];

/* ===========================================================================
 * COMPANY TIMELINE  (brochure page 2, "Our Journey")
 * ---------------------------------------------------------------------------
 * The brochure's third entry reads, verbatim: "Since 2026 - We have
 * successfully executed multiple Paneer Processing Plants and 10 KLPD Dairy
 * Plants with complete turnkey solutions, delivered international installations
 * in Australia, Canada, and South Africa, expanded our export operations with
 * global compliance, developed advanced automated and hygiene-focused
 * equipment, and built strong global partnerships for sustainable growth."
 *
 * How that is handled here:
 *   - No project counts are stated. "Multiple" is not converted into a number.
 *   - The international installations sentence is a separate, flagged field.
 *     It renders only when `featureFlags.showInternationalClaims` is true, so
 *     it can be removed in one edit if the company cannot evidence it.
 *   - "global compliance" is not repeated: it is not a verifiable statement and
 *     would read as a guarantee of regulatory compliance.
 * =========================================================================== */
export interface TimelineEntry {
  period: string;
  title: string;
  description: string;
  /** Rendered only when featureFlags.showInternationalClaims is true. */
  internationalNote?: string;
}

export const timeline: TimelineEntry[] = [
  {
    period: "2020",
    title: "Foundation",
    description:
      "Yojit Enterprises began operations with a small fabrication unit and a vision to transform dairy machinery manufacturing.",
  },
  {
    period: "2021 – 2023",
    title: "Expansion",
    description:
      "The company added advanced machinery, increased fabrication capability, and expanded into milk storage systems, pasteurisation plants and paneer-processing equipment.",
  },
  {
    period: "Since 2026",
    title: "Turnkey delivery",
    description:
      "The company has executed paneer-processing plants and 10 KLPD dairy plants with complete turnkey solutions, and has developed automated, hygiene-focused equipment.",
    internationalNote:
      "The company also reports international installations in Australia, Canada and South Africa, and expanded export activity.",
  },
];

/* ===========================================================================
 * ABOUT PAGE SECTIONS
 * =========================================================================== */

export const aboutOverview = [
  "Yojit Enterprises is a dairy-equipment manufacturing and engineering company delivering reliable, hygienic and technologically advanced machinery to dairy plants across India and overseas. The company focuses on precision engineering, quality fabrication and customer-centric solutions that help dairy businesses work towards higher efficiency and consistent product quality.",
  "Yojit Enterprises provides end-to-end support — from plant and process design and equipment manufacturing through to installation, commissioning and after-sales service. Every machine is built for durability, hygiene and long-term performance in demanding dairy environments.",
];

export const aboutMission = {
  heading: "Our mission",
  body: "The company's journey began with a simple mission: to provide world-class dairy processing equipment at an affordable and dependable standard of quality.",
};

export const aboutSections = [
  {
    heading: "Engineering approach",
    icon: "compass" as const,
    body: [
      "Each project starts from the process, not the equipment list. Product range, throughput, utilities and the required automation level are established first, and the plant is then sized and laid out around them.",
      "Equipment is engineered for hygiene as much as for output: Clean-in-Place compatible circuits, smooth internal finishes, fully welded joints and drainable geometry are treated as design requirements rather than options.",
    ],
  },
  {
    heading: "Manufacturing strengths",
    icon: "factory" as const,
    body: [
      "Manufacturing is carried out at an 8,000 sq. ft. facility with advanced machinery, supported by skilled engineers and experienced fabricators. Fabrication, assembly and testing take place in-house, which keeps quality control and project scheduling under the company's own management.",
      "Construction is in high-grade SS304 / SS316 across tanks, silos, skids, pipelines and fittings, with pipe sizes from 1\" to 6\" OD and a 180–240 grit internal polish on hygienic lines.",
    ],
  },
  {
    heading: "Quality and hygiene",
    icon: "shieldCheck" as const,
    body: [
      "Welding is by GTAW/TIG with argon purging for full penetration. Fabricated systems are hydro tested, pressure tested and leak tested, and material is supplied with mill test certificates.",
      "Installations are handed over with as-built drawings and QC reports, so the plant's documentation matches what was actually built.",
    ],
  },
  {
    heading: "Service capabilities",
    icon: "wrench" as const,
    body: [
      "Scope can run from a single machine to a complete turnkey plant. The company handles plant and process design, equipment manufacturing, on-site pipeline fabrication, electrical and automation panels, installation and commissioning.",
      "After handover, the company provides operator and maintenance training and continued after-sales support.",
    ],
  },
];

/** Markets served — kept modest and flag-aware on the About page. */
export const marketsServed = {
  domestic:
    "Dairy plants, milk chilling centres, cooperatives and private dairy brands across India.",
  international:
    "The brochure reports international installations in Australia, Canada and South Africa, together with export activity.",
};
