import type { ProductContentMap } from "@/lib/product-content-types";

export const pendingContent = {
  "bracket-remover": {
    published: false,
    pendingReason: "One of four bracket-remover listings; hand instrument versus plier and differences between listings are unconfirmed.",
  },
  "bracket-remover-double-ended": {
    published: false,
    pendingReason: "One of four bracket-remover listings; differences and exact pattern unconfirmed.",
  },
  "direct-bond-bracket-remover-angled": {
    published: false,
    pendingReason: "One of four bracket-remover listings; angled tip claim and pattern identity unconfirmed.",
  },
  "hemostat-probe": {
    published: false,
    pendingReason: "Name combines hemostat and probe; photo appearance may not match the name. Identity needs factory confirmation.",
  },
  "posterior-bracket-remover": {
    published: false,
    pendingReason: "One of four bracket-remover listings; posterior designation and pattern identity unconfirmed.",
  },
  "schmieden-taylor-artery-forceps": {
    published: false,
    pendingReason: "Listed as artery forceps; catalogue naming and photo raise identity questions. Do not publish assumed pattern content.",
  },
  "universal-pliers": {
    published: false,
    pendingReason: "Two photographs; pattern identity and whether both images show the same instrument are unconfirmed.",
  },
  "zaufal-jansen-bone-rongeur": {
    published: false,
    pendingReason: "Pattern name plus an unverified 45° angle on the website. Hold detailed copy until factory confirms identity and angle.",
  },
  "surgical-instrument-225ti": {
    published: false,
    pendingReason: "Website name is a placeholder (identificationStatus pending). Exact pattern not confirmed.",
  },
  "surgical-instrument-6yz7mt": {
    published: false,
    pendingReason: "Website name is a placeholder (identificationStatus pending). Exact pattern not confirmed; also featured on the home page.",
  }
} as const satisfies ProductContentMap;
