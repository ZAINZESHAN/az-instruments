import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";
import { InspectIcon, ShieldIcon, SupportIcon } from "@/components/ui/icons";

const points = [
  {
    title: "Finishing and detail",
    text: "Instruments are prepared with attention to how the working ends, joints, and handles are finished before they are offered to a buyer.",
    icon: SupportIcon,
  },
  {
    title: "Inspection before supply",
    text: "Finished instruments are looked over against the agreed pattern and any notes confirmed for the order.",
    icon: InspectIcon,
  },
  {
    title: "Agreed requirements",
    text: "Where a buyer provides a drawing, sample, or written specification, that requirement is the reference for the work.",
    icon: ShieldIcon,
  },
] as const;

export function QualityPreview() {
  return (
    <section className="overflow-hidden bg-white">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
            Quality
          </p>
          <h2 className="mt-3 type-section text-navy">
            Our Commitment to Quality
          </h2>
          <p className="mt-4 type-lead text-navy/75">
            Quality is treated as a check against the pattern, finish, and
            requirements confirmed with the buyer.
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

        <div className="mt-10 flex justify-center">
          <ButtonLink href="/quality">Quality &amp; Commitment</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
