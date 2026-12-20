import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "A2 Computer Science · Hardware and Virtual Machines vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={15} title="Hardware and Virtual Machines" range="L11–16"
      description="处理器与并行架构、虚拟机、布尔代数、加法器、触发器和卡诺图。" />
  );
}
