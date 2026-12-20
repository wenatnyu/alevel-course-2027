import type { Metadata } from "next";
import A2Lesson04Client from "./a2-lesson-04-client";

const title = "A2 Computer Science · Lesson 04";
const description = "A Cambridge 9618 Paper 3 lesson on the binary floating-point format, two's-complement mantissas and exponents, decoding and normalisation.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("a2/lesson-04/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function A2Lesson04Page() {
  return <A2Lesson04Client />;
}
