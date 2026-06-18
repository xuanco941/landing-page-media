import type { Metadata } from "next";

export const SITE_URL = "https://uppow.net";
export const SITE_NAME = "UPPOW";
export const SITE_DESCRIPTION =
  "UPPOW giúp nhà sáng tạo và thương hiệu lan tỏa mạnh mẽ — tăng tầm ảnh hưởng, tương tác và doanh thu trên toàn cầu.";

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/og.png",
  type = "website",
  publishedTime,
  noIndex = false,
}: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const desc = description || SITE_DESCRIPTION;
  const url = `${SITE_URL}${path}`;
  const img = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title: fullTitle,
    description: desc,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE_NAME,
      images: [{ url: img, width: 1200, height: 630, alt: fullTitle }],
      locale: "vi_VN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [img],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: "ADME (CY) LTD",
    url: SITE_URL,
    logo: `${SITE_URL}/og.png`,
    description: SITE_DESCRIPTION,
    foundingDate: "2016",
    address: {
      "@type": "PostalAddress",
      streetAddress: "62, Agiou Athanasiou Avenue, BG WAYWIN PLAZA, floor 4, office 402",
      addressLocality: "Limassol",
      postalCode: "4102",
      addressCountry: "CY",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "business",
      email: "hello@uppow.net",
    },
    sameAs: [
      "https://www.instagram.com/thesoul.group/",
      "https://www.linkedin.com/company/thesoul-group/",
      "https://www.facebook.com/TheSoulGroup",
      "https://www.tiktok.com/@thesoulgroup",
      "https://x.com/thesoulgroup",
      "https://www.youtube.com/@TheSoulGroup",
    ],
  };
}
