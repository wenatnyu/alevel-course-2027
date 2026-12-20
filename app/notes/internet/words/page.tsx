import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "A2 Computer Science · Communication and Internet Technologies vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={14} title="Communication and Internet Technologies" range="L07–10"
      description="TCP/IP 四层模型、应用层协议、交换方式与路由。" />
  );
}
