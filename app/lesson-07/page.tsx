import type { Metadata } from "next";
import Lesson07Client from "./lesson-07-client";

const title = "AS Computer Science · Lesson 07";
const description = "Compare LANs and WANs, explore client–server and peer-to-peer networks, and distinguish thin and thick clients in Cambridge 9618 section 2.1.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("lesson-07/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function Lesson07Page() {
  return <Lesson07Client />;
}
