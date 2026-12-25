import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { brandMedia } from "@/lib/brand-media";

const image = brandMedia.aboutHero;

export function AboutPreview() {
  return (
    <section className="overflow-hidden bg-navy">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
              Who We Are
            </p>
            <h2 className="mt-3 type-section text-white">
              Your Manufacturing Partner for Surgical Instruments.
            </h2>
            <p className="mt-4 type-lead text-white/80">
              Based in Sialkot, Pakistan, AZ Instruments focuses on the
              manufacturing of surgical, dental, orthodontic, and orthopedic
              instruments.
            </p>
            <p className="mt-4 type-lead text-white/80">
              We work with businesses looking for a manufacturing partner who
              understands instrument design, product requirements, and the
              importance of consistent workmanship. From standard instrument
              requirements to custom product enquiries, we aim to provide
              practical manufacturing solutions for international buyers.
            </p>
            <p className="mt-4 type-lead text-white/80">
              Our focus is simple: understand the requirement, pay attention to
              the details, and deliver instruments that meet the agreed
              specifications.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center text-sm font-semibold text-blue underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Learn More About Us
            </Link>
          </div>

          <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#10243f]">
            <Image
              src={image.src}
              alt="Dental surgical instruments by AZ Instruments"
              width={image.width}
              height={image.height}
              quality={100}
              unoptimized
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
