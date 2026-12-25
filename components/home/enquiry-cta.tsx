import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";
import { QUOTE_FORM_HREF } from "@/lib/inquiry";

export function EnquiryCta() {
  return (
    <section className="bg-white">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="type-section text-navy">
            Looking for a Surgical Instrument Manufacturing Partner?
          </h2>
          <p className="mt-4 type-lead text-navy/75">
            Let&apos;s discuss your product requirements and explore how AZ
            Instruments can support your business.
          </p>
          <p className="mt-4 type-lead text-navy/75">
            Contact our team for product enquiries, bulk orders, custom
            manufacturing, and OEM or private-label opportunities.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={QUOTE_FORM_HREF} className="h-12 px-6">
              Request a Quote
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" className="h-12 bg-white px-6">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
