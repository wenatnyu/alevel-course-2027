import type { Metadata } from "next";
import { SITE_NAME } from "./_data/site-name";
import "./globals.css";
import "./lessons.css";
import "./hardware-lessons.css";
import "./control-logic-lessons.css";

const description = "Browse AS and A2 Computer Science by chapter and lesson. Find slides, textbook readings, ZNotes, vocabulary and homework.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: SITE_NAME,
  applicationName: SITE_NAME,
  description,
  openGraph: {
    description,
    title: SITE_NAME,
    siteName: SITE_NAME,
    type: "website",
    url: siteUrl,
  },
  twitter: { card: "summary", title: SITE_NAME, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
