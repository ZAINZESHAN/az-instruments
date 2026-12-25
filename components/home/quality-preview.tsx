import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";
import { InspectIcon, ShieldIcon, SupportIcon } from "@/components/ui/icons";

const points = [
  {
    title: "Material and construction",
    text: "Instrument performance depends on material selection, construction, and careful assembly.",
    icon: SupportIcon,
  },
  {
    title: "Finishing and inspection",
    text: "Finishing and inspection are part of meeting the agreed product specifications.",
    icon: InspectIcon,
  },
  {
    title: "Agreed requirements",
    text: "The objective is to deliver instruments that meet the requirements confirmed with the buyer.",
    icon: ShieldIcon,
  },
] as const;

export function QualityPreview() {
  return (
    <section className="overflow-hidden border-y border-line bg-white">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
            Our Manufacturing Approach
          </p>
          <h2 className="mt-3 type-section text-navy">Every Detail Matters.</h2>
          <p className="mt-4 type-lead text-navy/75">
            The performance and usability of a surgical instrument depend on more
            than its appearance. Material selection, construction, finishing, and
            inspection all play an important role.
          </p>
          <p className="mt-4 type-lead text-navy/75">
            At AZ Instruments, we focus on careful workmanship and attention to
            product specifications throughout the manufacturing process.
          </p>
          <p className="mt-4 type-lead text-navy/75">
            From instrument construction to final finishing and inspection, our
            objective is to deliver products that meet the agreed requirements of
            our customers.
          </p>
        </div>

        <ul className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-3 sm:gap-6">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <li
                key={point.title}
                className="rounded-2xl border border-line bg-ice/60 px-6 py-7 text-left shadow-[0_16px_40px_-28px_rgba(23,43,77,0.4)]"
              >
                <Icon className="h-8 w-8 text-blue" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-navy">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">{point.text}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/manufacturing">Explore Our Manufacturing Process</ButtonLink>
          <ButtonLink href="/quality" variant="outline">
            Quality &amp; Manufacturing
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
