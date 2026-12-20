import type { Metadata } from "next";
import A2Lesson29Client from "./a2-lesson-29-client";

const title = "A2 Computer Science · Lesson 29";
const description = "Cambridge 9618 section 20.2 covers serial, sequential and random file processing and exception handling. Practise Paper 3 pseudocode and Paper 4 Python.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("a2/lesson-29/", siteUrl).toString();
export const dynamic = "force-static";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", url: lessonUrl, images: [] }, twitter: { card: "summary", title, description, images: [] } };
export default function A2Lesson29Page() { return <A2Lesson29Client />; }
