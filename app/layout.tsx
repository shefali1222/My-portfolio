import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

// Set NEXT_PUBLIC_SITE_URL in your Vercel project's Environment Variables
// once you know your real domain (e.g. https://shefalipriya.vercel.app).
// Falls back to a placeholder so the build never fails if it's unset —
// but Open Graph/social preview links will be wrong until you set it.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://shefalipriya-portfolio.vercel.app";
const TITLE = `${profile.name} — ${profile.roles.join(" · ")}`;

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: TITLE,
  description: profile.oneLiner,
  keywords: [
    profile.name,
    "Procurement Analyst",
    "Category Management",
    "Business Operations",
    "Strategic Sourcing",
    "Executive Portfolio",
  ],
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: `${profile.name} — Executive Portfolio`,
    description: profile.oneLiner,
    url: SITE_URL,
    siteName: `${profile.name} — Executive Portfolio`,
    images: [{ url: "/headshot.jpg", width: 560, height: 560, alt: profile.name }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — Executive Portfolio`,
    description: profile.oneLiner,
    images: ["/headshot.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.roles.join(" / "),
  url: SITE_URL,
  image: `${SITE_URL}/headshot.jpg`,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  sameAs: [profile.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.education.school,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-canvas text-white font-sans antialiased selection:bg-accent/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
