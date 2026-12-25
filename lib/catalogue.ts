/**
 * Groups for instruments whose photographs are in public/images.
 */

export type CatalogueProduct = {
  name: string;
  catalogueNumber: string;
};

export type CatalogueGroup = {
  id: string;
  index: number;
  name: string;
  cataloguePage: number;
  products: CatalogueProduct[];
};

export type CatalogueCategory = {
  id: "dental" | "orthopedic" | "orthodontic";
  title: string;
  summary: string;
  groups: CatalogueGroup[];
};

export const catalogueCategories: CatalogueCategory[] = [
  {
    id: "dental",
    title: "Dental Instruments",
    summary: "Tweezers, bone curettes, a bone rongeur and a mouth gag.",
    groups: [
      {
        id: "dental-tweezers",
        index: 1,
        name: "Tweezers",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "dental-bone-curettes",
        index: 2,
        name: "Bone Curettes",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "dental-bone-rongeurs",
        index: 3,
        name: "Bone Rongeurs",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "dental-mouth",
        index: 4,
        name: "Mouth Instruments",
        cataloguePage: 0,
        products: [],
      },
    ],
  },
  {
    id: "orthopedic",
    title: "Orthopedic Instruments",
    summary:
      "Bone rongeurs, bone holding forceps, bone and wire cutters, artery and hemostatic forceps, needle holders, retractors and a plaster cast breaker.",
    groups: [
      {
        id: "orthopedic-bone-holding",
        index: 6,
        name: "Bone Holding Forceps",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-bone-cutters",
        index: 7,
        name: "Bone Cutters",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-rongeurs",
        index: 8,
        name: "Bone Rongeurs",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-kerrison",
        index: 9,
        name: "Kerrison Rongeurs",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-plaster",
        index: 10,
        name: "Plaster Instruments",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-artery",
        index: 11,
        name: "Artery Forceps",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-hemostats",
        index: 12,
        name: "Hemostatic Forceps",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-retractors",
        index: 13,
        name: "Retractors",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-needle-holders",
        index: 14,
        name: "Needle Holders",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthopedic-general",
        index: 15,
        name: "Surgical Instruments",
        cataloguePage: 0,
        products: [],
      },
    ],
  },
  {
    id: "orthodontic",
    title: "Orthodontic Instruments",
    summary: "Orthodontic pliers and cutters, and band, bracket and ligature instruments.",
    groups: [
      {
        id: "orthodontic-pliers",
        index: 16,
        name: "Pliers",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthodontic-band",
        index: 17,
        name: "Band Instruments",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthodontic-bracket",
        index: 18,
        name: "Bracket Instruments",
        cataloguePage: 0,
        products: [],
      },
      {
        id: "orthodontic-ligature",
        index: 19,
        name: "Ligature Instruments",
        cataloguePage: 0,
        products: [],
      },
    ],
  },
];

export const catalogueGroups: CatalogueGroup[] = catalogueCategories.flatMap(
  (category) => category.groups,
);

export const categoryIllustrations = {
  dental: {
    src: `/images/${encodeURIComponent("Friedman Bone Rongeur 0194.jpg")}`,
    alt: "Dental surgical instruments by AZ Instruments",
  },
  orthopedic: {
    src: `/images/${encodeURIComponent("Semb Bone Holding Forceps 0222.jpg")}`,
    alt: "Orthopedic surgical instruments from Pakistan",
  },
  orthodontic: {
    src: `/images/${encodeURIComponent("Mathieu Ligature Plier 0179.jpg")}`,
    alt: "Orthodontic pliers and cutters manufacturer",
  },
} as const satisfies Record<
  CatalogueCategory["id"],
  { src: string; alt: string }
>;

/**
 * Homepage "Explore Our Instruments" cards — product slugs from the live catalogue.
 * Order matches the attached product-card references.
 */
export const featuredInstrumentSlugs = [
  "surgical-instrument-6yz7mt",
  "double-action-wire-cutter-tc",
  "double-action-wire-cutter-end",
  "bird-beak-pliers",
] as const;
