/* 4판 화면: 창구 탭 (물품 제공·물품 교환). 생김새는 4판 공통 조각, 흐름은 예전·지금 앱 문서로 맞춤 */
const S4 = (() => {
const { ct, i, kb, btn, ib, tag, fld, chk, CAT, giftbox, pointBox, legend, tr, table, empty, note, toast, dialog } = K4;
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const altHead = (cap) => `<div class="k4 sx"><h3>같은 자리의 다른 모습</h3><p class="cap">${cap}</p></div>`;
const alt = (cap, html) => altHead(cap) + html;
const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = (cur = "창구") => `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.map(([ic, t]) => `<span class="rl${t === cur ? " on" : ""}">${i(ic, 22)}${t}${t === "관리" ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av">박</span></nav>`;
const shell = (tab, body, o = {}) => `<div class="k4 scr"><div class="shellx" style="height:${o.h || 950}px">${rail()}<div class="pmain"><div class="phd" style="position:relative"><h2>창구</h2>${o.toast ? `<div class="ttop">${o.toast}</div>` : ""}<div class="ut"><span class="${tab === "제공" ? "on" : ""}">물품 제공</span><span class="${tab === "교환" ? "on" : ""}">물품 교환</span></div>${o.mkTab ? mk(o.mkTab, "right:-10px;top:-6px") : ""}</div>${body}</div></div></div>`;

/* 지어낸 예시 데이터 */
const CART = [["쌀 10kg", "곡물", 6, 1], ["두유 190ml", "음료", 1.5, 2], ["참치캔 150g", "통조림", 2, 1], ["라면 5입", "면", 2, 1]];
const OVER = [["쌀 10kg", "곡물", 6, 1], ["두유 190ml", "음료", 1.5, 3], ["참치캔 150g", "통조림", 2, 1], ["라면 5입", "면", 2, 1]];
const LIM = [["곡물", 1], ["음료", 2], ["면", 2]];
const parts = (c) => {
  const m = {};
  for (const [, k, p, q] of c) m[k] = (m[k] || 0) + p * q;
  return Object.entries(m).map(([k, v]) => [k, v, CAT[k]]);
};
const sum = (c) => c.reduce((a, [, , p, q]) => a + p * q, 0);
const cnt = (c) => c.reduce((a, [, , , q]) => a + q, 0);
const qty = (q, o = {}) => `<span class="qty${o.off ? " off" : ""}">${ib("minus", "하나 빼기")}<b>${q}</b>${ib("plus", "하나 더")}</span>`;
const pname = (n, k, extra = "") => `<span class="pnm"><b>${n}</b>${ct(k)}${extra}</span>`;
const chips = (c) => `<div class="lims">${LIM.map(([k, lim]) => {
  const n = c.filter((r) => r[1] === k).reduce((a, r) => a + r[3], 0);
  return `<span class="lim${n > lim ? " over" : ""}" style="--c:${CAT[k]}">${k} <b>${n}</b> / ${lim}개${n > lim ? ` · ${n - lim}개 넘음` : ""}</span>`;
}).join("")}</div>`;
const cartFoot = (o = {}) => `<span class="rw c" style="gap:4px">${btn("되돌리기", "q", { sm: 1, icon: "undo" })}${btn("다시 하기", "q", { sm: 1, icon: "redo" })}${o.reset ? btn("원래대로", "q", { sm: 1, icon: "refresh" }) : btn("모두 비우기", "q", { sm: 1 })}</span><span class="muted hint">${kb("Ctrl", "Z")} 되돌리기 · ${kb("Ctrl", "Enter")} 기록</span>`;
const cartTable = (c, o = {}) => table(["상품", ["점수", { num: 1 }], "수량", ["소계", { num: 1 }], ""],
  c.map(([n, k, p, q], idx) => tr([pname(n, k, o.over === idx ? tag("한도 넘음", "r") : ""), [String(p), "num"], qty(q), [`<b>${p * q}점</b>`, "num"], [ib("x", "빼기"), "num"]], o.over === idx ? "cf" : o.sel === idx ? "sel" : "")),
  cartFoot());

/* 대기 줄 */
function queue(o = {}) {
  const items = o.items || [
    ["박구름", "1948. 3. 12.", o.cart || CART, true],
    ["최다온", "1952. 7. 2.", [], false],
    ["한여름", "1961. 11. 30.", [["두부", "신선", 2, 1]], false],
  ];
  return `<section class="qcol">
  <div class="qh"><b>대기 고객</b><span class="muted">${items.length}명</span>${o.mk ? mk(o.mk[0], "left:112px;top:-4px") : ""}</div>
  <div style="position:relative">${fld("", o.q || "", { lead: "search", ph: "고객 검색하기", fo: !!o.q || o.focusQ, trail: o.q ? kb("Enter") : "" })}${o.mk ? mk(o.mk[1], "right:-10px;top:-10px") : ""}
  ${o.pick || ""}</div>
  ${o.msg || ""}
  ${items.length ? `<div class="ql" style="position:relative">${items.map(([n, d, c, on]) => `<div class="qc${on ? " on" : ""}"><div class="r1"><b>${n}</b><span class="rw c" style="gap:2px">${tag(c.length ? `${sum(c)}점` : "0점", c.length ? "g" : "")}${ib("x", "대기에서 빼기")}</span></div><small>${d} · ${c.length ? `${cnt(c)}개 담음` : "아직 안 담음"}</small>${pointBox(parts(c), 30, { line: 1 })}</div>`).join("")}${o.mk ? mk(o.mk[2], "left:-12px;top:-8px") : ""}</div>` : `<div class="qe">${giftbox(34, true)}<span>온 고객 이름을 찾아 넣으면<br>고객마다 따로 담아요.</span></div>`}
 </section>`;
}
/* 지금 고객 머리 */
function who(o = {}) {
  if (o.none) return "";
  return `<div class="who4">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}<div class="wl"><span class="wn">${o.name || "박구름"}</span>${tag("지원", "g")}<span class="wm">${o.meta || "여 · 1948. 3. 12. · 가나동 · 010-0000-2817"}</span></div><div class="wr">지난 제공 <b>${o.last || "2026. 11. 20. 10:42"}</b> · ${o.lastP || "14점"}</div>${o.noMemo ? "" : `<p class="wmemo">${i("info", 16)}고객 비고: 계단 오르기 힘드심</p>`}</div>`;
}
function scanRow(o = {}) {
  return `<div class="scanrow" style="position:relative">${fld("", o.val ?? "", { big: 1, lead: "scan", ph: "상품 검색하기", fo: o.fo !== false, w: 5 })}<div class="f qtyf"><label>수량</label><div class="in"><span class="v">1</span><span class="muted">개</span></div></div>${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}${o.sugg || ""}</div>`;
}
function aside(c, o = {}) {
  if (o.none) return `<aside class="acol"><div class="card sc4 ghost4"><div class="score" style="width:auto"><div class="sh"><span class="sn">0<small> / 30점</small></span></div>${pointBox([])}</div></div><div class="sp"></div>${o.toast ? `<div class="tspot">${o.toast}</div>` : ""}${btn("제공 기록", "p", { lg: 1, kb: ["Ctrl", "Enter"], off: 1 })}<p class="why4">대기에 고객을 넣으면 기록할 수 있어요.</p></aside>`;
  const p = parts(c);
  const used = sum(c);
  return `<aside class="acol">
  <div class="card sc4" style="position:relative">${o.mk ? mk(o.mk[0], "left:-12px;top:-10px") : ""}<div class="score${used > 30 ? " over" : ""}" style="width:auto"><div class="sh"><span class="sn">${used}<small> / 30점</small></span>${used > 30 ? tag(`${used - 30}점 넘음`, "r") : tag(`${30 - used}점 남음`, "g")}</div>${o.limitOver ? grid(overCells()) + `<div class="leg">${p.map(([n, v, c]) => `<span style="--c:${c}"${n === o.limitOver ? ' class="lov"' : ""}>${n} ${v}점${n === o.limitOver ? " · 1개 넘음" : ""}</span>`).join("")}</div>` : pointBox(p) + legend(p)}</div></div>
  <div style="position:relative">${chips(c)}${o.mk ? mk(o.mk[1], "right:-10px;top:-10px") : ""}</div>
  <div class="llr" style="position:relative">${chk(o.ll, "생명사랑")}${o.llDup ? tag("이번 분기에 이미 받음", "y") : '<span class="muted">이번 분기에 아직 안 받음</span>'}${o.mk ? mk(o.mk[2], "right:-10px;top:-10px") : ""}</div>
  <div style="position:relative">${fld("이번 제공 비고", o.memo || "", { ph: "예: 쌀은 다음 방문 때 드리기로 함", opt: 1 })}${o.mk ? mk(o.mk[3], "right:-10px;top:-8px") : ""}</div>
  <div class="sp"></div>
  ${o.toast ? `<div class="tspot">${o.toast}</div>` : ""}
  ${o.confirm || `<div style="position:relative">${btn(`제공 기록 · ${used}점`, "p", { lg: 1, kb: ["Ctrl", "Enter"], off: o.off })}${o.mk ? mk(o.mk[4], "right:-10px;top:-10px") : ""}</div>${o.why ? `<p class="why4">${o.why}</p>` : ""}`}
 </aside>`;
}
const prov = (o = {}) => `<div class="prov4">${queue(o.q || { mk: o.mkq, cart: o.cart })}<section class="ccol">${who(o.who || { mk: o.mkw })}${scanRow(o.scan || { mk: o.mks })}${o.panel || ""}<div style="position:relative">${o.table || cartTable(o.cart || CART, o.tbl || {})}${o.mkt ? mk(o.mkt, o.mktPos || "left:-12px;bottom:34px") : ""}</div></section>${aside(o.cart || CART, o.aside || { mk: o.mka })}</div>`;

const sugg = `<div class="opts sugg4"><div class="ol"><div class="on"><span><mark>두</mark>유 190ml ${ct("음료")}</span><span class="rw c" style="gap:8px"><b>1.5점</b>${kb("Enter")}</span></div><div><span><mark>두</mark>부 ${ct("신선")}</span><b>2점</b></div><div><span><mark>두</mark>루마리 휴지 30롤 ${ct("생필품")}</span><b>4점</b></div><div class="of"><span>${kb("↑")}${kb("↓")} 옮기기</span><span>${kb("Enter")} 담기</span><span>${kb("Esc")} 닫기</span></div></div></div>`;

/* 화면들 */
const SCR = {};
SCR["PRV-01"] = {
  name: "물품 제공", path: "/provision", who: "담당자·책임자", enter: "옆 줄 ‘창구’를 누르거나, 앱을 열면 처음 뜨는 화면(메인 PC 포함)",
  html: () => shell("제공", prov({ mkq: [1, 2, 3], mkw: 4, scan: { mk: 5, val: "두", sugg }, mkt: 6, aside: { mk: [7, 8, 9, 10, 11] } }), { mkTab: 12 }),
  items: [
    ["대기 고객 수", "지금 창구에 와서 기다리는 고객 수."],
    ["고객 찾기 칸", "이름 앞부분을 치면 그 자리에 목록이 펼쳐져요(PRV-02). 지원 중인 고객만 찾아요. Enter로 대기에 넣어요."],
    ["대기 고객 줄", "고객마다 담은 점수가 한 줄짜리 점수 상자로 보여요. 누르면 그 고객으로 바뀌고, 지금 고객은 연초록 바탕이에요. ×는 대기에서 빼기(담은 게 있으면 묻고 뺌). 바코드를 찾거나 기록하는 중에는 바꿀 수 없어요."],
    ["지금 고객", "이름, 지원 상태, 성별·생년월일·행정구역·전화, 지난 제공 날짜와 점수. 고객 비고가 있으면 회색 줄로 보여요."],
    ["상품 칸 + 수량", "바코드(13자리)를 찍으면 칸이 바로 비고 담겨요. 이어 찍어도 찍은 순서대로 담겨요. 이름을 치면 아래에 목록(이름·분류·점수)이 열리고 ↑↓ + Enter로 담아요. 하나만 맞으면 Enter로 바로 담겨요. 수량은 기본 1, 수량 칸에서 Enter도 담기예요."],
    ["담은 물품 표", "상품·분류 / 점수 / 수량(−·+·숫자) / 소계 / 빼기. 같은 상품은 줄을 늘리지 않고 수량만 더해요. 아래에 되돌리기·다시 하기·모두 비우기(묻지 않음, 되돌리기로 살림)."],
    ["점수 상자", "합계 / 30점과 남은 점수. 30칸이 분류 색으로 차요. 30점을 넘으면 넘친 칸이 빨간 빗금이 되고 기록 단추가 막혀요."],
    ["분류 한도", "한도가 있는 분류만 ‘담은 수 / 한도’로 보여요. 넘으면 빨갛게 바뀌지만 막지 않고, 기록할 때 한 번 물어요(PRV-04)."],
    ["생명사랑", "이번 제공을 생명사랑으로 기록. 옆에 이번 분기에 받았는지 보여요. 고객마다 따로예요."],
    ["이번 제공 비고", "제공 한 건에 붙는 메모(비워도 돼요). 고객 비고와 따로 저장되고, 기록 탭과 교환 화면에 다시 보여요."],
    ["제공 기록 단추", "누르거나 Ctrl+Enter. 못 누를 땐 단추 아래에 까닭을 적어요. 기록 알림은 화면 위쪽 제목 줄 가운데에 떠요(PRV-05)."],
    ["물품 제공·물품 교환", "같은 창구 안의 두 일. 밑줄 탭으로 바꿔요."],
  ],
  states: [
    "알림음(이 PC에서 켜 둔 경우, 막혔을 때만 짧은 두 음 한 번, 성공 소리는 없음): 바코드가 13자리가 아니거나 검사 숫자가 틀려 안 담겼을 때 / 처음 보는 바코드로 등록 칸이 열릴 때(PRV-03) / 담다가 30점이나 분류 한도를 처음 넘는 순간(넘은 상태로 더 담아도 다시 울리지 않음) / 이번 달에 이미 받은 고객을 골랐을 때(PRV-02). 화면 글은 그대로 나오고 소리는 귀로 한 번 더 알리는 것뿐이에요. 내 정보 ‘이 PC’에서 켜고 꺼요(#40).",
    "못 누를 때 까닭(단추 아래): 고객 정보를 불러오는 중이에요 / 지원 중인 고객이 아니에요(중단) / 이번 달에 이미 받아 간 고객이에요 / 바코드를 찾는 중이에요. 다 담기면 기록할 수 있어요 / 담은 물품이 없어요 / 합계가 30점을 넘어요. 물품을 빼 주세요 / 지워진 상품이 있어요. 빼고 다시 담아 주세요.",
    "상품 칸 아래 글: 바코드는 13자리예요 / 바코드 숫자가 맞지 않아요. 다시 찍거나 이름으로 찾아 주세요(칸에 숫자 남음) / ‘○○’ 상품이 없어요 · 새 상품으로 등록 / 3개가 맞아요. ↑↓로 고르고 Enter를 눌러 주세요 / 수량은 1부터 999까지 적을 수 있어요.",
    "담으면 칸 아래에 잠깐 ‘참치캔 150g 1개를 담았어요.’(초록). 수량을 범위 밖으로 고치면 줄 아래 빨간 글 ‘1~999개’.",
    "지금 고객 머리 위 띠: 중단 고객(빨강, 책임자에게만) / 이번 달 이미 받음(빨강) / 방금 보낸 기록의 답을 받지 못했어요. 다시 누르면 같은 기록인지 확인해요(노랑) / 고객 정보를 불러오지 못했어요 · 다시 불러오기(띠 자리라 작은 빨간 띠, 목록·판 자리면 빨간 상자).",
    "새로 고치거나 창을 닫았다 열어도 같은 날·같은 PC면 대기와 담은 물품이 남아요(이름·연락처는 남기지 않음).",
  ],
  why: "왼쪽부터 오른쪽으로 일의 차례(누가 왔나 → 무엇을 담나 → 얼마나 찼나·기록)를 한 줄로 놓았어요. 손은 바코드 칸에서 떠나지 않고, 눈은 오른쪽 점수 상자로만 옮기면 돼요. 대기 줄의 한 줄짜리 점수 상자로 고객마다 얼마나 담았는지 바꾸지 않고도 보여요. 담기 판에는 테두리를 두지 않고 흰 바탕만 둬서 물품 표가 한 줄이라도 더 보이게 했어요.",
  flow: "예전 앱: 방문자 리스트, 이용자 정보 카드(최근 방문·비고), 바코드·상품명·수량 칸, 장바구니 표(−·+·휴지통), 되돌리기·다시 실행, 물품 비우기, 생명사랑 제공, 제공 등록 완료(Ctrl+Enter), 30점 넘음 막기, 구매 제한 경고, 월 1회, 새로 고침 뒤 복구. 지금 앱: 고객마다 따로 담는 대기, 바코드 이어 찍기, 상품 칸 하나로 바코드·이름, 기록 중 잠금, 답 못 받음 띠. 보류 저장·불러오기와 전체 초기화는 대기 고객마다 따로 담는 방식으로 바뀌어 넣지 않았어요.",
};
const pick = `<div class="opts pick4"><div class="ol"><div class="ph2">‘박구’로 시작하는 지원 고객 3명 · 생년월일과 전화로 맞는 분을 고르세요</div><div class="on"><span><mark>박구</mark>름 <small>여 · 1948. 3. 12. · 010-0000-2817</small></span>${kb("Enter")}</div><div><span><mark>박구</mark>슬 <small>여 · 1955. 7. 30. · 전화번호 없음</small></span></div><div><span><mark>박구</mark>영 <small>남 · 생년월일 없음 · 010-0000-5512</small></span></div><div class="of"><span>${kb("↑")}${kb("↓")} 옮기기</span><span>${kb("Enter")} 대기에 넣기</span><span>${kb("Esc")} 닫기</span></div></div><div class="pv"><b>박구름</b><span>여 · 가나동 12-3</span><span class="muted">최근 방문 2026. 11. 20.</span><span>비고: 계단 오르기 힘드심</span></div></div>`;
SCR["PRV-02"] = {
  name: "고객 찾아 대기에 넣기", path: "/provision", who: "담당자·책임자", enter: "PRV-01에서 고객 찾기 칸에 이름 앞부분을 칠 때",
  extra: () => alt("이번 달에 이미 받은 고객을 넣으려 할 때(3번)", shell("제공", prov({
    q: { q: "윤솔", pick: `<div class="opts pick4" style="width:520px"><div class="ol" style="padding:10px;position:relative">${mk(3, "left:-12px;top:-10px")}${note("윤솔님은 이번 달 12. 3.에 이미 받아 갔어요. 한 달에 한 번만 제공할 수 있어요.", "y", "alert")}</div></div>`, items: [["최다온", "1952. 7. 2.", [], true], ["한여름", "1961. 11. 30.", [["두부", "신선", 2, 1]], false]] },
    who: { name: "최다온", noMemo: true, meta: "여 · 1952. 7. 2. · 다라동 · 010-0000-5530", last: "2026. 11. 18. 14:05", lastP: "12점" }, scan: { fo: false }, cart: [], table: `<div class="card">${empty("담긴 물품이 없어요", "바코드를 찍거나 상품 이름을 치면 여기에 담겨요.")}</div>`, aside: { off: 1, why: "담은 물품이 없어요." },
  }))) + alt("찾는 고객이 없을 때", shell("제공", prov({
    q: { q: "박가", pick: `<div class="opts pick4" style="width:520px"><div class="ol"><div class="ph2" style="padding:12px 14px">‘박가’로 시작하는 지원 고객이 없어요. 이름을 다시 확인해 주세요.</div><div class="of" style="justify-content:space-between"><span>${kb("Esc")} 닫기</span>${btn("새 고객 추가", "s", { sm: 1, icon: "plus" })}</div></div></div>`, items: [["최다온", "1952. 7. 2.", [], true], ["한여름", "1961. 11. 30.", [["두부", "신선", 2, 1]], false]] },
    who: { name: "최다온", noMemo: true, meta: "여 · 1952. 7. 2. · 다라동 · 010-0000-5530", last: "2026. 11. 18. 14:05", lastP: "12점" }, scan: { fo: false }, cart: [], table: `<div class="card">${empty("담긴 물품이 없어요", "바코드를 찍거나 상품 이름을 치면 여기에 담겨요.")}</div>`, aside: { off: 1, why: "담은 물품이 없어요." },
  }))),
  html: () => shell("제공", prov({
    q: { q: "박구", pick: pick + mk(1, "left:-12px;top:52px") + mk(2, "left:470px;top:52px"), items: [["최다온", "1952. 7. 2.", [], true], ["한여름", "1961. 11. 30.", [["두부", "신선", 2, 1]], false]] },
    who: { name: "최다온", noMemo: true, meta: "여 · 1952. 7. 2. · 다라동 · 010-0000-5530", last: "2026. 11. 18. 14:05", lastP: "12점" }, scan: { fo: false }, cart: [], table: `<div class="card">${empty("담긴 물품이 없어요", "바코드를 찍거나 상품 이름을 치면 여기에 담겨요.")}</div>`, aside: { off: 1, why: "담은 물품이 없어요." },
  })),
  items: [
    ["찾은 목록", "치는 대로 칸 바로 아래에 펼쳐져요(지원 중인 고객만, 20명까지). 이름·성별·생년월일·전화로 같은 이름을 가려요. 한 명이어도 목록에서 Enter로 확인하고 넣어요. ↑↓ 옮기기, Enter 대기에 넣기, Esc 닫기. 20명이 넘으면 ‘20명까지만 보여요. 이름을 더 적어 좁혀 주세요.’"],
    ["미리보기", "고른 줄의 주소·최근 방문·고객 비고. 이름이 같은 분을 잘못 넣지 않게 해요."],
    ["못 넣을 때 안내", "이번 달에 이미 받은 고객은 대기에 넣지 않고 칸 아래 노란 줄로 날짜와 함께 알려요. 대기에 이미 있는 고객이면 그 고객으로 바꿔 줘요."],
  ],
  states: [
    "이번 달에 이미 받은 고객을 골라 노란 줄이 뜰 때 짧은 알림음이 한 번 울려요(이 PC에서 켜 둔 경우).",
    "찾는 고객이 없을 때: 목록 자리에 ‘‘박구’로 시작하는 지원 고객이 없어요. 이름을 다시 확인해 주세요.’ + 새 고객 추가(관리 화면이 아닌 고객 탭으로).",
    "넣으면 목록이 닫히고 칸이 비며, 그 고객이 지금 고객이 되고 커서가 상품 칸으로 가요.",
    "찾기 실패: ‘고객을 찾지 못했어요. 잠시 뒤 다시 찾아 주세요.’(칸 아래 빨간 글).",
    "바코드를 찾거나 기록하는 중에 다른 고객을 고르면: ‘바코드를 찾거나 기록하는 중이에요. 끝난 뒤에 고객을 바꿀 수 있어요.’",
  ],
  why: "예전 앱도 지금 앱도 고르기를 화면 가운데 창으로 띄웠는데, 4판은 칸 바로 아래 목록으로 바꿨어요. 대기 줄과 담던 판을 가리지 않고, 키보드만으로 치고 고르고 넣는 흐름이 끊기지 않아요. 이번 달 받은 분은 막는 일이라 노란 안내로 이유와 날짜를 같이 보여 줘요.",
  flow: "예전 앱: 이용자 선택 모달(20명, 미리보기: 주소·성별·최근 방문·비고, ↑↓·Enter·Esc, 1명이어도 확인), ‘이미 이번 달 방문 처리된 이용자예요’, ‘이미 리스트에 있는 이용자예요’. 지금 앱: 지원 고객만, 한 명이면 바로 넣기, 20명 넘음 안내, 기록 중 바꾸기 막기. 한 명이어도 확인하고 넣는 예전 방식을 따랐어요(이름이 같은 분이 새로 등록됐을 때 잘못 넣지 않게).",
};
const newPanel = `<div class="np4" style="position:relative">${mk(1, "left:-12px;top:-10px")}<div class="nph"><span class="nb">${i("scan", 18)}</span><div><b>처음 보는 바코드예요</b><span class="muted">8800000012345 · 등록하면 박구름님에게 바로 담겨요</span></div></div>
 <div class="rw" style="flex-wrap:nowrap;align-items:flex-start">${fld("상품 이름", "귀리우유 190", { fo: 1, w: 3 })}${fld("분류", "음료", { w: 2, trail: i("down", 18, "lead"), hint: "고르거나 새로 적어요" })}${fld("점수", "", { ph: "예: 1.5", w: 1, hint: "0.5점 단위" })}</div>
 <div class="rw c" style="justify-content:space-between;flex-wrap:nowrap"><span class="muted" style="font-size:13px">바코드 8800000012345</span><span style="display:flex;gap:8px;flex:none;position:relative">${btn("취소", "s", { kb: ["Esc"] })}${btn("등록하고 담기", "p", { kb: ["Enter"] })}${mk(2, "right:-10px;top:-12px")}</span></div></div>`;
SCR["PRV-03"] = {
  name: "처음 보는 바코드 등록", path: "/provision", who: "담당자·책임자", enter: "PRV-01에서 등록되지 않은 바코드(검사 숫자는 맞음)를 찍었을 때",
  html: () => shell("제공", prov({ scan: { val: "", fo: false }, panel: newPanel })),
  items: [
    ["그 자리 등록 칸", "바코드 칸 바로 아래에 열려요. 화면을 덮지 않아 대기 줄과 담은 물품이 그대로 보여요. 상품 이름에 커서가 가요(이름을 쳐서 왔으면 점수 칸으로). 열리면서 짧은 두 음이 한 번 울려요(화면에 따로 표시하지 않음, 이 PC의 내 정보에서 끄고 켬). 담당자도 바로 등록돼요."],
    ["등록하고 담기", "Enter로 등록하면 상품이 생기고 지금 고객에게 바로 담겨요. Esc나 취소로 닫으면 커서가 바코드 칸으로 돌아가요."],
  ],
  states: [
    "칸 아래 빨간 글: 상품 이름을 적어 주세요 / 상품 이름은 60자까지예요 / 분류는 30자까지예요 / 점수는 0부터 999.5까지 0.5점 단위로 적어 주세요(예: 1, 1.5).",
    "등록 칸이 열린 동안 또 모르는 바코드를 찍으면 줄을 세워 두고, 닫거나 등록하면 다음 것을 열며 다시 울려요: ‘처음 보는 바코드가 하나 더 있어요(8800000012352).’",
    "그사이 다른 자리에서 같은 바코드를 등록했으면 그 상품을 그냥 담고 칸을 닫아요.",
    "검사 숫자가 틀린 바코드는 이 칸을 열지 않고 상품 칸 아래 빨간 글로 알려요.",
  ],
  why: "지금 앱은 모르는 바코드에서 창을 바로 띄웠지만, 고르신 대로 그 자리 칸으로 열어요. 창이 화면을 덮지 않으니 알아채기 어려울 수 있어 짧은 알림음을 같이 울리고, 칸 머리에 바코드 번호와 누구에게 담기는지를 적었어요.",
  flow: "예전 앱: 미등록 바코드 확인창 → 상품 빠른 등록(바코드 잠김, 상품명·분류·가격 0.5 단위, 저장 및 추가), ‘이미 존재하는 상품이에요. 장바구니에 추가할게요.’ 지금 앱: 등록하고 담기, 담당자도 등록, 모르는 바코드 줄 세우기, 처음 초점 규칙, 같은 바코드 동시 등록.",
};
const confirmBar = `<div class="cbar" style="position:relative">${mk(2, "left:-12px;top:-10px")}<b>${i("alert", 20)}이대로 기록할까요?</b><ul><li>음료가 한도보다 1개 많아요(3개 · 한도 2개).</li><li>박구름님은 이번 분기(2026년 4분기)에 이미 생명사랑을 받았어요.</li></ul><div class="cbb">${btn("돌아가서 고치기", "s", { kb: ["Esc"] })}${btn("이대로 기록", "p", { kb: ["Enter"], fo: 1 })}</div></div>`;
SCR["PRV-04"] = {
  name: "이대로 기록할까요?", path: "/provision", who: "담당자·책임자", enter: "기록할 때 분류 한도를 넘었거나 이번 분기 생명사랑이 겹칠 때(서버가 한 번에 물어요)",
  html: () => shell("제공", prov({ cart: OVER, tbl: { over: 1 }, mkt: 1, mktPos: "left:-12px;top:104px", scan: { val: "", fo: false }, aside: { ll: 1, llDup: 1, limitOver: "음료", memo: "두유 한 개 더 드림(담당자 판단)", confirm: confirmBar, mk: [5, 3, null, 4] } })),
  items: [
    ["넘은 줄", "한도를 넘긴 분류의 줄이 옅은 노랑으로 칠해지고 ‘한도 넘음’이 붙어요."],
    ["그 자리 확인 띠", "기록 단추 자리가 노란 띠로 바뀌어 넘은 것을 한 번에 보여요. 커서는 ‘이대로 기록’에 있어 Enter로 기록, Esc로 돌아가서 고쳐요. 바코드를 찍던 손이 멈추지 않게 창을 띄우지 않아요."],
    ["분류 한도", "넘은 분류가 빨갛게 ‘3 / 2개 · 1개 넘음’."],
    ["이번 제공 비고", "왜 넘겨 줬는지 남기고 싶을 때 적어요(비워도 돼요)."],
    ["점수 상자", "한도를 넘게 만든 물품의 칸(여기선 두 번째를 넘긴 두유 한 개, 1.5칸)에만 빨간 빗금이 생기고, 범례에 ‘1개 넘음’이 붙어요. 담는 동안 바로 바뀌어서, 기록하기 전에도 무엇이 넘었는지 보여요."],
  ],
  states: [
    "알림음은 이 띠가 뜰 때가 아니라 담다가 한도를 처음 넘는 순간 한 번 울려요(PRV-01). 띠에서는 다시 울리지 않아요.",
    "확인하는 사이 담은 것이 바뀌면 띠를 닫고: ‘확인하는 사이 담은 내용이 바뀌었어요. 다시 기록해 주세요.’",
    "그사이 분류 정책이 바뀌었으면 띠 안에서 목록을 새로 바꾸고: ‘확인하는 사이 분류 정책이 바뀌어 경고가 달라졌어요. 바뀐 내용을 보고 다시 확인해 주세요.’",
    "30점을 넘으면 이 띠로 묻지 않고 단추가 막혀요(넘으면 기록 못 함).",
  ],
  why: "분류 한도와 생명사랑 겹침은 막는 게 아니라 묻는 일이라, 가운데 창 대신 단추 자리에서 물어요. 눈은 원래 단추를 보던 곳에 있고, 손은 Enter 한 번이면 돼요. 무엇을 넘었는지를 문장으로 적어 담당자가 바로 판단할 수 있게 했어요.",
  flow: "예전 앱: 생명사랑 중복 제공 확인, 제한 상품 중복(분류당·가격당) ‘계속 진행할까요?’, 경고일 뿐 막지 않음. 지금 앱: 서버가 한 번에 묻기, 취소에 처음 초점, 확인 사이 변경·정책 변경 문구. 4판은 처음 커서를 ‘이대로 기록’에 둬요(되돌릴 수 있는 기록이라 흐름을 우선). 바꾸려면 말씀해 주세요.",
};
SCR["PRV-05"] = {
  name: "기록한 뒤, 대기가 빈 화면", path: "/provision", who: "담당자·책임자", enter: "마지막 고객을 기록했거나, 그날 처음 창구를 열었을 때",
  html: () => shell("제공", `<div class="prov4">${queue({ items: [], focusQ: 1, mk: null })}<section class="ccol"><div class="card" style="position:relative;flex:1;display:flex;align-items:center;justify-content:center">${mk(2, "left:-12px;top:-10px")}${empty("지금 담을 고객이 없어요", "왼쪽에서 온 고객 이름을 찾아 대기에 넣으면, <br>그 고객에게 담을 수 있어요.")}</div></section>${aside([], { none: 1 })}</div>`, { toast: `<div style="position:relative">${toast("최다온님 제공을 기록했어요(12점).")}${mk(3, "left:-12px;top:-10px")}</div>` }).replace('<div class="qe">', `<div class="qe" style="position:relative">${mk(1, "left:-12px;top:-10px")}`),
  items: [
    ["빈 대기", "대기가 비면 선으로 그린 선물 상자와 할 일 한 줄. 커서는 고객 찾기 칸에 가 있어요."],
    ["빈 담기 판", "고객이 없을 땐 상품 칸을 숨기고 할 일만 적어요."],
    ["기록 알림", "화면 위쪽 제목 줄 가운데에 떠서 3초쯤 뒤 사라져요. 서서 쓰는 창구라 아래쪽은 잘 안 보인다는 현장 의견을 따랐어요. 한 번에 3개까지 보이고, 새 알림이 맨 위예요(쌓인 모습은 아래 다른 모습). 다음 고객이 대기에 있으면 그 고객이 지금 고객이 되고 커서는 상품 칸으로 가요."],
  ],
  states: [
    "기록 실패 알림(빨강, 닫을 때까지 남음): ‘서버에 연결할 수 없어 기록하지 못했어요. 다시 눌러 주세요.’ 다시 누르면 같은 요청 번호로 보내 두 번 기록되지 않아요.",
    "서버 문구 알림: ‘지워진 상품이 있어요: ○○. 빼고 다시 담아 주세요.’ 등.",
    "여러 개가 뜨면: 한 번에 3개까지, 새 알림이 맨 위에 오고 아래로 쌓여요. 4번째가 오면 가장 오래된 잘 됐다는 알림부터 빠지고, 오류는 닫을 때까지 남아요.",
  ],
  extra: () => `${altHead("알림 3개가 쌓였을 때(고객을 담는 중, 새 알림이 맨 위). 3개가 쌓여도 바코드 칸은 가리지 않지만, 고객 정보 카드(이름·생년월일·지난 제공)는 알림이 떠 있는 동안 가려져요.")}${shell("제공", prov({ mkq: [], mkw: null, scan: {}, mkt: null, aside: { mk: [] } }), { toast: toast("한여름님을 대기에 넣었어요.") + toast("서버에 연결할 수 없어 기록하지 못했어요. 다시 눌러 주세요.", "r", { close: 1 }) + toast("최다온님 제공을 기록했어요(12점).") })}`,
  why: "기록하자마자 다음 할 일(다음 고객 또는 새 고객 찾기)로 커서가 옮겨 가서, 손을 마우스로 옮기지 않아도 돼요. 알림은 서서 봐도 눈에 들어오는 위쪽 제목 줄 가운데에 떠요.",
  flow: "예전 앱: ‘제공 등록이 완료되었어요.’, 제출하면 리스트에서 빠짐, 장바구니 빈 상태 문구. 지금 앱: 성공 알림 문구, 다음 고객 또는 찾기 칸으로 초점, 같은 요청 번호로 재시도.",
};
/* 교환 */
const XLIST = [
  ["2026. 12. 18. 10:12", parts(CART), "쌀 10kg, 두유 190ml ×2, 참치캔 150g, 라면 5입", 13, "", "", "hov"],
  ["2026. 11. 20. 10:42", [["곡물", 8, CAT.곡물], ["생필품", 3, CAT.생필품], ["음료", 3, CAT.음료]], "햇반 210g ×4, 김 세트, 두유 190ml ×2", 14, "무거워서 두 번에 나눠 가져가심", `${tag("생명사랑", "g")}${tag("교환 1번")}`, ""],
];
SCR["PRV-06"] = {
  name: "물품 교환: 바꿀 제공 고르기", path: "/provision?tab=exchange", who: "담당자·책임자", enter: "창구에서 ‘물품 교환’ 탭",
  html: () => shell("교환", `<div class="xh"><div style="position:relative;width:360px">${fld("교환할 고객", "박구름", { lead: "search" })}${mk(1, "left:84px;top:-6px")}</div><div class="xwho" style="position:relative">${mk(2, "left:-12px;top:-10px")}<span class="wn">박구름</span>${tag("지원", "g")}<span class="wm">여 · 1948. 3. 12. · 가나동</span><span class="muted" style="margin-left:auto">최근 50일 안에 받은 것만 바꿀 수 있어요</span></div></div>
<div class="xfill" style="position:relative">${mk(3, "left:-12px;top:-10px")}${table(["제공일시", "받은 것", ["점수", { num: 1 }], "", ""], XLIST.map(([d, p, items, s, memo, tags, cls]) => tr([`<b>${d}</b>`, `<span class="xit">${pointBox(p, 30, { line: 1 })}<span>${items}${memo ? `<small>제공 비고: ${memo}</small>` : ""}</span></span>`, [`<b>${s}점</b>`, "num"], `<span class="rw c" style="gap:6px">${tags}</span>`, [btn("교환하기", "s", { sm: 1, kb: cls ? ["Enter"] : undefined }), "num"]], cls)), `<span class="muted">2건 · 최근 50일</span><span class="muted hint">${kb("↑")}${kb("↓")} 옮기기 · ${kb("Enter")} 교환하기</span>`)}${mk(4, "right:-10px;top:60px")}</div>`),
  extra: () => alt("최근 제공 목록을 불러오지 못했을 때(공통 조각 ‘불러오지 못했을 때’ 상자)", shell("교환", `<div class="xh"><div style="position:relative;width:360px">${fld("교환할 고객", "박구름", { lead: "search" })}</div><div class="xwho"><span class="wn">박구름</span>${tag("지원", "g")}<span class="wm">여 · 1948. 3. 12. · 가나동</span><span class="muted" style="margin-left:auto">최근 50일 안에 받은 것만 바꿀 수 있어요</span></div></div>
<div class="xfill"><div class="tw" style="align-items:center;justify-content:center">${K4.errBox("교환할 기록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 }))}</div></div>`)),
  items: [
    ["교환할 고객 칸", "이름 앞부분을 치면 PRV-02와 같은 그 자리 목록이 열려요(지원 고객만, 월 1회 검사 없음). 한 명이어도 확인하고 골라요."],
    ["고른 고객", "이름·상태·성별·생년월일·행정구역과 50일 안내."],
    ["최근 50일 제공 목록", "제공일시 / 받은 것(한 줄 점수 상자 + 품목 요약 + 제공 비고) / 점수 / 생명사랑·교환 횟수. ↑↓로 줄을 옮기고 Enter로 교환하기."],
    ["교환하기", "그 제공의 품목을 PRV-07로 불러와요."],
  ],
  states: [
    "빈 상태: ‘최근 50일 안에 받은 기록이 없어 교환할 수 없어요.’",
    "불러오는 중: 줄 자리에 회색 깜빡임 / 실패: 아래 ‘같은 자리의 다른 모습’ 한 장(목록 자리에 빨간 상자).",
  ],
  why: "목록 한 줄에 무엇을 받았는지(분류 색 한 줄 상자 + 품목)와 그날 남긴 비고가 함께 보여서, 어느 제공을 바꾸려는지 고객과 말로 맞추기 쉬워요. 탭만 바뀌고 틀은 물품 제공과 같아요.",
  flow: "예전 앱: 이용자 조회(월 1회 검사 없음), 이용자 정보 카드, 제공 내역 선택(최근 50일, 일시·개수·합계·생명사랑), ‘최근 50일 내 제공 내역이 없습니다.’ 지금 앱: 한 명이면 바로, 교환 횟수 표시, 불러오기 실패·다시 불러오기.",
};
const XCART = `${table(["상품", ["점수", { num: 1 }], "수량", ["소계", { num: 1 }], ""], [
  tr([pname("쌀 10kg", "곡물"), ["6", "num"], qty(1), ["<b>6점</b>", "num"], [ib("x", "빼기"), "num"]]),
  `<tr class="gone"><td><span class="pnm"><s>두유 190ml</s>${ct("음료")}${tag("2개 → 0개")}</span></td><td class="num">1.5</td><td><span class="muted">0</span></td><td class="num">0점</td><td class="num">${ib("undo", "다시 넣기")}</td></tr>`,
  tr([pname("두부", "신선", tag("0개 → 2개", "g")), ["2", "num"], qty(2), ["<b>4점</b>", "num"], [ib("x", "빼기"), "num"]], "sel"),
  tr([pname("참치캔 150g", "통조림", tag("1개 → 2개", "y")), ["2", "num"], qty(2), ["<b>4점</b>", "num"], [ib("x", "빼기"), "num"]]),
  tr([pname("라면 5입", "면"), ["2", "num"], qty(1), ["<b>2점</b>", "num"], [ib("x", "빼기"), "num"]]),
], cartFoot({ reset: 1 }))}`;
const XAFTER = [["쌀 10kg", "곡물", 6, 1], ["두부", "신선", 2, 2], ["참치캔 150g", "통조림", 2, 2], ["라면 5입", "면", 2, 1]];
SCR["PRV-07"] = {
  name: "물품 교환: 바꿔 담기", path: "/provision?tab=exchange", who: "담당자·책임자", enter: "PRV-06에서 교환하기",
  html: () => shell("교환", `<div class="xbar" style="position:relative">${btn("교환 목록", "q", { icon: "left" })}<span><b>박구름</b> · 2026. 12. 18. 10:12 제공 · 원래 13점</span>${mk(1, "left:-12px;top:-10px")}</div>
<div class="prov4 x"><section class="ccol">${scanRow({ mk: 2, val: "" })}<div style="position:relative">${XCART}${mk(3, "left:-12px;top:-10px")}</div></section>
<aside class="acol"><div class="card sc4" style="position:relative">${mk(4, "left:-12px;top:-10px")}<div class="score" style="width:auto"><div class="sh"><span class="sn">16<small> / 30점</small></span>${tag("14점 남음", "g")}</div>${grid((() => { const cs = cells(parts(XAFTER)); for (let n = 13; n < 16; n++) cs[n].cls = "add"; return cs; })())}<div class="cmp"><span>원래 <b>13점</b></span>${i("right", 16)}<span>교환 <b>16점</b></span>${tag("차액 +3점", "g")}</div></div></div>
${chips(XAFTER)}
<div style="position:relative">${fld("이번 제공 비고", "두유 대신 두부로 바꿔 달라고 하심", { opt: 1 })}${mk(5, "right:-10px;top:-8px")}</div>
<div class="sp"></div>
<div style="position:relative">${btn("교환 기록 · 13점 → 16점", "p", { lg: 1, kb: ["Ctrl", "Enter"] })}${mk(6, "right:-10px;top:-10px")}</div></aside></div>`),
  items: [
    ["교환 목록으로", "PRV-06으로 돌아가요. 바꾼 내용이 있으면 ‘바꾼 내용을 버릴까요?’를 물어요(다른 고객 찾기·탭 바꾸기·다른 메뉴·창 닫기도 같음)."],
    ["상품 칸 + 수량", "물품 제공과 같아요. 열리면 여기에 커서가 가요. 처음 보는 바코드면 PRV-03과 같은 그 자리 등록 칸이 열려요."],
    ["교환 표", "바뀐 줄마다 ‘원래 → 지금’ 개수를 붙여요: 늘거나 준 줄은 ‘1개 → 2개’(노랑), 새로 담은 줄은 ‘0개 → 2개’(초록), 뺀 줄은 줄을 그은 채 ‘2개 → 0개’로 남고 되돌리기 아이콘으로 다시 넣어요. 아래에 되돌리기·다시 하기·원래대로."],
    ["점수 상자", "지금 합계와 ‘원래 13점 → 교환 16점 · 차액 +3점’. 원래보다 늘어난 3칸은 빗금으로 보여요. 원래보다 적으면 모자란 칸이 점선으로 남아 ‘더 담아야 한다’가 보여요."],
    ["이번 제공 비고", "그 제공 건의 비고를 같이 고쳐요. 고친 기록이 남아요."],
    ["교환 기록 단추", "누르거나 Ctrl+Enter → 확인 창 ‘교환을 기록할까요? 원래 13점 → 교환 16점(차액 +3점)’, 취소(처음 커서) / 교환 기록. 되돌릴 수 없어 가운데 창으로 물어요."],
  ],
  states: [
    "못 누를 때 까닭(단추 아래): 바코드를 찾는 중이에요 / 담은 물품이 없어요. 바꿀 물품을 담아 주세요 / 바뀐 품목이 없어요 / 원래 합계(13점)보다 적을 수 없어요. 물품을 더 담아 주세요 / 합계가 30점을 넘어요. 물품을 빼 주세요.",
    "분류 한도를 넘으면 확인 창 대신 단추 자리 노란 띠로 한 번 더 물어요(PRV-04와 같음).",
    "성공: 알림 ‘교환을 기록했어요(13점 → 16점).’ 후 목록으로. 실패: ‘그사이 다른 자리에서 이 제공을 바꿨어요. 목록을 새로 불러와 주세요.’ / ‘제공한 지 50일이 지나 교환할 수 없어요.’(목록으로 돌아감) / ‘지워진 상품이 있어요: ○○. 빼고 다시 기록해 주세요.’",
    "지워진 상품 줄은 원래 수량보다 늘릴 수 없어요(줄 아래 ‘원래 2개까지’).",
  ],
  why: "물품 제공과 같은 틀(왼쪽 담기, 오른쪽 점수와 기록)이라 새로 배울 게 없어요. 원래와 달라진 줄만 꼬리표로 표시해 무엇이 바뀌었는지 한눈에 보이고, 점수 상자에서 원래보다 늘어난 칸은 빗금, 모자란 칸은 점선이라 ‘원래보다 적으면 안 된다’는 규칙이 숫자를 읽지 않아도 보여요.",
  flow: "예전 앱: 교환 편집기(바코드·상품명·수량·추가), 기존 합계·교환 합계, 교환 확정 확인(차액), 원래대로·전체 비우기, 기존 합계 미달·30P 초과 막기. 지금 앱: 원래 n개·새로 담음·뺌 표시(4판은 ‘원래 → 지금’ 개수로 통일), 원래 합계 눈금(4판은 늘어난 칸 빗금), 확인 창, 분류 한도 확인, 떠날 때 버릴까요, 50일·동시 변경 오류. 예전 앱의 ‘전체 비우기’는 ‘교환 목록으로’(버릴까요 확인)로 합쳤어요.",
};


/* 수정안 모음 */
function cells(parts) {
  const out = [];
  for (const [k, p, c] of parts) for (let n = 0; n < Math.ceil(p); n++) out.push({ k, c, half: n === Math.ceil(p) - 1 && p % 1 !== 0 });
  return out;
}
const grid = (cs, o = {}) => `<div class="pbox${o.line ? " line" : ""}">${Array.from({ length: 30 }, (_, n) => { const x = cs[n]; if (!x) return `<i class="${(o.emptyCls && o.emptyCls(n)) || ""}"></i>`; return `<i class="on ${x.cls || ""}" style="--c:${x.c}${x.half ? ";--h:50%" : ""}"></i>`; }).join("")}</div>`;
const OP = parts(OVER);
function overCells() { const cs = cells(OP); cs[9].cls = "ov"; cs[10].cls = "ov"; return cs; }
const optCard = (letter, title, body, note, pick) => `<div class="opt4${pick ? " pick" : ""}"><div class="oh"><span class="ol4">${letter}</span><b>${title}</b>${pick ? tag("고르신 안", "g") : ""}</div><div class="ob">${body}</div><p class="on4">${note}</p></div>`;
const sh = (num, badge) => `<div class="sh"><span class="sn">${num}<small> / 30점</small></span>${badge}</div>`;
function fix6() {
  const A = `<div class="card sc4 cov"><div class="score" style="width:auto">${sh("14.5", tag("15.5점 남음", "g"))}${grid(cells(OP))}${legend(OP)}<p class="covn">${i("alert", 16)}음료가 한도보다 1개 많아요</p></div></div>`;
  const B = `<div class="card sc4"><div class="score" style="width:auto">${sh("14.5", tag("15.5점 남음", "g"))}${grid(overCells())}<div class="leg">${OP.map(([n, p, c]) => `<span style="--c:${c}"${n === "음료" ? ' class="lov"' : ""}>${n} ${p}점${n === "음료" ? " · 1개 넘음" : ""}</span>`).join("")}</div></div></div>`;
  const C = `<div class="card sc4"><div class="score" style="width:auto"><div class="sh"><span class="sn" style="color:var(--red)">14.5<small> / 30점</small></span><span style="display:flex;gap:6px">${tag("한도 넘음 1", "r")}${tag("15.5점 남음", "g")}</span></div>${grid(cells(OP))}${legend(OP)}</div></div>`;
  return `<div class="opts4">${optCard("A", "카드 전체를 옅은 빨강으로", A, "한눈에 ‘무언가 넘었다’가 보여요. 다만 점수는 30점 안이라 ‘점수가 넘은 것’으로 읽힐 수 있어요.")}${optCard("B", "넘은 물품의 칸만 빨간 빗금", B, "넘게 만든 두유 한 개(1.5점)의 칸에만 빗금이 생기고, 범례에도 ‘1개 넘음’이 붙어요. 무엇이 넘었는지가 칸에서 바로 보여요.", 1)}${optCard("C", "숫자와 꼬리표 색", C, "큰 숫자가 빨갛게 바뀌고 ‘한도 넘음 1’ 꼬리표가 붙어요. 눈에 잘 띄지만 30점을 넘었을 때와 모양이 비슷해져요.")}</div>`;
}
function xtable(kind) {
  const L = {
    A: { gone: tag("반납 2개"), more: tag("1개 더 받음", "y"), add: tag("새로 받음", "g") },
    B: { gone: tag("2개 → 0개"), more: tag("1개 → 2개", "y"), add: tag("0개 → 2개", "g") },
    C: { gone: tag("전부 뺌 (2개)"), more: tag("원래 1개", "y"), add: tag("새로 담음", "g") },
  }[kind];
  return table(["상품", "수량", ["소계", { num: 1 }]], [
    `<tr class="gone"><td><span class="pnm"><s>두유 190ml</s>${ct("음료")}${L.gone}</span></td><td><span class="muted">0</span></td><td class="num">0점</td></tr>`,
    tr([pname("두부", "신선", L.add), qty(2), ["<b>4점</b>", "num"]]),
    tr([pname("참치캔 150g", "통조림", L.more), qty(2), ["<b>4점</b>", "num"]]),
  ]);
}
function fix7() {
  return `<div class="opts4 one">${optCard("A", "반납 · 더 받음 · 새로 받음", xtable("A"), "고객과 말할 때 쓰는 말이에요. 다만 ‘반납’은 물건을 돌려받는 일로 읽혀서, 실제로 돌려받지 않고 바꿔 주기만 할 때는 어색할 수 있어요.")}${optCard("B", "원래 → 지금 개수로", xtable("B"), "세 줄이 모두 같은 모양이라 무엇이 얼마나 바뀌었는지 한 번에 읽혀요. 말을 고를 필요가 없어요.", 1)}${optCard("C", "전부 뺌 (2개)", xtable("C"), "뺀 줄만 바꾸고 나머지는 그대로예요. 뜻은 분명하지만 줄마다 말투가 달라요.")}</div>`;
}
const XP = parts(XAFTER);
function fix8() {
  const a = (() => { const cs = cells(XP); for (let n = 13; n < 16; n++) cs[n].cls = "add"; return cs; })();
  const aDown = (() => { const cs = cells([["곡물", 6, CAT.곡물], ["신선", 2, CAT.신선], ["통조림", 2, CAT.통조림]]); return cs; })();
  const c = (() => { const out = []; const push = (k, n, dim) => { for (let x = 0; x < n; x++) out.push({ k, c: CAT[k], cls: dim ? "dim" : "" }); }; push("곡물", 6, 1); push("신선", 4, 0); push("통조림", 2, 1); push("통조림", 2, 0); push("면", 2, 1); return out; })();
  const cmp = `<div class="cmp"><span>원래 <b>13점</b></span>${i("right", 16)}<span>교환 <b>16점</b></span>${tag("차액 +3점", "g")}</div>`;
  const head = sh("16", tag("14점 남음", "g"));
  const A = `<div class="card sc4"><div class="score" style="width:auto">${head}${grid(a)}${cmp}<p class="cap" style="margin:0">늘어난 3칸은 빗금. 줄어들면 빠진 칸이 점선으로 남아요(아래 작게).</p><div style="width:150px">${grid(aDown, { emptyCls: (n) => (n >= 10 && n < 13 ? "lost" : "") })}</div></div></div>`;
  const bar = (v, lab, cls = "") => `<div class="mb4"><span class="ml">${lab}</span><span class="mt4"><i class="${cls}" style="width:${(v / 30) * 100}%"></i></span><b>${v}점</b></div>`;
  const B = `<div class="card sc4"><div class="score" style="width:auto">${head}${grid(cells(XP))}<div class="mbs">${bar(13, "원래", "o")}${bar(16, "교환 뒤")}</div></div></div>`;
  const C = `<div class="card sc4"><div class="score" style="width:auto">${head}${grid(c)}${cmp}<p class="cap" style="margin:0">안 바뀐 칸은 흐리게, 새로 담거나 늘린 칸만 진하게.</p></div></div>`;
  const D = `<div class="card sc4"><div class="score" style="width:auto">${head}${grid(cells(XP))}${cmp}</div></div>`;
  return `<div class="opts4 four">${optCard("a", "늘어난 칸만 빗금", A, "원래보다 늘어난 만큼이 칸에서 보여요. 원래보다 적으면 빠진 칸이 점선으로 남아 ‘더 담아야 한다’가 보여요.", 1)}${optCard("b", "칸 아래 막대 두 줄", B, "원래와 교환 뒤를 같은 자로 견줘요. 칸 상자는 그대로 두고 비교는 막대가 맡아요. 자리를 조금 더 써요.")}${optCard("c", "바뀐 칸만 진하게", C, "무엇이 바뀌었는지가 칸 색으로 보여요. 다만 흐린 칸이 많으면 상자 전체가 힘이 없어 보여요.")}${optCard("d", "표시 없이 글 한 줄로", D, "가장 단순해요. 원래보다 적은지 칸만 보고는 알 수 없고 글을 읽어야 해요.")}</div>`;
}
function fixes() {
  const done = [
    ["1", "분류 꼬리표 높이", "상품 목록에서 꼬리표가 이름 글자와 세로 가운데로 맞도록 고쳤어요(PRV-01 목록)."],
    ["2·3·4", "처음 보는 바코드 칸", "‘알림음 울림’ 표시와 ‘담당자도 바로 등록돼요’ 설명을 뺐고, 분류 안내를 ‘고르거나 새로 적어요’로 줄여 한 줄로 맞췄어요(PRV-03). 소리는 그대로 울려요."],
    ["5", "알림 자리", "현장 의견대로 위로 올렸고, 고르신 대로 제목 줄 가운데에 둬요. 최대 3개, 새 알림이 맨 위(PRV-05, 공통 조각)."],
    ["9", "생명사랑", "체크 이름을 ‘생명사랑 함께’에서 ‘생명사랑’으로 바꿨어요(모든 화면, 공통 조각)."],
  ];
  return `<div class="spec4"><div class="snav"><a href="prv.html">← 창구 목차</a><span></span><span></span></div>
<div class="k4 smeta"><div><span class="sid">창구 수정안</span><h1>지적하신 것 모아 보기</h1></div><dl><div><dt>바로 고친 것</dt><dd>1~5, 9</dd></div><div><dt>여러 안</dt><dd>6 한도 넘음 표시 · 7 교환 표 말 · 8 원래 점수 표시</dd></div><div><dt>고르는 법</dt><dd>항목마다 글자(A·B·C)로 말씀해 주세요</dd></div></dl></div>
<div class="k4 sbody"><section><h2>바로 고친 것</h2><table class="st">${done.map(([n, t, d]) => `<tr><td><b class="mk st">${n}</b></td><th>${t}</th><td>${d}</td></tr>`).join("")}</table></section>
<section><h2>6. 분류 한도를 넘으면 점수 상자에도 드러내기</h2><p class="sp4">예: 음료 한도 2개인데 두유를 3개 담음(점수는 14.5점으로 30점 안). 아래 한도 칩은 지금처럼 빨갛게 바뀌고, 점수 상자를 어떻게 바꿀지 고르는 거예요.</p>${fix6()}</section>
<section><h2>7. 교환 표에서 바뀐 줄을 부르는 말</h2><p class="sp4">두유 2개를 빼고, 두부 2개를 새로 담고, 참치캔을 1개에서 2개로 늘린 예예요. 세 줄의 말을 한 벌로 맞춰 골라 주세요.</p>${fix7()}</section>
<section><h2>8. 교환할 때 원래 점수(13점) 보여 주기</h2><p class="sp4">검은 막대가 칸 사이에 끼어 튀어나와 보이던 걸 없애고, 원래 13점과 교환 뒤 16점을 보여 주는 네 가지예요.</p>${fix8()}</section></div></div>`;
}

const ORDER = ["PRV-01", "PRV-02", "PRV-03", "PRV-04", "PRV-05", "PRV-06", "PRV-07"];
function page(id) {
  const s = SCR[id];
  const n = ORDER.indexOf(id);
  const nav = `<div class="snav">${n > 0 ? `<a href="${ORDER[n - 1]}.html">← ${ORDER[n - 1]} ${SCR[ORDER[n - 1]].name}</a>` : `<a href="today.html">← 오늘 목차</a>`}<a href="prv.html">창구 목차</a>${n < ORDER.length - 1 ? `<a href="${ORDER[n + 1]}.html">${ORDER[n + 1]} ${SCR[ORDER[n + 1]].name} →</a>` : `<a href="cus.html">고객 목차 →</a>`}</div>`;
  return `<div class="spec4">${nav}
<div class="k4 smeta"><div><span class="sid">${id}</span><h1>${s.name}</h1></div><dl><div><dt>경로</dt><dd>${s.path}</dd></div><div><dt>쓰는 사람</dt><dd>${s.who}</dd></div><div><dt>들어오는 길</dt><dd>${s.enter}</dd></div></dl></div>
${s.html()}
${(typeof s.extra === "function" ? s.extra() : s.extra) || ""}
<div class="k4 sbody"><section><h2>항목 설명</h2><table class="st">${s.items.map(([t, d], k) => `<tr><td><b class="mk st">${k + 1}</b></td><th>${t}</th><td>${d}</td></tr>`).join("")}</table></section>
<section><h2>상태와 문구</h2><ul>${s.states.map((x) => `<li>${x}</li>`).join("")}</ul></section>
<section class="two"><div><h2>고른 까닭</h2><p>${s.why}</p></div><div><h2>빠지지 않게 확인한 흐름</h2><p>${s.flow}</p></div></section></div>
${nav}</div>`;
}
function index() {
  return `<div class="spec4"><div class="snav"><a href="today.html">← 오늘 목차</a><span></span><a href="cus.html">고객 목차 →</a></div><div class="k4 smeta"><div><span class="sid">창구</span><h1>창구 화면 · 4판</h1></div><dl><div><dt>크기</dt><dd>FHD 1920×1080 모니터에서 크롬을 최대화했을 때 앱이 쓰는 1920×950</dd></div><div><dt>흐름</dt><dd>C 키보드 한 줄 흐름. 예전 앱(운영 중)과 지금 앱 문서로 빠진 흐름이 없는지 맞춤</dd></div><div><dt>예시</dt><dd>이름·전화·바코드는 모두 지어낸 값</dd></div></dl></div>
<p style="margin:0 0 12px"><a href="prv-fix.html" style="color:var(--forest);font-weight:700">창구 수정안 모아 보기 →</a></p><div class="k4 sidx">${ORDER.map((id) => `<a href="${id}.html"><span class="sid">${id}</span><b>${SCR[id].name}</b><small>${SCR[id].enter}</small></a>`).join("")}</div></div>`;
}

const CSS = `
.k4 .xfill{flex:1;min-height:0;display:flex;flex-direction:column}.k4 .xfill>.tw{flex:1;display:flex;flex-direction:column}.k4 .xfill>.tw>.tf{margin-top:auto}.k4 .xfill .t td{height:68px}
.k4 .ccol>div:last-child{flex:1;min-height:0;display:flex;flex-direction:column}.k4 .ccol>div:last-child>.tw{flex:1;min-height:0;display:flex;flex-direction:column}.k4 .ccol>div:last-child>.tw>.tf{margin-top:auto}
.spec4>.snav,.spec4>.k4.smeta,.spec4>.k4.sbody,.spec4>.k4.sidx,.spec4>p{width:1280px;margin-left:auto;margin-right:auto;box-sizing:border-box}
.k4.sx .cap{margin:0}

.k4 .scr{width:1920px;margin:0 auto}.k4.scr .shellx{border-radius:0}
.k4.scr .shellx{box-shadow:0 12px 40px var(--shadow3)}
.k4 .mk{position:absolute;z-index:8;width:24px;height:24px;border-radius:12px;background:var(--info);color:var(--on) !important;font-size:12.5px !important;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px var(--surface);font-style:normal;letter-spacing:0}
.k4 .mk.st{position:static;display:inline-flex;width:auto;min-width:24px;padding:0 7px}
.k4 .prov4{display:grid;grid-template-columns:300px minmax(0,1fr) 400px;gap:18px;flex:1;min-height:0}
.k4 .prov4.x{grid-template-columns:minmax(0,1fr) 400px}
.k4 .qcol,.k4 .ccol,.k4 .acol{display:flex;flex-direction:column;gap:12px;min-width:0;position:relative}
.k4 .qh{display:flex;gap:8px;align-items:baseline;position:relative}.k4 .qh b{font-size:16px;color:var(--forest);font-weight:800}
.k4 .ql{display:flex;flex-direction:column;gap:8px}
.k4 .qc{display:flex;flex-direction:column;gap:6px;padding:11px 10px 12px 14px;border-radius:13px;background:var(--surface);box-shadow:0 1px 2px var(--shadow)}
.k4 .qc.on{background:var(--mint);box-shadow:inset 3px 0 0 var(--pine)}
.k4 .qc .r1{display:flex;justify-content:space-between;align-items:center}.k4 .qc b{font-size:15.5px}.k4 .qc small{color:var(--mut);font-size:12.5px}
.k4 .qc .ib{width:30px;height:30px}
.k4 .qe{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;color:var(--mut);font-size:13.5px;padding:28px 8px;border-radius:13px;background:var(--surface)}
.k4 .who4{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;padding:14px 18px;border-radius:16px;background:var(--surface);box-shadow:0 1px 2px var(--shadow)}
.k4 .who4 .wl{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.k4 .wn{font-size:22px;font-weight:800;color:var(--forest);letter-spacing:-.03em}.k4 .wm{color:var(--ink2);font-size:14px}
.k4 .who4 .wr{margin-left:auto;font-size:13.5px;color:var(--mut)}.k4 .who4 .wr b{color:var(--ink);font-weight:600}
.k4 .wmemo{flex-basis:100%;margin:2px 0 0;display:flex;gap:7px;align-items:center;font-size:13.5px;color:var(--ink2);padding:8px 10px;border-radius:10px;background:var(--bg)}
.k4 .scanrow{display:flex;gap:12px;align-items:flex-end}
.k4 .qtyf{width:96px;flex:none}.k4 .qtyf .in{height:64px;border-radius:15px;font-size:22px;justify-content:space-between;padding:0 14px}
.k4 .sugg4{position:absolute;left:0;right:108px;top:72px;z-index:5}
.k4 .pick4{position:absolute;left:0;top:54px;width:740px;z-index:6}
.k4 .opts .ph2{font-size:12.5px;color:var(--mut);padding:8px 12px 6px}
.k4 .pnm{display:inline-flex;align-items:center;gap:9px}.k4 .pnm b{font-weight:600}
.k4 .qty{display:inline-flex;align-items:center;gap:2px;border-radius:10px;background:var(--btn);height:34px;padding:0 2px}.k4 .qty .ib{width:30px;height:30px;color:var(--forest)}.k4 .qty b{min-width:26px;text-align:center;font-weight:700}
.k4 .hint{font-size:12.5px}
.k4 .t tr.gone td{color:var(--mut2);background:var(--surface3)}.k4 .t tr.gone s{color:var(--mut2)}
.k4 .sc4{padding:18px}
.k4 .lims{display:flex;flex-wrap:wrap;gap:6px}
.k4 .lim{display:inline-flex;align-items:center;gap:6px;font-size:13px;padding:6px 10px;border-radius:9px;background:var(--surface);box-shadow:0 1px 2px var(--shadow)}
.k4 .lim::before{content:"";width:9px;height:9px;border-radius:3px;background:var(--c)}
.k4 .lim.over{background:var(--redbg);color:var(--red);font-weight:700;box-shadow:none}
.k4 .llr{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 14px;border-radius:13px;background:var(--surface);font-size:13px;box-shadow:0 1px 2px var(--shadow)}.k4 .llr .ck{font-size:14.5px;font-weight:600}
.k4 .acol .sp{flex:1}
.k4 .acol .b.lg{width:100%;justify-content:space-between}
.k4 .why4{margin:6px 2px 0;font-size:13px;color:var(--mut);text-align:right}
.k4 .tspot{display:flex;justify-content:flex-end;margin-bottom:4px}
.k4 .cbar{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:15px;background:var(--warnbg);color:var(--warn)}
.k4 .cbar b{display:flex;gap:8px;align-items:center;font-size:16px;color:var(--warn2)}.k4 .cbar ul{margin:0;padding-left:20px;font-size:13.5px;display:flex;flex-direction:column;gap:3px;color:var(--warn2)}
.k4 .np4{display:flex;flex-direction:column;gap:14px;padding:16px 18px;border-radius:16px;background:var(--surface);box-shadow:0 0 0 2px var(--carrot),0 10px 26px var(--shadow3)}
.k4 .np4 .nph{position:relative;display:flex;gap:12px;align-items:center}.k4 .np4 .nph b{display:block;color:var(--forest);font-size:16px}.k4 .np4 .nph .muted{font-size:13px}
.k4 .np4 .nb{width:38px;height:38px;border-radius:11px;background:var(--carrotbg);color:var(--carrotink);display:flex;align-items:center;justify-content:center;flex:none}
.k4 .sndc{margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--carrotink);background:var(--carrotbg);border-radius:999px;padding:5px 11px}
.k4 .xh{display:flex;gap:18px;align-items:flex-end}
.k4 .xwho{flex:1;display:flex;align-items:center;gap:10px;padding:12px 18px;border-radius:14px;background:var(--surface);box-shadow:0 1px 2px var(--shadow);min-height:46px}
.k4 .xit{display:flex;align-items:center;gap:14px}.k4 .xit .pbox{width:150px;flex:none}.k4 .xit small{display:block;color:var(--mut);font-size:12.5px;margin-top:2px}
.k4 .t td:has(.xit){padding-top:10px;padding-bottom:10px}
.k4 .xbar{display:flex;align-items:center;gap:14px;font-size:14.5px}.k4 .xbar b{color:var(--forest)}
.k4 .cmp{display:flex;align-items:center;gap:10px;font-size:14px}
.k4 .ghost4{opacity:.55}
.k4 .otk{width:3px;height:16px;border-radius:2px;background:var(--ink)}
.k4.sx{width:1280px;box-sizing:border-box;margin:24px auto 16px;background:var(--surface);border-radius:16px;padding:18px 24px 22px}.k4.sx h3{margin:0 0 14px;font-size:16px;font-weight:800;color:var(--forest)}
.k4 .sxr{display:flex;gap:28px;align-items:flex-start}.k4 .sxc{width:420px;display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:14px;background:var(--bg)}.k4 .sxc .cap{margin:4px 0 0}
.k4 .cbb{display:flex;flex-direction:column;gap:8px;margin-top:2px}.k4 .cbb .b{width:100%;justify-content:space-between}
.k4 .opts .ol>div>span:first-child{display:inline-flex;align-items:center;white-space:pre}.k4 .opts .ol>div>span:first-child .ct{margin-left:10px}
.k4 .ttop{position:absolute;left:50%;top:-4px;transform:translateX(-50%);z-index:7;display:flex;flex-direction:column;align-items:center;gap:8px}

.k4 .sp4{margin:-4px 0 14px;font-size:14px;color:var(--ink2)}
.k4 .opts4{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.k4 .opts4.one{grid-template-columns:1fr}.k4 .opts4.one .opt4{display:grid;grid-template-columns:240px 1fr;grid-template-rows:auto 1fr;column-gap:20px;align-items:start}.k4 .opts4.one .oh{grid-column:1}.k4 .opts4.one .on4{grid-column:1;grid-row:2}.k4 .opts4.one .ob{grid-column:2;grid-row:1/3}.k4 .opts4.one .oh .tg{margin-left:0}.k4 .opts4.one .oh{flex-wrap:wrap}.k4 .opts4.four{grid-template-columns:repeat(2,1fr)}
.k4 .opt4{display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:16px;background:var(--bg)}.k4 .opt4.pick{box-shadow:inset 0 0 0 2px var(--pine)}
.k4 .opt4 .oh{display:flex;align-items:center;gap:10px}.k4 .opt4 .oh b{font-size:15px;color:var(--forest)}.k4 .opt4 .oh .tg{margin-left:auto}
.k4 .ol4{width:26px;height:26px;border-radius:8px;background:var(--forest);color:var(--on);font-weight:800;display:flex;align-items:center;justify-content:center;font-size:13px}
.k4 .on4{margin:0;font-size:13.5px;color:var(--ink2)}
.k4 .opt4 .t td{height:46px}
.k4 .cov{background:var(--redbg2);box-shadow:inset 0 0 0 1.5px var(--redline)}.k4 .covn{margin:0;display:flex;gap:6px;align-items:center;font-size:13.5px;font-weight:700;color:var(--red)}
.k4 .pbox i.on.ov{background:repeating-linear-gradient(135deg,var(--red) 0 3px,var(--c) 3px 7px)}
.k4 .leg .lov{color:var(--red);font-weight:700}
.k4 .pbox i.on.add{background:repeating-linear-gradient(135deg,var(--c) 0 3px,var(--surface) 3px 6px)}
.k4 .pbox i.lost{background:transparent;box-shadow:inset 0 0 0 1.5px var(--dis);outline:0;border:0;background-image:none}.k4 .pbox i.lost{box-shadow:none;border:1.5px dashed var(--dis)}
.k4 .pbox i.on.dim{opacity:.32}
.k4 .mbs{display:flex;flex-direction:column;gap:6px}.k4 .mb4{display:grid;grid-template-columns:52px 1fr 42px;align-items:center;gap:8px;font-size:13px}.k4 .mb4 .ml{color:var(--mut)}.k4 .mb4 b{text-align:right}
.k4 .mt4{height:8px;border-radius:4px;background:var(--fillh);overflow:hidden}.k4 .mt4 i{display:block;height:100%;border-radius:4px;background:var(--forest)}.k4 .mt4 i.o{background:var(--dis)}
/* 설계서 */
.spec4{width:1920px;margin:0 auto;font:15px/1.6 "Asta Sans Variable","Malgun Gothic",system-ui,sans-serif;color:var(--ink)}
.snav{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;margin:0 0 14px;font-size:14px}.snav>:first-child{justify-self:start}.snav>:nth-child(2){justify-self:center}.snav>:last-child{justify-self:end}.snav a{color:var(--forest);font-weight:700;text-decoration:none;padding:6px 12px;border-radius:9px;background:var(--surface)}
.snav:last-child{margin:24px auto 0}
.k4.smeta{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;background:var(--surface);border-radius:16px;padding:20px 24px;margin-bottom:16px}
.k4.smeta h1{margin:2px 0 0;font-size:26px;font-weight:800;color:var(--forest);letter-spacing:-.03em}
.k4 .sid{display:inline-block;font-size:12.5px;font-weight:800;color:var(--on);background:var(--info);border-radius:7px;padding:3px 8px}
.k4.smeta dl{margin:0;display:grid;grid-template-columns:repeat(3,auto);gap:4px 28px;font-size:13.5px;max-width:760px}.k4.smeta dt{color:var(--mut);font-weight:700;font-size:12.5px}.k4.smeta dd{margin:0}
.k4.sbody{display:flex;flex-direction:column;gap:14px;margin-top:16px}
.k4.sbody section{background:var(--surface);border-radius:16px;padding:20px 24px}
.k4.sbody h2{margin:0 0 10px;font-size:17px;font-weight:800;color:var(--forest)}
.k4 .st{border-collapse:collapse;width:100%;font-size:14px}.k4 .st td,.k4 .st th{padding:9px 10px;border-top:1px solid var(--line2);vertical-align:top;text-align:left}.k4 .st tr:first-child td,.k4 .st tr:first-child th{border-top:0}
.k4 .st td:first-child{width:36px}.k4 .st th{width:170px;font-weight:700;color:var(--forest)}
.k4.sbody ul{margin:0;padding-left:20px;font-size:14px;display:flex;flex-direction:column;gap:6px}
.k4.sbody .two{display:grid;grid-template-columns:1fr 1fr;gap:28px}.k4.sbody .two p{margin:0;font-size:14px}
.k4.sidx{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.k4.sidx a{display:flex;flex-direction:column;gap:4px;padding:16px 20px;border-radius:14px;background:var(--surface);text-decoration:none;color:var(--ink)}.k4.sidx a b{font-size:17px;color:var(--forest)}.k4.sidx a small{color:var(--mut);font-size:13px}.k4.sidx .sid{align-self:flex-start}
`;
return { SCR, ORDER, page, index, fixes, CSS };
})();
