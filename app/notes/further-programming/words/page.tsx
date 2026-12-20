import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "A2 Computer Science · Further Programming vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={20} title="Further Programming" range="L28–29"
      description="编程范式、寻址方式、面向对象与声明式编程、文件操作、异常处理和 Paper 4 实操。" />
  );
}
