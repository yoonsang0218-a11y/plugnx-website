// 화면 폼과 Netlify 등록용 사본의 필드가 어긋나면 문의 내용이 조용히 빠지므로 빌드를 멈춘다.
import { readFileSync } from "node:fs";

const fields = (path) =>
  [
    ...new Set(
      [...readFileSync(path, "utf8").matchAll(/<(?:input|select|textarea|Consent)\b[^>]*?\sname="([^"]+)"/g)].map(
        (m) => m[1]
      )
    ),
  ].sort();

const screen = fields("src/components/contact/Contact.tsx");
const registered = fields("public/__forms.html");

if (screen.length === 0 || screen.join() !== registered.join()) {
  console.error("문의 폼 필드가 다릅니다.\n화면:", screen, "\n등록용:", registered);
  process.exit(1);
}
console.log(`문의 폼 필드 일치 (${screen.length}개)`);
