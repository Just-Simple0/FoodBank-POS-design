/* 4판 화면: 상품 탭. FHD(1920 폭) 기준. 생김새는 4판 공통 조각, 흐름은 예전·지금 앱 문서로 맞춤. 상품·바코드는 모두 지어낸 값 */
const P4 = (() => {
const { i, kb, btn, ib, tag, fld, seg, sw, chk, table, tr, pager, empty, errBox, note, toast, dialog, CAT } = K4;
/* EAN-13: 검사 숫자 붙이기와 막대 그림 */
const ean = (d12) => { const s = [...d12].reduce((a, c, n) => a + Number(c) * (n % 2 ? 3 : 1), 0); return d12 + ((10 - (s % 10)) % 10); };
const EL = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
const EG = EL.map((c) => [...c].map((b) => (b === "1" ? "0" : "1")).reverse().join(""));
const ER = EL.map((c) => [...c].map((b) => (b === "1" ? "0" : "1")).join(""));
const PAR = ["LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG", "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"];
function bars(code, w = 190, h = 54) {
  const d = [...code].map(Number);
  let bits = "101" + d.slice(1, 7).map((x, n) => (PAR[d[0]][n] === "L" ? EL : EG)[x]).join("") + "01010" + d.slice(7).map((x) => ER[x]).join("") + "101";
  const m = w / 95;
  let x = 0, out = "";
  for (let n = 0; n < bits.length; n++) { if (bits[n] === "1") { let k = n; while (bits[k + 1] === "1") k++; const guard = n < 3 || (n >= 45 && n < 50) || n >= 92; out += `<rect x="${(n * m).toFixed(2)}" y="0" width="${((k - n + 1) * m).toFixed(2)}" height="${guard ? h : h - 8}"/>`; n = k; } }
  return `<svg class="ean" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${out}</svg>`;
}
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const giftbox = K4.giftbox;
const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = (o = {}) => `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.filter(([, t]) => !(o.staff && t === "관리")).map(([ic, t]) => `<span class="rl${t === "상품" ? " on" : ""}">${i(ic, 22)}${t}${t === "관리" ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av">${o.staff ? "이" : "박"}</span></nav>`;
const tabs = (cur) => `<div class="ut"><span class="${cur === 0 ? "on" : ""}">상품</span><span class="${cur === 1 ? "on" : ""}">분류 정책</span></div>`;
const shell = (body, o = {}) => `<div class="k4 scr"><div class="shellx" style="height:${o.h || 950}px;position:relative">${rail(o)}<div class="pmain"><div class="phd" style="position:relative"><h2>${o.tab === 1 ? "분류 정책" : "상품"}</h2>${o.toast ? `<div class="ttop">${o.toast}</div>` : ""}${tabs(o.tab || 0)}${o.mkTab ? mk(o.mkTab, "right:-10px;top:-6px") : ""}</div>${body}</div>${o.overlay ? `<div class="ovl">${o.overlay}</div>` : ""}</div></div>`;
const altHead = (cap) => `<div class="k4 sx"><h3>같은 자리의 다른 모습</h3><p class="cap">${cap}</p></div>`;
const alt = (cap, html) => altHead(cap) + html;

/* 지어낸 예시 상품: 이름, 분류, 점수, 바코드, 등록일 */
const B = (d12) => ean(d12);
const ITEMS = [
  ["쌀 10kg", "곡물", "6", B("880000000101"), "2026. 12. 18."],
  ["두유 190ml", "음료", "0.5", B("880000000212"), "2026. 12. 16."],
  ["두유 190ml 검은콩", "음료", "0.5", B("880000000212"), "2026. 12. 16."],
  ["참치캔 150g", "통조림", "1.5", B("880000000314"), "2026. 12. 11."],
  ["라면 5입", "면", "2.5", B("880000000415"), "2026. 12. 9."],
  ["떡국떡 1kg", "곡물", "2", B("284031746205"), "2026. 12. 4."],
  ["달걀 10구", "신선", "2", B("880000000516"), "2026. 11. 28."],
  ["화장지 30롤", "생필품", "4", B("880000000617"), "2026. 11. 21."],
  ["햇반 210g", "곡물", "1", B("880000000718"), "2026. 11. 14."],
  ["보리차 1.5L", "음료", "1", B("880000000819"), "2026. 11. 7."],
  ["커피믹스 100입", "", "2.5", B("880000000920"), "2026. 10. 31."],
  ["두부 300g 낱개", "신선", "0.5", B("236116900573"), "2026. 10. 12."],
  ["햄 통조림 200g", "통조림", "2", B("880000001021"), "2026. 10. 24."],
  ["국수 900g", "면", "1.5", B("880000001122"), "2026. 10. 17."],
  ["두부 300g", "신선", "1", B("880000001223"), "2026. 10. 10."],
  ["세탁세제 2.5L", "생필품", "3", B("880000001324"), "2026. 10. 3."],
  ["꽁치캔 400g", "통조림", "2", B("880000001425"), "2026. 9. 26."],
  ["칫솔 4입", "생필품", "1", B("880000001526"), "2026. 9. 19."],
];
/* 옛 데이터: 바코드가 없는 상품(#36) */
const NOBC = [["반찬 세트", "신선", 3, "", "2025. 4. 2."], ["떡 소분 500g", "곡물", 1, "", "2025. 6. 18."], ["손 세정제", "생필품", 1.5, "", "2025. 9. 9."]];
const DUP = ITEMS.filter((p) => p[3] === B("880000000212"));
const MADE = [["떡국떡 1kg", B("284031746205")], ["두부 300g 낱개", B("236116900573")], ["김치 소분 500g", B("210173134668")], ["반찬 세트", B("233347511777")], ["깍두기 소분", B("216285526849")], ["어묵 소분", B("203769143481")], ["콩나물 소분", B("295977352314")], ["시금치 한 단", B("244342899308")], ["두부 반 모", B("287713569662")], ["잡곡 1kg 소분", B("272527787418")], ["참기름 소분", B("254995004736")], ["고춧가루 소분", B("296893051581")]];
const cat = (n) => (n ? `<span class="ct" style="--c:${CAT[n] || "var(--cat-none)"}">${n}</span>` : '<span class="muted">없음</span>');
const bc = (v, dup) => (v ? `<span class="bcd">${v}</span>${dup ? " " + tag("겹침", "at") : v[0] === "2" ? " " + tag("가게용") : ""}` : tag("바코드 없음", "at"));
const isDup = (p) => p[3] && ITEMS.filter((x) => x[3] === p[3]).length > 1;
const PH = "상품 검색하기";
const fill = (html) => `<div class="tfill">${html.replace('<div class="tw"><table', '<div class="tw"><div class="tsc"><table').replace("</table>", "</table></div>")}</div>`;
const listFoot = (o = {}) => `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Enter")} 열기 · ${kb("/")} 찾기</span><span class="rw c" style="gap:14px"><span class="muted">${o.count || "모두 236개 중 1–50 · 한 쪽에 50개"}</span>${pager(1, o.pages || 5)}</span>`;
const acts = (o = {}) => `<span class="cact" style="position:relative">${o.mkActs ? mk(o.mkActs, "left:-30px;top:-4px") : ""}${btn("바코드 인쇄", "s", { icon: "print" })}${btn("엑셀 올리기", "s", { icon: "dl" }).replace('class="ic ', 'class="ic up4 ')}${btn("내보내기", "s", { icon: "dl" })}${btn("상품 추가", "p", { icon: "plus" })}</span>`;
const dupBtn = (on) => btn("바코드 겹침 2", on ? "at on" : "at", { icon: "alert" });
/* 찾기 줄: 찾기 칸 + 분류 필터 + 바코드 겹침 + 오른쪽 끝 단추 */
const toolbar = (o = {}) => `<div class="ptool" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}${fld("", o.val || "", { lead: "search", fo: o.fo !== false, ph: PH, trail: o.val ? ib("x", "지우기") : "" })}<span style="position:relative">${o.mkCat ? mk(o.mkCat, "left:-12px;top:-12px") : ""}${fld("", o.catVal || "모든 분류", { trail: i("down", 18, "lead"), w: 0 })}</span>${o.noDup ? "" : `<span style="position:relative">${o.mkDup ? mk(o.mkDup, "left:-12px;top:-12px") : ""}${dupBtn(o.dupOn)}</span>`}${o.noBc ? `<span style="position:relative">${o.mkNoBc ? mk(o.mkNoBc, "left:-12px;top:-12px") : ""}${btn("바코드 없음 3", o.noBcOn ? "at on" : "at", { icon: "alert" })}</span>` : ""}${o.narrow ? "" : acts(o)}</div>`;
const fullTable = (rows, o = {}) => fill(table(["상품 이름", "분류", ["점수", { num: 1 }], "바코드", ["등록일", { sort: "down" }]],
  rows.map((p, n) => tr([`<b class="cnm">${p[0]}</b>`, cat(p[1]), [`${p[2]}점`, "num"], bc(p[3], isDup(p)), `<span class="muted">${p[4]}</span>`], n < (o.newN || 0) ? "chg4" : n === (o.sel ?? 0) ? "hov" : "")),
  listFoot(o)));
const narrowTable = (rows, o = {}) => fill(table(["상품 이름", "분류", ["점수", { num: 1 }], "바코드"],
  rows.map((p, n) => tr([`<b class="cnm">${p[0]}</b>`, cat(p[1]), [`${p[2]}점`, "num"], bc(p[3], isDup(p))], n === (o.sel ?? 0) ? "sel" : "")),
  `<span class="muted">${o.count || "1–50 / 236개"}</span>${pager(1, o.pages || 5)}`));
const stateCard = (inner) => `<div class="tfill"><div class="tw scard">${inner}</div></div>`;

/* 오른쪽 판: 상품 정보·상품 추가. 칸은 담당자·책임자가 같고, 지우기 단추만 달라요 */
function panel(o = {}) {
  const p = o.p || ITEMS[0];
  const add = o.add;
  const e = (v) => (add && !o.filled ? "" : v);
  const rows = [
    `<div class="frow">${fld("상품 이름", o.name ?? e(p[0]), { fo: o.foName, err: o.errName })}</div>`,
    `<div class="frow">${fld("분류" + (o.keptCat ? ' <span class="chg k">앞과 같게</span>' : ""), o.cat ?? e(p[1]), { ph: "고르거나 적어요", opt: 1, trail: i("down", 18, "lead"), w: 1.4 })}${fld("점수", o.pts ?? e(p[2]), { ph: "예: 1.5", err: o.errPts, fo: o.foPts })}</div>`,
    `<div class="frow">${fld("바코드", o.bc ?? e(p[3]), { ph: "리더기로 찍거나 ‘바코드 만들기’", err: o.errBc, fo: o.foBc, hint: o.hintBc, trail: i("scan", 18, "lead") })}<div class="f addf" style="position:relative">${o.mkMake ? mk(o.mkMake, "left:-12px;top:14px") : ""}<label>&nbsp;</label>${btn("바코드 만들기", "s", { icon: "bars", fo: o.foMake })}</div></div>`,
  ];
  const mainLabel = o.saveLabel || (o.stack ? `${o.stack.length}건 점검하기` : add ? "추가" : "저장");
  const more = add && !o.noMore ? btn("하나 더", "s", { kb: ["Alt", "Enter"], fo: o.foMore }) : "";
  const foot = o.bar || `<div class="pft">${add ? "<span></span>" : btn(o.staff ? "삭제 요청" : "상품 지우기", "d", { sm: 1 })}<span class="rw c" style="gap:8px">${btn(o.cancel || "취소", "s", { kb: ["Esc"] })}${more}${btn(mainLabel, "p", { kb: ["Ctrl", "Enter"], off: o.saveOff })}</span></div>`;
  const sub = o.sub || (o.stack ? "다 적었으면 점검하기로 한 번에 살펴보고 추가해요." : add ? "상품 이름, 점수, 바코드를 모두 적어요." : `등록 ${p[4]} 오전 10:12`);
  if (o.stack && !o.top) o.top = tray(o.stack, o.trayOn, o.trayHov ?? -1);
  return `<aside class="cpan">${o.mkPan ? mk(o.mkPan, "left:-12px;top:-10px") : ""}<div class="cph"><div><h3>${o.title || (add ? "상품 추가" : "상품 정보")}</h3><p>${sub}</p></div>${ib("x", "닫기")}</div>${o.top ? `<div class="ptop" style="position:relative">${o.mkTop ? mk(o.mkTop, "left:-12px;top:-10px") : ""}${o.top}</div>` : ""}<div class="cpb" style="position:relative">${o.mkForm ? mk(o.mkForm, "left:-12px;top:-10px") : ""}${rows.join("")}</div><div style="position:relative">${o.mkFoot ? mk(o.mkFoot, "left:-12px;top:-10px") : ""}${foot}</div></aside>`;
}
/* 적어 둔 것: 판 머리 아래 한 줄. 아직 저장 전이라 표에는 넣지 않아요 */
const tray = (xs, on = -1, hv = -1) => `<div class="tray"><b>적어 둔 ${xs.length}건</b><span class="trs">${xs.map((x, k) => `<span class="tri${k === on ? " on" : ""}${k === hv ? " hv" : ""}"><em>${k + 1}</em>${x}<i class="tx" aria-label="${x} 빼기">${i("x", 12)}</i></span>`).join("")}</span></div>`;
const split = (left, right) => `<div class="csplit">${left}${right}</div>`;
const leftList = (o = {}) => `<div class="ccol2">${toolbar({ fo: false, narrow: 1, val: o.val, dupOn: o.dupOn, catVal: o.catVal, noDup: o.noDup, noBc: o.noBc, noBcOn: o.noBcOn })}<div class="tfw" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}${narrowTable(o.rows || ITEMS, o)}</div></div>`;
const discardBar = `<div class="cbar"><b>${i("alert", 20)}고친 내용을 버릴까요?</b><ul><li>점수를 고쳤어요. 저장하지 않으면 사라져요.</li></ul><div class="cbr">${btn("버리고 닫기", "d")}${btn("계속 고치기", "p", { kb: ["Esc"], fo: 1 })}</div></div>`;
const bcBar = `<div class="cbar"><b>${i("alert", 20)}이 바코드는 ‘참치캔 150g’ 상품이 쓰고 있어요</b><ul><li>참치캔 150g · 통조림 · 1.5점 · 등록 2026. 12. 11.</li><li>같은 상품이면 그 상품을 고쳐 주세요. 바코드를 잘못 적었으면 고친 뒤 다시 저장하세요.</li></ul><div class="cbr">${btn("바코드 고치기", "s")}${btn("그 상품 열기", "p", { fo: 1, kb: ["Enter"] })}</div></div>`;
const dupNote = note("이 바코드를 쓰는 상품이 또 있어요(옛 데이터). <br>바코드를 찍으면 어느 상품이 담길지 알 수 없으니, 하나만 남기고 정리해 주세요.", "y", "alert");

const SCR = {};
SCR["PRD-01"] = {
  name: "상품 목록", path: "/products", who: "담당자·책임자", enter: "옆 줄 ‘상품’을 누를 때",
  html: () => shell(`${toolbar({ mk: 1, mkCat: 2, mkDup: 3, mkActs: 4 })}<div class="tfw" style="position:relative">${mk(5, "left:-12px;top:-10px")}${fullTable(ITEMS)}</div>`, { mkTab: 6 }),
  extra: () => alt("찾는 상품이 없을 때", shell(`${toolbar({ val: "새우깡" })}${stateCard(empty("‘새우깡’으로 찾은 상품이 없어요", "다른 낱말로 찾거나 필터를 해제해 보세요. <br>바코드를 찍었다면 아직 없는 상품이에요.", btn("상품 추가", "s", { sm: 1, icon: "plus" })))}`))
    + alt("분류 필터에 맞는 상품이 없을 때", shell(`${toolbar({ fo: false, catVal: "분류 없음", noDup: 1 })}${stateCard(empty("필터에 맞는 상품이 없어요", "분류 필터를 ‘모든 분류’로 돌리면 다시 보여요.", btn("필터 해제", "s", { sm: 1, fo: 1 })))}`))
    + alt("처음, 상품이 하나도 없을 때(바코드 겹침 단추도 없어요)", shell(`${toolbar({ fo: false, noDup: 1 })}${stateCard(empty("아직 상품이 없어요", "엑셀로 목록을 올리거나 한 개씩 추가해요.", `<span class="rw c" style="gap:8px;justify-content:center">${btn("엑셀 올리기", "s", { sm: 1 })}${btn("상품 추가", "p", { sm: 1, icon: "plus" })}</span>`))}`))
    + alt("목록을 불러오지 못했을 때", shell(`${toolbar({ fo: false, noDup: 1 })}${stateCard(errBox("상품 목록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`))
    + alt("담당자일 때: 옆 줄에 ‘관리’가 없고, 목록과 단추는 같아요", shell(`${toolbar({})}<div class="tfw">${fullTable(ITEMS)}</div>`, { staff: 1 })),
  items: [
    ["찾기 칸", "들어오면 커서가 여기 있어요. 치다가 잠깐 멈추면 찾고, 띄어 쓴 낱말이 모두 맞는 상품. 이름·분류에서 찾고, 숫자가 2자리부터면 바코드에서도 찾아요. 리더기로 바코드를 찍으면 그 바코드로 찾아요. 어디서든 / 를 누르면 이 칸으로 와요."],
    ["분류 필터", "‘모든 분류’ · ‘분류 없음’ · 분류들. 고르면 바로 걸러요. 걸러서 아무것도 없으면 ‘필터 해제’."],
    ["바코드 겹침", "바코드가 같은 상품이 있을 때만 보여요(옛 데이터). 누르면 겹친 것만 보는 화면(PRD-02)."],
    ["오른쪽 끝 단추", "바코드 인쇄(PRD-11) · 엑셀 올리기(PRD-07) · 내보내기 · 상품 추가(PRD-05). 내보내기는 지금 찾은 조건 그대로 ‘상품_2026-12-20.xlsx’(칸: 상품명·분류·점수·바코드, 바코드가 1.23E+12로 바뀌지 않게 글자 칸)."],
    ["상품 표", "상품 이름 · 분류(색 꼬리표, 없으면 흐린 ‘없음’) · 점수 · 바코드(겹치면 주황 ‘겹침’, 옛 데이터라 비었으면 주황 ‘바코드 없음’, 앱에서 만든 2로 시작하는 번호면 회색 ‘가게용’) · 등록일. 다섯 칸 모두 정렬, 처음엔 등록 최신순. 한 쪽 50개, 화면 아래까지 채우고 안에서 넘겨요. ↑↓로 줄을 옮기고 Enter(또는 이름을 누름)로 오른쪽 판(PRD-03)."],
    ["탭", "상품 · 분류 정책(PRD-09). 제목도 탭 이름으로 바뀌어요."],
  ],
  states: [
    "불러오는 중: 표 줄 자리에 옅은 자리표시.",
    "찾는 상품 없음 / 필터 결과 없음 / 상품 0개 / 불러오지 못함(빨간 네모 상자에 다시 불러오기까지) / 담당자: 아래 ‘같은 자리의 다른 모습’ 다섯 장.",
  ],
  why: "예전 앱은 상품을 카드 격자로 보여 줘서 한 화면에 몇 개 안 들어가고, 수정·삭제 단추는 마우스를 올려야 보였어요. 상품은 이름·점수·바코드를 견주어 보는 일이 많아 표로 두고, 고객 탭과 같은 손버릇(찾기 → ↑↓ → Enter로 오른쪽 판)으로 맞췄어요. 제목 줄에는 탭만 두고, 단추는 찾기 줄 오른쪽 끝에 모았어요.",
  flow: "예전 앱: 상품명·바코드·분류 세 칸 검색, 초기화, 정렬 넷, 표시 수, 카드 격자, 마우스 올리면 수정·삭제, ‘조건에 맞는 상품이 없습니다.’ 지금 앱: 찾기 한 칸(이름·분류·바코드), 분류 거르기(4판은 ‘분류 필터’·‘필터 해제’), 바코드 겹침, 엑셀 올리기·내보내기·상품 추가, 표 정렬 다섯, 50개씩, 빈 상태 셋, 불러오기 실패. 분류 검색은 예전 앱의 완전 일치 대신 지금 앱처럼 고르기로.",
};
SCR["PRD-02"] = {
  name: "바코드 겹침만 보기", path: "/products?dup=1", who: "담당자·책임자", enter: "PRD-01에서 ‘바코드 겹침 2’를 누를 때",
  html: () => shell(`${toolbar({ fo: false, dupOn: 1, mkDup: 1 })}<div style="position:relative">${mk(2, "left:-12px;top:-10px")}${note("옛 데이터에서 바코드가 같은 상품들이에요. 바코드를 찍으면 어느 상품이 담길지 알 수 없으니, 같은 상품이면 하나를 지우고 다른 상품이면 바코드를 고쳐 주세요.", "y", "alert")}</div><div class="tfw" style="position:relative">${mk(3, "left:-12px;top:-10px")}${fill(table(["상품 이름", "분류", ["점수", { num: 1 }], ["바코드", { sort: "up" }], "등록일"], DUP.map((p, n) => tr([`<b class="cnm">${p[0]}</b>`, cat(p[1]), [`${p[2]}점`, "num"], bc(p[3], 1), `<span class="muted">${p[4]}</span>`], n === 0 ? "hov" : "")), `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Enter")} 열기</span><span class="muted">겹친 상품 2개 · 바코드 1개</span>`))}</div>`),
  items: [
    ["바코드 겹침(켜짐)", "짙은 갈색 단추로 켜진 것을 보여요. 다시 누르면 꺼지고 전체 목록으로."],
    ["안내", "왜 정리해야 하는지와 어떻게 정리하는지 한 줄로."],
    ["겹친 상품 표", "바코드순으로 같은 바코드끼리 붙어 있어요. 줄을 열어(PRD-04) 하나를 지우거나 바코드를 고쳐요. 다 정리하면 단추가 사라지고 전체 목록으로 돌아가요."],
  ],
  states: [
    "정리하다 겹침이 0이 되면: ‘겹친 바코드를 모두 정리했어요.’ 후 전체 목록.",
    "바코드 없음(옛 데이터): 겹침과 같은 자리에 ‘바코드 없음 N’ 단추가 생겨요. 켜면 바코드 없는 상품만, 열어서 바코드를 넣으면 목록에서 빠져요. 0이 되면 ‘바코드 없는 상품을 모두 정리했어요.’ 후 단추가 사라져요. 아래 ‘같은 자리의 다른 모습’.",
  ],
  extra: () => alt("바코드 없는 상품만 볼 때(#36 바코드 필수, 옛 데이터): 겹침과 같은 모양의 단추", shell(`${toolbar({ fo: false, noDup: 1, noBc: 1, noBcOn: 1 })}${note("옛 데이터에서 바코드가 없는 상품들이에요. 이제 바코드가 꼭 있어야 저장돼요. 열어서 바코드를 찍거나 ‘바코드 만들기’로 넣어 주세요. 창구에서 이름으로 찾아 담는 건 그대로 돼요.", "y", "alert")}<div class="tfw">${fill(table(["상품 이름", "분류", ["점수", { num: 1 }], "바코드", ["등록일", { sort: "up" }]], NOBC.map((p, n) => tr([`<b class="cnm">${p[0]}</b>`, cat(p[1]), [`${p[2]}점`, "num"], bc(p[3]), `<span class="muted">${p[4]}</span>`], n === 0 ? "hov" : "")), `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Enter")} 열기</span><span class="muted">바코드 없는 상품 3개</span>`))}</div>`))
    + alt("바코드 없는 상품을 열었을 때: 바코드 칸이 빨갛게 비어 있고, 넣어야 저장돼요", shell(split(leftList({ rows: NOBC, count: "3개", pages: 1, noDup: 1, noBc: 1, noBcOn: 1 }), panel({ p: NOBC[0], errBc: "바코드를 찍거나 ‘바코드 만들기’를 눌러 주세요.", saveOff: 1, mkMake: null }))) ),
  why: "바코드가 겹치면 창구에서 찍었을 때 엉뚱한 상품이 담길 수 있어요. 옛 데이터를 옮긴 뒤 한 번은 꼭 정리해야 하는 일이라, 평소엔 숨어 있다가 겹침이 있을 때만 단추로 드러나게 했어요.",
  flow: "예전 앱: 없음(바코드 중복 검사는 등록 때만, 수정 때는 안 함). 지금 앱: ‘바코드 겹침 {N}’ 단추, 켜면 노랑, 겹친 것만 바코드순, 안내 문장. 그대로 따랐어요.",
};
SCR["PRD-03"] = {
  name: "상품 정보 보기·고치기", path: "/products/:id", who: "담당자·책임자", enter: "PRD-01에서 줄을 고르고 Enter, 또는 이름을 누를 때",
  html: () => shell(split(leftList({ mk: 1 }), panel({ mkPan: 2, mkForm: 3, mkFoot: 4, pts: "6", foPts: 1 }))),
  extra: () => alt("고친 채로 닫거나 다른 상품을 열 때: 판 아래가 노란 띠로 바뀌어요. 주 단추는 ‘계속 고치기’", shell(split(leftList({}), panel({ pts: "5.5", bar: `<div class="pbar">${discardBar}</div>` }))))
    + alt("저장하려는데 그사이 다른 자리에서 이 상품을 고쳤을 때", shell(split(leftList({}), panel({ top: `${note("다른 자리에서 이 상품을 먼저 고쳤어요. 새 정보를 불러온 뒤 다시 고쳐 주세요. <br>지금 적은 내용은 사라져요.", "y", "alert")}${btn("새 정보 불러오기", "s", { sm: 1, icon: "refresh", fo: 1 })}` }))))
    + alt("칸 오류: 저장을 누르면 첫 틀린 칸으로 커서가 가요", shell(split(leftList({}), panel({ pts: "1.3", errPts: "0.5점 단위로 적어 주세요.", foPts: 1, bc: "880000000101", errBc: "바코드는 13자리 숫자예요." }))))
    + alt("담당자일 때: 칸은 같고 바로 저장돼요. 지우기만 ‘삭제 요청’", shell(split(leftList({}), panel({ staff: 1 })), { staff: 1 })),
  items: [
    ["좁아진 표", "판이 열리면 표는 상품 이름·분류·점수·바코드만 남기고 좁아져요. 지금 연 상품 줄은 연초록. ↑↓로 다른 상품을 고르면 판도 바뀌어요(고친 게 있으면 먼저 물어요)."],
    ["상품 정보 판", "열 때마다 메인 PC에서 새로 받아 채워요. 머리에 등록 날짜와 시각. Esc나 ×로 닫고, 닫으면 커서는 표의 그 줄로."],
    ["칸", "상품 이름(꼭) · 분류(비워도 돼요, 있던 분류에서 고르거나 새로 적기) · 점수(꼭, 0.5점 단위) · 바코드(꼭, 13자리). 바코드 칸에서 리더기로 찍거나, 바코드가 없는 상품이면 옆의 ‘바코드 만들기’(PRD-05)."],
    ["판 아래 단추", "상품 지우기(옅은 빨강, PRD-06) · 취소(Esc) · 저장(Ctrl+Enter). 바뀐 게 없으면 ‘바뀐 내용이 없어요.’ 담당자도 고치면 바로 저장돼요."],
  ],
  states: [
    "저장: ‘상품을 저장했어요.’ 판은 열린 채, 표 줄도 바로 바뀌어요.",
    "바코드를 다른 상품이 쓰고 있으면: PRD-05와 같은 노란 띠(‘그 상품 열기’).",
    "고친 채로 닫기 / 그사이 다른 자리에서 고침 / 칸 오류 / 담당자: 아래 ‘같은 자리의 다른 모습’ 네 장. 그 밖: ‘저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.’",
  ],
  why: "고객 탭과 같은 오른쪽 판이라 칸 위치와 단추 자리를 한 번만 익히면 돼요. 상품은 칸이 넷뿐이라 판이 짧지만, 표와 아래 끝을 맞춰 화면이 들쭉날쭉하지 않게 했어요.",
  flow: "예전 앱: 수정 모달(상품명·분류·가격·바코드), 수정 완료, 바뀐 것 있으면 닫을 때 경고, 수정 때는 바코드 중복 검사 안 함. 지금 앱: 상품 정보 창, 등록 날짜·시각, 점수 0.5 단위, 바코드 13자리, 바코드 이미 있음 상자, 다른 자리 먼저 고침, 고친 내용 버릴까요, 담당자도 바로 저장. 4판은 창을 오른쪽 판으로, ‘가격’ 대신 지금 앱처럼 ‘점수’.",
};
SCR["PRD-04"] = {
  name: "바코드가 겹친 상품 열기", path: "/products/:id", who: "담당자·책임자", enter: "PRD-02에서 줄을 열 때",
  html: () => shell(split(leftList({ rows: DUP, dupOn: 1, count: "겹친 상품 2개", pages: 1 }), panel({ p: DUP[0], mkTop: 1, top: dupNote, mkFoot: 2 }))),
  extra: () => alt("다른 상품이라 바코드를 고친 뒤: 안내가 사라지고, 저장하면 겹침이 풀려요", shell(split(leftList({ rows: DUP, dupOn: 1, count: "겹친 상품 2개", pages: 1, sel: 1 }), panel({ p: DUP[1], bc: B("880000000213"), foBc: 1 })))),
  items: [
    ["겹침 안내", "판 위에 노란 줄로 ‘이 바코드를 쓰는 상품이 또 있어요(옛 데이터)…’. 바코드를 고쳐 저장하면 사라져요."],
    ["정리하는 두 길", "같은 상품이면 판 아래 ‘상품 지우기’로 하나를 지우고(PRD-06), 다른 상품이면 바코드를 고쳐 저장해요. 표는 겹친 것만 남아 있어 ↑↓로 바로 다음 상품을 열 수 있어요."],
  ],
  states: [
    "저장해서 겹침이 풀리면: ‘상품을 저장했어요.’ 표에서 두 줄이 빠지고, 남은 겹침이 없으면 전체 목록으로.",
  ],
  why: "겹침은 무엇이 문제이고 어떻게 풀면 되는지를 판 안에서 바로 알 수 있어야 해서, 판 맨 위에 안내를 두고 나머지는 평소 판과 똑같이 뒀어요.",
  flow: "지금 앱: 겹친 바코드 상품을 열면 같은 안내 문장. 그대로 따랐어요.",
};
SCR["PRD-05"] = {
  name: "상품 추가", path: "/products/new", who: "담당자·책임자", enter: "찾기 줄 ‘상품 추가’를 누를 때",
  html: () => shell(split(leftList({ sel: -1 }), panel({ add: 1, filled: 1, name: "참치캔 150g 큰 것", cat: "통조림", pts: "2", bc: B("880000000314"), errBc: "이미 다른 상품이 쓰는 바코드예요.", mkPan: 1, mkForm: 2, mkFoot: 3, bar: `<div class="pbar">${bcBar}</div>` }))),
  extra: () => alt("바코드 만들기를 눌렀을 때: 2로 시작하는 가게용 번호가 바코드 칸에 들어가고, 커서는 다음 빈 칸으로", shell(split(leftList({ sel: -1 }), panel({ add: 1, filled: 1, name: "김치 소분 500g", cat: "신선", pts: "", foPts: 1, bc: B("210173134668"), hintBc: "가게 안에서만 쓰는 번호예요. 시중 상품·등록된 바코드와 겹치지 않아요.", mkMake: 1 }))))
    + alt("빈 판에서 바코드부터 찍었을 때: 리더기가 Enter를 보내도 저장하지 않고 빈 칸(상품 이름)으로 커서가 가요", shell(split(leftList({ sel: -1 }), panel({ add: 1, bc: B("880000001627"), foName: 1, sub: "바코드를 읽었어요. 상품 이름과 점수를 적어 주세요." }))))
    + alt("적은 채로 닫을 때", shell(split(leftList({ sel: -1 }), panel({ add: 1, filled: 1, name: "김 세트", cat: "", pts: "1.5", bc: "", bar: `<div class="pbar">${discardBar.replace("고친 내용을 버릴까요?", "적은 내용을 버릴까요?").replace("점수를 고쳤어요. 저장하지 않으면 사라져요.", "저장하지 않으면 적은 내용이 사라져요.")}</div>` })))),
  items: [
    ["상품 추가 판", "상품 정보와 같은 판이 빈 칸으로 열려요. 커서는 상품 이름에. 담당자도 바로 추가돼요(지우기만 승인 요청)."],
    ["칸", "PRD-03과 같아요. 상품 이름·점수·바코드는 꼭."],
    ["바코드 만들기", "바코드가 없는 상품(소분한 반찬, 낱개 등)에 가게 안에서만 쓰는 번호를 만들어 넣어요. 2로 시작하는 13자리(국제 규칙에서 매장 안 전용으로 비워 둔 20~29 범위)라 시중 상품 바코드와 겹치지 않고, 검사 숫자까지 맞추고, 이미 등록된 바코드와도 겹치지 않게 만들어요. 아래 ‘같은 자리의 다른 모습’ 첫 장."],
    ["바코드 겹침 띠", "저장을 눌렀을 때 바코드를 다른 상품이 쓰고 있으면, 바코드 칸 아래에 오류가 뜨고 단추 자리가 노란 띠로 바뀌어 그 상품을 보여 줘요. 주 단추는 ‘그 상품 열기’(같은 상품을 두 번 만드는 일이 더 흔해서), 보조는 ‘바코드 고치기’(바코드 칸으로 커서)."],
  ],
  states: [
    "추가: ‘상품을 추가했어요.’ 판은 새 상품 정보로 바뀌고 표 맨 위에 들어가요.",
    "칸 오류: ‘상품 이름을 적어 주세요.’ ‘점수를 적어 주세요.’ ‘0.5점 단위로 적어 주세요.’ ‘바코드를 찍거나 바코드 만들기를 눌러 주세요.’ ‘바코드는 13자리 숫자예요.’ ‘바코드 끝 숫자(검사 숫자)가 맞지 않아요. 다시 찍어 주세요.’",
    "여러 개를 이어서 넣을 땐 ‘하나 더’(Alt+Enter): PRD-12·13.",
    "고친 게 있는데 ‘그 상품 열기’: 띠 안 문구가 ‘적은 내용을 버리고 그 상품을 열까요?’로 바뀌고 단추는 ‘버리고 그 상품 열기’.",
  ],
  why: "바코드가 겹치는 건 대개 이미 있는 상품을 또 만들려는 경우라, 막고 끝내지 않고 그 상품으로 바로 가는 길을 주 단추로 뒀어요. 리더기는 찍고 나서 Enter를 보내는데, 그때 다른 칸이 비어 있으면 저장 대신 빈 칸으로 보내서 반쯤 적힌 상품이 생기지 않게 했어요.",
  flow: "예전 앱: 등록 모달(직접 입력·엑셀 업로드 탭), 상품명·분류(자동완성)·가격(0.5 간격)·바코드, 저장하기, ‘이미 등록된 바코드예요.’, 닫을 때 ‘입력 중인 내용이 있어요. 닫을까요?’. 지금 앱: 상품 추가 창, 바코드 이미 있음 상자와 그 상품 열기(고친 게 있으면 버리고 열기 확인), 리더기 Enter는 빈 칸으로. 4판은 엑셀 올리기를 따로 떼고(PRD-07), 상자를 판 아래 띠로.",
};
SCR["PRD-06"] = {
  name: "상품 지우기 확인", path: "/products/:id", who: "책임자(담당자는 삭제 요청)", enter: "PRD-03에서 ‘상품 지우기’를 누를 때",
  html: () => shell(split(leftList({}), panel({})), {
    overlay: `<div style="position:relative">${mk(1, "left:-12px;top:-10px")}${dialog("쌀 10kg 상품을 지울까요?", "<p>상품만 지워지고 이미 남은 제공 기록은 그대로예요. <br>지운 상품은 되돌릴 수 없어요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("상품 지우기", "dd"), { d: 1 })}</div>` }),
  extra: () => alt("담당자일 때", shell(split(leftList({}), panel({ staff: 1 })), { staff: 1,
    overlay: dialog("쌀 10kg 상품 삭제를 요청할까요?", "<p>책임자가 승인하면 지워져요. <br>이미 남은 제공 기록은 그대로예요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("삭제 요청", "dd"), { d: 1 }) }))
    + alt("담당자가 같은 상품을 다시 요청할 때: 이미 기다리는 요청이 있으면 창 안에서 알려요", shell(split(leftList({}), panel({ staff: 1 })), { staff: 1,
      overlay: dialog("쌀 10kg 상품 삭제를 요청할까요?", `<p>책임자가 승인하면 지워져요. <br>이미 남은 제공 기록은 그대로예요.</p>${note("이 상품을 지우는 승인 요청이 이미 기다리고 있어요.", "y", "alert")}`, btn("닫기", "s", { fo: 1, kb: ["Esc"] }) + btn("삭제 요청", "dd", { off: 1 }), { d: 1 }) })),
  items: [
    ["지우기 창", "되돌릴 수 없는 일이라 가운데 창으로 물어요. 처음 커서는 ‘취소’, Esc로 닫혀요. 무엇이 지워지고 무엇이 남는지(제공 기록) 한 문장으로."],
  ],
  states: [
    "지움: ‘상품을 지웠어요.’ 판이 닫히고 표에서 빠져요. 커서는 표의 다음 줄.",
    "담당자: ‘승인 요청을 보냈어요. 책임자가 승인하면 지워져요.’ 승인 전엔 표에 그대로 있어요. 요청한 것은 내 정보의 ‘내 요청’에서 봐요.",
    "실패: ‘지우지 못했어요. 잠시 뒤 다시 눌러 주세요.’ 창은 열린 채.",
  ],
  why: "고객 지우기(CUS-06)와 같은 모양이에요. 판 아래 ‘상품 지우기’는 옅은 빨강(창을 여는 단추), 창 안의 단추만 진한 빨강(실제로 지우는 단추). Enter를 습관처럼 눌러도 지워지지 않게 처음 커서는 취소에 있어요.",
  flow: "예전 앱: 삭제 확인(취소/삭제, Esc로 안 닫힘), 삭제는 관리자만 성공. 지금 앱: 지울까요(제공 기록은 남음, 되돌릴 수 없음), 담당자 지우기 승인 요청(12번 상품 지우기 요청), 이미 기다리는 요청 안내. 4판은 고객 탭과 맞춰 담당자 단추를 ‘삭제 요청’으로, Esc로 닫히게.",
};
const ihead = (cur, m) => `<div class="ihd" style="position:relative">${m ? mk(m, "left:-12px;top:-6px") : ""}${btn("상품 목록", "q", { sm: 1, icon: "left" })}<b>엑셀로 상품 올리기</b><div class="isteps">${["파일 고르기", "미리 보고 반영"].map((t, n) => `<span class="${n === cur ? "on" : n < cur ? "done" : ""}"><i>${n < cur ? i("check", 14) : n + 1}</i>${t}</span>`).join('<span class="isep"></span>')}</div></div>`;
const rules = [
  ["바코드가 같은 상품", "있던 상품으로 보고 파일대로 고쳐요."],
  ["바코드가 없는 줄", "오류로 빼요. 바코드가 없는 상품은 상품 추가에서 바코드를 만들어 넣어 주세요."],
  ["분류 칸이 없거나 점수 칸이 빈 줄", "있던 분류·점수를 그대로 둬요."],
  ["오류가 있는 줄", "빼고 올려요. 미리 보기에서 어느 줄이 왜 틀렸는지 보여요."],
];
const pick1 = (o = {}) => `<div class="igrid">
<div class="card icol" style="position:relative">${o.mk ? mk(2, "left:-12px;top:-10px") : ""}<h4 style="margin:0">이렇게 반영해요</h4><div class="irules">${rules.map(([t, d]) => `<div><b>${t}</b><small>${d}</small></div>`).join("")}</div>${note("내보낸 파일을 고쳐서 다시 올려도 돼요. 담당자도 바로 반영돼요.", "", "info")}</div>
<div class="card icol" style="position:relative">${o.mk ? mk(3, "left:-12px;top:-10px") : ""}<div class="drop">${i("dl", 34)}<b>엑셀 파일을 여기에 끌어 놓거나 눌러서 고르세요</b><small>.xlsx 파일만, 한 번에 5,000줄까지 · 첫 시트를 읽어요</small>${btn("엑셀 파일 고르기", "p", { fo: 1 })}</div>${o.err ? note(o.err, "r", "alert") : ""}<div class="irow" style="position:relative">${o.mk ? mk(4, "left:-34px;top:2px") : ""}<span class="muted">칸 이름은 상품명·분류·점수·바코드예요.</span>${btn("빈 양식 받기", "s", { sm: 1, icon: "dl" })}</div></div></div>`;
SCR["PRD-07"] = {
  name: "엑셀로 올리기: 파일 고르기", path: "/products/import", who: "담당자·책임자", enter: "찾기 줄 ‘엑셀 올리기’를 누를 때",
  html: () => shell(`${ihead(0, 1)}${pick1({ mk: 1 })}`),
  extra: () => alt("파일을 읽을 수 없을 때(이 밖에 ‘상품 이름이 적힌 줄이 없어요.’ ‘파일을 읽지 못했어요. 엑셀에서 다시 저장해 보세요.’)", shell(`${ihead(0)}${pick1({ err: "상품명 칸을 찾지 못했어요. 빈 양식을 받아 칸 이름을 맞춰 주세요." })}`))
    + alt("줄이 너무 많을 때", shell(`${ihead(0)}${pick1({ err: "한 번에 5,000줄까지 올릴 수 있어요(이 파일은 6,214줄). 파일을 나눠 올려 주세요." })}`)),
  items: [
    ["머리", "상품 목록으로 돌아가는 단추, 제목, 두 단계 표시. 고객 엑셀 올리기(CUS-07)와 같은 틀이에요."],
    ["반영 규칙", "상품은 고를 방식이 없어서, 그 자리에 어떤 줄이 어떻게 반영되는지 네 줄로 미리 보여요."],
    ["파일 놓는 자리", "끌어 놓거나 눌러서 고르면 바로 읽고 미리 보기(PRD-08)로 가요. 아직 아무것도 바뀌지 않아요."],
    ["빈 양식", "‘상품_양식.xlsx’. 칸: 상품명, 분류, 점수, 바코드."],
  ],
  states: [
    "읽는 중: 놓는 자리에 ‘파일을 읽고 있어요…’와 도는 표시.",
    "읽지 못함 / 줄 수 넘음: 아래 ‘같은 자리의 다른 모습’ 두 장.",
  ],
  why: "예전 앱은 상품 등록 창 안의 탭이었어요. 고객과 똑같이 따로 떼어 두 단계 화면으로 만들어, 한 번 익히면 두 탭 모두 같은 손버릇으로 올릴 수 있게 했어요.",
  flow: "예전 앱: 엑셀 업로드 탭(끌어 놓기, .xlsx·.xls·.csv, ‘동일 바코드는 자동 업데이트, 없으면 신규 추가’, 양식 다운로드, 파일 검사 및 미리보기, 실행). 지금 앱: 엑셀로 상품 올리기 창(같은 바코드는 고침, 바코드 없는 줄은 이름으로, 분류·점수 빈 칸은 그대로, 오류 줄은 빼고, .xlsx만, 빈 양식, 줄 수 제한). 4판은 바코드를 꼭 받기로 해서(12월 20일 정하심) 바코드가 없는 줄은 이름으로 맞추지 않고 오류로 빼요.",
};
const pv = [
  ["4", "참치캔 150g", B("880000000314"), "점수 1.5 → 2"],
  ["9", "라면 5입", B("880000000415"), "분류 면 → 면·즉석"],
  ["15", "달걀 10구", B("880000000516"), "상품 이름 달걀 → 달걀 10구"],
  ["22", "떡국떡 1kg", B("284031746205"), "점수 2 → 2.5"],
  ["31", "햇반 210g", B("880000000718"), "분류 없음 → 곡물"],
  ["47", "보리차 1.5L", B("880000000819"), "점수 1 → 1.5"],
  ["58", "꽁치캔 400g", B("880000001425"), "상품 이름 바뀜"],
  ["63", "칫솔 4입", B("880000001526"), "점수 1 → 0.5"],
];
const nums = (o = {}) => `<div class="inums" style="position:relative">${o.mk ? mk(2, "left:-12px;top:-10px") : ""}${[["새 상품", "9", ""], ["고칠 상품", "17", ""], ["바뀜 없음", "204", "m"], ["오류", o.err ? "3" : "0", o.err ? "r" : "m"]].map(([t, n, c]) => `<div class="inum ${c}"><small>${t}</small><b>${n}<span>개</span></b></div>`).join("")}</div>`;
const tsc = (h) => h.replace('<div class="tw"><table', '<div class="tw"><div class="tsc"><table').replace("</table>", "</table></div>");
const preview = (o = {}) => `${ihead(1)}<div class="card icard" style="position:relative">${o.mk ? mk(1, "left:-12px;top:-10px") : ""}<div class="rw c" style="justify-content:space-between"><span><b>상품목록_12월.xlsx</b> <span class="muted">· 233줄</span></span>${btn("다른 파일 고르기", "s", { sm: 1 })}</div>
${nums(o)}
<div style="position:relative">${o.mk ? mk(3, "left:-30px;top:-4px") : ""}<div class="ut itabs">${o.err ? '<span class="on">오류 3</span>' : ""}<span>새 상품 9</span><span class="${o.err ? "" : "on"}">고칠 상품 17</span></div></div>
<div class="tfill">${o.err ? tsc(table([["행", { num: 1 }], "상품 이름", "바코드", "고칠 점"], [
    tr([["12", "num muted"], '<b class="cnm">김 세트</b>', "88000000", '<span class="er4">바코드는 13자리 숫자예요.</span>']),
    tr([["40", "num muted"], '<b class="cnm">식용유 900ml</b>', '<span class="muted">비어 있음</span>', '<span class="er4">바코드가 비어 있어요.</span>']),
    tr([["77", "num muted"], '<span class="muted">(이름 없음)</span>', B("880000001829"), '<span class="er4">상품 이름이 비어 있어요.</span>']),
  ], '<span class="muted">오류 줄은 올리지 않아요</span><span></span>'))
  : tsc(table([["행", { num: 1 }], "상품 이름", "바코드", "바뀌는 내용"], pv.map((r) => tr([[r[0], "num muted"], `<b class="cnm">${r[1]}</b>`, r[2] === "없음" ? '<span class="muted">없음</span>' : `<span class="bcd">${r[2]}</span>`, r[3]])), `<span class="muted">17개 가운데 1–8 · 처음 500줄까지 보여요</span>${pager(1, 3)}`))}</div>
<div class="ifoot" style="position:relative">${o.mk ? mk(4, "left:-12px;top:-10px") : ""}${o.err ? note("오류 3줄은 빼고 반영해요. 고치려면 파일을 고친 뒤 다시 올려 주세요.", "y", "alert") : note("파일에 없는 상품은 그대로 둬요. 지우는 일은 없어요.", "", "info")}<span class="rw c" style="gap:8px">${btn("닫기", "s", { kb: ["Esc"] })}${btn("26개 반영하기", "p", { kb: ["Ctrl", "Enter"], fo: 1 })}</span></div></div>`;
SCR["PRD-08"] = {
  name: "엑셀로 올리기: 미리 보고 반영", path: "/products/import", who: "담당자·책임자", enter: "PRD-07에서 파일을 고르면",
  html: () => shell(preview({ mk: 1 })),
  extra: () => alt("오류 줄이 있을 때: 오류 탭이 먼저 열리고, 오류 줄만 빼고 반영할 수 있어요", shell(preview({ err: 1 }))),
  items: [
    ["파일 줄", "파일 이름과 줄 수. 다른 파일 고르기로 PRD-07로 돌아가요."],
    ["숫자", "새 상품 · 고칠 상품 · 바뀜 없음 · 오류. 반영되는 숫자만 진하게, 바뀜 없음·오류 0은 옅게."],
    ["묶음 탭과 표", "오류(있을 때 맨 앞) · 새 상품(넣을 내용) · 고칠 상품(바뀌는 내용 ‘전 → 뒤’). 처음엔 오류가 있으면 오류, 없으면 고칠 상품이 열려요. 표는 화면 아래까지 채우고, 처음 500줄까지."],
    ["반영 줄", "무엇이 바뀌지 않는지(파일에 없는 상품은 그대로) 한 줄로 알리고, 반영하는 개수를 단추에 적어요(Ctrl+Enter). 담당자도 같은 단추로 바로 반영돼요."],
  ],
  states: [
    "반영 중: 단추에 도는 표시, 다른 단추는 잠깐 막혀요.",
    "성공: ‘새 상품 9개, 고친 상품 17개를 반영했어요.’ 후 상품 목록으로.",
    "‘새로 넣거나 고칠 상품이 없어요.’(반영 단추 막힘) / 오류 줄: 아래 ‘같은 자리의 다른 모습’.",
  ],
  why: "고객 미리 보기(CUS-08)와 같은 틀이에요. 상품은 지우거나 상태를 바꾸는 일이 없어서 노란 경고 대신 ‘파일에 없는 상품은 그대로’라는 안심 줄을 두고, 오류가 있을 때만 노랑으로 바꿨어요.",
  flow: "예전 앱: 미리보기 표(정상/오류 개수), 진행 문구, 실행(미리보기 전 비활성), ‘완료: N건 추가, N건 업데이트’, 파일 안 같은 바코드는 마지막 줄만. 지금 앱: 새 상품·고칠 상품·바뀜 없음·오류 + 묶음 표, ‘{N}개 반영하기’, 담당자도 바로, ‘새 상품 {N}개, 고친 상품 {M}개를 반영했어요.’ 그대로 따랐어요.",
};
/* 분류 정책: 분류, 상품 수, 켬, 세는 방법(0 분류당 1 점수당), 한 번에 */
const POL = [
  ["곡물", 3, 1, 0, "2"],
  ["음료", 3, 1, 1, "4"],
  ["통조림", 3, 1, 0, "3"],
  ["면", 2, 1, 0, "2"],
  ["신선", 2, 0, 0, "1"],
  ["생필품", 4, 1, 1, "1"],
  ["과자", 0, 1, 0, "2"],
];
const polTable = (o = {}) => {
  const rows = (o.rows || POL).map((r, n) => {
    const [name, cnt, on, how, lim] = r;
    const ch = o.changed && o.changed[n];
    const out = o.removed === n;
    const v = ch && ch.lim != null ? ch.lim : lim;
    const howV = ch && ch.how != null ? ch.how : how;
    const onV = ch && ch.on != null ? ch.on : on;
    const err = ch && ch.err;
    const limCell = `<span class="plim${onV ? "" : " dim"}"><span class="in${err ? " bad" : ""}${ch && ch.fo ? " fo" : ""}"><span class="v">${v}</span>${ch && ch.fo ? '<span class="caret"></span>' : ""}</span><span>개까지</span></span>`;
    const cells = [cat(name), [cnt ? `${cnt}개` : tag("상품 없음", "y"), "num"], sw(onV, onV ? "켬" : "끔"), `<span class="${onV ? "" : "dim"}">${seg(["분류당", "점수당"], howV)}</span>`, limCell,
      `<span style="position:relative">${o.mkLast && cnt === 0 ? mk(o.mkLast, "left:-30px;top:-2px") : ""}${out ? `<span class="rw c" style="gap:10px"><span class="muted">저장하면 이 정책을 빼요.</span>${btn("되돌리기", "q", { sm: 1 })}</span>` : cnt === 0 ? btn("빼기", "s", { sm: 1 }) : ""}</span>`];
    return tr(cells, `${ch ? "chg4" : ""}${out ? " out4" : ""}${o.sel === n ? " hov" : ""}`);
  });
  return fill(table(["분류", ["상품", { num: 1 }], "사용", "세는 방법", "한 번에", ""], rows, o.foot || `<span class="muted hint">${kb("Tab")} 다음 칸 · ${kb("Space")} 켜고 끄기 · ${kb("←", "→")} 세는 방법</span><span class="muted">분류 7개</span>`));
};
const polIntro = (m) => `<div style="position:relative">${m ? mk(m, "left:-12px;top:-10px") : ""}${note("켜 둔 분류는 한 번 제공할 때 한도를 넘기면 창구에서 알려 줘요(막지는 않아요). <b>분류당</b>은 그 분류를 모두 합쳐서, <b>점수당</b>은 그 분류에서 점수가 같은 상품끼리 세요.", "", "info")}</div>`;
const saveBar = (o = {}) => `<div class="psave" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}<span><b>고친 분류 ${o.n || 2}개</b>${o.err ? ` <span class="er4">· 한도를 1부터 999까지 적어 주세요.</span>` : ""}</span><span class="rw c" style="gap:8px">${btn("고친 내용 버리기", "s")}${btn("저장", "p", { kb: ["Ctrl", "Enter"], off: o.err })}</span></div>`;
SCR["PRD-09"] = {
  name: "분류 정책", path: "/products?tab=policies", who: "담당자·책임자", enter: "상품 탭 제목 줄에서 ‘분류 정책’ 탭",
  html: () => shell(`${polIntro(1)}<div class="tfw" style="position:relative">${mk(2, "left:-12px;top:-10px")}${polTable({ sel: 0, mkLast: 3 })}</div>`, { tab: 1 }),
  extra: () => alt("분류가 있는 상품이 아직 없을 때", shell(`${polIntro()}${stateCard(empty("분류가 있는 상품이 아직 없어요", "상품에 분류를 적으면 여기에 보여요.", btn("상품 탭으로", "s", { sm: 1, icon: "left" })))}`, { tab: 1 }))
    + alt("정책을 불러오지 못했을 때", shell(`${polIntro()}${stateCard(errBox("분류 정책을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`, { tab: 1 }))
    + alt("담당자일 때: 옆 줄에 ‘관리’가 없고, 고치고 저장하는 것은 같아요(누가 바꿨는지 기록이 남아요)", shell(`${polIntro()}<div class="tfw">${polTable({})}</div>`, { tab: 1, staff: 1 })),
  items: [
    ["안내", "켜 둔 분류의 한도가 창구에서 어떻게 쓰이는지(알림일 뿐 막지 않음)와 두 세는 방법의 뜻."],
    ["정책 표", "분류마다 한 줄: 분류 · 상품 수(없으면 노란 ‘상품 없음’) · 사용(켬/끔) · 세는 방법(분류당/점수당) · 한 번에 몇 개까지(1~999). 끄면 세는 방법과 한도가 흐려져요. Tab으로 칸을 옮기고 Space로 켜고 끄고, ←→로 세는 방법을 바꿔요."],
    ["빼기", "상품이 없는데 정책만 남은 분류에만 보여요. 누르면 줄이 흐려지고 저장할 때 빠져요(PRD-10)."],
  ],
  states: [
    "불러오는 중: 줄 자리에 옅은 자리표시.",
    "고치기 시작하면: PRD-10(고친 줄 연초록, 아래 저장 막대).",
    "분류 없음 / 불러오지 못함 / 담당자: 아래 ‘같은 자리의 다른 모습’ 세 장.",
  ],
  why: "예전 앱은 분류마다 카드를 하나씩 늘어놓아 분류가 많아지면 한눈에 견주기 어려웠어요. 표 한 줄에 분류 하나씩 두어 켬·방법·한도를 위아래로 견줄 수 있게 하고, 키보드만으로 줄을 훑으며 고칠 수 있게 했어요. 쓰지 않는 분류 정리는 예전 앱의 이름 없는 빗자루 단추 대신 그 줄의 ‘빼기’로 바로 보이게 했어요.",
  flow: "예전 앱: 구매 제한 설정 탭(카테고리 검색, 빗자루 정리, 카드 격자, 스위치, 분류당/가격당, 1~99개, 저장/취소, 꺼진 분류 설정은 버림, 적용 안내). 지금 앱: 분류 정책 탭(맨 위 설명, 표, 상품 없음, 켬/끔, 분류당/점수당, 1~999, 빼기·되돌리기, 고친 줄 연초록, 아래 고정 막대, 한꺼번에 저장, 다른 자리 먼저 바꿈, 버릴까요, 빈 상태, 담당자도 고침). 4판은 지금 앱을 따르고, 분류가 몇십 개여도 표 하나로 보여서 검색 칸은 두지 않았어요.",
};
const CHG = { 1: { lim: "6" }, 4: { on: 1 }, 6: {} };
SCR["PRD-10"] = {
  name: "분류 정책 고치고 저장하기", path: "/products?tab=policies", who: "담당자·책임자", enter: "PRD-09에서 무엇이든 고치면",
  html: () => shell(`${polIntro()}<div class="tfw" style="position:relative">${mk(1, "left:-12px;top:-10px")}${polTable({ changed: { 1: { lim: "6", fo: 1 }, 4: { on: 1 } }, removed: 6, mkLast: 2, foot: `<span class="muted hint">${kb("Tab")} 다음 칸 · ${kb("Space")} 켜고 끄기 · ${kb("←", "→")} 세는 방법</span><span class="muted">분류 7개</span>` })}</div>${saveBar({ mk: 3, n: 3 })}`, { tab: 1 }),
  extra: () => alt("한도가 틀렸을 때: 그 칸이 빨갛고 저장 단추가 막혀요", shell(`${polIntro()}<div class="tfw">${polTable({ changed: { 2: { lim: "0", err: 1, fo: 1 } } })}</div>${saveBar({ n: 1, err: 1 })}`, { tab: 1 }))
    + alt("저장하지 않고 다른 탭이나 화면으로 갈 때", shell(`${polIntro()}<div class="tfw">${polTable({ changed: { 1: { lim: "6" } } })}</div>${saveBar({ n: 1 })}`, { tab: 1,
      overlay: dialog("고친 분류 정책을 버릴까요?", "<p>저장하지 않은 내용은 사라져요.</p>", btn("버리고 이동", "d") + btn("계속 고치기", "p", { fo: 1, kb: ["Esc"] })) }))
    + alt("저장하려는데 그사이 다른 자리에서 정책을 바꿨을 때", shell(`${polIntro()}${note("다른 자리에서 분류 정책을 먼저 바꿨어요. 새로 불러온 뒤 다시 고쳐 주세요. 지금 고친 내용은 사라져요.", "y", "alert").replace("</p>", `${btn("새로 불러오기", "s", { sm: 1, icon: "refresh", fo: 1 })}</p>`)}<div class="tfw">${polTable({ changed: { 1: { lim: "6" } } })}</div>${saveBar({ n: 1 })}`, { tab: 1 })),
  items: [
    ["고친 줄", "고친 줄은 연초록 바탕. 여기선 음료 한도 4 → 6, 신선 켬."],
    ["뺄 줄", "‘빼기’를 누른 줄은 흐려지고 ‘저장하면 이 정책을 빼요.’ + 되돌리기."],
    ["저장 막대", "고친 것이 있을 때만 표 아래에 붙어요. ‘고친 분류 N개’, 고친 내용 버리기, 저장(Ctrl+Enter). 저장은 한꺼번에."],
  ],
  states: [
    "저장: ‘분류 정책을 저장했어요.’ 막대가 사라지고 연초록도 풀려요. 창구의 한도 알림에 바로 쓰여요.",
    "고친 내용 버리기: 묻지 않고 처음 값으로(막대 안 단추라 눌린 곳이 분명해서).",
    "한도 틀림 / 떠날 때 버릴까요 / 다른 자리 먼저 바꿈: 아래 ‘같은 자리의 다른 모습’ 세 장. 그 밖: ‘저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.’",
  ],
  why: "한 줄씩 저장하면 몇 개를 바꿨는지 놓치기 쉬워서, 지금 앱처럼 고친 줄을 색으로 표시하고 아래 막대에서 한꺼번에 저장해요. 떠날 때만 가운데 창으로 물어요. 이 창에서도 주 단추는 ‘계속 고치기’ 하나예요.",
  flow: "예전 앱: 무엇이든 바꾸면 저장이 눌림, 취소는 처음 상태로 ‘변경 사항을 취소했어요.’, ‘제한 규칙이 저장되었어요.’. 지금 앱: 고친 줄 연초록, 아래 고정 막대(고친 분류 N개·버리기·저장), 한도 틀림 안내, 다른 자리 먼저 바꿈과 새로 불러오기, 고친 분류 정책을 버릴까요(계속 고치기/버리기, 떠날 때 버리고 이동). 그대로 따랐어요.",
};

/* 바코드 인쇄: 가게용(2로 시작) 바코드를 A4 한 장에 3×8칸으로 */
const label = ([n, c]) => `<div class="lab"><b>${n}</b>${bars(c, 132, 34)}<small>${c}</small></div>`;
const a4 = (xs) => `<div class="a4wrap"><div class="a4">${Array.from({ length: 24 }, (_, k) => (xs[k] ? label(xs[k]) : '<div class="lab nil"></div>')).join("")}</div></div>`;
const pickList = (on, o = {}) => `<div class="card bcol" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}${fld("", "", { lead: "search", ph: "상품 검색하기", fo: false })}<div class="rw c" style="justify-content:space-between"><span class="muted">가게용 바코드 ${MADE.length}개 · 고른 것 ${on.filter(Boolean).length}개</span>${chk(on.every(Boolean), "모두 고르기")}</div><div class="blist">${MADE.map((m, k) => `<div class="brow${on[k] ? " on" : ""}${o.fo === k ? " kf" : ""}">${chk(on[k], "")}<span><b>${m[0]}</b><small class="bcd">${m[1]}</small></span></div>`).join("")}</div></div>`;
const printFoot = (n, o = {}) => `<div class="pfoot" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}<span class="muted">${n ? `고른 바코드 ${n}개 · A4 ${Math.ceil(n / 24)}장 · 한 장에 24칸(3×8)` : "인쇄할 바코드를 왼쪽에서 골라 주세요."}</span><span class="rw c" style="gap:8px">${btn("닫기", "s", { kb: ["Esc"] })}${btn("인쇄", "p", { icon: "print", kb: ["Ctrl", "P"], off: !n, fo: !!n })}</span></div>`;
const phead = (m) => `<div class="ihd" style="position:relative">${m ? mk(m, "left:-12px;top:-6px") : ""}${btn("상품 목록", "q", { sm: 1, icon: "left" })}<b>바코드 인쇄</b><span class="muted" style="margin-left:auto">가게 안에서만 쓰는 바코드(2로 시작)를 모아 한 장에 찍어요</span></div>`;
const ON10 = MADE.map((_, k) => k < 10);
SCR["PRD-11"] = {
  name: "가게용 바코드 모아 인쇄하기", path: "/products/print-barcodes", who: "담당자·책임자", enter: "찾기 줄 ‘바코드 인쇄’를 누를 때",
  html: () => shell(`${phead(1)}<div class="bpgrid">${pickList(ON10, { mk: 2, fo: 3 })}<div class="bprev" style="position:relative">${mk(3, "left:-12px;top:-10px")}${a4(MADE.filter((_, k) => ON10[k]))}${printFoot(10, { mk: 4 })}</div></div>`),
  extra: () => alt("아무것도 고르지 않았을 때: 미리 보기가 비고 인쇄 단추가 막혀요", shell(`${phead()}<div class="bpgrid">${pickList(MADE.map(() => false), { fo: 0 })}<div class="bprev">${a4([])}${printFoot(0)}</div></div>`))
    + alt("가게용 바코드가 아직 없을 때", shell(`${phead()}${stateCard(empty("아직 만든 바코드가 없어요", "바코드가 없는 상품은 상품 추가에서 ‘바코드 만들기’를 누르면 가게용 바코드가 생겨요. 만든 바코드는 여기서 모아 인쇄해요.", btn("상품 추가", "p", { sm: 1, icon: "plus", fo: 1 })))}`)),
  items: [
    ["머리", "상품 목록으로 돌아가는 단추와 제목, 이 화면이 무엇을 찍는지 한 줄."],
    ["고르기 목록", "앱에서 만든 가게용 바코드(2로 시작)가 붙은 상품만 보여요. 처음엔 모두 골라져 있어요. 찾기 칸으로 거르고, ↑↓로 옮기고 Space로 고르거나 빼요. ‘모두 고르기’로 한꺼번에."],
    ["미리 보기", "A4 한 장에 24칸(3×8). 칸마다 상품 이름, 바코드 그림, 숫자 13자리. 고른 순서대로 채우고, 24개를 넘으면 다음 장으로 이어져요. 점선은 자르는 자리예요(인쇄할 땐 옅게)."],
    ["인쇄 줄", "고른 개수와 장 수를 적고, 인쇄(Ctrl+P)를 누르면 PC의 인쇄 창이 열려요. 아무것도 고르지 않으면 인쇄 단추가 막혀요."],
  ],
  states: [
    "인쇄 창을 닫으면 이 화면에 그대로 있어요. 인쇄했다는 기록은 따로 남기지 않아요.",
    "아무것도 안 고름 / 가게용 바코드 없음: 아래 ‘같은 자리의 다른 모습’ 두 장.",
  ],
  why: "바코드가 없는 상품은 예전엔 따로 번호를 만들어 모음집으로 뽑아 썼어요. 그 일을 상품 탭 안으로 옮겨, 만들 때(PRD-05)는 시중 상품·등록된 바코드와 겹치지 않는 번호를 앱이 고르고, 뽑을 때는 상품 이름과 함께 한 장에 모아 창구 옆에 두고 찍을 수 있게 했어요.",
  flow: "예전 앱·지금 앱: 없음(따로 만들어 쓰던 일). 12월 20일에 상품 탭 안에 ‘난수 바코드 만들기’와 ‘모음집 출력’을 넣기로 정하심(구현 이슈로 남김).",
};

/* 여러 개 이어서 추가 + 저장 전 점검 */
const STACK = ["콩나물 소분 300g", "깍두기 소분 500g", "참치캔 150g"];
const NEW = [
  ["콩나물 소분 300g", "신선", "1", B("217540203316"), ""],
  ["깍두기 소분 500g", "신선", "2", B("229018475520"), ""],
  ["참치캔 150g", "통조림", "1.5", B("880000001830"), "w", "이름이 같은 상품이 이미 있어요(바코드 끝 3146). <br>다른 상품이면 그대로 둬요."],
  ["밀가루 1kg", "곡물", "2", B("880000000314"), "e", "‘참치캔 150g’이 쓰는 바코드예요. 다시 찍거나 바코드 만들기를 눌러 주세요."],
  ["현미 1kg", "곡물", "3", B("221934507718"), ""],
];
const FIXED = NEW.map((r, k) => (k === 3 ? [r[0], r[1], r[2], B("880000001939"), ""] : r));
const okIco = `<span class="cok" title="좋아요">${i("check", 16)}</span>`;
const stLine = (st, msg) => (st === "e" ? `<span class="er4">${i("alert", 14)}<span>${msg}</span></span>` : st === "w" ? `<span class="wn4">${i("alert", 14)}<span>${msg}</span></span>` : "");
/* 점검: 입력 판과 같은 크기 안에서. 줄은 짧게, 고치기는 그 줄이 그 자리에서 펼쳐져요 */
const chkCard = ({ no, name, meta, st, msg, sel }) => `<div class="crow${st ? " " + st : ""}${sel ? " kf" : ""}"><span class="cno">${no}</span><div class="cbd"><div class="cl1"><b>${name}</b><small>${meta}</small></div>${st ? stLine(st, msg) : ""}</div>${st ? "" : okIco}<span class="ca2">${ib("edit", "고치기")}${ib("x", "빼기")}</span></div>`;
const chkOpen = ({ no, title, fields, done }) => `<div class="crow open"><div class="ceh"><span class="cno">${no}</span><b>${title}</b></div><div class="cef">${fields}</div><div class="cer">${btn("취소", "s", { sm: 1, kb: ["Esc"] })}${btn(done || "고치기 끝", "p", { sm: 1, kb: ["Ctrl", "Enter"] })}</div></div>`;
const chkPanel = (o) => { const rows = o.rows, e = rows.filter((r) => r.st === "e").length, w = rows.filter((r) => r.st === "w").length, unit = o.unit || "건";
  const msg = o.edit != null ? `<span class="cmsg">고치는 줄을 닫으면 ${o.staff ? "요청할" : "추가할"} 수 있어요.</span>` : e ? `<span class="cmsg er">오류 ${e}${unit}을 고치거나 빼면 ${o.staff ? "요청할" : "추가할"} 수 있어요.</span>` : o.staff ? `<span class="cmsg wn">모두 책임자에게 승인 요청으로 가요. 승인하면 목록에 들어가요.</span>` : `<span class="cmsg">살펴볼 것이 있는 줄도 그대로 추가돼요.</span>`;
  const off = !!e || o.edit != null;
  return `<aside class="cpan">${o.mk ? mk(1, "left:-12px;top:-10px") : ""}<div class="cph"><div><h3>${o.title}</h3><p>아직 저장 전이에요. 줄을 골라 고치거나 빼요.</p></div>${ib("x", "닫기")}</div>
<div class="csum" style="position:relative">${o.mk ? mk(2, "left:-34px;top:-2px") : ""}<span class="cp">${rows.length}${unit}</span><span class="cp g">좋아요 ${rows.length - e - w}</span><span class="cp${w ? " y" : ""}">살펴볼 것 ${w}</span><span class="cp${e ? " r" : ""}">오류 ${e}</span><span class="muted hint" style="margin-left:auto">${kb("↑", "↓")} ${kb("Enter")} 고치기 ${kb("Delete")} 빼기</span></div>
${o.mk ? `<div style="position:relative;height:0">${mk(3, "left:-34px;top:12px")}</div>` : ""}<div class="clist" style="position:relative">${rows.map((r, k) => (k === o.edit ? chkOpen(r.open) : chkCard({ ...r, no: k + 1, sel: k === o.sel }))).join("")}</div>
<div class="pft${o.staff && !e && o.edit == null ? " wrap" : ""}" style="position:relative">${o.mk ? mk(4, "left:-12px;top:-10px") : ""}${msg}<span class="rw c pfb" style="gap:8px">${btn("적는 곳으로", "s", { kb: ["Esc"] })}${btn(o.staff ? `${rows.length}명 승인 요청` : `${rows.length}${unit} 추가`, "p", { kb: ["Ctrl", "Enter"], off, fo: !off })}</span></div></aside>`; };
const prow = (r, o = {}) => ({ name: r[0], meta: `${r[1] || "분류 없음"} · ${r[2]}점 · <span class="bcd">${r[3]}</span>`, st: r[4], msg: r[5], ...o });
const pOpen = (r, k) => ({ no: k + 1, title: `${k + 1}번째 상품 고치기`, fields: `<div class="frow">${fld("상품 이름", r[0])}</div><div class="frow">${fld("분류", r[1], { trail: i("down", 18, "lead"), w: 1.4 })}${fld("점수", r[2])}</div><div class="frow">${fld("바코드", r[3], { err: "‘참치캔 150g’이 쓰는 바코드예요.", fo: 1, trail: i("scan", 18, "lead") })}<div class="f addf"><label>&nbsp;</label>${btn("바코드 만들기", "s", { icon: "bars" })}</div></div>` });
const chkP = (rows, o = {}) => split(leftList({ sel: -1 }), chkPanel({ title: "추가할 상품 점검", rows: rows.map((r, k) => prow(r, k === o.edit ? { open: pOpen(r, k) } : {})), ...o }));

SCR["PRD-12"] = {
  name: "상품 여러 개 이어서 추가", path: "/products/new", who: "담당자·책임자", enter: "상품 추가 판에서 ‘하나 더’(Alt+Enter)를 누를 때",
  html: () => shell(split(leftList({ sel: -1 }), panel({ add: 1, stack: STACK, trayHov: 1, keptCat: 1, cat: "통조림", name: "", pts: "", bc: "", foName: 1, mkPan: 1, mkTop: 2, mkForm: 3, mkFoot: 4 }))),
  extra: () => alt("한 건만 적을 때: 판은 PRD-05와 같고, 단추 줄에 ‘하나 더’가 하나 더 있을 뿐이에요. 바로 ‘추가’하면 점검 없이 저장돼요", shell(split(leftList({ sel: -1 }), panel({ add: 1, filled: 1, name: "콩나물 소분 300g", cat: "신선", pts: "1", bc: B("217540203316"), foMore: 1 }))))
    + alt("알약을 눌렀는데 아래에 적던 내용이 있을 때: 사라진다고 먼저 물어요. 처음 커서는 ‘계속 적기’", shell(split(leftList({ sel: -1 }), panel({ add: 1, stack: STACK, trayOn: 1, keptCat: 1, cat: "곡물", name: "밀가루 1kg", pts: "2", bc: "", bar: `<div class="pbar"><div class="cbar"><b>${i("alert", 20)}‘깍두기 소분 500g’을 불러올까요?</b><ul><li>아래 칸에 적던 ‘밀가루 1kg’ 내용이 사라져요.</li></ul><div class="cbr">${btn("지우고 불러오기", "d")}${btn("계속 적기", "p", { kb: ["Esc"], fo: 1 })}</div></div></div>` }))))
    + alt("알약을 불러와 고치는 중: 그 알약이 표시되고, 고치면 같은 자리로 돌아가요. 적던 게 없었으면 묻지 않고 바로 여기로", shell(split(leftList({ sel: -1 }), panel({ add: 1, title: "적어 둔 상품 고치기", sub: "2번째 상품이에요. 고치면 같은 자리로 돌아가요.", stack: STACK, trayOn: 1, name: "깍두기 소분 500g", cat: "신선", pts: "2", foPts: 1, bc: B("229018475520"), noMore: 1, cancel: "고치지 않기", saveLabel: "고쳐서 넣기" }))))
    + alt("‘하나 더’를 눌렀는데 지금 건에 빈 칸이 있을 때: 쌓지 않고 첫 틀린 칸으로 커서가 가요", shell(split(leftList({ sel: -1 }), panel({ add: 1, stack: STACK.slice(0, 2), cat: "통조림", name: "참치캔 150g", pts: "", errPts: "점수를 적어 주세요.", foPts: 1, bc: B("880000001830") }))))
    + alt("적어 둔 채로 닫을 때: 적어 둔 것까지 모두 사라진다고 알려요", shell(split(leftList({ sel: -1 }), panel({ add: 1, stack: STACK, keptCat: 1, cat: "통조림", name: "밀가루 1kg", pts: "2", bc: "", bar: `<div class="pbar">${discardBar.replace("고친 내용을 버릴까요?", "적어 둔 3건까지 버릴까요?").replace("점수를 고쳤어요. 저장하지 않으면 사라져요.", "아직 저장하지 않았어요. 닫으면 적어 둔 3건과 지금 적은 내용이 모두 사라져요.")}</div>` })))),
  items: [
    ["상품 추가 판", "PRD-05와 같은 판이에요. ‘하나 더’를 누를 때마다 지금 적은 상품이 판 위 줄로 올라가고 칸이 비워져요. 커서는 상품 이름으로."],
    ["적어 둔 줄", "아직 저장 전인 상품을 적은 순서대로 알약으로 보여요. 표에는 넣지 않아요(저장된 상품과 섞이지 않게). 알약에 마우스를 올리거나 Shift+Tab으로 초점을 옮기면 × 가 떠서, 누르거나 Delete·Backspace로 바로 빼요. 빼고 나면 초점은 옆 알약으로, 마지막 것을 빼면 상품 이름 칸으로. 알약을 누르면(또는 초점에서 Enter) 그 상품을 아래 칸에 불러와 고쳐요. 아래에 적던 내용이 있으면 사라진다고 먼저 묻고, 없으면 바로 불러와요. 고치고 ‘고쳐서 넣기’(Ctrl+Enter)면 같은 알약 자리로 돌아가고 칸은 다시 비어요. 점검에서도 고칠 수 있어요."],
    ["이어 쓰는 칸", "분류는 앞 상품 값을 남겨 둬요(같은 분류를 몰아서 적는 일이 많아서). 남긴 칸엔 ‘앞과 같게’가 붙고, 고치면 사라져요. 이름·점수·바코드는 비워요."],
    ["판 아래 단추", "취소(Esc) · 하나 더(Alt+Enter) · 주 단추. 쌓인 게 없으면 주 단추는 ‘추가’(바로 저장), 쌓이면 ‘N건 점검하기’(Ctrl+Enter)로 바뀌어요. 지금 칸이 비어 있으면 그 건은 빼고 세요."],
  ],
  states: [
    "‘하나 더’: 지금 건의 빈 칸·형식만 바로 검사해요(틀리면 쌓지 않고 그 칸으로). 바코드 겹침과 같은 이름은 점검에서 한 번에 보여요.",
    "리더기로 바코드를 찍으면 Enter가 와도 쌓지 않고 다음 빈 칸으로 가요(PRD-05와 같음). 마지막 칸까지 찼을 때 Alt+Enter로 쌓아요.",
    "알약을 빼면 위쪽에 ‘○○을 뺐어요’ 알림이 잠깐 뜨고, 그 안의 되돌리기로 다시 넣을 수 있어요(잘못 누른 경우).",
    "적어 둔 것은 이 PC 화면에만 있어요. 창을 닫거나 다른 탭으로 가면 ‘적어 둔 N건까지 버릴까요?’를 물어요.",
    "담당자도 같아요(상품 추가는 바로 저장).",
  ],
  why: "여러 개를 넣을 때 매번 추가 → 적기 → 저장 → 다시 추가를 하지 않도록, 판을 닫지 않고 칸만 비워 이어서 적게 했어요. 비고 칸이 있는 고객 판에서 Shift+Enter는 줄바꿈이라, 두 판 모두 ‘하나 더’는 Alt+Enter로 맞췄어요.",
  flow: "예전 앱·지금 앱: 한 번에 하나씩(등록 → 저장 → 다시 등록). 여러 개는 엑셀 올리기뿐. 12월 20일에 ‘하나 더’ 단추와 저장 전 전체 점검을 넣기로 정하심(구현 이슈로 남김).",
};
SCR["PRD-13"] = {
  name: "추가할 상품 점검", path: "/products/new (점검)", who: "담당자·책임자", enter: "PRD-12에서 ‘N건 점검하기’(Ctrl+Enter)를 누를 때",
  html: () => shell(chkP(NEW, { mk: 1, sel: 3 })),
  extra: () => alt("오류 줄에서 Enter(고치기): 그 줄이 그 자리에서 칸으로 펼쳐져요. 판 크기는 그대로고, 다른 줄은 위아래에 남아요", shell(chkP(NEW, { edit: 3 })))
    + alt("오류를 다 고친 뒤: 주 단추가 살아나고 처음 커서도 여기", shell(chkP(FIXED)))
    + alt("추가한 뒤: 목록 맨 위에 새 상품 5개가 연초록으로 잠깐 보여요", shell(`${toolbar({ fo: false })}<div class="tfw">${fullTable(FIXED.map((r) => [r[0], r[1], r[2], r[3], "2026. 12. 20."]).concat(ITEMS), { sel: -1, newN: 5, count: "모두 241개 중 1–50 · 한 쪽에 50개" })}</div>`, { toast: toast("상품 5개를 추가했어요.") })),
  items: [
    ["점검 판", "추가 판이 같은 자리·같은 크기에서 점검 판으로 바뀌어요. 왼쪽 표도 그대로라 화면이 줄었다 늘었다 하지 않아요. 아직 아무것도 저장되지 않았다고 머리에 한 줄."],
    ["세는 줄", "모두 N건 / 좋아요 / 살펴볼 것 / 오류를 작은 꼬리표로. 오른쪽에 키 안내."],
    ["점검 목록", "적은 순서대로 한 줄씩: 이름과 분류·점수·바코드. 좋아요는 오른쪽 초록 체크만, 살펴볼 것(노랑, 막지 않음: 이름이 같은 상품이 이미 있음)과 오류(빨강, 막음: 등록된 바코드, 적어 둔 것끼리 같은 바코드, 빈 칸·형식)는 아래 한 줄로 까닭. ↑↓로 옮기고 Enter면 그 줄이 그 자리에서 칸으로 펼쳐져 고쳐요(고치기 끝 Ctrl+Enter, 취소 Esc). Delete로 빼기. 많으면 목록만 스크롤돼요."],
    ["판 아래", "왼쪽에 지금 막힌 까닭이나 안내, 오른쪽에 적는 곳으로(Esc) · ‘N건 추가’(Ctrl+Enter). 오류가 있거나 고치는 줄이 열려 있으면 막혀요."],
  ],
  states: [
    "추가: ‘상품 N개를 추가했어요.’ 목록으로 돌아가 새 상품이 맨 위에 연초록으로 보여요.",
    "저장하는 사이 다른 자리에서 같은 바코드를 먼저 등록했으면: 저장하지 않고 이 화면에 남아 그 줄을 오류로 바꿔 보여요. 한 건도 저장하지 않아요(반만 들어가지 않게).",
    "모두 빼면: ‘점검할 상품이 없어요.’ + 적는 곳으로.",
  ],
  why: "점검을 입력 판과 같은 자리·같은 크기에 두어, 적기와 점검을 오가도 화면이 줄었다 늘었다 하지 않게 했어요. 여러 건을 한 번에 넣을수록 겹친 바코드나 같은 상품을 또 만드는 실수가 섞이기 쉬워요. 그래서 쌓는 동안은 빈 칸만 보고 흐름을 끊지 않고, 저장 직전에 한 화면에서 모두 살펴보게 했어요. 막아야 하는 것(오류)과 알기만 하면 되는 것(살펴볼 것)을 색으로 나눠, 고칠 줄만 골라 고치면 돼요.",
  flow: "엑셀 미리 보기(PRD-08)와 같은 규칙이에요: 세는 줄, 줄마다 결과, 오류가 있으면 막기. 다른 점은 판 크기 안에서 보이고, 줄을 그 자리에서 펼쳐 고치거나 뺄 수 있다는 것(12월 20일 지적: 점검이 넓게 펼쳐지면 피로함).",
};

const ORDER = ["PRD-01", "PRD-02", "PRD-03", "PRD-04", "PRD-05", "PRD-06", "PRD-07", "PRD-08", "PRD-09", "PRD-10", "PRD-11", "PRD-12", "PRD-13"];
function page(id) {
  const s = SCR[id];
  const n = ORDER.indexOf(id);
  const nav = `<div class="snav">${n > 0 ? `<a href="${ORDER[n - 1]}.html">← ${ORDER[n - 1]} ${SCR[ORDER[n - 1]].name}</a>` : `<a href="cus.html">← 고객 목차</a>`}<a href="prd.html">상품 목차</a>${n < ORDER.length - 1 ? `<a href="${ORDER[n + 1]}.html">${ORDER[n + 1]} ${SCR[ORDER[n + 1]].name} →</a>` : `<a href="rec.html">기록 목차 →</a>`}</div>`;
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
  return `<div class="spec4"><div class="snav"><a href="cus.html">← 고객 목차</a><span></span><a href="rec.html">기록 목차 →</a></div><div class="k4 smeta"><div><span class="sid">상품</span><h1>상품 화면 · 4판</h1></div><dl><div><dt>크기</dt><dd>FHD 1920×1080 모니터에서 크롬을 최대화했을 때 앱이 쓰는 1920×950</dd></div><div><dt>흐름</dt><dd>고객 탭과 같은 손버릇: 찾기 칸 → ↑↓ → Enter로 오른쪽 판. 예전 앱(운영 중)과 지금 앱 문서로 빠진 흐름이 없는지 맞춤</dd></div><div><dt>담당자</dt><dd>상품 추가·고치기·엑셀·분류 정책은 책임자와 같고, 지우기만 삭제 요청</dd></div></dl></div>
<div class="k4 sidx">${ORDER.map((id) => `<a href="${id}.html"><span class="sid">${id}</span><b>${SCR[id].name}</b><small>${SCR[id].enter}</small></a>`).join("")}</div></div>`;
}

const CSS = `
.k4 .ptool{display:flex;gap:12px;align-items:center}.k4 .ptool>.f{flex:1}.k4 .ptool>span>.f{width:200px}.k4 .ptool .cact{margin-left:8px}
.k4 .b.y{background:var(--warnbg);color:var(--warn)}
.k4 .b.at{background:var(--carrot);color:var(--ink)}.k4 .b.at .ic{color:var(--ink)}.k4 .b.at.on{background:var(--carrotink);color:var(--on)}.k4 .b.at.on .ic{color:var(--on)}
.k4 .tg.at{background:var(--carrot);color:var(--ink)}
.k4 .bcd{font-variant-numeric:tabular-nums;letter-spacing:.01em}
.k4 .irules{display:flex;flex-direction:column;gap:10px}.k4 .irules>div{padding:13px 16px;border-radius:12px;background:var(--fill)}.k4 .irules b{display:block;font-weight:700}.k4 .irules small{display:block;color:var(--mut);font-size:13px;margin-top:2px}
.k4 .plim{display:inline-flex;align-items:center;gap:8px}.k4 .plim .in{width:84px;height:38px}
.k4 .dim{opacity:.45}
.k4 .t tr.chg4 td{background:var(--mint2)}
.k4 .t tr.out4 td:not(:last-child){opacity:.4}
.k4 .psave{display:flex;justify-content:space-between;align-items:center;padding:12px 16px 12px 20px;border-radius:14px;background:var(--surface);box-shadow:0 -1px 0 var(--line),0 4px 16px var(--shadow)}
.k4 .psave b{color:var(--forest)}
.k4 .bpgrid{display:grid;grid-template-columns:460px minmax(0,1fr);gap:20px;flex:1;min-height:0}
.k4 .bcol{display:flex;flex-direction:column;gap:12px;min-height:0}
.k4 .blist{display:flex;flex-direction:column;gap:4px;overflow:hidden;padding:5px;margin:-5px}
.k4 .brow{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:10px}.k4 .brow.on{background:var(--bg)}.k4 .brow.kf{box-shadow:0 0 0 2px var(--surface),0 0 0 4.5px var(--pine)}
.k4 .brow b{display:block;font-weight:700;font-size:14px}.k4 .brow small{display:block;color:var(--mut);font-size:12.5px}
.k4 .bprev{display:flex;flex-direction:column;gap:14px;min-height:0}
.k4 .a4wrap{flex:1;min-height:0;border-radius:16px;background:var(--fillh);display:flex;align-items:center;justify-content:center}
.k4 .a4{width:510px;height:676px;background:var(--surface);box-shadow:0 2px 10px var(--shadow2);padding:20px 16px;box-sizing:border-box;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(8,1fr);gap:4px}
.k4 .lab{border:1px dashed var(--btnp);border-radius:3px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;overflow:hidden}.k4 .lab b{font-size:10.5px;font-weight:700;color:var(--ink);white-space:nowrap}.k4 .lab small{font-size:9.5px;letter-spacing:.06em;font-variant-numeric:tabular-nums;color:var(--ink)}.k4 .lab .ean{fill:var(--print-ink)}.k4 .lab.nil{border-color:var(--line2)}
.k4 .tray{display:flex;align-items:flex-start;gap:12px;width:100%;box-sizing:border-box;padding:10px 14px;border-radius:12px;background:var(--bg)}.k4 .tray>b{flex:none;font-size:13.5px;color:var(--forest);padding-top:3px}
.k4 .trs{display:flex;flex-wrap:wrap;gap:6px}.k4 .tri{display:inline-flex;align-items:center;gap:6px;padding:3px 10px 3px 4px;border-radius:8px;background:var(--surface);font-size:13px;font-weight:600}.k4 .tri em{font-style:normal;width:18px;height:18px;border-radius:9px;background:var(--mint);color:var(--pine);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center}
.k4 .tri.on{box-shadow:0 0 0 2px var(--pine)}.k4 .tri .tx{display:none;font-style:normal;width:18px;height:18px;border-radius:9px;margin-right:-4px;align-items:center;justify-content:center;color:var(--mut)}.k4 .tri.hv{padding-right:6px;box-shadow:0 0 0 2px var(--surface),0 0 0 4.5px var(--pine)}.k4 .tri.hv .tx{display:inline-flex;background:var(--line2)}.k4 .tri.hv .tx .ic{display:block}
.k4 .chg.k{background:var(--line2);color:var(--mut)}
.k4 .ok4{color:var(--pine);font-weight:600;display:inline-flex;align-items:center;gap:6px}.k4 .wn4{color:var(--warn);font-weight:600;display:inline-flex;align-items:center;gap:6px}.k4 .er4 .ic,.k4 .wn4 .ic{flex:none}
.k4 .er4{display:inline-flex;align-items:center;gap:6px}
.k4 .t tr.erw td{background:var(--redbg2)}.k4 .t tr.erw.sel td{background:var(--redbg)}.k4 .t tr.erw.sel td:first-child{box-shadow:inset 3px 0 0 var(--red)}
.k4 .csum{display:flex;align-items:center;gap:6px;margin:6px 20px 0 24px}.k4 .cp{font-size:12.5px;font-weight:700;padding:4px 9px;border-radius:7px;background:var(--line2);color:var(--mut)}.k4 .cp.g{background:var(--mint);color:var(--pine)}.k4 .cp.y{background:var(--warnbg);color:var(--warn)}.k4 .cp.r{background:var(--redbg);color:var(--red)}.k4 .csum .hint{font-size:12.5px}
.k4 .clist{flex:1;min-height:0;overflow:hidden;padding:12px 20px 12px 24px;display:flex;flex-direction:column;gap:6px}
.k4 .crow{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 12px;border-radius:12px;background:var(--bg)}.k4 .crow.e{background:var(--redbg2)}.k4 .crow.w{background:var(--redbg2)}
.k4 .crow.kf{box-shadow:0 0 0 2px var(--surface),0 0 0 4.5px var(--pine)}
.k4 .cno{flex:none;width:22px;height:22px;border-radius:11px;background:var(--surface);color:var(--mut);font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}
.k4 .cbd{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.k4 .cl1{display:flex;align-items:baseline;gap:10px;min-width:0}.k4 .cl1 b{font-weight:700;white-space:nowrap}.k4 .cl1 small{color:var(--mut);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.k4 .cbd .er4,.k4 .cbd .wn4{font-size:13px;align-items:flex-start}.k4 .cbd .er4 .ic,.k4 .cbd .wn4 .ic{margin-top:2px}
.k4 .cok{flex:none;color:var(--pine);display:flex}.k4 .ca2{flex:none;display:flex;gap:2px}
.k4 .crow.open{flex-direction:column;align-items:stretch;gap:12px;padding:14px 16px 14px;background:var(--surface);box-shadow:0 0 0 1.5px var(--pine),0 4px 14px var(--shadow)}
.k4 .ceh{display:flex;align-items:center;gap:10px}.k4 .ceh b{color:var(--forest);font-weight:800}
.k4 .cef{display:flex;flex-direction:column;gap:12px}.k4 .cer{display:flex;justify-content:flex-end;gap:8px}
.k4 .cmsg{font-size:13.5px;color:var(--mut);max-width:240px;line-height:1.4}
.k4 .pft .pfb{flex:none;flex-wrap:nowrap}.k4 .pft.wrap{flex-wrap:wrap;row-gap:12px}.k4 .pft.wrap .cmsg{flex-basis:100%;max-width:none}.k4 .pft.wrap .pfb{margin-left:auto}.k4 .cmsg.er{color:var(--red);font-weight:600}.k4 .cmsg.wn{color:var(--warn);font-weight:600}
.k4 .pfoot{display:flex;justify-content:space-between;align-items:center;gap:16px}
`;
return { SCR, ORDER, page, index, CSS, chkPanel };
})();
