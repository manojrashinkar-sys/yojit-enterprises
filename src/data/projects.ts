/**
 * ---------------------------------------------------------------------------
 * PROJECT & INSTALLATION GALLERY
 * ---------------------------------------------------------------------------
 * Built only from photographs supplied in the brochure.
 *
 * ⚠️  DELIBERATELY NEUTRAL LABELS.
 * The brochure does not attribute any photograph to a named project, client,
 * location, capacity or completion date, so none is stated here. Each item
 * carries only a neutral description of what the photograph shows.
 *
 * ── ADDING VERIFIED PROJECT DETAILS LATER ──────────────────────────────────
 * When the company confirms real details for a photograph, fill in the
 * optional fields below for that entry. The UI renders each one only when it is
 * present, so partial information is fine:
 *
 *   client:     "Name of the customer"     ← needs the customer's permission
 *   location:   "City, State"
 *   capacity:   "10 KLPD" / "5,000 LPH"
 *   year:       "2025"
 *   scope:      "Design, manufacture, installation and commissioning"
 *
 * Do not fill these in from memory or inference — only from written
 * confirmation. An unverified project claim is worse than no claim.
 * ───────────────────────────────────────────────────────────────────────────
 */

export interface ProjectItem {
  /** Neutral label describing what the photograph shows. */
  title: string;
  /** Short neutral description of the equipment visible. */
  description: string;
  /** Equipment category, used for the filter pill on the projects page. */
  category:
    | "Milk Processing"
    | "Paneer & Cheese"
    | "Storage & Handling"
    | "CIP Systems"
    | "Packaging"
    | "Pipelines & Fabrication"
    | "Automation";
  image: { src: string; alt: string; width: number; height: number };

  /* Optional verified details — see the note above. All currently unset. */
  client?: string;
  location?: string;
  capacity?: string;
  year?: string;
  scope?: string;
}

export const projects: ProjectItem[] = [
  {
    title: "Milk Pasteurisation Installation",
    description:
      "Skid-mounted pasteurisation plant with plate heat exchanger, holding section and mounted control panel.",
    category: "Milk Processing",
    image: {
      src: "/images/products/milk-pasteurization-plant.webp",
      alt: "Milk pasteurisation plant with stainless steel pipework, plate heat exchanger and control panel",
      width: 803,
      height: 467,
    },
  },
  {
    title: "Processing Skid",
    description:
      "Pasteurisation skid with enclosed PLC control cabinet, HMI and stainless steel process pipework.",
    category: "Milk Processing",
    image: {
      src: "/images/products/milk-pasteurization-skid.webp",
      alt: "Pasteurisation process skid with enclosed control cabinet and stainless steel pipework",
      width: 798,
      height: 475,
    },
  },
  {
    title: "Paneer Processing Line",
    description:
      "Paneer processing line with stainless steel coagulation vats, access platform and operator control panel.",
    category: "Paneer & Cheese",
    image: {
      src: "/images/products/paneer-processing-plant.webp",
      alt: "Paneer processing line with stainless steel coagulation vats, access stairs and control panel",
      width: 502,
      height: 778,
    },
  },
  {
    title: "Storage Silo Installation",
    description:
      "Vertical milk storage silos installed outdoors, with access ladder and safety railing.",
    category: "Storage & Handling",
    image: {
      src: "/images/products/milk-storage-silos.webp",
      alt: "Row of vertical stainless steel milk storage silos with access ladder and safety railing",
      width: 667,
      height: 829,
    },
  },
  {
    title: "CIP System",
    description:
      "Skid-mounted Clean-in-Place system with chemical tanks, centrifugal pumps and control panels.",
    category: "CIP Systems",
    image: {
      src: "/images/products/cip-system.webp",
      alt: "Skid-mounted Clean-in-Place system with control panels, chemical tanks and centrifugal pumps",
      width: 600,
      height: 432,
    },
  },
  {
    title: "Stainless-Steel Pipeline Installation",
    description:
      "Installed hygienic process pipeline with polished bends and supported runs along the plant wall.",
    category: "Pipelines & Fabrication",
    image: {
      src: "/images/products/stainless-steel-pipeline.webp",
      alt: "Installed stainless steel dairy pipeline with polished bends running along a plant wall",
      width: 698,
      height: 404,
    },
  },
  {
    title: "Valve Manifold Installation",
    description:
      "Stainless steel manifold with pneumatically actuated butterfly valves on a product-transfer circuit.",
    category: "Pipelines & Fabrication",
    image: {
      src: "/images/products/pipeline-valve-manifold.webp",
      alt: "Stainless steel valve manifold with pneumatically actuated butterfly valves on a process line",
      width: 716,
      height: 417,
    },
  },
  {
    title: "Pipeline Fabrication",
    description:
      "Fabricated stainless steel pipe spools with TC ferrule ends, prepared in the workshop for site installation.",
    category: "Pipelines & Fabrication",
    image: {
      src: "/images/products/pipeline-fabrication-spools.webp",
      alt: "Fabricated stainless steel pipe spools with TC ferrule ends laid out in the workshop",
      width: 542,
      height: 345,
    },
  },
  {
    title: "Control Panel and Automation",
    description:
      "PLC control cabinet with HMI, indicator lamps and control switches, supplied with the process skid.",
    category: "Automation",
    image: {
      src: "/images/products/control-panel-automation.webp",
      alt: "PLC control cabinet with HMI touchscreen, indicator lamps and control switches",
      width: 468,
      height: 455,
    },
  },
  {
    title: "Packaging Machine",
    description:
      "Automatic dairy packaging machine with filling station, product hopper and discharge conveyor.",
    category: "Packaging",
    image: {
      src: "/images/products/packaging-machine.webp",
      alt: "Automatic dairy packaging machine with filling station, hopper and conveyor",
      width: 415,
      height: 326,
    },
  },
];

/** Filter pills on the projects page, derived from the data above. */
export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
] as const;
