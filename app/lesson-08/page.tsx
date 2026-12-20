import type { Metadata } from "next";
import Lesson08Client from "./lesson-08-client";

const title = "AS Computer Science · Lesson 08";
const description = "Trace packets through bus, star, mesh and hybrid networks, test what happens when a link fails and compare public and private clouds in Cambridge 9618 section 2.1.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("lesson-08/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function Lesson08Page() {
  return <Lesson08Client />;
}
