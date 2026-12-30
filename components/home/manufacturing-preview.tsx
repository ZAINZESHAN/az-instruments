import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";

const points = [
  {
    title: "Pattern detail",
    text: "Jaws, tips, joints, and handles are the details a buyer compares with the photograph and the product name.",
  },
  {
    title: "Finishing",
    text: "The instrument should look complete, with even surfaces and a finish that matches the pattern in the catalogue.",
  },
  {
    title: "Buyer requirements",
    text: "A drawing, sample, or written specification is the reference when the buyer asks for something other than a catalogue pattern.",
  },
] as const;

export function ManufacturingPreview() {
  return (
    <section className="border-y border-line bg-ice/50">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
            Manufacturing
          </p>
          <h2 className="mt-3 type-section text-navy">
            From Manufacturing to Finishing
          </h2>
          <p className="mt-4 type-lead text-navy/75">
            AZ Instruments supplies dental, orthodontic, and orthopedic
            instruments from Sialkot, Pakistan. The work is centred on the
            detail of each pattern and on a finish that matches what the buyer
            has been shown.
          </p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-3 sm:gap-6">
          {points.map((point) => (
            <li
              key={point.title}
              className="rounded-2xl border border-line bg-white px-6 py-7"
            >
              <h3 className="text-lg font-bold tracking-tight text-navy">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-navy/70">{point.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/manufacturing">Explore Manufacturing</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
