import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { IDENTITY } from "./content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/*
  The title is derived from IDENTITY in ./content.ts, which is also what the
  hero terminal and app/opengraph-image.tsx read. Changing the role in one
  place changes it in the <title>, the OG card and the page together.
*/
const TITLE = `${IDENTITY.name} · ${IDENTITY.role}`;

const DESCRIPTION =
  "Abdel Perez is a DevOps / Platform Engineer who builds and runs AWS infrastructure and CI/CD for a multi-tenant B2B SaaS: ECS Fargate, SQS and Lambda, fully in Terraform with OIDC, plus production alerting and security hardening.";

const SHORT_DESCRIPTION =
  "DevOps / Platform Engineer. AWS · Terraform · CI/CD · GitHub Actions · ECS Fargate · Lambda · Sentry.";

export const metadata: Metadata = {
  metadataBase: new URL(IDENTITY.siteUrl),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Abdel Perez",
    "DevOps Engineer",
    "Platform Engineer",
    "AWS",
    "Terraform",
    "CI/CD",
    "GitHub Actions",
    "ECS Fargate",
    "AWS Lambda",
    "Docker",
    "Sentry",
    "Portfolio",
  ],
  authors: [{ name: IDENTITY.name }],
  creator: IDENTITY.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: SHORT_DESCRIPTION,
    url: IDENTITY.siteUrl,
    siteName: IDENTITY.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SHORT_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1b17",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Opts back into Next 16's scroll-behavior handling on navigation,
      // which it no longer does by default (see upgrading/version-16).
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
