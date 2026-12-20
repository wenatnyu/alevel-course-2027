import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "A2 Computer Science · System Software vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={16} title="System Software" range="L17–20"
      description="操作系统与进程状态、处理器调度、中断、分页与分段、编译、语法和逆波兰表示法。" />
  );
}
