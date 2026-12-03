import type { Metadata } from "next";

export const siteOrigin = "https://acceleratefinancial.com.au";

// Preserve the current social defaults; override the URL only on approved pages.
export const defaultOpenGraph: Metadata["openGraph"] = {
  title: "Accelerate Financial – Smart Finance Solutions For Your Future",
  description:
    "Tailored mortgage, vehicle, and business loans with competitive rates and expert advice to reach your goals faster.",
  url: "/",
  images: ["/images/busy-working-cafe-slider.jpg"],
};

export function withPageSeo(path: string, metadata: Metadata): Metadata {
  const url = new URL(path, siteOrigin).toString();
  return {
    ...metadata,
    alternates: { ...metadata.alternates, canonical: url },
    openGraph: { ...defaultOpenGraph, ...metadata.openGraph, url },
  };
}
