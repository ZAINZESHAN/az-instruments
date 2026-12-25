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
            Building Reliable Partnerships Across Global Markets.
          </h2>
          <p className="mt-4 type-lead text-navy/75">
            We aim to work with international distributors, wholesalers,
            importers, dental suppliers, and medical instrument businesses
            seeking a manufacturing partner in Pakistan.
          </p>
          <p className="mt-4 type-lead text-navy/75">
            Whether you need standard instruments, bulk manufacturing, OEM
            production, or a custom instrument concept, we welcome the
            opportunity to understand your requirements.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/contact">Become a Business Partner</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
