import Words from "../../hardware/words/study";
import { vocabulary } from "./data";
import "../../hardware/study.css";
import "../../hardware/words/words.css";
import "../../hardware/words/simple.css";

export const dynamic = "force-static";
export const metadata = { title: "A2 Computer Science · Security vocabulary" };

export default function Page() {
  return (
    <Words vocabulary={vocabulary} chapter={17} title="Security" range="L21–22"
      description="加密与解密、密钥归属、数字签名、证书、TLS 和量子密钥分发。" />
  );
}
