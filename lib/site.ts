/**
 * Company facts are taken from AZ Instruments Catalogue v4:
 * cover, manufacturer introduction, and contact pages.
 * Range descriptions (selectedRange, divisions) describe only the products
 * currently listed in lib/products.ts.
 *
 * The PDF is not in this workspace. Place it at:
 * source/catalogue/AZ_Instruments_Catalogue_v4.pdf
 */

export const site = {
  /** Canonical production origin (www). Used for canonicals, sitemap, robots and JSON-LD. */
  url: "https://www.az-instruments.com",
  name: "AZ Instruments",
  tagline: "Dental & Surgical Instruments",
  description:
    "AZ Instruments is based in Sialkot, Pakistan, and supplies dental and surgical instruments to international buyers.",
  address: {
    line1: "Street no. 1, Kacha Shahab Road",
    line2: "Sialkot 51310, Pakistan",
  },
  phones: [
    { display: "+92 3406650145", href: "tel:+923406650145" },
    { display: "+92 3092140037", href: "tel:+923092140037" },
  ],
  whatsapp: {
    display: "+92 3406650145",
    href: "https://wa.me/923406650145",
  },
  email: {
    display: "azinstruments.official@gmail.com",
    href: "mailto:azinstruments.official@gmail.com",
  },
  /**
   * Company timeline — update when the factory confirms the exact founding year.
   * experienceYears is used on the About page until establishedYear is set.
   */
  company: {
    experienceYears: 15,
    /** Set when confirmed, e.g. 2011. Leave undefined until verified. */
    establishedYear: undefined as number | undefined,
    locationLabel: "Sialkot, Pakistan",
  },
  selectedRange:
    "The current catalogue lists orthodontic pliers and cutters, band, bracket and ligature instruments, bone rongeurs, bone holding forceps, bone and wire cutters, artery and hemostatic forceps, needle holders, retractors, bone curettes, tweezers, a mouth gag and a plaster cast breaker.",
  quotationNote:
    "Please use the product name shown on each page when requesting a quotation. Measurements are listed only where they were supplied with the instrument.",
  customDesign:
    "Custom designs are also available. If you need an instrument made to your own drawing, sample or specification, we can produce it according to your requirement.",
  inquiryNote:
    "For quotations, please include the product name shown on the relevant page. Custom designs can also be produced from your drawing, sample or specification.",
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/quality", label: "Quality & Certificates" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/oem", label: "OEM & Private Label" },
  { href: "/downloads", label: "Downloads" },
  { href: "/contact", label: "Contact" },
] as const;

export const heroHighlights = [
  {
    title: "Sialkot, Pakistan",
    text: "Instrument manufacturing base",
  },
  {
    title: "Dental, Orthodontic, Orthopedic",
    text: "Specialized product range",
  },
  {
    title: "OEM & Private Label",
    text: "Custom manufacturing enquiries",
  },
  {
    title: "International B2B",
    text: "Distributors and suppliers",
  },
] as const;

export const trustPoints = [
  {
    title: "Sialkot Manufacturing",
    text: "Surgical instrument production in Pakistan",
  },
  {
    title: "Specialized Range",
    text: "Dental, orthodontic, and orthopedic instruments",
  },
  {
    title: "Custom Enquiries",
    text: "OEM and private-label discussions",
  },
  {
    title: "B2B Partnerships",
    text: "Support for international buyers",
  },
] as const;

export const footerDescription =
  "AZ Instruments is a surgical instrument manufacturer based in Sialkot, Pakistan, specializing in dental, orthodontic, and orthopedic instruments. We welcome international B2B enquiries for surgical instruments, custom manufacturing, OEM production, and private-label solutions.";

export const divisions = [
  {
    index: "01",
    title: "Dental",
    summary:
      "Tweezers, bone curettes, a bone rongeur and a mouth gag.",
  },
  {
    index: "02",
    title: "Orthopedic",
    summary:
      "Bone rongeurs, bone holding forceps, bone and wire cutters, artery and hemostatic forceps, needle holders, retractors and a plaster cast breaker.",
  },
  {
    index: "03",
    title: "Orthodontic",
    summary:
      "Pliers and cutters, and band, bracket and ligature instruments.",
  },
] as const;
