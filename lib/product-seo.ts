import { products } from "@/lib/products";

/**
 * Search metadata for every product page.
 *
 * Rules for this file:
 * - Wording is limited to the product's identity (its pattern name and type) and
 *   to values already held in the product data (jaw, ends, tip, length, bite, angle).
 * - No sizes, steel, finish, certification, sterilisation or performance claims.
 * - Where the factory has not yet confirmed what a listing is, or how same-name
 *   listings differ, the entry stays neutral and the product name is unchanged.
 *   See "Factory confirmation required" in the Stage 2A report.
 * - The thirteen pliers and cutter listings named from their photographs use
 *   unique titles and descriptions based on those names and existing views.
 *
 * `title` is optional. When omitted, the product name is used. The site title
 * template appends " | AZ Instruments".
 */
export type ProductSeo = {
  title?: string;
  description: string;
};

const ask = " Request a quotation with the product name.";

const hemostat = "Ring-handled hemostatic clamp with ratchet lock.";

const seo: Record<string, ProductSeo> = {
  // Artery and hemostatic forceps
  "bainbridge-artery-forceps-straight": {
    title: "Bainbridge Artery Forceps, Straight",
    description: `Straight Bainbridge artery forceps from AZ Instruments. Ring-handled hemostatic clamp with serrated jaws.${ask}`,
  },
  "bengolea-artery-forceps-curved": {
    title: "Bengolea Artery Forceps, Curved",
    description: `Curved Bengolea artery forceps from AZ Instruments. ${hemostat}${ask}`,
  },
  "dandy-artery-forceps-curved": {
    title: "Dandy Artery Forceps, Curved",
    description: `Dandy artery forceps, curved, from AZ Instruments. ${hemostat}${ask}`,
  },
  "dixon-lovelace-artery-forceps": {
    description: `Dixon-Lovelace artery forceps from AZ Instruments. ${hemostat}${ask}`,
  },
  "heiss-artery-forceps": {
    description: `Heiss artery forceps from AZ Instruments. ${hemostat}${ask}`,
  },
  "crile-forceps-curved": {
    title: "Crile Hemostat, Curved",
    description: `Curved Crile hemostatic forceps from AZ Instruments. ${hemostat}${ask}`,
  },
  "halsted-mosquito-forceps-curved": {
    title: "Halsted Mosquito Hemostat, Curved",
    description: `Curved Halsted mosquito forceps from AZ Instruments. Small ring-handled hemostat with ratchet lock.${ask}`,
  },
  "pean-hemostatic-forceps-curved": {
    description: `Curved Pean hemostatic forceps from AZ Instruments. ${hemostat}${ask}`,
  },
  "pean-hemostatic-forceps-straight": {
    description: `Straight Pean hemostatic forceps from AZ Instruments. ${hemostat}${ask}`,
  },
  "rochester-carmalt-forceps-curved": {
    title: "Rochester Carmalt Hemostat, Curved",
    description: `Curved Rochester Carmalt forceps from AZ Instruments. ${hemostat}${ask}`,
  },
  "rochester-ochsner-forceps-curved": {
    title: "Rochester Ochsner Hemostat, Curved",
    description: `Curved Rochester Ochsner forceps from AZ Instruments. ${hemostat}${ask}`,
  },
  "rochester-ochsner-forceps-straight": {
    title: "Rochester Ochsner Hemostat, Straight",
    description: `Straight Rochester Ochsner forceps from AZ Instruments. ${hemostat}${ask}`,
  },

  // Needle holders, retractors, mouth gag
  "castroviejo-needle-holder": {
    description: `Castroviejo needle holder from AZ Instruments, a fine needle holder pattern for micro-surgical suturing.${ask}`,
  },
  "collier-needle-holder": {
    description: `Collier needle holder from AZ Instruments, a ring-handled needle holder for suturing.${ask}`,
  },
  "mayo-hegar-needle-holder": {
    description: `Mayo-Hegar needle holder from AZ Instruments, a ring-handled, ratcheted needle holder for suturing.${ask}`,
  },
  "mayo-hegar-needle-holder-serrated": {
    description: `Mayo-Hegar needle holder from AZ Instruments, a ring-handled, ratcheted needle holder for suturing.${ask}`,
  },
  "weitlaner-retractor": {
    title: "Weitlaner Self-Retaining Retractor",
    description: `Weitlaner self-retaining retractor from AZ Instruments. Ratcheted retractor that holds a wound open.${ask}`,
  },
  "gelpi-retractor": {
    title: "Gelpi Self-Retaining Retractor",
    description: `Gelpi self-retaining retractor from AZ Instruments. Ratcheted retractor that holds a wound open.${ask}`,
  },
  "molt-mouth-gag": {
    description: `Molt mouth gag from AZ Instruments, a dental instrument that holds the mouth open.${ask}`,
  },

  // Bone rongeurs, cutters, holding, plaster
  "beyer-bone-rongeur": {
    description: `Beyer bone rongeur from AZ Instruments, a spring-handled bone-biting instrument.${ask}`,
  },
  "jansen-bone-rongeur": {
    description: `Jansen bone rongeur from AZ Instruments, a spring-handled bone-biting instrument.${ask}`,
  },
  "zaufal-jansen-bone-rongeur": {
    description: `Zaufal-Jansen bone rongeur from AZ Instruments, a spring-handled bone-biting instrument.${ask}`,
  },
  "friedman-bone-rongeur": {
    description: `Friedman bone rongeur from AZ Instruments, a dental bone-biting instrument.${ask}`,
  },
  "ferris-smith-kerrison-rongeur": {
    title: "Ferris-Smith-Kerrison Rongeur, 20 cm, 2 mm",
    description: `Ferris-Smith-Kerrison rongeur from AZ Instruments: 20 cm length, 2 mm bite, 40° up.${ask}`,
  },
  "bone-rongeur-double-action": {
    description: `Bone rongeur from AZ Instruments, a spring-handled bone-biting instrument.${ask}`,
  },
  "bone-rongeur-curved": {
    description: `Bone rongeur from AZ Instruments, a spring-handled bone-biting instrument.${ask}`,
  },
  "bone-rongeur-beyer": {
    description: `Bone rongeur from AZ Instruments, a spring-handled bone-biting instrument.${ask}`,
  },
  "liston-bone-cutting-forceps": {
    description: `Liston bone cutting forceps from AZ Instruments, an orthopedic instrument for cutting bone.${ask}`,
  },
  "double-action-wire-cutter-tc": {
    description: `Double action wire cutter from AZ Instruments, an orthopedic cutting instrument for wire and pins.${ask}`,
  },
  "double-action-wire-cutter-front": {
    description: `Double action wire cutter from AZ Instruments, an orthopedic cutting instrument for wire and pins.${ask}`,
  },
  "double-action-wire-cutter-end": {
    description: `Double action wire cutter from AZ Instruments, an orthopedic cutting instrument for wire and pins.${ask}`,
  },
  "double-action-wire-cutter-side": {
    description: `Double action wire cutter from AZ Instruments, an orthopedic cutting instrument for wire and pins.${ask}`,
  },
  "double-action-wire-cutter-heavy": {
    description: `Double action wire cutter from AZ Instruments, an orthopedic cutting instrument for wire and pins.${ask}`,
  },
  "semb-bone-holding-forceps": {
    description: `Semb bone holding forceps from AZ Instruments, orthopedic forceps for gripping bone.${ask}`,
  },
  "verbrugge-bone-holding-forceps": {
    description: `Verbrugge bone holding forceps from AZ Instruments, orthopedic forceps for gripping bone.${ask}`,
  },
  "wolff-plaster-cast-breaker": {
    description: `Wolff plaster cast breaker from AZ Instruments, an orthopedic instrument for opening plaster casts.${ask}`,
  },

  // Dental hand instruments
  "college-tweezers": {
    description: `College tweezers from AZ Instruments, a dental instrument for handling cotton and small items.${ask}`,
  },
  "hemingway-bone-curette": {
    description: `Hemingway bone curette from AZ Instruments, a dental hand instrument for bone work.${ask}`,
  },
  "lucas-bone-curette": {
    description: `Lucas bone curette from AZ Instruments, a dental hand instrument for bone work.${ask}`,
  },
  "miller-bone-curette": {
    description: `Miller bone curette from AZ Instruments, a dental hand instrument for bone work.${ask}`,
  },

  // Orthodontic pliers and cutters
  "how-utility-pliers": {
    title: "Orthodontic How Utility Pliers",
    description: `How utility pliers from AZ Instruments, orthodontic pliers for holding and placing wire.${ask}`,
  },
  "universal-pliers": {
    description: `Universal pliers from AZ Instruments, listed in the orthodontic pliers range.${ask}`,
  },
  "bird-beak-pliers": {
    title: "Orthodontic Bird Beak Pliers",
    description: `Bird beak pliers from AZ Instruments, orthodontic pliers for forming bends and loops in wire.${ask}`,
  },
  "weingart-pliers": {
    description: `Weingart pliers from AZ Instruments, orthodontic utility pliers for archwire placement.${ask}`,
  },
  "weingart-pliers-angled": {
    description: `Weingart pliers from AZ Instruments, orthodontic utility pliers for archwire placement.${ask}`,
  },
  "cinch-back-pliers": {
    title: "Orthodontic Cinch Back Pliers",
    description: `Cinch back pliers from AZ Instruments, orthodontic pliers for bending the archwire end.${ask}`,
  },
  "mathieu-ligature-plier": {
    description: `Mathieu ligature plier from AZ Instruments, an orthodontic plier for placing and holding ligatures.${ask}`,
  },
  "elastic-separating-pliers": {
    title: "Orthodontic Elastic Separating Pliers",
    description: `Elastic separating pliers from AZ Instruments, orthodontic pliers for placing elastic separators.${ask}`,
  },
  "posterior-band-removing-pliers": {
    title: "Orthodontic Posterior Band Removing Pliers",
    description: `Posterior band removing pliers from AZ Instruments, orthodontic pliers for removing molar bands.${ask}`,
  },
  "distal-end-cutter": {
    description: `Distal end cutter from AZ Instruments, orthodontic pliers for cutting archwire ends.${ask}`,
  },
  "distal-end-cutter-angled": {
    description: `Distal end cutter from AZ Instruments, orthodontic pliers for cutting archwire ends.${ask}`,
  },
  "distal-end-cutter-compact": {
    description: `Distal end cutter from AZ Instruments, orthodontic pliers for cutting archwire ends.${ask}`,
  },
  "distal-end-cutter-safety-hold": {
    description: `Distal end cutter from AZ Instruments, orthodontic pliers for cutting archwire ends.${ask}`,
  },
  "distal-end-cutter-flush": {
    description: `Distal end cutter from AZ Instruments, orthodontic pliers for cutting archwire ends.${ask}`,
  },
  "distal-end-cutter-gold": {
    description: `Distal end cutter from AZ Instruments, orthodontic pliers for cutting archwire ends.${ask}`,
  },
  "distal-end-cutter-capacity": {
    description: `Distal end cutter from AZ Instruments, orthodontic pliers for cutting archwire ends.${ask}`,
  },
  "pin-and-ligature-cutter": {
    description: `Pin and ligature cutter from AZ Instruments, an orthodontic cutter for ligature wire and pins.${ask}`,
  },
  "pin-and-ligature-cutter-mini": {
    description: `Pin and ligature cutter from AZ Instruments, an orthodontic cutter for ligature wire and pins.${ask}`,
  },
  "pin-and-ligature-cutter-fine": {
    description: `Pin and ligature cutter from AZ Instruments, an orthodontic cutter for ligature wire and pins.${ask}`,
  },
  "pin-and-ligature-cutter-tapered": {
    description: `Pin and ligature cutter from AZ Instruments, an orthodontic cutter for ligature wire and pins.${ask}`,
  },
  "pin-and-ligature-cutter-pointed": {
    description: `Pin and ligature cutter from AZ Instruments, an orthodontic cutter for ligature wire and pins.${ask}`,
  },
  "pin-and-ligature-cutter-beveled": {
    description: `Pin and ligature cutter from AZ Instruments, an orthodontic cutter for ligature wire and pins.${ask}`,
  },

  // Orthodontic hand instruments
  "band-pusher-double-ended": {
    description: `Double-ended orthodontic band pusher from AZ Instruments, a hand instrument for seating bands.${ask}`,
  },
  "orthodontic-band-pusher-double-ended": {
    description: `Orthodontic band pusher, double ended, from AZ Instruments. Hand instrument for banding work.${ask}`,
  },
  "band-remover-double-ended": {
    description: `Double-ended orthodontic band remover from AZ Instruments, a hand instrument rather than a plier.${ask}`,
  },
  "band-seater-and-ligature-tucker": {
    description: `Double-ended orthodontic band seater and ligature tucker from AZ Instruments.${ask}`,
  },
  "bracket-remover": {
    description: `Bracket remover from AZ Instruments, an orthodontic hand instrument rather than a plier.${ask}`,
  },
  "bracket-remover-double-ended": {
    description: `Double-ended bracket remover from AZ Instruments, an orthodontic hand instrument rather than a plier.${ask}`,
  },
  "direct-bond-bracket-remover-angled": {
    description: `Angled direct bond bracket remover from AZ Instruments, an orthodontic hand instrument rather than a plier.${ask}`,
  },
  "posterior-bracket-remover": {
    description: `Posterior bracket remover from AZ Instruments, an orthodontic hand instrument rather than a plier.${ask}`,
  },
  "ligature-director-angled": {
    description: `Angled ligature director from AZ Instruments, an orthodontic hand instrument for ligature work.${ask}`,
  },
  "ligature-director-double-ended": {
    description: `Double-ended ligature director from AZ Instruments, an orthodontic hand instrument for ligature work.${ask}`,
  },
  "ligature-director-and-scaler": {
    description: `Ligature director and scaler from AZ Instruments, an orthodontic hand instrument.${ask}`,
  },
  "ligature-director-and-scaler-double-ended": {
    description: `Double-ended ligature director and scaler from AZ Instruments, an orthodontic hand instrument.${ask}`,
  },
  "ligature-director-and-tucker": {
    description: `Ligature director and tucker from AZ Instruments, an orthodontic hand instrument for ligature work.${ask}`,
  },

  // Identity not yet confirmed by the factory: neutral wording only.
  "hemostat-probe": {
    description: `Hemostat Probe listing from AZ Instruments, Sialkot. Contact us to confirm the pattern and request a quotation.`,
  },
  "schmieden-taylor-artery-forceps": {
    description: `Schmieden Taylor Artery Forceps listing from AZ Instruments, Sialkot. Contact us to confirm the pattern and request a quotation.`,
  },
  "surgical-instrument-225ti": {
    title: "Orthodontic Ligature Cutter",
    description: `Ligature Cutter from AZ Instruments, an orthodontic cutter listing with its own product photograph.${ask}`,
  },
  "surgical-instrument-6yz7mt": {
    title: "Distal End Cutter with Safety Hold",
    description: `Distal End Cutter with Safety Hold from AZ Instruments, an orthodontic distal cutter listing.${ask}`,
  },
  "pliers-1": {
    title: "Three Jaw Pliers",
    description: `Three Jaw Pliers from AZ Instruments, listed in the orthodontic pliers range with front, side, and packaging views.${ask}`,
  },
  "pliers-2": {
    title: "Adams Pliers",
    description: `Adams Pliers from AZ Instruments, listed in the orthodontic pliers range with front, side, and packaging views.${ask}`,
  },
  "pliers-3": {
    title: "Distal End Cutter, Orthodontic Pliers",
    description: `Distal End Cutter from AZ Instruments, orthodontic pliers listing with front, side, and packaging photographs.${ask}`,
  },
  "pliers-4": {
    title: "Weingart Pliers, Orthodontic Pliers",
    description: `Weingart Pliers from AZ Instruments, orthodontic pliers listing with front, side, and packaging photographs.${ask}`,
  },
  "pliers-5": {
    title: "Ligature Cutter, Orthodontic Pliers",
    description: `Ligature Cutter from AZ Instruments, orthodontic pliers listing with front, side, and packaging photographs.${ask}`,
  },
  "pliers-6": {
    title: "Bird Beak Pliers (No. 139)",
    description: `Bird Beak Pliers (No. 139) from AZ Instruments, listed in the orthodontic pliers range with three catalogue views.${ask}`,
  },
  "pliers-7": {
    title: "Distal End Cutter, Angled",
    description: `Distal End Cutter, Angled from AZ Instruments, orthodontic pliers listing with front, side, and packaging views.${ask}`,
  },
  "pliers-8": {
    title: "Hard Wire Cutter",
    description: `Hard Wire Cutter from AZ Instruments, listed in the orthodontic pliers range with front, side, and packaging views.${ask}`,
  },
  "pliers-9": {
    title: "Weingart Pliers, Slim",
    description: `Weingart Pliers, Slim from AZ Instruments, orthodontic pliers listing with front, side, and packaging photographs.${ask}`,
  },
  "pliers-10": {
    title: "Mathieu Needle Holder",
    description: `Mathieu Needle Holder from AZ Instruments, listed with front, side, and packaging photographs.${ask}`,
  },
  "pliers-11": {
    title: "Hard Wire Cutter, Compact",
    description: `Hard Wire Cutter, Compact from AZ Instruments, orthodontic listing with front, side, and packaging photographs.${ask}`,
  },
};

for (const product of products) {
  if (!seo[product.slug]) {
    throw new Error(`Missing SEO metadata for product: ${product.slug}`);
  }
}

export function getProductSeo(slug: string): ProductSeo | undefined {
  return seo[slug];
}
