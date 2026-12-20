import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · Software Development vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={12} title="Software Development" range="L57–63"
      description="内容涵盖开发周期、结构图、状态转换图、测试与维护。" />
  );
}
