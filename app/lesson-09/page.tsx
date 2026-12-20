import type { Metadata } from "next";
import Lesson09Client from "./lesson-09-client";

const title = "AS Computer Science · Lesson 09";
const description = "Compare network media, trace a route through LAN hardware, explain Ethernet and CSMA/CD, and test how broadband speed affects bit streaming in Cambridge 9618 section 2.1.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("lesson-09/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function Lesson09Page() {
  return <Lesson09Client />;
}
