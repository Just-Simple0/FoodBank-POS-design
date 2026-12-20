// 시안 비교용 정적 사본(next/) 만들기. 가짜 데이터만 씀(current/fakeapi.js의 미리 받아 둔 응답).
//   1) 앱 저장소에서: cd <FoodBank-POS>/web && npx vite build --base=/FoodBank-POS-design/next/ --outDir <임시 폴더> --emptyOutDir
//   2) 이 저장소에서: node next/make-next.mjs <임시 폴더>
// 역할 보기: 주소 끝에 ?role=staff(담당자) 또는 ?role=manager(책임자, 기본). ?pin=1이면 메인 PC에서 고른 직원(잠금 단추)으로.
// 고른 값은 탭을 닫을 때까지 기억해요(sessionStorage). 되돌리려면 ?role=manager&pin=0.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = process.argv[2];
if (!src || !fs.existsSync(path.join(src, "index.html"))) {
  console.error("빌드 폴더를 주세요: node next/make-next.mjs <vite 빌드 폴더>");
  process.exit(1);
}
const BASE = "/FoodBank-POS-design/next/";

// 이전 빌드 파일 치우기(이 스크립트와 설명은 남김)
for (const name of fs.readdirSync(here)) {
  if (name === "make-next.mjs" || name === "README.txt") continue;
  fs.rmSync(path.join(here, name), { recursive: true, force: true });
}
fs.cpSync(src, here, { recursive: true });

// 가짜 API: current/fakeapi.js를 가져와 역할 이름만 새 이름으로 바꾸고, /api/me를 역할 고르기에 맞춰 고친다.
let fake = fs.readFileSync(path.join(here, "..", "current", "fakeapi.js"), "utf8");
fake = fake.replaceAll("시험 관리직", "시험 책임자").replaceAll("시험 사무직", "시험 담당자");
fake += `
// next/ 전용: ?role=staff|manager, ?pin=1|0 (sessionStorage에 기억)
(function () {
  var q = new URLSearchParams(location.search);
  if (q.has("role")) sessionStorage.setItem("fake-role", q.get("role") === "staff" ? "staff" : "manager");
  if (q.has("pin")) sessionStorage.setItem("fake-pin", q.get("pin") === "1" ? "1" : "0");
  var role = sessionStorage.getItem("fake-role") || "manager";
  var pin = sessionStorage.getItem("fake-pin") === "1";
  var inner = window.fetch;
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : input.url;
    var u = new URL(url, location.href);
    var m = ((init && init.method) || "GET").toUpperCase();
    if (u.pathname !== "/api/me" || m !== "GET") return inner(input, init);
    return inner(input, init).then(function (res) {
      return res.json().then(function (body) {
        if (role === "staff") {
          body.user = Object.assign({}, body.user, { id: 6, login: "staff@example.com", displayName: "시험 담당자", role: "staff" });
        }
        if (pin) {
          body.shared = true;
          body.pin = { id: 1, mustChange: false, idleMs: 600000 };
          body.user = Object.assign({}, body.user, { pinSet: true });
        }
        return new Response(JSON.stringify(body), { status: res.status, headers: { "Content-Type": "application/json" } });
      });
    });
  };
})();
`;
fs.writeFileSync(path.join(here, "fakeapi.js"), fake);

// index.html 맨 앞에 가짜 API를 넣는다(앱보다 먼저 fetch를 바꿔야 함).
const indexPath = path.join(here, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
html = html.replace("<head>", `<head>\n    <script src="${BASE}fakeapi.js"></script>`);
fs.writeFileSync(indexPath, html);

// 주소로 바로 열거나 새로 고쳐도 되게 화면 경로마다 같은 index.html을 둔다(GitHub Pages는 404.html 하나뿐이라).
for (const route of ["provision", "customers", "products", "statistics", "admin", "me"]) {
  fs.mkdirSync(path.join(here, route), { recursive: true });
  fs.writeFileSync(path.join(here, route, "index.html"), html);
}
console.log("next/ 만듦:", fs.readdirSync(here).join(", "));
