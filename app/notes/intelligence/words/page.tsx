import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "A2 Computer Science · Artificial Intelligence vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={18} title="Artificial Intelligence" range="L23–24"
      description="图、Dijkstra 与 A* 搜索、机器学习、回归、神经网络和误差反向传播。" />
  );
}
