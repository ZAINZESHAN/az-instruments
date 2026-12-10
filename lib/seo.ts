import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Default social preview image. Uses the existing AZ Instruments logo until
 * approved real product photography is available.
 */
export const defaultOgImage = {
  url: "/brand/logo.png",
  width: 878,
  height: 473,
  alt: `${site.name} logo`,
} as const;

type PageSeoInput = {
  /** Full title shown in social previews (not the template-wrapped <title>). */
  title: string;
  description: string;
  /** Site-relative path, for example "/about". Use "/" for the home page. */
  path: string;
};

/**
 * Canonical + Open Graph fields for one page.
 *
 * Next.js shallow-merges metadata, so a page that sets `openGraph` replaces the
 * layout's `openGraph` entirely. Every page therefore needs url, image and
 * type set here rather than inherited.
 */
export function pageSeo({ title, description, path }: PageSeoInput): Pick<
  Metadata,
  "alternates" | "openGraph"
> {
  return {
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en",
      type: "website",
      images: [defaultOgImage],
    },
  };
}

export function absoluteUrl(path: string): string {
  return path === "/" ? site.url : `${site.url}${path}`;
}
