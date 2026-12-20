import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "A2 Computer Science · Computational Thinking and Problem-solving vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={19} title="Computational Thinking and Problem-solving" range="L25–27"
      description="查找与排序、时间和空间复杂度、抽象数据类型、递归与调用栈。" />
  );
}
