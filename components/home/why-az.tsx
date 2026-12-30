import { Container } from "@/components/layout/container";
import { BookIcon, GearIcon, PinIcon, ShieldIcon } from "@/components/ui/icons";

const benefits = [
  {
    title: "Catalogue Clarity",
    text: "Each listed pattern is shown under its product name and photograph, so buyers can enquire against a specific instrument.",
    icon: BookIcon,
  },
  {
    title: "Custom Manufacturing Enquiries",
    text: "A drawing, sample, or written specification can be discussed before a quotation is prepared.",
    icon: GearIcon,
  },
  {
    title: "Attention to Finishing",
    text: "Jaws, tips, joints, handles, and finish are reviewed against the pattern shown to the buyer.",
    icon: ShieldIcon,
  },
  {
    title: "Direct B2B Communication",
    text: "Product, quantity, and specification questions are handled directly with distributors and professional buyers.",
    icon: PinIcon,
  },
] as const;

export function WhyAz() {
  return (
    <section className="bg-white">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
            The AZ Advantage
          </p>
          <h2 className="mt-3 type-section text-navy">
            Why Partner with AZ Instruments?
          </h2>
          <p className="mt-4 type-lead text-navy/75">
            Practical support for buyers who need named instruments, clear
            quotations, and a direct manufacturing contact in Sialkot.
          </p>
        </div>

        <ul className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <li
                key={benefit.title}
                className="rounded-2xl border border-line bg-white px-6 py-7 text-left shadow-[0_16px_40px_-28px_rgba(23,43,77,0.4)]"
              >
                <Icon className="h-8 w-8 text-blue" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-navy">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">{benefit.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
