import type { Metadata } from "next";
import A2Lesson14Client from "./a2-lesson-14-client";

const title = "A2 Computer Science · Lesson 14";
const description = "A Cambridge 9618 Paper 3 lesson on Boolean algebra, De Morgan's laws, sum-of-products and simplification.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("a2/lesson-14/", siteUrl).toString();
export const dynamic = "force-static";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", url: lessonUrl, images: [] }, twitter: { card: "summary", title, description, images: [] } };
export default function A2Lesson14Page() { return <A2Lesson14Client />; }

