import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Organization markup built only from facts already published on the site
 * (lib/site.ts). Add `sameAs`, tax IDs or certification data only after they
 * are verified.
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/brand/logo.png"),
    description: site.description,
    email: site.email.display,
    telephone: site.phones.map((phone) => phone.display),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: "Sialkot",
      postalCode: "51310",
      addressCountry: "PK",
    },
  };

  return <JsonLd data={data} />;
}
