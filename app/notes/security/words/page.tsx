import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · Security, Privacy and Data Integrity vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={6} title="Security, Privacy and Data Integrity" range="L29–32"
      description="内容涵盖安全与隐私、保护措施、数据验证与传输检错。" />
  );
}
