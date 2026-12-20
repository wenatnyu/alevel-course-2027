import type { Metadata } from "next";
import { SITE_NAME } from "../../_data/site-name";
import ChapterLibrary from "./chapter-library";
import "./chapter-notes.css";

const title = `Chapter Notes · ${SITE_NAME}`;
const description = "Chapter-level AS and A2 theory and practical notes, mapped to every lesson in the Cambridge 9618 course.";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: SITE_NAME, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function ChapterNotesPage() {
  return <ChapterLibrary />;
}
