import Image from "next/image";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";
import { brandMedia } from "@/lib/brand-media";

const image = brandMedia.whyAz;

export function OemPreview() {
  return (
    <section className="overflow-hidden border-y border-line bg-ice">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              quality={100}
              unoptimized
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
              Your Brand. Our Manufacturing.
            </p>
            <h2 className="mt-3 type-section text-navy">
              Custom Instruments &amp; Private Label Solutions
            </h2>
            <p className="mt-4 type-lead text-navy/75">
              OEM and private-label enquiries can start from a catalogue pattern
              or from your drawing, sample, or specification.
            </p>
            <p className="mt-4 type-lead text-navy/75">
              Share the product details you already have, and the requirement
              can be discussed before a quotation.
            </p>
            <div className="mt-8">
              <ButtonLink href="/oem">Discuss Your OEM Project</ButtonLink>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
