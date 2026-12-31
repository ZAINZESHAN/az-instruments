import Image from "next/image";
import Link from "next/link";
import { CatalogPageView } from "@/components/analytics/catalog-page-view";
import { Container } from "@/components/layout/container";
import { ProductCard } from "@/components/products/product-card";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductBreadcrumbJsonLd, ProductJsonLd } from "@/components/seo/product-json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { WhatsAppIcon } from "@/components/ui/icons";
import { getProductContent } from "@/lib/product-content";
import { productInquiryMessage, quoteHref, whatsappHref } from "@/lib/inquiry";
import {
  getCategoryTitle,
  getGroupName,
  getProductGalleryImages,
  getRelatedProducts,
  hasCatalogueGalleryViews,
  type Product,
} from "@/lib/products";

function ExistingProductImages({ product }: { product: Product }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-line bg-ice/50 shadow-[0_18px_40px_-28px_rgba(23,43,77,0.35)]">
        <div className="relative aspect-square">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-contain p-8 sm:p-12"
          />
        </div>
      </div>
      {product.images.length > 1 ? (
        <ul className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {product.images.slice(1).map((image) => (
            <li
              key={image.src}
              className="overflow-hidden rounded-xl border border-line bg-ice/50"
            >
              <div className="relative aspect-square">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="120px"
                  className="object-contain p-2"
                />
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2.5 space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-5 text-navy/80">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const related = getRelatedProducts(product);
  const categoryTitle = getCategoryTitle(product.categoryId);
  const groupName = getGroupName(product.groupId);
  const content = getProductContent(product.slug);
  const published = content?.published === true ? content : null;

  const summary = published?.introduction
    ?? (product.overview ? product.overview.slice(0, 180) : null);
  const uses = (published?.applications ?? product.applications).slice(0, 4);
  const details = (published?.features ?? product.features).slice(0, 4);

  return (
    <div className="bg-white">
      <ProductJsonLd product={product} />
      <ProductBreadcrumbJsonLd product={product} />
      <CatalogPageView
        patternId={product.slug}
        patternName={product.name}
        instrumentCategory={product.categoryId}
      />
      <Container className="py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-x-1">
            <li>
              <Link href="/products" className="hover:text-blue">
                Products
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>{categoryTitle}</li>
            <li aria-hidden="true">/</li>
            <li className="text-navy/80">{groupName}</li>
          </ol>
        </nav>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
          {hasCatalogueGalleryViews(product) ? (
            <ProductGallery
              images={getProductGalleryImages(product)}
              productName={product.name}
            />
          ) : (
            <ExistingProductImages product={product} />
          )}

          <div className="flex flex-col">
            <p className="text-xs font-semibold tracking-[0.16em] text-blue uppercase">
              {categoryTitle}
            </p>
            <h1 className="mt-2 text-[1.75rem] leading-tight font-bold tracking-tight text-navy sm:text-[2rem]">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-navy/65">{groupName}</p>
            {product.catalogueCode ? (
              <p className="mt-3 text-sm font-semibold text-navy">
                Product code <span className="text-blue">{product.catalogueCode}</span>
              </p>
            ) : null}

            {summary ? (
              <p className="mt-5 text-[0.95rem] leading-6 text-navy/80">{summary}</p>
            ) : (
              <p className="mt-5 text-[0.95rem] leading-6 text-navy/80">
                Detailed product information for this listing is being prepared pending factory
                confirmation. Use the product name shown here when requesting a quotation.
              </p>
            )}

            {uses.length > 0 ? (
              <section className="mt-5">
                <h2 className="text-sm font-bold tracking-wide text-navy uppercase">Uses</h2>
                <BulletList items={uses} />
              </section>
            ) : null}

            {details.length > 0 ? (
              <section className="mt-5">
                <h2 className="text-sm font-bold tracking-wide text-navy uppercase">
                  Important details
                </h2>
                <BulletList items={details} />
              </section>
            ) : null}

            {product.specs.length > 0 ? (
              <section className="mt-5">
                <h2 className="text-sm font-bold tracking-wide text-navy uppercase">
                  Specifications
                </h2>
                <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 font-medium text-navy">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteHref(product)}>Request a Quote</ButtonLink>
              <ButtonLink href={whatsappHref(productInquiryMessage(product))} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp inquiry
              </ButtonLink>
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="type-sub text-navy">Related instruments</h2>
            <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
