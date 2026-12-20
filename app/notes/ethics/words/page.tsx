import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · Ethics and Ownership vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={7} title="Ethics and Ownership" range="L33–35"
      description="内容涵盖职业伦理、知识产权、软件许可和人工智能的影响。" />
  );
}
