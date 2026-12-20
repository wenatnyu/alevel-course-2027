import type { Metadata } from "next";
import A2Lesson28Client from "./a2-lesson-28-client";

const title = "A2 Computer Science · Lesson 28";
const description = "Cambridge 9618 section 20.1 covers low-level, imperative, object-oriented and declarative programming. Trace addressing modes and practise Paper 3 and Paper 4 questions.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const lessonUrl = new URL("a2/lesson-28/", siteUrl).toString();
export const dynamic = "force-static";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", url: lessonUrl, images: [] }, twitter: { card: "summary", title, description, images: [] } };
export default function A2Lesson28Page() { return <A2Lesson28Client />; }
