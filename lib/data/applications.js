import {
  Cpu,
  Car,
  Flame,
  Wrench,
  Pickaxe,
  Train,
  Zap,
  Factory,
  Beaker,
  PlugZap,
  Shield,
  Building2,
  Mountain,
  Activity,
} from "lucide-react";

export const applicationsData = [
  {
    slug: "foundry",
    name: "Foundry",
    shortDesc:
      "Fast chemistry checks to control the melt and avoid rejected castings.",
    icon: "Flame",
    image: "/images/applications/foundry.webp",
    content:
      "In a foundry, the chemistry of the melt decides the quality of the casting. Checking it quickly lets you correct the melt before you pour.\n\nHow our analyzers help\n- OES spectrometers (W4, W5, W6, M5) give the full composition of steel, cast iron and non-ferrous alloys in seconds.\n- Carbon/sulfur analyzers confirm carbon and sulfur in cast iron and steel, and the ONH-2018 measures oxygen, nitrogen and hydrogen.\n- The portable SP6 and the handheld JX5/JX6 check incoming scrap and finished castings.\n\nTell us your alloys and daily sample count, and we will recommend the right model.",
    benefits: [],
    relatedProducts: ["oes-spectrometer", "carbon-sulfur-onh-analyzer", "mobile-metal-analyzer"],
  },
  {
    slug: "metal",
    name: "Metal",
    shortDesc:
      "Composition analysis for steel, stainless, aluminum, copper and other alloys.",
    icon: "Factory",
    image: "/images/applications/metal.webp",
    content:
      "Metal producers and processors need to know exactly what is in their material: at incoming inspection, during production and before delivery.\n\nHow our analyzers help\n- Laboratory OES spectrometers for accurate production and quality control.\n- Handheld XRF (JX5, JX6) for grade identification in about one second.\n- The SP6 mobile spark analyzer for testing in place, including carbon, phosphorus and sulfur in steel.\n- Certified reference materials for calibration and checking.",
    benefits: [],
    relatedProducts: ["oes-spectrometer", "mobile-metal-analyzer", "handheld-xrf-analyzer"],
  },
  {
    slug: "machine",
    name: "Machine",
    shortDesc:
      "Material verification for machine parts, fabrication and workshops.",
    icon: "Wrench",
    image: "/images/applications/machine.webp",
    content:
      "Machine builders and workshops need to confirm that the material in each part is what the drawing says, and keep a record of it.\n\nHow our analyzers help\n- Handheld XRF checks the grade of bars, plates and finished parts in about one second.\n- The SP6 mobile analyzer checks welds and large parts that cannot be moved.\n- OES spectrometers give full laboratory-grade composition when the grade is critical.",
    benefits: [],
    relatedProducts: ["handheld-xrf-analyzer", "mobile-metal-analyzer", "oes-spectrometer"],
  },
  {
    slug: "mining",
    name: "Mining",
    shortDesc:
      "Elemental and carbon/sulfur analysis of ores and minerals.",
    icon: "Pickaxe",
    image: "/images/applications/mining.webp",
    content:
      "Mining and mineral processing depend on knowing the grade of the ore. Elemental analysis is used in exploration and during extraction.\n\nHow our analyzers help\n- Handheld XRF gives quick on-the-spot readings of the elements in ore and rock.\n- Desktop EDXRF spectrometers are used for laboratory analysis of prepared samples.\n- Carbon/sulfur analyzers (such as the CS-8800S) measure carbon and sulfur in ores.\n\nContact us with your material and the elements you need, and we will suggest a suitable instrument.",
    benefits: [],
    relatedProducts: ["handheld-xrf-analyzer", "desktop-edxrf-spectrometer", "carbon-sulfur-onh-analyzer"],
  },
  {
    slug: "transportation",
    name: "Transportation",
    shortDesc:
      "Material checks for railway, shipbuilding and vehicle parts.",
    icon: "Train",
    image: "/images/applications/transportation.webp",
    content:
      "Rail, ship and vehicle parts must be made from the specified material. Mistakes are costly and can be unsafe.\n\nHow our analyzers help\n- OES spectrometers verify the composition of steel and alloy components.\n- Handheld XRF and the SP6 mobile analyzer check material on site, including structures and welds.\n- Carbon/sulfur and ONH analyzers support quality control of steel and special alloys.",
    benefits: [],
    relatedProducts: ["mobile-metal-analyzer", "oes-spectrometer", "handheld-xrf-analyzer"],
  },
  {
    slug: "chemical",
    name: "Chemical",
    shortDesc:
      "On-site material verification and elemental analysis for chemical plants.",
    icon: "Beaker",
    image: "/images/applications/chemical.webp",
    content:
      "Chemical plants use pipes, valves, tanks and vessels made from specified alloys. Using the wrong material can cause corrosion and leaks.\n\nHow our analyzers help\n- The SP6 mobile spark analyzer and handheld XRF verify pipes, valves, welds and tanks in place, without cutting samples.\n- ICP and XRF laboratory instruments are available for elemental analysis of materials and chemicals; ask us about your sample type.",
    benefits: [],
    relatedProducts: ["mobile-metal-analyzer", "handheld-xrf-analyzer", "icp-oes"],
  },
  {
    slug: "electric-power",
    name: "Electric Power",
    shortDesc:
      "Material verification for power plants, cables and energy equipment.",
    icon: "PlugZap",
    image: "/images/applications/electric-power.webp",
    content:
      "Power plants and energy equipment use special steels, copper and aluminum. The composition of these materials affects safety and service life.\n\nHow our analyzers help\n- Handheld XRF and the SP6 mobile analyzer check pipes, boilers, valves and structural parts on site.\n- OES spectrometers verify copper and aluminum used for conductors and castings.",
    benefits: [],
    relatedProducts: ["mobile-metal-analyzer", "handheld-xrf-analyzer", "oes-spectrometer"],
  },
  {
    slug: "services",
    name: "Services",
    shortDesc:
      "Analyzers for independent testing laboratories and inspection companies.",
    icon: "Shield",
    image: "/images/applications/services.webp",
    content:
      "Testing laboratories and inspection companies must give results their clients can rely on.\n\nHow our analyzers help\n- OES spectrometers for metal composition testing.\n- Carbon/sulfur and ONH analyzers for carbon, sulfur, oxygen, nitrogen and hydrogen.\n- Certified reference materials, calibration and annual maintenance contracts from Spectra Tech to keep results traceable.",
    benefits: [],
    relatedProducts: ["oes-spectrometer", "carbon-sulfur-onh-analyzer", "crms-consumables"],
  },
  {
    slug: "cement",
    name: "Cement",
    shortDesc:
      "Carbon and sulfur analysis, and elemental analysis, for cement and raw materials.",
    icon: "Building2",
    image: "/images/applications/cement.webp",
    content:
      "Cement producers control quality from raw meal to clinker and finished cement.\n\nHow our analyzers help\n- The CS-8800S carbon/sulfur analyzer is designed for cement, ore, ceramics and other inorganic materials.\n- Desktop EDXRF spectrometers are used for multi-element analysis of raw meal, clinker and cement. Contact us for the right configuration.",
    benefits: [],
    relatedProducts: ["carbon-sulfur-onh-analyzer", "desktop-edxrf-spectrometer"],
  },
  {
    slug: "geology",
    name: "Geology",
    shortDesc:
      "Elemental analysis of rock, soil and mineral samples.",
    icon: "Mountain",
    image: "/images/applications/geology.webp",
    content:
      "Elemental analysis is one of the main tools in geology and environmental studies.\n\nHow our analyzers help\n- Handheld XRF gives quick results in the field.\n- Desktop EDXRF and ICP instruments are available for laboratory analysis of prepared samples.\n- Carbon/sulfur analyzers measure carbon and sulfur in geological materials.\n\nContact us with your sample type and we will suggest a suitable instrument.",
    benefits: [],
    relatedProducts: ["handheld-xrf-analyzer", "desktop-edxrf-spectrometer", "icp-oes"],
  },
];
