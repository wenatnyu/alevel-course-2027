import type { Metadata } from "next";
import Lesson10Client from "./lesson-10-client";

const title = "AS Computer Science · Lesson 10";
const description = "Compare IPv4 and IPv6, explore a school network and follow a URL through DNS to a web server in Cambridge 9618 section 2.1.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("lesson-10/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function Lesson10Page() {
  return <Lesson10Client />;
}
