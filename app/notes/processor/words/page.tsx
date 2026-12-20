import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · Processor Fundamentals vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={4} title="Processor Fundamentals" range="L17–24"
      description="内容涵盖处理器结构、指令周期、汇编、寻址和位操作。" />
  );
}
