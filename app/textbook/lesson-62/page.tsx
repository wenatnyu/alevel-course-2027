import type { Metadata } from "next";
import { TextbookReader } from "../../_components/textbook-reader";

export const metadata: Metadata = { title: "Lesson 62 coursebook · Cambridge 9618" };

export default function Lesson62TextbookPage() { return <TextbookReader lesson="62" />; }
