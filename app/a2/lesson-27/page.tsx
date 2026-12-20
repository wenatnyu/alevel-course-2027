import type { Metadata } from "next";
import A2Lesson27Client from "./a2-lesson-27-client";

const title = "A2 Computer Science · Lesson 27";
const description = "Cambridge 9618 Paper 3 and Paper 4 practice on recursive algorithms, base cases, tracing, stacks, compiler support and unwinding.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("a2/lesson-27/", siteUrl).toString();
export const dynamic = "force-static";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", url: lessonUrl, images: [] }, twitter: { card: "summary", title, description, images: [] } };
export default function A2Lesson27Page() { return <A2Lesson27Client />; }
