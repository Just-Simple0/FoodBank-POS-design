import fs from "node:fs";
const dir = new URL(".", import.meta.url).pathname;
const src = ["k4.js", "board4.js", "screens4.js", "cus4.js", "prd4.js", "rec4.js", "me4.js", "adm4.js", "ac4.js", "today4.js", "nav4.js"].map((f) => fs.readFileSync(dir + f, "utf8")).join("\n");
const { K4, B4, S4, C4, P4, R4, M4, A4, AC4, T4, N4 } = new Function(src + "; return { K4, B4, S4, C4, P4, R4, M4, A4, AC4, T4, N4 };")();
const out = process.argv[2];
fs.mkdirSync(out + "/v4", { recursive: true });
const v = Date.now();
fs.writeFileSync(out + "/v4/k4.css", `html{scrollbar-width:none}html::-webkit-scrollbar{display:none}body{margin:0;background:#D9E2D3}.frame{padding:24px 0}\n${K4.CSS}\n${S4.CSS}\n${C4.CSS}\n${P4.CSS}\n${R4.CSS}\n${M4.CSS}\n${A4.CSS}\n${AC4.CSS}\n${T4.CSS}\n${N4.CSS}\n.notes4{width:1280px;margin:16px auto 0;background:var(--surface);border-radius:14px;padding:14px 18px;font:14px/1.6 "Asta Sans Variable","Malgun Gothic",system-ui,sans-serif;color:var(--ink)}.notes4 b{color:var(--forest)}.notes4 ul{margin:6px 0 0;padding-left:20px}`);
/* 숫자 · 전화번호 · 날짜가 줄 끝에서 끊기지 않게: 글자 부분에서만 nowrap 칸으로 감싸요 */
const NB = /(0\d{1,2}-\d{3,4}-\d{4}|\d{4}\. \d{1,2}\. \d{1,2}\.(?: \d{1,2}:\d{2})?|(?<![\d.])\d{1,2}\. \d{1,2}\.(?: \d{1,2}:\d{2})?|\d+(?:\.\d+)? MB)/g;
const nb = (html) => html.split(/(<[^>]*>)/).map((seg) => (seg.startsWith("<") ? seg : seg.replace(NB, '<span class="nb">$1</span>'))).join("");
const head = (t) => `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=1920"><meta name="robots" content="noindex"><title>${t} · FoodBank POS 시안 4판</title>
<link rel="stylesheet" href="fonts/asta-sans/index.css">
<link rel="stylesheet" href="k4.css?v=${v}"></head>`;
fs.writeFileSync(out + "/v4/components.html", `${head("공통 조각")}<body><div class="frame">${nb(B4.components())}<div class="notes4"><b>화면 메모</b><ul>${B4.NOTES.map((n) => `<li>${n}</li>`).join("")}</ul></div></div></body></html>`);
for (const id of S4.ORDER) fs.writeFileSync(`${out}/v4/${id}.html`, `${head(id + " " + S4.SCR[id].name)}<body><div class="frame">${nb(S4.page(id))}</div></body></html>`);
fs.writeFileSync(out + "/v4/prv.html", `${head("창구 목차")}<body><div class="frame">${nb(S4.index())}</div></body></html>`);
fs.writeFileSync(out + "/v4/prv-fix.html", `${head("창구 수정안")}<body><div class="frame">${nb(S4.fixes())}</div></body></html>`);
for (const id of C4.ORDER) fs.writeFileSync(`${out}/v4/${id}.html`, `${head(id + " " + C4.SCR[id].name)}<body><div class="frame">${nb(C4.page(id))}</div></body></html>`);
fs.writeFileSync(out + "/v4/cus.html", `${head("고객 목차")}<body><div class="frame">${nb(C4.index())}</div></body></html>`);
for (const id of P4.ORDER) fs.writeFileSync(`${out}/v4/${id}.html`, `${head(id + " " + P4.SCR[id].name)}<body><div class="frame">${nb(P4.page(id))}</div></body></html>`);
fs.writeFileSync(out + "/v4/prd.html", `${head("상품 목차")}<body><div class="frame">${nb(P4.index())}</div></body></html>`);
for (const id of R4.ORDER) fs.writeFileSync(`${out}/v4/${id}.html`, `${head(id + " " + R4.SCR[id].name)}<body><div class="frame">${nb(R4.page(id))}</div></body></html>`);
fs.writeFileSync(out + "/v4/rec.html", `${head("기록 목차")}<body><div class="frame">${nb(R4.index())}</div></body></html>`);
for (const id of M4.ORDER) fs.writeFileSync(`${out}/v4/${id}.html`, `${head(id + " " + M4.SCR[id].name)}<body><div class="frame">${nb(M4.page(id))}</div></body></html>`);
fs.writeFileSync(out + "/v4/me.html", `${head("내 정보 목차")}<body><div class="frame">${nb(M4.index())}</div></body></html>`);
for (const id of A4.ORDER) fs.writeFileSync(`${out}/v4/${id}.html`, `${head(id + " " + A4.SCR[id].name)}<body><div class="frame">${nb(A4.page(id))}</div></body></html>`);
fs.writeFileSync(out + "/v4/adm.html", `${head("관리 목차")}<body><div class="frame">${nb(A4.index())}</div></body></html>`);
for (const id of AC4.ORDER) fs.writeFileSync(`${out}/v4/${id}.html`, `${head(id + " " + AC4.SCR[id].name)}<body><div class="frame">${nb(AC4.page(id))}</div></body></html>`);
fs.writeFileSync(out + "/v4/acc.html", `${head("접속·PIN 목차")}<body><div class="frame">${nb(AC4.index())}</div></body></html>`);
for (const id of T4.ORDER) fs.writeFileSync(`${out}/v4/${id}.html`, `${head(id + " " + T4.SCR[id].name)}<body><div class="frame">${nb(T4.page(id))}</div></body></html>`);
fs.writeFileSync(out + "/v4/today.html", `${head("오늘 목차")}<body><div class="frame">${nb(T4.index())}</div></body></html>`);
fs.writeFileSync(out + "/v4/nav.html", `${head("열린 옆 줄과 전체 찾기")}<body><div class="frame">${nb(N4.page())}</div></body></html>`);
console.log("built v4");
