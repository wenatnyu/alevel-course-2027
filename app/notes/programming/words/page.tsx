import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · Programming vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={11} title="Programming" range="L52–56"
      description="内容涵盖声明和赋值、选择与循环、过程与函数、参数传递。" />
  );
}
