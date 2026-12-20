import type { Metadata } from "next";
import { TextbookReader } from "../../_components/textbook-reader";

export const metadata: Metadata = { title: "Lesson 52 coursebook · Cambridge 9618" };

export default function Lesson52TextbookPage() { return <TextbookReader lesson="52" />; }
