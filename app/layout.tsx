import type { Metadata } from "next";
import { Geist_Mono, Oooh_Baby } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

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

const description =
  "Arcessa is the open-source control plane for MCP — govern, discover, and observe every MCP tool and AI agent across your org from one secure edge.";

export const metadata: Metadata = {
  metadataBase: new URL("https://arcessahq.github.io/web"),
  title: {
    default: "Arcessa — The open-source control plane for MCP",
    template: "%s — Arcessa",
  },
  description,
  icons: {
    icon: [
      { url: "/images/favicon.svg", type: "image/svg+xml" },
      { url: "/images/favicon.png", type: "image/png" },
    ],
    apple: "/images/apple-touch.png",
  },
  openGraph: {
    type: "website",
    title: "Arcessa — The open-source control plane for MCP",
    description,
    images: ["/images/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arcessa — The open-source control plane for MCP",
    description,
    images: ["/images/og.png"],
  },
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
      <body className="flex min-h-full flex-col bg-bg">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
