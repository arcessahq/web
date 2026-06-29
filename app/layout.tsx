import type { Metadata } from "next";
import { Geist_Mono, Oooh_Baby } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { DOCS, GITHUB_REPO, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ooohBaby = Oooh_Baby({
  variable: "--font-oooh-baby",
  weight: "400",
  subsets: ["latin"],
});

// Brand fonts self-hosted via next/font/local so their asset URLs are emitted
// with the correct prefix under a GitHub Pages subpath (e.g. /web) — a
// raw @font-face url("/fonts/…") in global CSS would 404 there.
const civane = localFont({
  variable: "--font-civane",
  display: "swap",
  src: [
    { path: "../public/fonts/civane-light.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/civane-book.woff2", weight: "350", style: "normal" },
    { path: "../public/fonts/civane-regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/civane-medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/civane-bold.woff2", weight: "700", style: "normal" },
  ],
});

const switzer = localFont({
  variable: "--font-switzer",
  display: "swap",
  src: [
    { path: "../public/fonts/switzer-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/switzer-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/switzer-600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/switzer-700.woff2", weight: "700", style: "normal" },
  ],
});

const title = `${SITE_NAME} — ${SITE_TAGLINE}`;
const description = SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: title, template: `%s — ${SITE_NAME}` },
  description,
  keywords: [
    "MCP",
    "Model Context Protocol",
    "MCP gateway",
    "AI gateway",
    "AI tool governance",
    "MCP control plane",
    "AI agents",
    "A2A",
    "agent gateway",
    "LLM observability",
    "open source",
    "self-hosted",
  ],
  authors: [{ name: "The Arcessa Authors", url: GITHUB_REPO }],
  creator: "The Arcessa Authors",
  publisher: "Arcessa",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [
      { url: "/images/favicon.svg", type: "image/svg+xml" },
      { url: "/images/favicon.png", type: "image/png" },
    ],
    apple: "/images/apple-touch.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    locale: "en_US",
    title,
    description,
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og.png"],
  },
};

// Structured data (schema.org) so search engines and LLM/agent crawlers can
// parse what Arcessa is, that it's open-source software, and where to find it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}#org`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/images/favicon.png`,
      sameAs: [GITHUB_REPO],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description,
      publisher: { "@id": `${SITE_URL}#org` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      description,
      url: SITE_URL,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS, Docker",
      softwareHelp: DOCS,
      codeRepository: GITHUB_REPO,
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@id": `${SITE_URL}#org` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistMono.variable} ${ooohBaby.variable} ${civane.variable} ${switzer.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-bg">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
