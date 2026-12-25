import { Container } from "@/components/layout/container";
import { BookIcon, GearIcon, PinIcon, ShieldIcon } from "@/components/ui/icons";

const benefits = [
  {
    title: "Sialkot Manufacturing Expertise",
    text: "Located in Sialkot, Pakistan, a well-established center for surgical and medical instrument manufacturing.",
    icon: PinIcon,
  },
  {
    title: "Specialized Product Range",
    text: "Focused on dental, orthodontic, and orthopedic instruments, including pliers and cutters.",
    icon: BookIcon,
  },
  {
    title: "Custom Manufacturing",
    text: "We welcome enquiries for custom instrument designs, product specifications, and manufacturing requirements.",
    icon: GearIcon,
  },
  {
    title: "Attention to Quality",
    text: "We emphasize workmanship, finishing, inspection, and attention to agreed product specifications.",
    icon: ShieldIcon,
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
            Manufacturing Expertise. Attention to Every Detail.
          </h2>
          <p className="mt-4 type-lead text-navy/75">
            We understand that professional instruments require careful
            manufacturing, suitable materials, and attention to finishing.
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
