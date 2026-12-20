import type { Metadata } from "next";
import Lesson21Client from "./lesson-21-client";

const title = "AS Computer Science · Lesson 21";
const description = "Follow memory addresses and compare five addressing modes with interactive examples for Cambridge 9618 section 4.2.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("lesson-21/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function Lesson21Page() {
  return <Lesson21Client />;
}
