import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "AS Computer Science · Database and Data Modelling vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={8} title="Database and Data Modelling" range="L36–40"
      description="内容涵盖关系数据库、实体关系图、规范化、数据库管理系统与 SQL。" />
  );
}
