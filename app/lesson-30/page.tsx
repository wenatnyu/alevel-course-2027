import type { Metadata } from "next";
import Lesson30Client from "./lesson-30-client";

const title = "AS Computer Science · Lesson 30";
const description = "Learn how authentication, access rights, firewalls, encryption and digital signatures protect school records in this 40-minute Cambridge 9618 lesson.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("lesson-30/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: lessonUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function Lesson30Page() {
  return <Lesson30Client />;
}
