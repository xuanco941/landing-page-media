import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { organizationJsonLd } from "@/lib/metadata";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://uppow.net"),
  title: {
    default: "UPPOW — Sáng tạo. Phát triển. Kiếm tiền.",
    template: "%s — UPPOW",
  },
  description:
    "UPPOW giúp nhà sáng tạo và thương hiệu lan tỏa mạnh mẽ — tăng tầm ảnh hưởng, tương tác và doanh thu trên mọi nền tảng.",
  openGraph: {
    title: "UPPOW — Sáng tạo. Phát triển. Kiếm tiền.",
    description:
      "UPPOW giúp nhà sáng tạo và thương hiệu lan tỏa mạnh mẽ — tăng tầm ảnh hưởng, tương tác và doanh thu trên mọi nền tảng.",
    url: "https://uppow.net",
    siteName: "UPPOW",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "UPPOW",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UPPOW — Sáng tạo. Phát triển. Kiếm tiền.",
    description:
      "UPPOW giúp nhà sáng tạo và thương hiệu lan tỏa mạnh mẽ — tăng tầm ảnh hưởng, tương tác và doanh thu trên mọi nền tảng.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "HB8A5N2lP6ED-snWsPLbgBZ19DAErQ3Q6eCHHLFSVl0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${archivo.variable} ${inter.variable}`}>
      <head>
        <Script id="gtm" strategy="afterInteractive">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-N69P3NZS');
        `}</Script>
      </head>
      <body className="min-h-screen flex flex-col">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N69P3NZS"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
