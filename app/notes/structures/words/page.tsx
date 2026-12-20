import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · Data Types and Data Structures vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={10} title="Data Types and Data Structures" range="L45–51"
      description="内容涵盖数据类型、记录、数组、查找与排序、文本文件和抽象数据类型。" />
  );
}
