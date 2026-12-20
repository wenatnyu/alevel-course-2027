import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · System Software vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={5} title="System Software" range="L25–28"
      description="内容涵盖操作系统、实用程序与程序库、翻译程序及 IDE 调试。" />
  );
}
