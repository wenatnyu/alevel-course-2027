import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "A2 Computer Science · Data Representation vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={13} title="Data Representation" range="L01–06"
      description="自定义类型、文件组织与访问、哈希寻址、浮点数的表示与误差。" />
  );
}
