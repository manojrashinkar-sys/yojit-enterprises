/**
 * ---------------------------------------------------------------------------
 * PRODUCT CATALOGUE
 * ---------------------------------------------------------------------------
 * Every figure, capacity, material grade and feature below is taken from the
 * supplied company brochure ("Yojit Enterprises.pdf"). Nothing is invented.
 *
 * Editorial normalisation applied consistently across the catalogue:
 *   - "Pasteurisation" (British spelling) throughout
 *   - "SS304 / SS316" for material grades
 *   - "after-sales support", "Clean-in-Place", "stainless steel"
 *   - a space before capacity units: "500 LPH", "100 KL", "10 KLPD"
 * Meaning is preserved; only spelling, spacing and punctuation were corrected.
 *
 * Claim wording is deliberately balanced — "designed for", "engineered to
 * support", "available in", "customisable according to project requirements".
 * No superlatives, guaranteed outputs or guaranteed regulatory compliance.
 */

import type { ProductCategorySlug } from "@/config/site";

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecGroup {
  /** Optional title — set when a page needs more than one spec table. */
  title?: string;
  /** Short note rendered under the table, e.g. a scope caveat. */
  note?: string;
  rows: SpecRow[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  /** Descriptive caption shown in the lightbox. */
  caption: string;
  width: number;
  height: number;
}

/** A named group of items — used for "Available configurations" lists. */
export interface ItemGroup {
  title: string;
  items: string[];
}

export interface ProductCategory {
  slug: ProductCategorySlug;
  /** Full display name. */
  name: string;
  /** Compact name for cards and breadcrumbs. */
  shortName: string;
  /** One line for cards and the products grid. */
  summary: string;
  /** Two to three sentences for the detail page overview. */
  overview: string[];
  /** Headline capability shown as a pill on cards — omit when not applicable. */
  capacity?: string;
  /** Card / hero image. */
  image: { src: string; alt: string; width: number; height: number };
  /** Bulleted benefits — the "why it matters" list. */
  benefits: string[];
  /** Bulleted engineering features. */
  features: string[];
  /** One or more specification tables. */
  specifications: SpecGroup[];
  /** Equipment ranges and configuration options within the category. */
  configurations: ItemGroup[];
  /** Where the equipment is used. */
  applications: string[];
  /** Detail-page image gallery. */
  gallery: GalleryImage[];
  /** SEO */
  seo: { title: string; description: string; keywords: string[] };
}

/* ===========================================================================
 * 1. MILK PROCESSING EQUIPMENT
 * =========================================================================== */
const milkProcessing: ProductCategory = {
  slug: "milk-processing",
  name: "Milk Processing Equipment",
  shortName: "Milk Processing",
  summary:
    "Milk pasteurisation plants, plate and tubular heat exchangers, chillers, homogenisers and cream separators, built in SS304 / SS316 and available from 500 LPH to 20,000 LPH.",
  overview: [
    "Yojit Enterprises designs and manufactures milk pasteurisation plants engineered to support safe, hygienic and efficient milk processing. Each plant is built to hold product quality steady through the heating, holding and cooling stages, and is configured around the food-safety requirements that apply to the customer's process.",
    "Plants are supplied as fully automatic or semi-automatic units in high-grade SS304 / SS316, with an energy-efficient plate heat exchanger, PLC-based temperature control and a Clean-in-Place-compatible layout. Capacities run from 500 LPH to 20,000 LPH, and customised plants are available.",
  ],
  capacity: "500 LPH – 20,000 LPH",
  image: {
    src: "/images/products/milk-pasteurization-plant.webp",
    alt: "Skid-mounted milk pasteurisation plant in stainless steel with plate heat exchanger and control panel",
    width: 803,
    height: 467,
  },
  benefits: [
    "Smooth, user-friendly and repeatable operation in daily production",
    "Long service life, hygiene and corrosion resistance from high-grade stainless steel",
    "Faster heat transfer with lower energy consumption through an efficient plate heat exchanger",
    "Accurate pasteurisation temperature, which helps retain taste and nutrients",
    "Complete sanitation without dismantling, through an integrated Clean-in-Place circuit",
    "Capacities and layouts customisable according to project requirements",
  ],
  features: [
    "Fully automatic or semi-automatic operation",
    "High-grade SS304 / SS316 construction",
    "Energy-efficient plate heat exchanger (PHE)",
    "Precise PLC-based temperature control",
    "Clean-in-Place compatible design",
    "Available capacities from 500 LPH to 20,000 LPH, with customised plants available",
  ],
  specifications: [
    {
      title: "Milk pasteurisation plant",
      note: "Final specifications are confirmed against the approved process design for each project.",
      rows: [
        { label: "Capacity range", value: "500 LPH to 20,000 LPH (customised capacities available)" },
        { label: "Material of construction", value: "SS304 / SS316, as per requirement" },
        { label: "Operation", value: "Fully automatic or semi-automatic" },
        { label: "Heat exchange", value: "Energy-efficient plate heat exchanger (PHE); tubular systems available" },
        { label: "Temperature control", value: "PLC-based control for precise pasteurisation temperature" },
        { label: "Cleaning", value: "Clean-in-Place compatible design" },
        { label: "Holding section", value: "Spiral and vertical holding coils, 1–10 KLPH" },
      ],
    },
  ],
  configurations: [
    {
      title: "Pasteurisation and heat transfer",
      items: [
        "Milk pasteurisation plants — 500 LPH to 20,000 LPH",
        "PHE pasteurisers",
        "Tubular pasteurisation systems",
        "Spiral and vertical holding coils — 1–10 KLPH",
        "Plate heat exchanger (PHE) units",
        "Hot water generation skids",
        "Steam-based heating systems",
      ],
    },
    {
      title: "Processing and separation",
      items: [
        "Milk chillers",
        "Homogenisers",
        "Cream separators",
        "Milk heaters",
      ],
    },
    {
      title: "Ice cream plant equipment",
      items: [
        "Mixing tank — SS304 construction, fitted with agitator",
        "Pasteuriser unit — rapid heating and cooling with PHE",
        "Homogeniser — for a smooth and creamy texture",
        "Ageing tank — precise temperature control at 4°C",
        "Continuous freezer — stable overrun and uniform freezing",
        "Flavour mixing system — inline or batch-type options",
        "Hardening tank or room — for fast product solidification",
        "Clean-in-Place system — for easy cleaning and hygiene maintenance",
        "Refrigeration system — energy-efficient cooling",
        "Control panel — semi-automatic or fully automatic operation",
      ],
    },
  ],
  applications: [
    "Dairy processing plants",
    "Milk chilling centres",
    "Milk pasteurisation lines",
    "Ice cream manufacturing",
    "Beverage and food-processing units",
    "Dairy cooperatives and private dairy brands",
  ],
  gallery: [
    {
      src: "/images/products/milk-pasteurization-plant.webp",
      alt: "Milk pasteurisation plant with stainless steel pipework, plate heat exchanger and mounted control panel",
      caption: "Skid-mounted milk pasteurisation plant with plate heat exchanger and control panel",
      width: 803,
      height: 467,
    },
    {
      src: "/images/products/milk-pasteurization-skid.webp",
      alt: "Pasteurisation skid with enclosed PLC control cabinet and HMI touchscreen",
      caption: "Pasteurisation skid with enclosed PLC control cabinet and HMI",
      width: 798,
      height: 475,
    },
    {
      src: "/images/products/control-panel-automation.webp",
      alt: "PLC control cabinet with HMI touchscreen and indicator lamps on a pasteurisation skid",
      caption: "PLC control cabinet with HMI, mounted on the pasteurisation skid",
      width: 468,
      height: 455,
    },
  ],
  seo: {
    title: "Milk Pasteurisation Plant Manufacturer, India",
    description:
      "Milk pasteurisation plants, PHE and tubular pasteurisers, chillers, homogenisers and cream separators in SS304 / SS316. Capacities from 500 LPH to 20,000 LPH, manufactured in Nashik.",
    keywords: [
      "milk pasteurisation plant manufacturer",
      "milk pasteurization plant manufacturer",
      "PHE pasteuriser manufacturer",
      "milk chiller manufacturer",
      "homogeniser supplier India",
      "cream separator manufacturer",
      "dairy processing equipment India",
    ],
  },
};

/* ===========================================================================
 * 2. PANEER & CHEESE PROCESSING EQUIPMENT
 * =========================================================================== */
const paneerCheese: ProductCategory = {
  slug: "paneer-cheese",
  name: "Paneer & Cheese Processing Equipment",
  shortName: "Paneer & Cheese",
  summary:
    "Paneer making plants, coagulation tanks, manual, pneumatic and hydraulic presses, cutting and crumbling machines and whey collection systems, from 500 LPH to 5,000 LPH.",
  overview: [
    "The Yojit Enterprises paneer making plant is designed for continuous and hygienic paneer production, with precise temperature control, energy-efficient heating and robust stainless steel construction. It suits dairy plants looking for consistent paneer quality with minimal manual handling.",
    "The line is supplied as a compact, skid-mounted arrangement covering milk heating, controlled coagulation, whey separation, pressing and cutting. Optional PLC/HMI automation is available, and capacities run from 500 LPH to 5,000 LPH.",
  ],
  capacity: "500 LPH – 5,000 LPH",
  image: {
    src: "/images/products/paneer-processing-plant.webp",
    alt: "Paneer processing plant with stainless steel coagulation vats, access platform and control panel",
    width: 502,
    height: 778,
  },
  benefits: [
    "Continuous, hygienic production with minimal manual handling",
    "Consistent paneer quality through precise heating and coagulation control",
    "Smooth whey separation and recovery",
    "Compact, skid-mounted footprint that suits existing plant layouts",
    "Easy cleaning and maintenance through a Clean-in-Place compatible design",
    "Press type and automation level selected to match the production method",
  ],
  features: [
    "Fully stainless steel, food-grade construction",
    "PLC/HMI based automation (optional)",
    "Precise milk heating and coagulation control",
    "Smooth whey separation",
    "High-efficiency pumps and pipelines",
    "Compact, skid-mounted design",
    "Easy cleaning and maintenance, Clean-in-Place compatible",
  ],
  specifications: [
    {
      title: "Paneer making plant",
      note: "Utilities and press selection are confirmed against the approved process design for each project.",
      rows: [
        { label: "Capacity", value: "500 LPH to 5,000 LPH" },
        { label: "Material", value: "SS304 / SS316, as per requirement" },
        { label: "Heating system", value: "Steam or electrical" },
        { label: "Coagulation tank", value: "Insulated stainless steel tank with controlled dosing" },
        { label: "Paneer press unit", value: "Manual, pneumatic or hydraulic options" },
        { label: "Paneer moulds", value: "Food-grade, non-stick Teflon moulds — 1 kg, 2 kg and 5 kg" },
        { label: "Whey collection tank", value: "Stainless steel tank with outlet valve" },
        { label: "Control panel", value: "Digital temperature indicators, or PLC automation" },
        { label: "Utilities required", value: "Steam, water, compressed air and electricity" },
      ],
    },
  ],
  configurations: [
    {
      title: "Paneer plant and pressing",
      items: [
        "Paneer making plants — automatic or semi-automatic",
        "Paneer pressing machines — manual, pneumatic or hydraulic",
        "Coagulation tanks — insulated, with controlled dosing",
        "Whey collection systems",
      ],
    },
    {
      title: "Cutting, forming and moulds",
      items: [
        "Paneer cutting machines",
        "Paneer crumbling machines",
        "Teflon paneer moulds — 1 kg, 2 kg and 5 kg",
      ],
    },
    {
      title: "Automation options",
      items: [
        "Digital temperature indicators",
        "PLC/HMI based automation",
      ],
    },
  ],
  applications: ["Paneer", "Chhena", "Diet paneer", "Value-added dairy products"],
  gallery: [
    {
      src: "/images/products/paneer-processing-plant.webp",
      alt: "Paneer processing plant with stainless steel coagulation vats, access stairs and control panel",
      caption: "Paneer processing line with coagulation vats, access platform and control panel",
      width: 502,
      height: 778,
    },
    {
      src: "/images/products/dairy-products-range.webp",
      alt: "Range of dairy products including paneer, cheese, butter, curd and milk",
      caption: "Paneer, cheese and value-added dairy products the equipment is designed to produce",
      width: 610,
      height: 380,
    },
  ],
  seo: {
    title: "Paneer Processing Plant Manufacturer, India",
    description:
      "Paneer making plants, paneer presses (manual, pneumatic, hydraulic), cutting and crumbling machines, Teflon moulds, coagulation tanks and whey collection systems in SS304 / SS316.",
    keywords: [
      "paneer processing plant manufacturer",
      "paneer making plant manufacturer",
      "paneer press machine manufacturer",
      "cheese processing equipment India",
      "paneer cutting machine supplier",
      "coagulation tank manufacturer",
    ],
  },
};

/* ===========================================================================
 * 3. STORAGE & HANDLING SYSTEMS
 * =========================================================================== */
const storageHandling: ProductCategory = {
  slug: "storage-handling",
  name: "Storage & Handling Systems",
  shortName: "Storage & Handling",
  summary:
    "Milk storage silos from 5 KL to 100 KL, horizontal and vertical tanks from 500 L to 40,000 L, balance tanks, process vessels and road milk tankers.",
  overview: [
    "Yojit Enterprises manufactures milk storage tanks and silos designed for safe, hygienic and temperature-controlled bulk milk storage, for dairy plants of all capacities. Vessels are made from food-grade SS304 / SS316 with a smooth internal finish for easy cleaning.",
    "Tanks are fully welded for leak-free operation and are available in insulated and non-insulated models, in vertical or horizontal configurations, with a Clean-in-Place spray ball system fitted as standard.",
  ],
  capacity: "5 KL – 100 KL silos",
  image: {
    src: "/images/products/milk-storage-silos.webp",
    alt: "Row of vertical stainless steel milk storage silos installed outdoors with access ladder and railing",
    width: 667,
    height: 829,
  },
  benefits: [
    "Safe, temperature-controlled bulk storage for milk, cream and liquid dairy products",
    "Smooth internal finish that supports easy cleaning and hygiene",
    "Fully welded construction for leak-free operation",
    "Clean-in-Place friendly design with a spray ball system",
    "Insulated and non-insulated models to suit the duty",
    "Durable structure engineered for a long service life",
  ],
  features: [
    "Made from food-grade SS304 / SS316",
    "Smooth internal finish for easy cleaning and hygiene",
    "Available as vertical or horizontal storage units",
    "Suitable for milk, cream and liquid dairy products",
    "Available in insulated and non-insulated models",
    "Fully welded construction for leak-free operation",
    "Clean-in-Place friendly design with spray ball system",
    "Durable structure with a long service life",
  ],
  specifications: [
    {
      title: "Milk storage silos",
      rows: [
        { label: "Capacity", value: "5 KL to 100 KL" },
        { label: "Material", value: "SS304 / SS316" },
        { label: "Construction", value: "Single or double jacket options" },
        { label: "Insulation", value: "PUF insulation, 50–100 mm" },
        { label: "Mounting", value: "Leg-supported or skirt-supported" },
        { label: "Top design", value: "Conical or dish-shaped roof" },
        { label: "Bottom", value: "5° to 15° conical slope for full drain" },
        {
          label: "Accessories",
          value:
            "Manhole (top or side), level indicator (capacitive or float type), temperature sensor, Clean-in-Place spray ball, stainless steel ladder and safety railing, air vent with filter",
        },
      ],
    },
    {
      title: "Horizontal / vertical milk storage tanks",
      rows: [
        { label: "Capacity", value: "500 L to 40,000 L" },
        { label: "Design", value: "Cylindrical, horizontal or vertical" },
        { label: "Material", value: "SS304 / SS316, mirror or matt finish" },
        { label: "Mounted on", value: "Stainless steel tubular stands or legs" },
        { label: "Cooling options", value: "Direct expansion (DX), or water / glycol chilling jacket" },
        { label: "Insulation", value: "PUF insulated, 40–80 mm" },
        {
          label: "Fittings include",
          value:
            "Inlet and outlet ports, manhole with gasket, Clean-in-Place rotary spray ball, thermowell with digital thermometer, drain valve (butterfly or stainless steel ball valve)",
        },
      ],
    },
  ],
  configurations: [
    {
      title: "Silos and bulk storage",
      items: [
        "Milk storage silos — 5 KL to 100 KL",
        "Single or double jacket construction",
        "Leg-supported or skirt-supported mounting",
      ],
    },
    {
      title: "Tanks and vessels",
      items: [
        "Horizontal storage tanks — 500 L to 40,000 L",
        "Vertical storage tanks — 500 L to 40,000 L",
        "Balance tanks",
        "Process vessels",
      ],
    },
    {
      title: "Transport",
      items: ["Road milk tankers"],
    },
  ],
  applications: [
    "Bulk raw milk storage",
    "Chilled milk storage in dairy plants",
    "Cream and liquid dairy product storage",
    "Milk chilling centres and bulk milk cooling",
    "Balance and buffer duty on processing lines",
    "Road transport of milk",
  ],
  gallery: [
    {
      src: "/images/products/milk-storage-silos.webp",
      alt: "Vertical stainless steel milk storage silos installed outdoors with access ladder and safety railing",
      caption: "Vertical milk storage silos with access ladder and safety railing",
      width: 667,
      height: 829,
    },
  ],
  seo: {
    title: "Milk Storage Silo Manufacturer — 5 KL to 100 KL",
    description:
      "Milk storage silos from 5 KL to 100 KL and horizontal or vertical milk storage tanks from 500 L to 40,000 L in SS304 / SS316, with PUF insulation and Clean-in-Place spray balls.",
    keywords: [
      "milk storage silo manufacturer",
      "milk storage tank manufacturer",
      "insulated milk tank supplier",
      "balance tank manufacturer",
      "road milk tanker manufacturer",
      "dairy process vessel India",
    ],
  },
};

/* ===========================================================================
 * 4. CIP SYSTEMS
 * =========================================================================== */
const cipSystems: ProductCategory = {
  slug: "cip-systems",
  name: "CIP (Clean-in-Place) Systems",
  shortName: "CIP Systems",
  summary:
    "Single, two, three and four-tank Clean-in-Place systems in manual, semi-automatic and PLC-automatic models, including skid-mounted units, from 500 LPH to 20,000 LPH.",
  overview: [
    "Yojit Enterprises designs and manufactures Clean-in-Place systems engineered to support consistent hygiene, improved productivity and reduced operational downtime in dairy and food-processing plants.",
    "The units clean pipelines, pasteurisers, tanks, separators, homogenisers and other process equipment without dismantling, which saves time, water, chemicals and labour. Systems are available in single, two, three and four-tank configurations and in skid-mounted compact form.",
  ],
  capacity: "500 LPH – 20,000 LPH",
  image: {
    src: "/images/products/cip-system.webp",
    alt: "Skid-mounted Clean-in-Place system with two control panels, chemical tanks and centrifugal pumps",
    width: 600,
    height: 432,
  },
  benefits: [
    "Standardised, repeatable cleaning cycles across the plant",
    "Reduced manual cleaning labour",
    "Supports improved product quality and shelf life",
    "Less downtime between production runs, which supports plant productivity",
    "Lower chemical and water consumption",
    "Low maintenance and high reliability in daily use",
  ],
  features: [
    "Fully automated cleaning cycles with PLC/HMI based control",
    "Multi-tank design — caustic tank, acid tank, hot water tank and rinse water tank",
    "High-efficiency centrifugal pumps for precise flow and turbulence",
    "SS304 / SS316 construction for durability and hygiene",
    "Heat exchanger for chemical heating",
    "Digital flow, temperature and conductivity monitoring",
    "Low chemical and water consumption",
    "Suitable for single-line and multi-line Clean-in-Place duty",
  ],
  specifications: [
    {
      title: "CIP system",
      note: "Cycle times, chemical concentrations and validation protocols are agreed with the customer's quality team for each installation.",
      rows: [
        { label: "Capacity range", value: "500 LPH to 20,000 LPH" },
        {
          label: "Configurations",
          value: "Single-tank, two-tank, three-tank and four-tank",
        },
        { label: "Control", value: "Manual, semi-automatic or PLC-automatic models" },
        { label: "Construction", value: "SS304 / SS316; SS304 centrifugal CIP pumps" },
        { label: "Layout", value: "Floor-standing, or skid-mounted compact systems" },
        { label: "Chemical heating", value: "Heat exchanger for chemical heating" },
        { label: "Instrumentation", value: "Digital flow, temperature and conductivity monitoring" },
        { label: "Customisation", value: "Custom-designed CIP plants as per client requirements" },
      ],
    },
  ],
  configurations: [
    {
      title: "Tank configurations",
      items: [
        "Single-tank CIP systems",
        "Two-tank CIP systems",
        "Three-tank CIP systems",
        "Four-tank CIP systems",
      ],
    },
    {
      title: "Control and layout",
      items: [
        "Manual models",
        "Semi-automatic models",
        "PLC-automatic models with HMI",
        "Skid-mounted compact systems",
        "SS304 centrifugal CIP pumps",
      ],
    },
    {
      title: "Cycle sequence",
      items: [
        "Pre-rinse",
        "Hot caustic cycle",
        "Intermediate rinse",
        "Acid cycle",
        "Final rinse",
        "Sanitisation",
        "Automatic return-flow monitoring",
      ],
    },
  ],
  applications: [
    "Milk pasteurisation lines",
    "Storage tanks and silos",
    "Paneer, curd and ghee plants",
    "Clean-in-Place duty for UHT lines",
    "Beverage and food-processing plants",
  ],
  gallery: [
    {
      src: "/images/products/cip-system.webp",
      alt: "Skid-mounted Clean-in-Place system with control panels, chemical tanks and centrifugal pumps",
      caption: "Skid-mounted Clean-in-Place system with control panels and chemical tanks",
      width: 600,
      height: 432,
    },
    {
      src: "/images/products/pipeline-valve-manifold.webp",
      alt: "Stainless steel valve manifold with pneumatically actuated butterfly valves on a process line",
      caption: "Valve manifold on a Clean-in-Place and product-transfer circuit",
      width: 716,
      height: 417,
    },
  ],
  seo: {
    title: "CIP System Manufacturer — Clean-in-Place Systems",
    description:
      "Clean-in-Place systems in single, two, three and four-tank configurations. Manual, semi-automatic and PLC-automatic models, including skid-mounted units, from 500 LPH to 20,000 LPH.",
    keywords: [
      "CIP system manufacturer",
      "clean in place system manufacturer India",
      "skid mounted CIP system",
      "dairy CIP plant supplier",
      "three tank CIP system",
      "automatic CIP system manufacturer",
    ],
  },
};

/* ===========================================================================
 * 5. PACKAGING MACHINERY
 * =========================================================================== */
const packagingMachinery: ProductCategory = {
  slug: "packaging-machinery",
  name: "Packaging Machinery",
  shortName: "Packaging Machinery",
  summary:
    "Packaging lines for milk, curd, paneer, ghee, butter, cheese and powder, plus end-of-line, quality-control and auxiliary equipment.",
  overview: [
    "Yojit Enterprises supplies packaging machinery covering the full dairy product range — milk pouches and bottles, curd and yogurt cups, paneer vacuum packs, ghee jars and tins, butter and cheese, and milk powder.",
    "Lines can be completed with end-of-line equipment, inline quality-control equipment and the auxiliary utilities a packing hall needs. Machines are selected and configured around the customer's product, pack format and throughput.",
  ],
  image: {
    src: "/images/products/packaging-machine.webp",
    alt: "Automatic dairy packaging machine with filling station, conveyor and hopper",
    width: 415,
    height: 326,
  },
  benefits: [
    "One supplier across the packing hall, from filling through to palletising support",
    "Machine selection matched to the product, pack format and required throughput",
    "Formats available for pouch, bottle, cup, jar, tin, vacuum pack and pouch-fill-seal",
    "Inline quality-control equipment available for weight and foreign-body checks",
    "Auxiliary utilities such as compressed air and nitrogen supplied alongside the line",
    "Coding, labelling and end-of-line packing integrated with the filling equipment",
  ],
  features: [
    "Single and double-line milk pouch packing",
    "Rotary and linear cup filling and sealing",
    "Nitrogen flushing for extended shelf life on cup-sealed products",
    "Servo-based and volumetric ghee filling, with hot-fill capability",
    "Vacuum packing for paneer in single and double-chamber machines",
    "Multi-head weighing and auger filling for powder",
    "Form-fill-seal pouch machines for powder",
    "End-of-line shrink wrapping, carton erecting, taping and stretch wrapping",
  ],
  specifications: [
    {
      title: "Selection guide",
      note: "Machine models, output rates and pack sizes are quoted against the customer's product, pack format and required throughput. Contact the engineering team with your specification.",
      rows: [
        { label: "Milk", value: "Pouch packing, bottle filling and capping, rotary filling lines, crate shrink wrapping" },
        { label: "Curd, yogurt and lassi", value: "Cup filling and sealing, bottle filling and capping, blister packing, nitrogen flushing cup sealer" },
        { label: "Paneer", value: "Vacuum packing (single or double chamber), cutting and cubing, hydraulic or pneumatic presses" },
        { label: "Ghee", value: "Servo-based or volumetric filling, jar and bottle capping, tin seaming, hot filling" },
        { label: "Butter and cheese", value: "Butter wrapping, butter cutting and slicing, cheese block cutting and packing" },
        { label: "Powder", value: "Multi-head weigher packing, semi-automatic auger filling, form-fill-seal pouch machines, bottle filling" },
        { label: "End-of-line", value: "Shrink wrapping, carton taping, carton erecting and sealing, stretch wrapping" },
      ],
    },
  ],
  configurations: [
    {
      title: "Milk packaging machinery",
      items: [
        "Milk pouch packing machine — single or double line",
        "Milk bottle filling and capping machine",
        "High-speed rotary bottle filling line",
        "Shrink wrapping machine for milk crates",
      ],
    },
    {
      title: "Curd, yogurt and lassi packaging machinery",
      items: [
        "Curd cup filling and sealing machine — rotary or linear",
        "Lassi bottle filling and capping machine",
        "Yogurt cup or blister packing machine",
        "Nitrogen flushing cup sealer",
      ],
    },
    {
      title: "Paneer packaging machinery",
      items: [
        "Paneer vacuum packing machine — single or double chamber",
        "Paneer cutting and cubing machine",
        "Paneer press — hydraulic or pneumatic",
      ],
    },
    {
      title: "Ghee packaging machinery",
      items: [
        "Ghee filling machine — servo-based or volumetric",
        "Ghee jar or bottle capping machine",
        "Ghee tin seaming machine",
        "Hot filling system for ghee",
      ],
    },
    {
      title: "Butter & cheese packaging machinery",
      items: [
        "Butter wrapping machine",
        "Butter cutting and slicing machine",
        "Cheese block cutting and packing machine",
      ],
    },
    {
      title: "Powder packaging machinery",
      items: [
        "Milk powder packing machine — multi-head weigher",
        "Semi-automatic auger filler",
        "Fully automatic form-fill-seal pouch machine",
        "Powder bottle filling line",
      ],
    },
    {
      title: "End-of-line packaging machinery",
      items: [
        "Shrink wrapping machine",
        "Carton taping machine",
        "Carton erector and sealing machine",
        "Stretch wrapping machine",
      ],
    },
    {
      title: "Quality control & utility equipment",
      items: [
        "Clean-in-Place system",
        "Online weigh checker",
        "Metal detector",
        "UV steriliser for packaging material",
      ],
    },
    {
      title: "Auxiliary packaging equipment",
      items: [
        "Conveyors — belt, slat or roller",
        "Date and batch coding machine",
        "Labelling machine — sticker or wraparound",
        "Air compressor and nitrogen generator for the packaging line",
      ],
    },
  ],
  applications: [
    "Liquid milk packing halls",
    "Curd, yogurt and lassi packing lines",
    "Paneer and cheese packing",
    "Ghee filling and tinning",
    "Milk powder packing",
    "End-of-line packing and despatch",
  ],
  gallery: [
    {
      src: "/images/products/packaging-machine.webp",
      alt: "Automatic dairy packaging machine with filling station, conveyor and product hopper",
      caption: "Automatic dairy packaging machine with filling station and conveyor",
      width: 415,
      height: 326,
    },
  ],
  seo: {
    title: "Dairy Packaging Machinery — Milk, Curd & Paneer",
    description:
      "Dairy packaging machinery for milk pouches and bottles, curd and yogurt cups, paneer vacuum packs, ghee filling and tin seaming, butter, cheese and milk powder, plus end-of-line equipment.",
    keywords: [
      "dairy packaging machinery",
      "milk pouch packing machine",
      "curd cup filling machine",
      "paneer vacuum packing machine",
      "ghee filling machine",
      "milk powder packing machine",
    ],
  },
};

/* ===========================================================================
 * 6. FABRICATION & PIPELINE WORK
 * =========================================================================== */
const fabricationPipelines: ProductCategory = {
  slug: "fabrication-pipelines",
  name: "Fabrication & Pipeline Work",
  shortName: "Fabrication & Pipelines",
  summary:
    "SS304 / SS316 fabrication and on-site hygienic pipeline installation with GTAW/TIG welding, argon purging, 180–240 grit internal polish and full test documentation.",
  overview: [
    "Yojit Enterprises carries out SS304 / SS316 fabrication and hygienic pipeline work for dairy, food, beverage and industrial applications. Work covers shop fabrication of spools and skids through to on-site installation and commissioning.",
    "Welding is by GTAW/TIG with argon purging for full penetration, and lines are finished to a hygienic, food-grade standard. Each installation is hydro tested, pressure tested and leak tested, and handed over with as-built drawings and QC reports.",
  ],
  capacity: '1" to 6" OD',
  image: {
    src: "/images/products/stainless-steel-pipeline.webp",
    alt: "Installed stainless steel dairy pipeline with polished bends running along a plant wall",
    width: 698,
    height: 404,
  },
  benefits: [
    "Leak-proof, vibration-free pipeline layouts",
    "Hygienic, food-grade internal finish that supports Clean-in-Place effectiveness",
    "Full-penetration welds achieved through argon purging",
    "Traceable material — SS304 / SS316 supplied with mill test certificate",
    "Documented testing: hydro test, pressure test and leak test",
    "As-built drawings and QC reports handed over on completion",
  ],
  features: [
    "Complete SS304 / SS316 fabrication",
    "On-site pipeline installation",
    "TIG/GTAW welding with argon purging for full penetration",
    "Hygienic and food-grade finishing",
    "Leak-proof, vibration-free layout",
    "High-pressure compatible design",
    "Skilled fabrication and assembly team",
    "Project execution and commissioning support",
  ],
  specifications: [
    {
      title: "Fabrication & pipeline specifications",
      rows: [
        { label: "Material grade", value: "SS304 / SS316, supplied with mill test certificate" },
        { label: "Pipe sizes", value: '1" to 6" OD (custom sizes available)' },
        { label: "Fittings", value: "TC, SMS and IDF fittings; bends, reducers, tees, valves and clamps" },
        { label: "Welding process", value: "GTAW/TIG with argon purging" },
        { label: "Surface finish", value: "180–240 grit internal polish" },
        { label: "Testing", value: "Hydro test, pressure test and leak test" },
        { label: "Support system", value: "Stainless steel or mild steel clamps with rubber linings" },
        { label: "Documentation", value: "As-built drawings and QC reports" },
      ],
    },
  ],
  configurations: [
    {
      title: "Scope of work",
      items: [
        "Shop fabrication of pipe spools and skids",
        "On-site pipeline installation and modification",
        "Tank and vessel fabrication",
        "Pipe support and clamping systems",
        "Commissioning support",
      ],
    },
    {
      title: "Testing & documentation",
      items: [
        "Hydro testing",
        "Pressure testing",
        "Leak testing",
        "As-built drawings",
        "QC reports",
        "Material mill test certificates",
      ],
    },
  ],
  applications: [
    "Milk-processing pipelines",
    "Pasteuriser and PHE lines",
    "Refrigerant lines",
    "Storage tank connections",
    "Boiler and steam line connections",
    "Clean-in-Place and hot water circuits",
    "Product transfer lines",
  ],
  gallery: [
    {
      src: "/images/products/stainless-steel-pipeline.webp",
      alt: "Installed stainless steel dairy pipeline with polished bends running along a plant wall",
      caption: "Installed stainless steel process pipeline with polished bends",
      width: 698,
      height: 404,
    },
    {
      src: "/images/products/pipeline-valve-manifold.webp",
      alt: "Stainless steel valve manifold with pneumatically actuated butterfly valves",
      caption: "Valve manifold with pneumatically actuated butterfly valves",
      width: 716,
      height: 417,
    },
    {
      src: "/images/products/pipeline-fabrication-spools.webp",
      alt: "Fabricated stainless steel pipe spools with TC ferrule ends laid out in the workshop",
      caption: "Fabricated pipe spools with TC ferrule ends, ready for installation",
      width: 542,
      height: 345,
    },
  ],
  seo: {
    title: "SS Dairy Pipeline Fabrication — SS304 / SS316",
    description:
      'SS304 / SS316 fabrication and on-site hygienic dairy pipeline installation. GTAW/TIG welding with argon purging, 1" to 6" OD, 180–240 grit internal polish, hydro and leak testing.',
    keywords: [
      "SS dairy pipeline fabrication",
      "stainless steel fabrication Nashik",
      "dairy pipeline installation India",
      "TIG welding pipeline contractor",
      "food grade pipeline fabrication",
      "SS316 fabrication services",
    ],
  },
};

/* ===========================================================================
 * 7. SS304 / SS316 DAIRY FITTINGS
 * =========================================================================== */
const dairyFittings: ProductCategory = {
  slug: "dairy-fittings",
  name: "SS304 / SS316 Dairy Fittings",
  shortName: "Dairy Fittings",
  summary:
    "Bends, tees, crosses, reducers, TC ferrules and unions, SMS and IDF unions, valves, spray balls, sight glasses, filters, strainers and clamps in SS304 / SS316.",
  overview: [
    "Stainless steel dairy fittings designed for hygienic, leak-proof and long-life performance in milk processing and food-grade applications, manufactured to international dairy standards.",
    "The range covers the full set of line components — bends and elbows, tees and crosses, reducers, ferrules and unions, valves, spray balls, sight glasses, filters, strainers and clamps — in SS304 and SS316, with a smooth internal finish for Clean-in-Place compatibility.",
  ],
  image: {
    src: "/images/products/fittings/tee-with-tc-ferrules.webp",
    alt: "Polished stainless steel equal tee with Tri-Clamp ferrule ends",
    width: 205,
    height: 165,
  },
  benefits: [
    "Hygienic, corrosion-resistant construction suited to dairy duty",
    "Smooth internal finish that supports Clean-in-Place compatibility",
    "Leak-proof and pressure-resistant joints",
    "Interchangeable with TC, SMS and IDF line standards",
    "Available across the full range of line components from one supplier",
    "Suitable for all dairy and food-processing lines",
  ],
  features: [
    "Premium SS304 / SS316 material",
    "Hygienic, corrosion-resistant construction",
    "Smooth internal finish for Clean-in-Place compatibility",
    "Leak-proof and pressure-resistant",
    "Suitable for all dairy and food-processing lines",
    "Manufactured to international dairy standards",
  ],
  specifications: [
    {
      title: "Dairy fittings",
      note: "Sizes and connection standards are supplied to match the customer's existing line.",
      rows: [
        { label: "Material", value: "SS304 / SS316" },
        { label: "Connection standards", value: "TC (Tri-Clamp), SMS and IDF" },
        { label: "Internal finish", value: "Smooth, Clean-in-Place compatible" },
        { label: "Bends and elbows", value: "45°, 90° and 180°" },
        { label: "Reducers", value: "Concentric and eccentric" },
        { label: "Valves", value: "Butterfly valves, non-return valves (NRV), ball valves" },
        { label: "Spray balls", value: "Static and rotary" },
        { label: "Line accessories", value: "Sight glasses, filters, strainers and pipe clamps" },
      ],
    },
  ],
  configurations: [
    {
      title: "Bends, tees and reducers",
      items: [
        "Bends and elbows — 45°, 90° and 180°",
        "Equal and reducing tees",
        "Cross fittings",
        "Lateral (Y) tees",
        "Concentric and eccentric reducers",
      ],
    },
    {
      title: "Ferrules, unions and clamps",
      items: [
        "TC ferrules and unions",
        "SMS unions",
        "IDF unions",
        "Threaded adapters",
        "Pipe clamps and TC clamps",
      ],
    },
    {
      title: "Valves and line accessories",
      items: [
        "Butterfly valves",
        "Non-return valves (NRV)",
        "Ball valves",
        "Static and rotary spray balls",
        "Sight glasses",
        "Filters and strainers",
      ],
    },
  ],
  applications: [
    "Milk-processing lines",
    "Pasteuriser and PHE connections",
    "Tank and silo connections",
    "Clean-in-Place circuits",
    "Product transfer lines",
    "Food and beverage processing lines",
  ],
  gallery: [
    { src: "/images/products/fittings/bend-90-degree-long-radius.webp", alt: "Stainless steel 90 degree long radius bend, weld ends", caption: "90° long radius bend — weld ends", width: 175, height: 160 },
    { src: "/images/products/fittings/bend-90-degree-tc-ends.webp", alt: "Stainless steel 90 degree bend with Tri-Clamp ferrule ends", caption: "90° bend — TC ferrule ends", width: 202, height: 177 },
    { src: "/images/products/fittings/u-bend-180-degree-tc.webp", alt: "Stainless steel 180 degree U-bend with Tri-Clamp ends and centre outlet", caption: "180° U-bend with TC ends and centre outlet", width: 198, height: 220 },
    { src: "/images/products/fittings/u-bend-180-degree.webp", alt: "Stainless steel 180 degree U-bend with Tri-Clamp ferrule ends", caption: "180° U-bend — TC ferrule ends", width: 154, height: 177 },
    { src: "/images/products/fittings/equal-tee.webp", alt: "Polished stainless steel equal tee with weld ends", caption: "Equal tee — weld ends", width: 200, height: 165 },
    { src: "/images/products/fittings/tee-with-tc-ferrules.webp", alt: "Stainless steel equal tee with Tri-Clamp ferrule ends", caption: "Equal tee — TC ferrule ends", width: 205, height: 165 },
    { src: "/images/products/fittings/cross-fitting.webp", alt: "Stainless steel four-way cross fitting", caption: "Four-way cross fitting", width: 159, height: 143 },
    { src: "/images/products/fittings/lateral-y-tee.webp", alt: "Stainless steel lateral Y-tee fitting", caption: "Lateral (Y) tee", width: 148, height: 177 },
    { src: "/images/products/fittings/concentric-reducer.webp", alt: "Stainless steel concentric reducer", caption: "Concentric reducer", width: 177, height: 157 },
    { src: "/images/products/fittings/tc-ferrule.webp", alt: "Stainless steel Tri-Clamp ferrule", caption: "TC ferrule", width: 132, height: 168 },
    { src: "/images/products/fittings/tc-ferrule-flange.webp", alt: "Stainless steel Tri-Clamp ferrule with flange", caption: "TC ferrule with flange", width: 174, height: 146 },
    { src: "/images/products/fittings/threaded-tc-adapter.webp", alt: "Stainless steel threaded Tri-Clamp adapter", caption: "Threaded TC adapter", width: 138, height: 163 },
    { src: "/images/products/fittings/tc-clamp.webp", alt: "Stainless steel Tri-Clamp pipe clamp with wing nut", caption: "TC pipe clamp", width: 192, height: 162 },
    { src: "/images/products/fittings/sight-glass.webp", alt: "Stainless steel inline sight glass with clamp connection", caption: "Inline sight glass", width: 171, height: 181 },
    { src: "/images/products/fittings/stainless-steel-tubes.webp", alt: "Bundle of polished stainless steel dairy tubes", caption: "Polished stainless steel dairy tubes", width: 202, height: 180 },
  ],
  seo: {
    title: "SS304 / SS316 Dairy Fittings Supplier",
    description:
      "SS304 / SS316 dairy fittings: 45°, 90° and 180° bends, tees, crosses, concentric and eccentric reducers, TC, SMS and IDF unions, butterfly valves, spray balls, sight glasses and clamps.",
    keywords: [
      "SS304 dairy fittings supplier",
      "SS316 dairy fittings manufacturer",
      "TC ferrule supplier India",
      "dairy butterfly valve supplier",
      "CIP spray ball manufacturer",
      "SMS IDF union supplier",
    ],
  },
};

/* ===========================================================================
 * 8. AUTOMATION & ELECTRICAL SYSTEMS
 * =========================================================================== */
const automationElectrical: ProductCategory = {
  slug: "automation-electrical",
  name: "Automation & Electrical Systems",
  shortName: "Automation & Electrical",
  summary:
    "PLC control panels, MCC panels, automatic cycle control with safety interlocks, and process instrumentation and sensors.",
  overview: [
    "Yojit Enterprises builds the control and electrical scope that goes with its process equipment — PLC control panels, motor control centre (MCC) panels, automatic cycle control with safety interlocks, and the instrumentation that the process depends on.",
    "Panels are supplied with the plant they control, so the sequence logic, interlocks and instrument selection are engineered against the same process design as the mechanical scope.",
  ],
  image: {
    src: "/images/products/control-panel-automation.webp",
    alt: "PLC control cabinet with HMI touchscreen, indicator lamps and control switches on a process skid",
    width: 468,
    height: 455,
  },
  benefits: [
    "Control logic engineered against the same process design as the equipment",
    "Automatic cycle control with safety interlocks built into the sequence",
    "Consistent, repeatable operation shift to shift",
    "Reliable instrumentation and sensors selected for the duty",
    "Semi-automatic and fully automatic operating modes",
    "Single point of responsibility for mechanical and control scope",
  ],
  features: [
    "PLC control panels",
    "MCC (motor control centre) panels",
    "Automatic cycle control with safety interlocks",
    "Reliable instrumentation and sensors",
    "HMI-based operator interface",
    "Semi-automatic or fully automatic operation",
  ],
  specifications: [
    {
      title: "Automation & electrical scope",
      note: "Panel ratings, PLC make and instrument selection are agreed with the customer at the design stage.",
      rows: [
        { label: "Control panels", value: "PLC control panels with HMI operator interface" },
        { label: "Power distribution", value: "MCC (motor control centre) panels" },
        { label: "Sequence control", value: "Automatic cycle control with safety interlocks" },
        { label: "Instrumentation", value: "Temperature, level, flow and conductivity instrumentation and sensors" },
        { label: "Operating modes", value: "Semi-automatic or fully automatic" },
        { label: "Integration", value: "Supplied with the process equipment it controls" },
      ],
    },
  ],
  configurations: [
    {
      title: "Panels",
      items: [
        "PLC control panels",
        "MCC panels",
        "Operator HMI panels",
      ],
    },
    {
      title: "Control functions",
      items: [
        "Automatic cycle control",
        "Safety interlocks",
        "Temperature control for pasteurisation and heating duty",
        "Clean-in-Place cycle sequencing",
      ],
    },
    {
      title: "Instrumentation",
      items: [
        "Temperature sensors and thermowells",
        "Level indicators — capacitive or float type",
        "Flow measurement",
        "Conductivity monitoring for Clean-in-Place",
      ],
    },
  ],
  applications: [
    "Milk pasteurisation plants",
    "Paneer and cheese processing lines",
    "Clean-in-Place systems",
    "Storage tanks and silos",
    "Packaging lines",
    "Complete turnkey dairy plants",
  ],
  gallery: [
    {
      src: "/images/products/control-panel-automation.webp",
      alt: "PLC control cabinet with HMI touchscreen, indicator lamps and control switches",
      caption: "PLC control cabinet with HMI, supplied with the process skid",
      width: 468,
      height: 455,
    },
    {
      src: "/images/products/milk-pasteurization-skid.webp",
      alt: "Pasteurisation skid with enclosed control cabinet and stainless steel pipework",
      caption: "Pasteurisation skid with integrated control cabinet",
      width: 798,
      height: 475,
    },
  ],
  seo: {
    title: "PLC & MCC Control Panels for Dairy Plants",
    description:
      "PLC control panels, MCC panels, automatic cycle control with safety interlocks and process instrumentation for dairy plants, supplied with the process equipment they control.",
    keywords: [
      "PLC control panel dairy plant",
      "MCC panel manufacturer Nashik",
      "dairy plant automation India",
      "dairy process instrumentation supplier",
      "CIP automation panel",
    ],
  },
};

/* ===========================================================================
 * EXPORTS
 * =========================================================================== */

/** Ordered catalogue. Order drives the homepage grid and products overview. */
export const productCatalogue: ProductCategory[] = [
  milkProcessing,
  paneerCheese,
  storageHandling,
  cipSystems,
  packagingMachinery,
  fabricationPipelines,
  dairyFittings,
  automationElectrical,
];

export function getProduct(slug: string): ProductCategory | undefined {
  return productCatalogue.find((p) => p.slug === slug);
}

/** Sibling categories for the "Related products" strip. */
export function getRelatedProducts(slug: string, count = 3): ProductCategory[] {
  const index = productCatalogue.findIndex((p) => p.slug === slug);
  if (index === -1) return productCatalogue.slice(0, count);
  const rotated = [
    ...productCatalogue.slice(index + 1),
    ...productCatalogue.slice(0, index),
  ];
  return rotated.slice(0, count);
}

/**
 * Homepage "Featured solutions" — the four solutions with the strongest
 * photography and the clearest capacity story in the brochure.
 */
export const featuredSolutions = [
  {
    slug: "milk-processing",
    title: "Milk Pasteurisation Plants",
    description:
      "Skid-mounted pasteurisation plants with an energy-efficient plate heat exchanger and PLC-based temperature control, built for hygienic continuous operation.",
    capacity: "500 LPH – 20,000 LPH",
    features: [
      "Fully automatic or semi-automatic",
      "Energy-efficient PHE",
      "PLC temperature control",
      "Clean-in-Place compatible",
    ],
    image: {
      src: "/images/products/milk-pasteurization-plant.webp",
      alt: "Skid-mounted milk pasteurisation plant with plate heat exchanger and control panel",
      width: 803,
      height: 467,
    },
  },
  {
    slug: "paneer-cheese",
    title: "Paneer Processing Plants",
    description:
      "Compact, skid-mounted paneer lines covering controlled heating, coagulation, whey separation and pressing, with optional PLC/HMI automation.",
    capacity: "500 LPH – 5,000 LPH",
    features: [
      "Steam or electrical heating",
      "Insulated coagulation tank",
      "Manual, pneumatic or hydraulic press",
      "Teflon moulds — 1, 2 and 5 kg",
    ],
    image: {
      src: "/images/products/paneer-processing-plant.webp",
      alt: "Paneer processing plant with stainless steel coagulation vats and control panel",
      width: 502,
      height: 778,
    },
  },
  {
    slug: "storage-handling",
    title: "Milk Storage Silos",
    description:
      "Fully welded, food-grade silos with PUF insulation, conical drain slope and a Clean-in-Place spray ball, supplied with level and temperature instrumentation.",
    capacity: "5 KL – 100 KL",
    features: [
      "Single or double jacket",
      "PUF insulation, 50–100 mm",
      "Leg or skirt supported",
      "Ladder and safety railing",
    ],
    image: {
      src: "/images/products/milk-storage-silos.webp",
      alt: "Vertical stainless steel milk storage silos with access ladder and safety railing",
      width: 667,
      height: 829,
    },
  },
  {
    slug: "cip-systems",
    title: "Automated CIP Systems",
    description:
      "Multi-tank Clean-in-Place systems with PLC/HMI cycle control, chemical heating and digital flow, temperature and conductivity monitoring.",
    capacity: "500 LPH – 20,000 LPH",
    features: [
      "Single to four-tank configurations",
      "Manual, semi-auto or PLC-auto",
      "Skid-mounted option",
      "Return-flow monitoring",
    ],
    image: {
      src: "/images/products/cip-system.webp",
      alt: "Skid-mounted Clean-in-Place system with control panels and chemical tanks",
      width: 600,
      height: 432,
    },
  },
] as const;
