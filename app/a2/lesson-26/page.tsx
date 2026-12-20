import type { Metadata } from "next";
import A2Lesson26Client from "./a2-lesson-26-client";

const title = "A2 Computer Science · Lesson 26";
const description = "Cambridge 9618 Paper 3 and Paper 4 practice on stacks, queues, linked lists, dictionaries, binary trees, graphs and ADT implementation.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("a2/lesson-26/", siteUrl).toString();
export const dynamic = "force-static";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", url: lessonUrl, images: [] }, twitter: { card: "summary", title, description, images: [] } };
export default function A2Lesson26Page() { return <A2Lesson26Client />; }
