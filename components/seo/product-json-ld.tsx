import { JsonLd } from "@/components/seo/json-ld";
import { getProductSeo } from "@/lib/product-seo";
import { getCategoryTitle, getGroupName, type Product } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

function productImageUrl(src: string): string {
  return src.startsWith("http") ? src : absoluteUrl(src);
}

export function ProductJsonLd({ product }: { product: Product }) {
  const seo = getProductSeo(product.slug);
  const description =
    seo?.description ??
    product.seoDescription ??
    `${product.name} from AZ Instruments. Request a quotation with this product name.`;

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description,
    image: product.images.map((image) => productImageUrl(image.src)),
    url: absoluteUrl(`/products/${product.slug}`),
    brand: {
      "@type": "Brand",
      name: site.name,
    },
    manufacturer: {
      "@id": `${site.url}/#organization`,
    },
  };

  return <JsonLd data={data} />;
}

export function ProductBreadcrumbJsonLd({ product }: { product: Product }) {
  const categoryTitle = getCategoryTitle(product.categoryId);
  const groupName = getGroupName(product.groupId);
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Products",
        item: absoluteUrl("/products"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: categoryTitle,
        item: absoluteUrl(`/products?category=${product.categoryId}#product-collection`),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: groupName,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: absoluteUrl(`/products/${product.slug}`),
      },
    ],
  };

  return <JsonLd data={data} />;
}
