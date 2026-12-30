import Image from "next/image";
import { Container } from "@/components/layout/container";
import { ProductCard } from "@/components/products/product-card";
import { ButtonLink } from "@/components/ui/button-link";
import {
  getFeaturedPlierProducts,
  getPlierProducts,
  getProduct,
  PLIERS_COLLECTION_HREF,
} from "@/lib/products";

const bannerSlugs = ["pliers-1", "pliers-7", "pliers-10"] as const;

const bannerLayout = [
  "absolute top-[8%] left-[3%] h-[78%] w-[40%]",
  "absolute top-[10%] right-[3%] h-[78%] w-[40%]",
  "absolute top-[16%] left-[30%] h-[72%] w-[40%]",
] as const

export function PliersCollection() {
  const pliers = getPlierProducts();
  const featured = getFeaturedPlierProducts();
  const bannerProducts = bannerSlugs
    .map((slug) => getProduct(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  if (pliers.length === 0 || featured.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-line bg-white" aria-labelledby="pliers-collection-heading">
      <div className="bg-ice/70">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[38rem] overflow-hidden rounded-[1.75rem] border border-line bg-white px-3 pt-3 pb-10 shadow-[0_24px_60px_-36px_rgba(23,43,77,0.45)] lg:mx-0 lg:max-w-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#ffffff_0%,#eaf5ff_58%,#dceeff_100%)]" />
            {bannerProducts.map((product, index) => (
              <div key={product.slug} className={bannerLayout[index]}>
                <Image
                  src={product.image.src}
                  alt={product.image.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, 45vw"
                  className="object-contain mix-blend-multiply"
                />
              </div>
            ))}
            <p className="absolute bottom-5 left-5 rounded-full border border-line bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-navy uppercase">
              {pliers.length} instruments
            </p>
          </div>

          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
              Featured Collection
            </p>
            <h2 id="pliers-collection-heading" className="mt-3 type-section text-navy">
              Pliers Collection
            </h2>
            <p className="mt-4 type-lead text-navy/75">
              AZ Instruments presents eleven pliers from the current catalogue.
              Each instrument is shown with its approved front, side, and
              packaging photographs for professional review.
            </p>
            <div className="mt-8">
              <ButtonLink href={PLIERS_COLLECTION_HREF} className="h-12 px-6">
                Explore All Pliers
              </ButtonLink>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-blue uppercase sm:text-sm">
              Selected Instruments
            </p>
            <h3 className="mt-3 type-sub text-navy">
              A closer look at patterns from the Pliers range
            </h3>
          </div>
          <ButtonLink href={PLIERS_COLLECTION_HREF} variant="outline" className="shrink-0">
            View All Pliers
          </ButtonLink>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
          {featured.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
