import type { Metadata } from "next";
import Script from "next/script";
import { Sora } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { GoogleTagManager } from '@next/third-parties/google'
import { VisitorPulse } from "@/components/analytics/visitor-pulse";

// Sora is the site's one font. It carries every weight it has, to 800, so a heading asked for at 900 is drawn at 800.
const sora = Sora({ subsets: ["latin"], display: "swap", variable: "--font-sora" });
const soraText = Sora({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
import { SHARE_IMAGE } from "@/lib/seo/share-image";

export const metadata: Metadata = {
  metadataBase: new URL("https://geekatyourspot.com"),
  title: {
    default: "Geek @ Your Spot LLC | AI Consultancy for South Florida Business",
    template: "%s | Geek @ Your Spot LLC",
  },
  description:
    "I help small businesses try AI without betting the business on it. Pilot-first AI for South Florida, proven before you switch. Get a free AI assessment.",
  verification: {
    google: "_-qUvWhC_7YB2xCo9XYrMclpfDQZsSVTJuv-7pI4dYI",
  },
  openGraph: {
    title: "AI Consultancy for South Florida Business | Geek @ Your Spot LLC",
    description:
      "I help small businesses try AI without betting the business on it. Pilot-first AI for South Florida, proven before you switch. Get a free AI assessment.",
    url: "https://geekatyourspot.com",
    siteName: "Geek @ Your Spot LLC",
    images: [SHARE_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Consultancy for South Florida Business | Geek @ Your Spot LLC",
    description:
      "I help small businesses try AI without betting the business on it. Pilot-first AI for South Florida, proven before you switch. Get a free AI assessment.",
    images: [SHARE_IMAGE],
  },
  category: "technology",
  icons: {
    icon: { url: "/favicon.gif", type: "image/gif" },
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full w-full antialiased font-sans",
        soraText.variable,
        sora.variable,
      )} >
      <body className="flex min-h-full flex-col">
        {children}
        <GoogleTagManager gtmId="GTM-K5CXSQRP" />
        <VisitorPulse />
      </body>
    </html>
  );
}
