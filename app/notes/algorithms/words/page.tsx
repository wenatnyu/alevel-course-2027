import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · Algorithm Design and Problem-solving vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={9} title="Algorithm Design and Problem-solving" range="L41–44"
      description="内容涵盖抽象与分解、标识符、流程图、伪代码和逐步求精。" />
  );
}
