import type { Metadata } from "next";
import Lesson23Client from "./lesson-23-client";

const title = "AS Computer Science · Lesson 23";
const description = "Step through assembly programs and follow changes to ACC, IX, memory and output in Cambridge 9618 section 4.2.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("lesson-23/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function Lesson23Page() {
  return <Lesson23Client />;
}
