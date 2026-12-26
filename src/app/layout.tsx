import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { basePath } from "@/lib/asset";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionRoot } from "@/components/motion";
import { Protect } from "@/components/Protect";
import { SmoothScroll } from "@/components/SmoothScroll";
import { instagramUrl, site, siteName, siteUrl } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} | Wildlife safaris in India`, template: `%s | ${siteName}` },
  description: site.intro,
  robots: site.live ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#050706", colorScheme: "dark" };

const business = {
  "@context": "https://schema.org", "@type": "TravelAgency", name: siteName, description: site.intro, url: siteUrl, areaServed: "India",
  ...(site.phone && { telephone: site.phone }), ...(site.email && { email: site.email }), ...(instagramUrl && { sameAs: [instagramUrl] }),
};
const seen = `try{var d=document.documentElement;if(sessionStorage.getItem("seen")||location.pathname!=="${basePath}/"||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.seen="1";sessionStorage.setItem("seen","1")}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: seen }} />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+Display&display=swap" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@400,500&display=swap" />
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript>
        {site.live && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />}
      </head>
      <body>
        <a href="#main" className="btn btn-solid fixed left-4 top-4 z-[90] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <MotionRoot>
          <SmoothScroll />
          <Protect />
          <Header />
          {children}
          <Footer />
          <FloatingWhatsApp />
        </MotionRoot>
      </body>
    </html>
  );
}
