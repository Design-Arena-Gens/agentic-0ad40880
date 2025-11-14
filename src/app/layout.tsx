import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-0ad40880.vercel.app"),
  title: "Logan Kilpatrick — Developer Relations Architect",
  description:
    "The official interactive portfolio for Logan Kilpatrick, showcasing developer relations leadership, AI advocacy, and platform storytelling.",
  openGraph: {
    title: "Logan Kilpatrick — Developer Relations Architect",
    description:
      "Explore Logan Kilpatrick's immersive portfolio, featuring experiential storytelling, initiatives, and developer ecosystem strategy.",
    url: "https://agentic-0ad40880.vercel.app",
    siteName: "Logan Kilpatrick Portfolio",
    images: [
      {
        url: "/og-card.svg",
        width: 1200,
        height: 630,
        alt: "Logan Kilpatrick Portfolio preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Logan Kilpatrick — Developer Relations Architect",
    description:
      "An intensely crafted interactive experience highlighting Logan Kilpatrick's work across AI and developer communities.",
    images: ["/og-card.svg"],
  },
  keywords: [
    "Logan Kilpatrick",
    "Developer Relations",
    "AI Advocacy",
    "Technical Storytelling",
    "Portfolio",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-100`}
      >
        <a
          href="#content"
          className="skip-link absolute left-4 top-4 z-[100] inline-flex translate-y-[-200%] rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-slate-900 transition-transform duration-300 focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
