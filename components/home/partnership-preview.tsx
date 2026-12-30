import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";

export function PartnershipPreview() {
  return (
    <section className="bg-ice">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
            Work With Us
          </p>
          <h2 className="mt-3 type-section text-navy">
            Building Long-Term Business Relationships
          </h2>
          <p className="mt-4 type-lead text-navy/75">
            AZ Instruments works with international distributors, importers,
            wholesalers, and medical supply businesses seeking a manufacturing
            partner in Sialkot, Pakistan.
          </p>
          <p className="mt-4 type-lead text-navy/75">
            Standard catalogue instruments, bulk orders, and custom requirements
            can all start with a clear product enquiry.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/contact">Become a Business Partner</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
