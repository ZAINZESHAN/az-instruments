import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/product-detail";
import { getProduct, products } from "@/lib/products";
import { getProductSeo } from "@/lib/product-seo";
import { pageSeo } from "@/lib/seo";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return { title: "Product" };
  }
  const code = product.catalogueCode ? ` (${product.catalogueCode})` : "";
  const productSeo = getProductSeo(product.slug);
  const title = productSeo?.title ?? product.name;
  const description =
    productSeo?.description ??
    product.seoDescription ??
    (product.overview
      ? `${product.name}${code}. ${product.overview}`
      : `${product.name}${code} from AZ Instruments. Request a quotation with this product name.`);
  const trimmed = description.slice(0, 160);
  return {
    title,
    description: trimmed,
    ...pageSeo({
      title: `${title} | AZ Instruments`,
      description: trimmed,
      path: `/products/${product.slug}`,
    }),
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }
  return <ProductDetail product={product} />;
}
