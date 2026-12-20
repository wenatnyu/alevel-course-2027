import type { Metadata } from "next";
import Lesson22Client from "./lesson-22-client";

const title = "AS Computer Science · Lesson 22";
const description = "Build a symbol table and resolve forward references one line at a time in Cambridge 9618 section 4.2.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("lesson-22/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function Lesson22Page() {
  return <Lesson22Client />;
}
