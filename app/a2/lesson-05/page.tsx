import type { Metadata } from "next";
import A2Lesson05Client from "./a2-lesson-05-client";

const title = "A2 Computer Science · Lesson 05";
const description = "A Cambridge 9618 Paper 3 lesson on encoding binary floating-point values, normalisation, bit allocation and approximation.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("a2/lesson-05/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function A2Lesson05Page() {
  return <A2Lesson05Client />;
}
