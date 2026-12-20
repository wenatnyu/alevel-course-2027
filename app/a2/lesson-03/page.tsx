import type { Metadata } from "next";
import A2Lesson03Client from "./a2-lesson-03-client";

const title = "A2 Computer Science · Lesson 03";
const description = "A Cambridge 9618 Paper 3 lesson on file-access hashing, modulus, collisions, probing, overflow and chaining.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("a2/lesson-03/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function A2Lesson03Page() {
  return <A2Lesson03Client />;
}
