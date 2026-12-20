/* 4판 화면: 고객 탭. FHD(1920 폭) 기준. 생김새는 4판 공통 조각, 흐름은 예전·지금 앱 문서로 맞춤. 이름·전화는 모두 지어낸 값 */
const C4 = (() => {
const { i, kb, btn, ib, tag, fld, seg, table, tr, pager, empty, note, toast, dialog } = K4;
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const giftbox = K4.giftbox;
const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = (o = {}) => `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.filter(([, t]) => !(o.staff && t === "관리")).map(([ic, t]) => `<span class="rl${t === "고객" ? " on" : ""}">${i(ic, 22)}${t}${t === "관리" ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av">${o.staff ? "이" : "박"}</span></nav>`;
const acts = (o = {}) => `${o.mkActs ? mk(o.mkActs, "left:-30px;top:-4px") : ""}${btn("엑셀 올리기", "s", { icon: "dl" }).replace('class="ic ', 'class="ic up4 ')}${btn("내보내기", "s", { icon: "dl" })}${btn("고객 추가", "p", { icon: "plus" })}`;
const shell = (body, o = {}) => `<div class="k4 scr"><div class="shellx" style="height:${o.h || 950}px;position:relative">${rail(o)}<div class="pmain"><div class="phd cphd" style="position:relative"><h2>고객</h2>${o.toast ? `<div class="ttop">${o.toast}</div>` : ""}<div class="cact">${o.acts == null ? acts(o) : o.acts}</div></div>${body}</div>${o.overlay ? `<div class="ovl">${o.overlay}</div>` : ""}</div></div>`;
const altHead = (cap) => `<div class="k4 sx"><h3>같은 자리의 다른 모습</h3><p class="cap">${cap}</p></div>`;
const alt = (cap, html) => altHead(cap) + html;

/* 지어낸 예시 고객 */
const PEOPLE = [
  ["박구름", "여", "1948. 3. 12.", "지원", "가나동", "010-0000-2817", "기초생활보장수급자", "계단 오르기 힘드심", "2026. 12. 18."],
  ["한여름", "남", "1961. 11. 30.", "지원", "가나동", "010-0000-4471", "저소득층", "오전에만 방문", "2026. 12. 18."],
  ["정새봄", "남", "1958. 2. 14.", "지원", "사아동", "010-0000-8043", "기초생활보장수급자", "", "2026. 12. 10."],
  ["최다온", "여", "1952. 7. 2.", "지원", "다라동", "010-0000-5530", "차상위계층", "", "2026. 12. 3."],
  ["윤솔", "여", "1957. 5. 9.", "지원", "마바동", "010-0000-1902", "기초생활보장수급자", "", "2026. 12. 3."],
  ["문이슬", "여", "1949. 10. 21.", "지원", "가나동", "010-0000-2290", "차상위계층", "보호자 연락 먼저", "2026. 11. 28."],
  ["강바다", "남", "1944. 1. 25.", "중단", "사아동", "010-0000-7716", "차상위계층", "이사 예정", "2026. 8. 14."],
  ["배하람", "남", "1953. 6. 11.", "지원", "다라동", "010-0000-3964", "저소득층", "", "2026. 11. 21."],
  ["노은별", "여", "1946. 8. 30.", "지원", "사아동", "010-0000-5128", "기초생활보장수급자", "거동 불편, 대리 수령", "2026. 11. 14."],
  ["서하늘", "남", "1939. 4. 3.", "사망", "가나동", "010-0000-3355", "기초생활보장수급자", "", "2026. 6. 2."],
  ["황보미", "여", "1962. 3. 4.", "지원", "마바동", "010-0000-7781", "차상위계층", "", "2026. 10. 30."],
  ["안가온", "남", "1955. 12. 19.", "지원", "가나동", "010-0000-6402", "저소득층", "", "2026. 10. 24."],
  ["임가람", "여", "1965. 12. 8.", "제외", "마바동", "010-0000-6620", "저소득층", "다른 기관 이용", "2026. 3. 11."],
  ["유단비", "여", "1950. 4. 27.", "지원", "사아동", "010-0000-9135", "기초생활보장수급자", "", "2026. 10. 17."],
  ["홍라온", "남", "1947. 9. 2.", "지원", "다라동", "010-0000-2648", "차상위계층", "귀가 어두우심", "2026. 10. 9."],
  ["조은솔", "여", "1959. 1. 15.", "지원", "마바동", "010-0000-4093", "저소득층", "", "2026. 9. 26."],
  ["오나래", "여", "1970. 9. 17.", "지원", "다라동", "", "긴급지원대상자", "", ""],
];
const SUP = PEOPLE.filter((p) => p[3] === "지원");
const st = (s) => (s === "지원" ? tag("지원", "g") : s === "사망" ? tag("<s>사망</s>") : tag(s));
const dob = (p) => `${p[2]} <span class="muted">· ${p[1]}</span>`;
const phone = (v) => v || '<span class="muted">없음</span>';
const visit = (v) => v || '<span class="muted">기록 없음</span>';
const memo = (v) => (v ? `<span class="cmemo">${v}</span>` : "");
const PH = "고객 검색하기";
const fill = (html) => `<div class="tfill">${html.replace('<div class="tw"><table', '<div class="tw"><div class="tsc"><table').replace("</table>", "</table></div>")}</div>`;
const listFoot = (o = {}) => `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Enter")} 열기 · ${kb("/")} 찾기</span><span class="rw c" style="gap:14px"><span class="muted">${o.count || "모두 312명 중 1–50 · 한 쪽에 50명"}</span>${pager(1, o.pages || 7)}</span>`;
const search = (o = {}) => `<div class="csr" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}${fld("", o.val || "", { lead: "search", fo: o.fo !== false, ph: PH, trail: o.val ? ib("x", "지우기") : "" })}${o.staff ? "" : `<span style="position:relative">${o.mkSeg ? mk(o.mkSeg, "left:-12px;top:-12px") : ""}${seg(["전체", "지원", "중단", "제외", "사망"], o.segCur == null ? 1 : o.segCur)}</span>`}</div>`;

const fullTable = (rows, o = {}) => fill(table(["이름", "생년월일", ...(o.staff ? [] : ["상태"]), "행정구역", "전화번호", ...(o.staff ? [] : ["이용자구분"]), "비고", ["최근 방문", { sort: "down" }]],
  rows.map((p, n) => tr([`<b class="cnm">${p[0]}</b>`, dob(p), ...(o.staff ? [] : [st(p[3])]), p[4], phone(p[5]), ...(o.staff ? [] : [p[6]]), memo(p[7]), visit(p[8])], n === (o.sel ?? 0) ? "hov" : "")),
  listFoot(o)));
const narrowTable = (rows, o = {}) => fill(table(["이름", "생년월일", ...(o.staff ? [] : ["상태"]), "행정구역", ["최근 방문", { sort: "down" }]],
  rows.map((p, n) => tr([`<b class="cnm">${p[0]}</b>`, dob(p), ...(o.staff ? [] : [st(p[3])]), p[4], visit(p[8])], n === (o.sel ?? 0) ? "sel" : "")),
  `<span class="muted">${o.count || "1–50 / 312명"}</span>${pager(1, o.pages || 7)}`));
/* 목록 자리에 상태 하나를 채우는 판 */
const stateCard = (inner) => `<div class="tfill"><div class="tw scard">${inner}</div></div>`;

const ta = (label, val, o = {}) => `<div class="f" style="flex:1 1 0"><label>${label}</label><div class="in ta${val ? "" : " ph"}${o.fo ? " fo" : ""}${o.err ? " bad" : ""}"><span class="v">${val || o.ph || ""}</span>${o.fo ? '<span class="caret"></span>' : ""}</div>${o.err ? `<small class="er">${i("alert", 14)}${o.err}</small>` : ""}</div>`;
const segf = (label, xs, cur, o = {}) => `<div class="f" style="flex:${o.w || 1} 1 0"><label>${label}</label>${seg(xs, cur)}</div>`;
const K = ' <span class="chg k">앞과 같게</span>';
const tray = (xs, on = -1, hv = -1) => `<div class="tray"><b>적어 둔 ${xs.length}명</b><span class="trs">${xs.map((x, k) => `<span class="tri${k === on ? " on" : ""}${k === hv ? " hv" : ""}"><em>${k + 1}</em>${x}<i class="tx" aria-label="${x} 빼기">${i("x", 12)}</i></span>`).join("")}</span></div>`;
const chg = (t, v) => ` <span class="chg ${v}">${t}</span>`;
const addBtn = `<div class="f addf"><label>&nbsp;</label>${btn("전화번호 추가", "s", { icon: "plus" })}</div>`;

/* 오른쪽 판: 고객 정보·고객 추가. 칸은 담당자·책임자가 같고, staff면 단추·안내만 달라요 */
function panel(o = {}) {
  const p = o.p || PEOPLE[0];
  const add = o.add;
  const staff = o.staff;
  const e = (v) => (add && !o.filled ? "" : v);
  const tel1 = fld("전화번호" + (o.tel1Chg ? chg("승인 요청", "y") : ""), o.tel ?? e(p[5]), { ph: "010-0000-0000", err: o.errTel });
  const telRow = o.tel2 != null
    ? `<div class="frow">${tel1}${fld("보조 전화번호" + (o.telChg ? chg("승인 요청", "y") : ""), o.tel2, { ph: "010-0000-0000", fo: o.foTel2, trail: ib("x", "이 번호 빼기") })}</div>`
    : `<div class="frow">${tel1}${addBtn}</div>`;
  const rows = [
    `<div class="frow">${fld("이름", o.name ?? e(p[0]), { fo: o.foName })}${fld("생년월일", o.dob ?? e("1948-03-12"), { ph: "예: 1948-03-12", err: o.errDob, fo: o.foDob })}</div>`,
    `<div class="frow">${segf("성별", ["모름", "남", "여"], add && !o.filled ? 0 : p[1] === "남" ? 1 : 2)}${segf("상태", ["지원", "중단", "제외", "사망"], ["지원", "중단", "제외", "사망"].indexOf(p[3]), { w: 1.3 })}</div>`,
    `<div class="frow">${fld("행정구역" + (o.kept ? K : ""), o.area ?? e(p[4]), { ph: "예: 가나동", w: 0.75 })}${fld("주소", o.addr ?? e("가나로 12-3, 201호"), { ph: "도로명 주소", w: 1.6 })}</div>`,
    telRow,
    `<div class="frow">${fld("이용자구분" + (o.kept ? K : ""), o.ug ?? e(p[6]), { ph: "고르거나 적어요", trail: i("down", 18, "lead") })}${fld("이용자분류" + (o.kept ? K : ""), o.uc ?? e("독거어르신"), { ph: "고르거나 적어요", trail: i("down", 18, "lead") })}</div>`,
    `<div class="frow">${ta("비고" + (o.memoChg ? chg("바로 저장", "g") : ""), o.memo ?? e(p[7]), { ph: "예: 오전에만 방문 가능", fo: o.foMemo, err: o.errMemo })}</div>`,
  ];
  const mainLabel = o.saveLabel || (o.stack ? `${o.stack.length}명 점검하기` : add ? (staff ? "승인 요청" : "추가") : staff ? "승인 요청" : "저장");
  const more = add && !o.noMore ? btn("하나 더", "s", { kb: ["Alt", "Enter"], fo: o.foMore }) : "";
  const foot = o.bar || `<div class="pft">${add ? "<span></span>" : btn(staff ? "삭제 요청" : "고객 지우기", "d", { sm: 1 })}<span class="rw c" style="gap:8px">${btn(o.cancel || "취소", "s", { kb: ["Esc"] })}${more}${btn(mainLabel, "p", { kb: ["Ctrl", "Enter"], off: o.saveOff })}</span></div>`;
  if (o.stack && !o.top) o.top = tray(o.stack, o.trayOn, o.trayHov ?? -1);
  const sub = o.sub || (o.stack ? (staff ? "다 적었으면 점검하기로 살펴봐요. 추가는 책임자가 승인하면 반영돼요." : "다 적었으면 점검하기로 한 번에 살펴보고 추가해요.") : add ? (staff ? "추가는 책임자가 승인하면 반영돼요. 이름과 생년월일만 꼭 적어요." : "이름과 생년월일만 꼭 적어요.") : staff ? `최근 방문 ${p[8]} · 비고는 바로 저장되고, 다른 칸은 책임자가 승인하면 반영돼요.` : `최근 방문 ${p[8] || "기록 없음"}`);
  return `<aside class="cpan">${o.mkPan ? mk(o.mkPan, "left:-12px;top:-10px") : ""}<div class="cph"><div><h3>${o.title || (add ? "고객 추가" : "고객 정보")}</h3><p>${sub}</p></div>${ib("x", "닫기")}</div>${o.top ? `<div class="ptop">${o.top}</div>` : ""}<div class="cpb" style="position:relative">${o.mkForm ? mk(o.mkForm, "left:-12px;top:-10px") : ""}${rows.join("")}</div>${o.info ? `<div class="pinfo" style="position:relative">${o.mkInfo ? mk(o.mkInfo, "left:-12px;top:-10px") : ""}${o.info}</div>` : ""}<div style="position:relative">${o.mkFoot ? mk(o.mkFoot, "left:-12px;top:-10px") : ""}${foot}</div></aside>`;
}
const split = (left, right) => `<div class="csplit">${left}${right}</div>`;
const leftList = (o = {}) => `<div class="ccol2">${search({ fo: false, staff: o.staff })}<div class="tfw" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}${narrowTable(o.staff ? SUP : SUP, o)}</div></div>`;
const discardBar = `<div class="cbar"><b>${i("alert", 20)}고친 내용을 버릴까요?</b><ul><li>비고를 고쳤어요. 저장하지 않으면 사라져요.</li></ul><div class="cbr">${btn("버리고 닫기", "d")}${btn("계속 고치기", "p", { kb: ["Esc"], fo: 1 })}</div></div>`;
const dupBar = (staff) => `<div class="cbar"><b>${i("alert", 20)}이름과 생년월일이 같은 고객이 이미 있어요</b><ul><li>박구름 · 1948. 3. 12. · 가나동 · 최근 방문 2026. 12. 18.</li><li>같은 분이면 있는 고객을 열어 고쳐 주세요.</li></ul><div class="cbr">${btn(staff ? "다른 분이라 그대로 요청" : "다른 분이라 그대로 저장", "s")}${btn("있는 고객 열기", "p", { fo: 1, kb: ["Enter"] })}</div></div>`;

const SCR = {};
SCR["CUS-01"] = {
  name: "고객 목록", path: "/customers", who: "책임자", enter: "옆 줄 ‘고객’을 누를 때",
  html: () => shell(`<div style="position:relative">${search({ mk: 1, mkSeg: 2 })}</div><div class="tfw" style="position:relative">${mk(3, "left:-12px;top:-10px")}${fullTable(SUP)}${mk(4, "left:-12px;bottom:34px")}</div>`, { mkActs: 5 }),
  extra: () => alt("찾는 고객이 없을 때", shell(`${search({ val: "박가" })}${stateCard(empty("‘박가’로 찾은 고객이 없어요", "다른 낱말로 찾아보세요. <br>지원이 아닌 고객은 위에서 ‘전체’를 골라 찾아요."))}`))
    + alt("처음, 고객이 한 명도 없을 때", shell(`${search({})}${stateCard(empty("아직 고객이 없어요", "엑셀로 명단을 올리거나 한 명씩 추가해요.", `<span class="rw c" style="gap:8px;justify-content:center">${btn("엑셀 올리기", "s", { sm: 1 })}${btn("고객 추가", "p", { sm: 1, icon: "plus" })}</span>`))}`))
    + alt("목록을 불러오지 못했을 때", shell(`${search({ fo: false })}${stateCard(K4.errBox("고객 목록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`)),
  items: [
    ["찾기 칸", "들어오면 커서가 여기 있어요. 안내 글은 짧게 두고, 실제로는 이름·전화번호 뒷자리·생년월일·행정구역·비고(책임자는 이용자구분·분류까지)에서 찾아요. 치다가 잠깐 멈추면 찾고, 띄어 쓴 낱말이 모두 맞는 고객(5개 낱말까지), 숫자는 2자리부터. 어디서든 / 를 누르면 이 칸으로 와요."],
    ["상태 고르기", "전체 · 지원 · 중단 · 제외 · 사망. 처음엔 ‘지원’(예전 앱처럼 평소엔 지원 고객만). 책임자만 보여요."],
    ["고객 표", "이름, 생년월일·성별, 상태, 행정구역, 전화번호, 이용자구분, 비고, 최근 방문. 화면 아래까지 채우고 안에서 넘겨요. ↑↓로 줄을 옮기고 Enter(또는 이름을 누름)로 오른쪽에 고객 정보 판을 열어요(CUS-03). 정렬은 이름·생년월일·행정구역·최근 방문(처음엔 최근 방문 최근순)."],
    ["쪽 넘김", "한 쪽에 50명, 쪽 번호와 전체 쪽 수. 찾는 조건이 바뀌면 1쪽으로."],
    ["제목 줄 단추", "엑셀 올리기(CUS-07) · 내보내기 · 고객 추가(CUS-05). 내보내기는 지금 찾은 조건 그대로 ‘고객_2026-12-20.xlsx’로 받고, 책임자는 상태·구분·분류 칸까지 들어가요."],
  ],
  states: [
    "찾는 중: 이전 결과를 두고 표 위에 옅은 줄 하나가 지나가요(깜빡이지 않게).",
    "찾는 고객 없음 / 처음 / 불러오지 못함: 아래 ‘같은 자리의 다른 모습’ 세 장.",
    "내보내기 한도: ‘한 번에 5,000명까지 내보낼 수 있어요. 찾는 조건으로 좁혀 주세요.’ 받는 중엔 단추에 도는 표시.",
    "최근 방문은 방문 기록과 제공 기록 가운데 늦은 날이에요.",
  ],
  why: "고객 화면은 ‘찾아서 연다’가 거의 전부라, 찾기 칸을 맨 위 넓게 두고 커서를 미리 넣었어요. 줄마다 연필·휴지통 아이콘을 두지 않고, 줄을 고른 뒤 Enter로 옆 판을 열어 키보드만으로 오가요. 상태는 색 한 가지(지원=초록)만 쓰고 나머지는 회색이라, 지원 아닌 고객이 섞여도 눈이 지원 고객에 먼저 가요.",
  flow: "예전 앱: 통합 검색(지원만)·상세 검색(목록 고르기), 표시 수 10/25/50/100, 11칸 정렬, 줄 수정·삭제 아이콘, 더블클릭 수정, 엑셀 저장, 이용자 등록. 지금 앱: 하나의 찾기 칸(낱말 여러 개), 책임자 상태 거르기, 50명 고정, 이름 눌러 열기, 내보내기·엑셀 올리기·고객 추가. 4판은 상세 검색을 찾기 칸 하나와 상태 고르기로 합쳤어요(지금 앱과 같음).",
};
SCR["CUS-02"] = {
  name: "담당자가 보는 고객 목록", path: "/customers", who: "담당자", enter: "담당자가 옆 줄 ‘고객’을 누를 때",
  html: () => shell(`<div style="position:relative">${mk(1, "left:-12px;top:-10px")}${note("지원 중인 고객만 보여요. 비고는 바로 고쳐지고, 추가·다른 칸 고치기·지우기는 책임자가 승인하면 반영돼요.", "", "info")}</div>${search({ staff: 1 })}<div class="tfw" style="position:relative">${mk(2, "left:-12px;top:-10px")}${fullTable(SUP, { staff: 1, count: "모두 268명 중 1–50 · 한 쪽에 50명", pages: 6 })}</div>`, { staff: 1, toast: `<div style="position:relative">${toast("승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.")}${mk(3, "left:-12px;top:-10px")}</div>` }),
  items: [
    ["안내 줄", "담당자에게만 보여요. 바로 되는 것(비고)과 승인을 거치는 것을 한 줄로."],
    ["고객 표", "지원 고객만, 상태·이용자구분 칸 없이. 지원이 아닌 고객은 ‘없는 고객’처럼 다뤄 상태가 드러나지 않아요. 옆 줄에도 ‘관리’가 없어요."],
    ["요청 알림", "추가·고치기·지우기·엑셀 올리기를 마치면 ‘승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’"],
  ],
  states: [
    "찾는 고객이 없을 때: ‘찾는 고객이 없어요. 다른 낱말로 찾아보세요.’ (지원 아닌 고객이 있다는 말은 하지 않아요)",
    "내보내기는 지원 고객만, 상태·구분·분류 칸 없이 받아요.",
  ],
  why: "담당자는 같은 화면을 쓰되 보이지 않아야 할 칸만 빠져요. 단추 이름은 그대로 두고 저장 단추 이름만 하는 일에 맞게 바뀌어(승인 요청, 저장하고 승인 요청), 두 역할이 화면을 따로 익히지 않아도 돼요.",
  flow: "예전 앱: 직원은 ‘지원’만 검색, 등록·수정·삭제·일괄 등록은 승인 요청 확인창. 지금 앱: 지원 고객만 보임, 상태·구분·분류 칸 숨김, 저장하면 승인 요청, 지원 아닌 고객은 404처럼. 4판은 확인창 대신 저장 단추 이름으로 알려요. 비고 바로 저장은 새로 정하신 규칙이에요(구현 이슈로 남김).",
};
SCR["CUS-03"] = {
  name: "고객 정보 보기·고치기", path: "/customers/:id", who: "책임자", enter: "CUS-01에서 줄을 고르고 Enter, 또는 이름을 누를 때",
  html: () => shell(split(leftList({ mk: 1 }), panel({ mkPan: 2, mkForm: 3, mkFoot: 4, memo: "계단 오르기 힘드심. 엘리베이터 있는 쪽 출입구로 안내", foMemo: 1 }))),
  extra: () => alt("고친 채로 닫거나 다른 고객을 열 때: 판 아래가 노란 띠로 바뀌어요. 주 단추는 ‘계속 고치기’(처음 커서), ‘버리고 닫기’는 옅은 빨강", shell(split(leftList({}), panel({ memo: "계단 오르기 힘드심. 엘리베이터 있는 쪽 출입구로 안내", bar: `<div class="pbar">${discardBar}</div>` }))))
    + alt("저장하려는데 그사이 다른 PC에서 이 고객을 고쳤을 때", shell(split(leftList({}), panel({ memo: "계단 오르기 힘드심. 엘리베이터 있는 쪽 출입구로 안내", top: `${note("다른 자리에서 이 고객을 먼저 고쳤어요. 새 정보를 불러온 뒤 다시 고쳐 주세요. <br>지금 적은 내용은 사라져요.", "r", "alert")}<span>${btn("새 정보 불러오기", "s", { sm: 1, icon: "refresh", fo: 1 })}</span>`, saveOff: 1 }))))
    + alt("칸 오류: 저장을 누르면 첫 틀린 칸으로 커서가 가요", shell(split(leftList({}), panel({ dob: "1948-13-02", errDob: "1948-03-12처럼 네 자리 연도로 적어 주세요.", memo: "800101-1234567", errMemo: "주민등록번호는 적지 않아요." })))),
  items: [
    ["좁아진 표", "판이 열리면 표는 이름·생년월일·상태·행정구역·최근 방문만 남기고 좁아져요. 판과 아래 끝을 맞춰 화면 아래까지 채워요. 지금 연 고객 줄은 연초록. ↑↓로 다른 고객을 고르면 판도 그 고객으로 바뀌어요(고친 게 있으면 먼저 물어요)."],
    ["고객 정보 판", "열 때마다 메인 PC에서 새로 받아 채워요. 머리에 최근 방문. Esc나 ×로 닫고, 닫으면 커서는 표의 그 줄로 돌아가요."],
    ["칸", "이름·생년월일은 꼭(이름 40자, 생년월일은 1900년~오늘, 8자리 숫자나 . - / 로 나눈 것). 성별 모름·남·여, 상태 지원·중단·제외·사망, 행정구역 40자, 주소 200자. 전화번호는 판 끝까지 늘어난 한 칸과 오른쪽 끝의 ‘전화번호 추가’ 단추, 누르면 보조 전화번호 칸이 생기고(× 로 빼기) 두 개가 되면 단추가 사라져요(0으로 시작하는 9~11자리). 이용자구분·분류는 목록에서 고르거나 직접 적어요. 비고 500자."],
    ["판 아래 단추", "고객 지우기(옅은 빨강, CUS-06) · 취소(Esc) · 저장(Ctrl+Enter). 바뀐 게 없으면 저장해도 ‘바뀐 내용이 없어요.’"],
  ],
  states: [
    "불러오는 중: 칸 자리에 옅은 자리표시. 불러오지 못하면 판 가운데에 빨간 상자(공통 조각 ‘불러오지 못했을 때’) ‘고객 정보를 불러오지 못했어요’ + 다시 불러오기.",
    "저장: ‘고객 정보를 저장했어요.’ 판은 열린 채, 표 줄도 바로 바뀌어요.",
    "고친 채로 닫기 / 그사이 다른 자리에서 고침 / 칸 오류: 아래 ‘같은 자리의 다른 모습’ 세 장. 그 밖: ‘저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.’",
  ],
  why: "가운데 창으로 덮으면 목록이 가려져 ‘다음 고객’으로 넘어가기 어려워요. 오른쪽 판으로 열면 목록이 옆에 그대로 있어 ↑↓로 고객을 바꿔 가며 확인하고 고칠 수 있어요. 버릴지 묻는 것도 창 대신 판 아래 띠로 물어 창구와 같은 손버릇이고, 띠 안에서도 주 단추(숲색)를 하나만 둬요.",
  flow: "예전 앱: 수정 모달(등록과 같은 칸, 전화 ‘+ 추가’로 여러 줄이지만 저장은 두 개까지), 수정 완료, 바뀐 것 없음 알림, 취소는 확인 없이 닫힘. 지금 앱: 고객 정보 창(2열), 전화번호·보조 전화번호 두 칸, 열 때 새로 받기, 최근 방문, 주민번호 막기, 다른 자리 먼저 고침, 고친 내용 버릴까요, Enter 저장. 4판은 창을 오른쪽 판으로, 전화는 고르신 대로 한 칸 + 추가(두 개까지), 저장은 Ctrl+Enter(비고에서 줄을 바꿀 수 있게).",
};
SCR["CUS-04"] = {
  name: "담당자가 여는 고객 정보", path: "/customers/:id", who: "담당자", enter: "CUS-02에서 줄을 고르고 Enter, 또는 이름을 누를 때",
  html: () => shell(split(leftList({ staff: 1, count: "1–50 / 268명", pages: 6 }), panel({ staff: 1, mkPan: 1, mkForm: 2, mkInfo: 3, mkFoot: 4, tel2: "010-0000-2871", foTel2: 0, telChg: 1, memo: "계단 오르기 힘드심. 엘리베이터 있는 쪽 출입구로 안내", memoChg: 1,
    info: note("비고는 바로 저장돼요. 보조 전화번호는 책임자가 승인하면 반영돼요.", "", "info"), saveLabel: "저장하고 승인 요청" })), { staff: 1 }),
  extra: () => alt("비고만 고쳤을 때: 단추가 ‘저장’이고 승인 없이 바로 저장돼요", shell(split(leftList({ staff: 1, count: "1–50 / 268명", pages: 6 }), panel({ staff: 1, memo: "계단 오르기 힘드심. 엘리베이터 있는 쪽 출입구로 안내", memoChg: 1, foMemo: 1, saveLabel: "저장" })), { staff: 1 }))
    + alt("비고와 다른 칸을 함께 고쳐 저장한 뒤: 비고는 바로 바뀌고, 나머지는 요청으로 가요", shell(split(leftList({ staff: 1, count: "1–50 / 268명", pages: 6 }), panel({ staff: 1, memo: "계단 오르기 힘드심. 엘리베이터 있는 쪽 출입구로 안내", saveLabel: "저장", saveOff: 1 })), { staff: 1, toast: toast("비고를 저장했어요. 보조 전화번호는 승인 요청을 보냈어요.") })),
  items: [
    ["담당자 판", "칸은 책임자 판과 같아요(상태·이용자구분·분류까지 모두). 머리 아래 한 줄로 ‘비고는 바로 저장되고, 다른 칸은 책임자가 승인하면 반영돼요.’"],
    ["고친 칸 표시", "고친 칸 이름 옆에 무엇이 될지 붙어요. 비고는 ‘바로 저장’(초록), 그 밖의 칸은 ‘승인 요청’(노랑). 여기선 보조 전화번호를 새로 넣고 비고를 고친 모습이에요."],
    ["나눠 처리 안내", "비고와 다른 칸을 함께 고치면 단추 위에 어떻게 나뉘는지 한 줄로 알려요."],
    ["판 아래 단추", "삭제 요청(옅은 빨강) · 취소(Esc) · 주 단추. 주 단추 이름은 고친 것에 따라 바뀌어요: 비고만 → ‘저장’, 다른 칸만 → ‘승인 요청’, 둘 다 → ‘저장하고 승인 요청’."],
  ],
  states: [
    "비고만 저장: ‘비고를 저장했어요.’ / 다른 칸만: ‘승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’ / 둘 다: ‘비고를 저장했어요. 보조 전화번호는 승인 요청을 보냈어요.’(바뀐 칸 이름을 넣어요)",
    "승인 요청한 칸은 승인 전까지 예전 값으로 보여요. 요청한 것은 내 정보의 ‘내 요청’에서 봐요.",
    "새 고객 추가는 비고까지 모두 승인 요청이에요(CUS-05 다른 모습).",
  ],
  why: "비고는 창구에서 바로 쓰는 메모라 승인을 기다리면 쓸모가 줄어요. 정하신 대로 비고만 바로 저장하고, 함께 고친 칸은 나눠서 요청해요. 무엇이 바로 되고 무엇이 기다리는지를 칸 옆 꼬리표와 단추 이름으로 미리 보여서, 저장한 뒤 놀라지 않게 했어요.",
  flow: "예전 앱: 직원 수정은 모두 ‘수정 승인 요청’ 확인창. 지금 앱: 담당자 저장은 모두 승인 요청, 상태·구분·분류 칸 숨김. 4판: 칸은 책임자와 같게 모두 보이고(상태·구분·분류도 고치면 승인 요청), 비고 바로 저장 + 나눠 처리(12월 20일 정하심, 앱 동작이 바뀌어 구현 이슈로 남김).",
};
SCR["CUS-05"] = {
  name: "고객 추가", path: "/customers/new", who: "책임자(담당자는 승인 요청)", enter: "제목 줄 ‘고객 추가’를 누를 때",
  html: () => shell(split(leftList({ sel: -1 }), panel({ add: 1, filled: 1, mkPan: 1, mkForm: 2, mkFoot: 3, bar: `<div class="pbar">${dupBar(false)}</div>` }))),
  extra: () => alt("담당자가 추가할 때: 칸은 책임자와 같고, 비고까지 모두 승인 요청이에요", shell(split(leftList({ staff: 1, sel: -1, count: "1–50 / 268명", pages: 6 }), panel({ add: 1, staff: 1 })), { staff: 1 })),
  items: [
    ["고객 추가 판", "고객 정보와 같은 판이 빈 칸으로 열려요. 커서는 이름 칸에. 표에서 고른 줄은 없어요."],
    ["칸", "CUS-03과 같아요(전화번호는 한 칸 + 추가). 담당자·책임자 구분 없이 모든 칸이 보이고, 담당자가 적은 상태·구분·분류도 승인 요청에 함께 담겨요."],
    ["같은 분 확인 띠", "저장을 눌렀을 때 이름·생년월일이 같은 고객이 있으면, 저장 단추 자리가 노란 띠로 바뀌어 그 고객을 보여 줘요. 주 단추(숲색)는 ‘있는 고객 열기’, 처음 커서도 여기(같은 분을 두 번 만드는 일이 더 흔해서). ‘다른 분이라 그대로 저장’은 보조 단추. 담당자는 ‘다른 분이라 그대로 요청’."],
  ],
  states: [
    "추가: ‘고객을 추가했어요.’ 판은 새 고객 정보로 바뀌고 표에도 들어가요. 담당자: ‘승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’",
    "칸 오류: ‘이름을 적어 주세요.’ ‘이름은 40자까지 적을 수 있어요.’ ‘생년월일을 적어 주세요.’ ‘1948-03-12처럼 네 자리 연도로 적어 주세요.’ ‘0으로 시작하는 전화번호를 적어 주세요.’ ‘주민등록번호는 적지 않아요.’",
    "적은 채로 닫기: CUS-03과 같은 노란 띠 ‘적은 내용을 버릴까요?’",
    "여러 명을 이어서 넣을 땐 ‘하나 더’(Alt+Enter): CUS-09·10.",
  ],
  why: "추가와 고치기를 같은 판으로 해서 칸 위치를 한 번만 익히면 돼요. 같은 분 확인은 막지 않고 묻는 일이라 창 대신 저장 자리 띠로 묻고, 권하는 쪽(있는 고객 열기)만 숲색으로 둬서 어느 쪽을 누를지 헷갈리지 않게 했어요.",
  flow: "예전 앱: 등록 모달(직접 입력·엑셀 업로드 탭), 저장 단추 잠김 버그, 생년월일 자동 점, 전화 여러 줄, 구분·분류 목록, 중복 데이터 감지(기존 정보 갱신/동명이인 신규), 작성 취소 확인. 지금 앱: 같은 이름·생년월일 안내 상자(있는 고객 열기/다른 분이라 그대로 저장), 주민번호 막기. 4판은 엑셀 올리기를 따로 떼고(CUS-07), 예전 앱의 ‘기존 정보 갱신’은 ‘있는 고객 열기’ 뒤 그 판에서 고치는 것으로 대신해요.",
};
SCR["CUS-06"] = {
  name: "고객 지우기 확인", path: "/customers/:id", who: "책임자(담당자는 삭제 요청)", enter: "CUS-03에서 ‘고객 지우기’를 누를 때",
  html: () => shell(split(leftList({}), panel({})), {
    overlay: `<div style="position:relative">${mk(1, "left:-12px;top:-10px")}${dialog("박구름 고객을 지울까요?", "<p>고객 정보만 지워지고 제공·방문 기록은 남아요. <br>지운 고객은 되돌릴 수 없어요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("고객 지우기", "dd"), { d: 1 })}</div>` }),
  extra: () => alt("담당자일 때", shell(split(leftList({ staff: 1, count: "1–50 / 268명", pages: 6 }), panel({ staff: 1 })), { staff: 1,
    overlay: dialog("박구름 고객 삭제를 요청할까요?", "<p>책임자가 승인하면 고객 정보가 지워져요. <br>제공·방문 기록은 남아요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("삭제 요청", "dd"), { d: 1 }) })),
  items: [
    ["지우기 창", "되돌릴 수 없는 일이라 가운데 창으로 물어요. 처음 커서는 ‘취소’, Esc로 닫혀요. 무엇이 지워지고 무엇이 남는지(제공·방문 기록) 한 문장으로."],
  ],
  states: [
    "지움: ‘고객을 지웠어요.’ 판이 닫히고 표에서 빠져요. 커서는 표의 다음 줄.",
    "담당자: ‘승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’ 승인 전엔 표에 그대로 있어요.",
    "실패: ‘지우지 못했어요. 잠시 뒤 다시 눌러 주세요.’ 창은 열린 채.",
  ],
  why: "공통 조각의 규칙대로 되돌릴 수 없는 일만 가운데 창으로 물어요. 판 아래 ‘고객 지우기’는 옅은 빨강(창을 여는 단추), 창 안의 ‘고객 지우기’만 진한 빨강(실제로 지우는 단추)이에요. Enter를 습관처럼 눌러도 지워지지 않게 처음 커서는 취소에 있어요.",
  flow: "예전 앱: 삭제 확인(취소/삭제), 직원은 삭제 승인 요청 확인창. 지금 앱: 지울까요(기록은 남음, 되돌릴 수 없음), 담당자 삭제 요청. 그대로 따랐어요.",
};
const optCards = (cur, o = {}) => `<div class="iopts">${[
  ["파일의 상태를 따르기", "상태 칸이 비어 있으면 새 고객은 지원, 있던 고객은 그대로예요."],
  ["모두 지원으로", "파일에 있는 고객을 모두 지원으로 둬요."],
  ["모두 지원으로, 명단에 없는 지원 고객은 중단", "새 지원 명단을 받았을 때 써요. 파일에 없는 지원 고객은 중단으로 바뀌어요."],
].map(([t, d], n) => `<div class="iopt${n === cur ? " on" : ""}${o.fo === n ? " kf" : ""}"><span class="rd"></span><div><b>${t}</b><small>${d}</small></div></div>`).join("")}</div>`;
const steps = (cur) => `<div class="isteps">${["파일 고르기", "미리 보고 반영"].map((t, n) => `<span class="${n === cur ? "on" : n < cur ? "done" : ""}"><i>${n < cur ? i("check", 14) : n + 1}</i>${t}</span>`).join('<span class="isep"></span>')}</div>`;
const ihead = (cur, m) => `<div class="ihd" style="position:relative">${m ? mk(m, "left:-12px;top:-6px") : ""}${btn("고객 목록", "q", { sm: 1, icon: "left" })}<b>엑셀로 고객 올리기</b>${steps(cur)}</div>`;
const pick1 = (o = {}) => `<div class="igrid">
<div class="card icol" style="position:relative">${o.mk ? mk(2, "left:-12px;top:-10px") : ""}<h4 style="margin:0">상태는 어떻게 할까요?</h4>${optCards(0, { fo: o.err ? null : 0 })}${o.staff ? note("올리면 고른 방식 그대로 책임자에게 승인 요청이 가요.", "", "info") : ""}${note("이름·생년월일이 같은 고객은 있던 고객으로 보고, 빈 칸이 아닌 값만 고쳐요.", "", "info")}</div>
<div class="card icol" style="position:relative">${o.mk ? mk(3, "left:-12px;top:-10px") : ""}<div class="drop">${i("dl", 34)}<b>엑셀 파일을 여기에 끌어 놓거나 눌러서 고르세요</b><small>.xlsx 파일만, 한 번에 5,000줄까지 · 첫 시트를 읽어요</small>${btn("엑셀 파일 고르기", "p", { fo: o.err ? 1 : 0 })}</div>${o.err ? note("이름 칸(성명·이름)을 찾지 못했어요. 빈 양식을 받아 칸 이름을 맞춰 주세요.", "r", "alert") : ""}<div style="position:relative">${o.mk ? mk(4, "left:-12px;top:-10px") : ""}${note("주민번호 칸이 있으면 이 PC에서 생년월일·성별만 읽어요. 주민번호는 메인 PC로 보내지도, 저장하지도 않아요.", "g", "lock")}</div><div class="irow" style="position:relative">${o.mk ? mk(5, "left:-34px;top:2px") : ""}<span class="muted">칸 이름은 성명·이용자명, 행정동·주민센터, 핸드폰·연락처처럼 달라도 알아봐요.</span>${btn("빈 양식 받기", "s", { sm: 1, icon: "dl" })}</div></div></div>`;
SCR["CUS-07"] = {
  name: "엑셀로 올리기: 파일 고르기", path: "/customers/import", who: "책임자(담당자는 승인 요청)", enter: "제목 줄 ‘엑셀 올리기’를 누를 때",
  html: () => shell(`${ihead(0, 1)}${pick1({ mk: 1 })}`, { acts: "" }),
  extra: () => alt("파일을 읽을 수 없을 때(이 밖에 ‘이름이 적힌 줄이 없어요.’ ‘파일을 읽지 못했어요. 엑셀에서 다시 저장해 보세요.’)", shell(`${ihead(0)}${pick1({ err: 1 })}`, { acts: "" }))
    + alt("담당자일 때: 상태 고르기는 같고, 올리면 승인 요청이라는 안내가 붙어요", shell(`${ihead(0)}${pick1({ staff: 1 })}`, { acts: "", staff: 1 })),
  items: [
    ["머리", "고객 목록으로 돌아가는 단추, 제목, 두 단계 표시(1 파일 고르기 · 2 미리 보고 반영). 순서가 있는 일이라 번호를 붙였어요."],
    ["상태 고르기", "담당자·책임자 모두. 셋 중 하나, 처음엔 ‘파일의 상태를 따르기’. ↑↓로 고르고 Tab으로 파일 고르기로 가요. 세 번째는 지원 명단을 새로 받았을 때만 쓰는 것이라 맨 아래에 두고 설명을 붙였어요."],
    ["파일 놓는 자리", "끌어 놓거나 눌러서 고르면 바로 읽고 미리 보기(CUS-08)로 가요. 아직 아무것도 바뀌지 않아요."],
    ["주민번호 안내", "주민번호는 이 PC 안에서만 읽고 버린다는 것을 미리 알려요."],
    ["빈 양식", "‘고객_양식.xlsx’. 칸: 이용자명, 생년월일, 성별, 상태, 행정구역, 주소, 전화번호, 이용자구분, 이용자분류, 비고."],
  ],
  states: [
    "읽는 중: 놓는 자리에 ‘파일을 읽고 있어요…’와 도는 표시.",
    "읽지 못함 / 담당자: 아래 ‘같은 자리의 다른 모습’ 두 장.",
    "5,000줄 넘음: ‘한 번에 5,000줄까지 올릴 수 있어요. 파일을 나눠 주세요.’",
  ],
  why: "엑셀 올리기는 고객 추가 창 안의 탭이었는데, 한 번에 수백 명이 바뀌는 큰일이라 따로 떼어 고객 탭 안의 단계 화면으로 만들었어요. 무엇을 고르면 무엇이 바뀌는지를 먼저 읽고 파일을 고르도록, 상태 고르기를 왼쪽에 뒀어요.",
  flow: "예전 앱: 엑셀 업로드 탭(끌어 놓기, 양식 다운로드, ‘상태 필드 없어도 허용’, 상태 처리 방식 셋, 파일 검사 및 미리보기, 실행), 미리보기 전에도 실행이 눌리던 문제. 지금 앱: 엑셀로 고객 올리기 창 1단계(상태 처리 셋은 책임자만, 파일 고르기, 빈 양식, 주민번호 안내). 예전 앱의 ‘상태 필드 없어도 허용’은 지금 앱처럼 늘 허용(빈 칸 규칙을 첫 고르기 설명에 적음). 4판은 상태 고르기를 담당자에게도 보이고, 담당자는 고른 방식 그대로 승인 요청(12월 20일 정하심, 구현 이슈로 남김).",
};
const pv = [
  ["14", "한여름", "1961. 11. 30.", "전화번호 010-0000-4471 → 010-0000-4417"],
  ["27", "문이슬", "1949. 10. 21.", "행정구역 다라동 → 가나동 · 주소"],
  ["31", "강바다", "1944. 1. 25.", "상태 중단 → 지원"],
  ["58", "정새봄", "1958. 2. 14.", "이용자구분 저소득층 → 기초생활보장수급자"],
  ["102", "윤솔", "1957. 5. 9.", "비고 새로 적음"],
  ["117", "배하람", "1953. 6. 11.", "보조 전화번호 새로 적음"],
  ["160", "노은별", "1946. 8. 30.", "주소 바뀜"],
  ["204", "유단비", "1950. 4. 27.", "이용자분류 독거어르신 → 노인부부가구"],
];
const nums = (o = {}) => `<div class="inums" style="position:relative">${o.mk ? mk(2, "left:-12px;top:-10px") : ""}${[["새 고객", "14", ""], ["고칠 고객", "22", ""], ["바뀜 없음", "271", "m"], ["오류", o.err ? "2" : "0", o.err ? "r" : "m"], ["중단될 고객", "5", "o"]].map(([t, n, c]) => `<div class="inum ${c}"><small>${t}</small><b>${n}<span>명</span></b></div>`).join("")}</div>`;
const preview = (o = {}) => `${ihead(1)}<div class="card icard" style="position:relative">${o.mk ? mk(1, "left:-12px;top:-10px") : ""}<div class="rw c" style="justify-content:space-between"><span><b>고객명단_12월.xlsx</b> <span class="muted">· 312줄 · 모두 지원으로, 명단에 없는 지원 고객은 중단 · 12줄은 주민번호로 생년월일·성별을 채움</span></span>${btn("다른 파일 고르기", "s", { sm: 1 })}</div>
${o.top || ""}${nums(o)}
<div style="position:relative">${o.mk ? mk(3, "left:-30px;top:-4px") : ""}<div class="ut itabs">${o.err ? '<span class="on">오류 2</span>' : ""}<span>새 고객 14</span><span class="${o.err ? "" : "on"}">고칠 고객 22</span><span>중단될 고객 5</span></div></div>
<div class="tfill">${o.err ? table([["행", { num: 1 }], "이름", "생년월일", "고칠 점"], [tr([["8", "num muted"], `<b class="cnm">오나래</b>`, '<span class="muted">비어 있음</span>', '<span class="er4">생년월일을 적어 주세요.</span>']), tr([["44", "num muted"], '<span class="muted">(이름 없음)</span>', "1961. 2. 9.", '<span class="er4">이름이 비어 있어요.</span>'])], `<span class="muted">오류 줄은 올리지 않아요</span><span></span>`).replace('<div class="tw"><table', '<div class="tw"><div class="tsc"><table').replace("</table>", "</table></div>")
  : table([["행", { num: 1 }], "이름", "생년월일", "바뀌는 내용"], pv.map((r) => tr([[r[0], "num muted"], `<b class="cnm">${r[1]}</b>`, r[2], r[3]])), `<span class="muted">22명 가운데 1–8 · 처음 500줄까지 보여요</span>${pager(1, 3)}`).replace('<div class="tw"><table', '<div class="tw"><div class="tsc"><table').replace("</table>", "</table></div>")}</div>
<div class="ifoot" style="position:relative">${o.mk ? mk(4, "left:-12px;top:-10px") : ""}${o.err ? note("오류 줄이 있으면 명단에 없는 고객을 중단할 수 없어요. 파일을 고친 뒤 다시 올려 주세요.", "r", "alert") : o.staff ? note("올리면 36명과 중단 5명이 책임자에게 승인 요청으로 가요. 승인하면 반영돼요.", "y", "alert") : note("반영하면 파일에 없는 지원 고객 5명이 중단으로 바뀌어요.", "y", "alert")}<span class="rw c" style="gap:8px">${btn("닫기", "s", { kb: ["Esc"] })}${btn(o.staff ? "36명 승인 요청" : "36명 반영하기", "p", { kb: ["Ctrl", "Enter"], fo: !o.err, off: o.err })}</span></div></div>`;
SCR["CUS-08"] = {
  name: "엑셀로 올리기: 미리 보고 반영", path: "/customers/import", who: "책임자(담당자는 승인 요청)", enter: "CUS-07에서 파일을 고르면",
  html: () => shell(preview({ mk: 1 }), { acts: "" }),
  extra: () => alt("오류 줄이 있는데 세 번째 방식을 골랐을 때: 오류 탭이 먼저 열리고 반영 단추가 막혀요(다른 방식이면 오류 줄만 빼고 반영할 수 있어요)", shell(preview({ err: 1 }), { acts: "" }))
    + alt("미리 본 뒤 그사이 고객 정보가 바뀌었을 때: 결과를 새로 불러오고 위에 노란 줄", shell(preview({ top: note("미리 본 뒤 고객 정보가 바뀌어 결과를 새로 불러왔어요. 다시 확인하고 올려 주세요.", "y", "alert") }), { acts: "" }))
    + alt("담당자일 때: 내용은 같고, 단추가 ‘승인 요청’", shell(preview({ staff: 1 }), { acts: "", staff: 1 })),
  items: [
    ["파일 줄", "파일 이름, 줄 수, 고른 상태 방식, 주민번호로 채운 줄 수. 다른 파일 고르기로 CUS-07로 돌아가요."],
    ["숫자", "새 고객 · 고칠 고객 · 바뀜 없음 · 오류 · 중단될 고객(세 번째 방식일 때만). 반영되는 숫자만 진하게, 바뀜 없음·오류 0은 옅게."],
    ["묶음 탭과 표", "오류(있을 때 맨 앞, 올리지 않아요) · 새 고객(넣을 내용) · 고칠 고객(바뀌는 내용 ‘전 → 뒤’) · 중단될 고객. 처음엔 오류가 있으면 오류, 없으면 고칠 고객이 열려요. 표는 화면 아래까지 채우고, 처음 500줄까지 보여요."],
    ["반영 줄", "되돌리기 어려운 변화(중단될 고객)를 노란 줄로 한 번 더 적고, 반영하기(Ctrl+Enter). 반영하는 사람 수를 단추에 적어요. 담당자는 ‘36명 승인 요청’."],
  ],
  states: [
    "반영 중: 단추에 도는 표시, 다른 단추는 잠깐 막혀요.",
    "성공: ‘새 고객 14명, 고친 고객 22명, 중단 5명을 반영했어요.’ 후 고객 목록으로. 담당자: ‘승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’",
    "‘새로 넣거나 고칠 고객이 없어요.’ (반영 단추 막힘) / 오류 줄·정보 바뀜·담당자: 아래 ‘같은 자리의 다른 모습’ 세 장.",
  ],
  why: "예전 앱은 신규·갱신 표를 위아래로 길게 늘어놓았고, 미리 보기 전에도 실행이 눌렸어요. 4판은 숫자를 먼저 보이고 묶음별로 탭을 나눠 한 번에 한 묶음만 보게 했어요. 반영 단추는 미리 보기 단계에만 있어요.",
  flow: "예전 앱: 총 N건(신규/갱신/유지), 명단 미포함 중단 안내, 신규 등록·정보 변경 표, 변경 없음 문구, 업로드 중 덮개, 직원 일괄 등록 승인 요청. 지금 앱: 숫자 다섯, 묶음 표(오류·새·고칠), 중단될 고객 목록, 500줄, 닫기·다른 파일·N명 반영하기, 오류 있을 때 중단 막기, 미리 본 뒤 바뀜.",
};

/* 여러 명 이어서 추가 + 저장 전 점검 */
const STACK = ["한가람", "오하늘", "박구름"];
const NEWC = [
  ["한가람", "1952. 4. 3.", "여", "가나동", "010-0000-3391", ""],
  ["오하늘", "1960. 8. 19.", "남", "가나동", "", ""],
  ["박구름", "1948. 3. 12.", "여", "가나동", "010-0000-2817", "w", "이름·생년월일이 같은 고객이 이미 있어요(가나동 · 최근 방문 2026. 12. 18.). 다른 분이면 그대로 둬요."],
  ["서다온", "1955-13-02", "여", "가나동", "010-0000-6620", "e", "생년월일이 맞지 않아요. 1955-03-02처럼 적어 주세요."],
];
const FIXEDC = NEWC.map((r, k) => (k === 3 ? [r[0], "1955. 3. 2.", r[2], r[3], r[4], ""] : r));
const crow = (r, o = {}) => ({ name: r[0], meta: `${r[1]} · ${r[2]} · ${r[3]} · ${r[4] || "전화번호 없음"}`, st: r[5], msg: r[6], ...o });
const cOpen = (r, k) => ({ no: k + 1, title: `${k + 1}번째 분 고치기`, fields: `<div class="frow">${fld("이름", r[0])}${fld("생년월일", r[1], { err: "1955-03-02처럼 적어 주세요.", fo: 1 })}</div><div class="frow">${segf("성별", ["모름", "남", "여"], 2)}${fld("전화번호", r[4])}</div><div class="frow">${fld("행정구역", r[3], { w: 0.75 })}${fld("주소", "", { ph: "도로명 주소", w: 1.6 })}</div><span class="cmore">${btn("나머지 칸 펼치기(상태·구분·분류·비고)", "q", { sm: 1, icon: "down" })}</span>` });
const chkC = (rows, o = {}) => split(leftList({ sel: -1, staff: o.staff, ...(o.staff ? { count: "1–50 / 268명", pages: 6 } : {}) }), P4.chkPanel({ title: "추가할 고객 점검", unit: "명", rows: rows.map((r, k) => crow(r, k === o.edit ? { open: cOpen(r, k) } : {})), ...o }));
const KEPT = { kept: 1, area: "가나동", ug: "기초생활보장수급자", uc: "독거어르신" };

SCR["CUS-09"] = {
  name: "고객 여러 명 이어서 추가", path: "/customers/new", who: "책임자(담당자는 승인 요청)", enter: "고객 추가 판에서 ‘하나 더’(Alt+Enter)를 누를 때",
  html: () => shell(split(leftList({ sel: -1 }), panel({ add: 1, stack: STACK, trayHov: 1, ...KEPT, name: "", dob: "", addr: "", tel: "", memo: "", foName: 1, mkPan: 1, mkForm: 2, mkFoot: 3 }))),
  extra: () => alt("담당자일 때: 똑같이 이어서 적고, 점검에서 한 번에 승인 요청해요", shell(split(leftList({ staff: 1, sel: -1, count: "1–50 / 268명", pages: 6 }), panel({ add: 1, staff: 1, stack: STACK, ...KEPT, name: "", dob: "", addr: "", tel: "", memo: "", foName: 1 })), { staff: 1 }))
    + alt("알약을 눌렀는데 아래에 적던 내용이 있을 때: 사라진다고 먼저 물어요. 처음 커서는 ‘계속 적기’", shell(split(leftList({ sel: -1 }), panel({ add: 1, stack: STACK, trayOn: 1, ...KEPT, name: "서다온", dob: "1955-03-02", addr: "", tel: "", memo: "", bar: `<div class="pbar"><div class="cbar"><b>${i("alert", 20)}‘오하늘’을 불러올까요?</b><ul><li>아래 칸에 적던 ‘서다온’ 내용이 사라져요.</li></ul><div class="cbr">${btn("지우고 불러오기", "d")}${btn("계속 적기", "p", { kb: ["Esc"], fo: 1 })}</div></div></div>` }))))
    + alt("알약을 불러와 고치는 중: 그 알약이 표시되고, 고치면 같은 자리로 돌아가요. 적던 게 없었으면 묻지 않고 바로 여기로", shell(split(leftList({ sel: -1 }), panel({ add: 1, title: "적어 둔 고객 고치기", sub: "2번째 분이에요. 고치면 같은 자리로 돌아가요.", stack: STACK, trayOn: 1, ...KEPT, name: "오하늘", dob: "1960-08-19", addr: "", tel: "", memo: "", foDob: 1, noMore: 1, cancel: "고치지 않기", saveLabel: "고쳐서 넣기" }))))
    + alt("한 명만 적을 때: 판은 CUS-05와 같고, 바로 ‘추가’하면 점검 없이 저장돼요", shell(split(leftList({ sel: -1 }), panel({ add: 1, filled: 1, foMore: 1 }))))
    + alt("적어 둔 채로 닫을 때: 적어 둔 분들까지 모두 사라진다고 알려요", shell(split(leftList({ sel: -1 }), panel({ add: 1, stack: STACK, ...KEPT, name: "서다온", dob: "1955-03-02", addr: "", tel: "", memo: "", bar: `<div class="pbar">${discardBar.replace("고친 내용을 버릴까요?", "적어 둔 3명까지 버릴까요?").replace("비고를 고쳤어요. 저장하지 않으면 사라져요.", "아직 저장하지 않았어요. 닫으면 적어 둔 3명과 지금 적은 내용이 모두 사라져요.")}</div>` })))),
  items: [
    ["고객 추가 판", "CUS-05와 같은 판이에요. ‘하나 더’를 누를 때마다 지금 적은 분이 판 위 줄로 올라가고 칸이 비워져요. 커서는 이름으로."],
    ["칸과 적어 둔 줄", "적어 둔 분은 아직 저장 전이라 표에는 넣지 않고 판 위 알약으로 보여요. 알약에 마우스를 올리거나 Shift+Tab으로 초점을 옮기면 ×가 떠서, 누르거나 Delete·Backspace로 바로 빼요(빼면 위쪽 알림의 되돌리기로 다시 넣기). 빼고 나면 초점은 옆 알약으로. 알약을 누르면(또는 초점에서 Enter) 그분을 아래 칸에 불러와 고쳐요. 적던 내용이 있으면 먼저 사라진다고 물어요. 행정구역·이용자구분·이용자분류는 앞 분 값을 남겨 둬요(같은 동네·같은 사업 대상자를 몰아서 적는 일이 많아서). 남긴 칸엔 ‘앞과 같게’가 붙고, 고치면 사라져요. 성별·상태는 처음 값(모름·지원)으로 돌아가요."],
    ["판 아래 단추", "취소(Esc) · 하나 더(Alt+Enter) · 주 단추. 쌓인 게 없으면 ‘추가’(담당자는 ‘승인 요청’)로 바로 저장, 쌓이면 ‘N명 점검하기’(Ctrl+Enter). 비고 칸에서 Shift+Enter는 줄바꿈이라 ‘하나 더’는 Alt+Enter예요."],
  ],
  states: [
    "‘하나 더’: 지금 분의 빈 칸·형식만 바로 검사해요(틀리면 쌓지 않고 그 칸으로). 같은 분이 이미 있는지는 점검에서 한 번에 보여요.",
    "적어 둔 것은 이 PC 화면에만 있어요. 닫거나 다른 탭으로 가면 ‘적어 둔 N명까지 버릴까요?’를 물어요.",
  ],
  why: "명단 일부를 손으로 옮길 때 매번 추가 → 적기 → 저장 → 다시 추가를 하지 않도록, 판을 닫지 않고 칸만 비워 이어서 적게 했어요. 같은 동네를 몰아서 적는 일이 많아 행정구역·구분·분류는 남겨 두고, 사람마다 다른 칸만 비워요.",
  flow: "예전 앱·지금 앱: 한 번에 한 명(등록 → 저장 → 다시 등록). 여러 명은 엑셀 올리기뿐. 12월 20일에 ‘하나 더’와 저장(담당자는 승인 요청) 전 전체 점검을 넣기로 정하심(구현 이슈로 남김).",
};
SCR["CUS-10"] = {
  name: "추가할 고객 점검", path: "/customers/new (점검)", who: "책임자(담당자는 승인 요청)", enter: "CUS-09에서 ‘N명 점검하기’(Ctrl+Enter)를 누를 때",
  html: () => shell(chkC(NEWC, { mk: 1, sel: 3 })),
  extra: () => alt("오류 줄에서 Enter(고치기): 그 줄이 그 자리에서 칸으로 펼쳐져요. 자주 고치는 칸만 먼저 보이고, 나머지는 ‘펼치기’로", shell(chkC(NEWC, { edit: 3 })))
    + alt("담당자일 때: 오류를 다 고치면 ‘N명 승인 요청’으로 한 번에 보내요", shell(chkC(FIXEDC, { staff: 1 }), { staff: 1 }))
    + alt("오류를 다 고친 뒤(책임자): 주 단추가 살아나고 처음 커서도 여기", shell(chkC(FIXEDC))),
  items: [
    ["점검 판", "추가 판이 같은 자리·같은 크기에서 점검 판으로 바뀌어요. 왼쪽 표도 그대로라 화면이 줄었다 늘었다 하지 않아요. 아직 저장 전이라고 머리에 한 줄."],
    ["세는 줄", "모두 N명 / 좋아요 / 살펴볼 것 / 오류를 작은 꼬리표로. 오른쪽에 키 안내."],
    ["점검 목록", "적은 순서대로 한 줄씩: 이름과 생년월일·성별·행정구역·전화번호. 좋아요는 오른쪽 초록 체크만, 살펴볼 것(노랑, 막지 않음: 이름·생년월일이 같은 고객이 이미 있음, 적어 둔 분끼리 같음)과 오류(빨강, 막음: 빈 칸·형식)는 아래 한 줄로 까닭. Enter면 그 줄이 그 자리에서 칸으로 펼쳐져 고쳐요(고치기 끝 Ctrl+Enter, 취소 Esc). Delete로 빼기. 많으면 목록만 스크롤돼요."],
    ["판 아래", "왼쪽에 막힌 까닭이나 안내(담당자는 노랑: 모두 승인 요청으로 가요), 오른쪽에 적는 곳으로(Esc) · 책임자 ‘N명 추가’, 담당자 ‘N명 승인 요청’(Ctrl+Enter)."],
  ],
  states: [
    "책임자 추가: ‘고객 4명을 추가했어요.’ 목록으로 돌아가 새 고객이 맨 위에 연초록으로 잠깐 보여요.",
    "담당자: ‘4명 승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’ 요청은 한 명씩 승인·거부돼요(관리 탭 요청 목록과 내 정보의 ‘내 요청’에서도 한 명씩).",
    "같은 분이 이미 있다는 줄을 그대로 두면 새 고객으로 추가돼요. 같은 분이면 빼고, 있는 고객을 열어 고쳐 주세요.",
    "저장하는 사이 오류가 생기면(연결 끊김 등) 한 명도 저장하지 않고 이 화면에 남아요(반만 들어가지 않게).",
  ],
  why: "점검을 입력 판과 같은 자리·같은 크기에 두어, 적기와 점검을 오가도 화면이 줄었다 늘었다 하지 않게 했어요. 여러 분을 한꺼번에 넣을수록 생년월일 오타나 이미 있는 분을 또 만드는 실수가 섞이기 쉬워요. 쌓는 동안은 흐름을 끊지 않고, 저장(승인 요청) 직전에 한 화면에서 모두 보게 했어요. 같은 분 확인은 CUS-05 띠와 같은 뜻이라 막지 않고 노랑으로만 알려요.",
  flow: "엑셀 미리 보기(CUS-08)와 같은 규칙이에요: 세는 줄, 줄마다 결과, 오류가 있으면 막기, 담당자는 승인 요청. 다른 점은 판 크기 안에서 보이고, 줄을 그 자리에서 펼쳐 고치거나 뺄 수 있다는 것(12월 20일 지적: 점검이 넓게 펼쳐지면 피로함).",
};

const ORDER = ["CUS-01", "CUS-02", "CUS-03", "CUS-04", "CUS-05", "CUS-06", "CUS-07", "CUS-08", "CUS-09", "CUS-10"];
function page(id) {
  const s = SCR[id];
  const n = ORDER.indexOf(id);
  const nav = `<div class="snav">${n > 0 ? `<a href="${ORDER[n - 1]}.html">← ${ORDER[n - 1]} ${SCR[ORDER[n - 1]].name}</a>` : `<a href="prv.html">← 창구 목차</a>`}<a href="cus.html">고객 목차</a>${n < ORDER.length - 1 ? `<a href="${ORDER[n + 1]}.html">${ORDER[n + 1]} ${SCR[ORDER[n + 1]].name} →</a>` : `<a href="prd.html">상품 목차 →</a>`}</div>`;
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
  return `<div class="spec4"><div class="snav"><a href="prv.html">← 창구 목차</a><span></span><a href="prd.html">상품 목차 →</a></div><div class="k4 smeta"><div><span class="sid">고객</span><h1>고객 화면 · 4판</h1></div><dl><div><dt>크기</dt><dd>FHD 1920×1080 모니터에서 크롬을 최대화했을 때 앱이 쓰는 1920×950</dd></div><div><dt>흐름</dt><dd>찾기 칸 → ↑↓ → Enter로 오른쪽 판. 예전 앱(운영 중)과 지금 앱 문서로 빠진 흐름이 없는지 맞춤</dd></div><div><dt>예시</dt><dd>이름·전화·주소는 모두 지어낸 값</dd></div></dl></div>
<div class="k4 sidx">${ORDER.map((id) => `<a href="${id}.html"><span class="sid">${id}</span><b>${SCR[id].name}</b><small>${SCR[id].enter}</small></a>`).join("")}</div></div>`;
}

const CSS = `
.k4 .cphd{align-items:center;padding-bottom:10px}.k4 .cphd h2{margin:0}
.k4 .cact{display:flex;gap:8px;position:relative}
.k4 .ic.up4{transform:rotate(180deg)}
.k4 .csr{display:flex;gap:12px;align-items:center}.k4 .csr>.f{flex:1}
.k4 .cnm{font-weight:700}
.k4 .cmemo{display:inline-block;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mut);vertical-align:bottom}
.k4 .t s{color:var(--mut2)}
.k4 .tfw{flex:1;min-height:0;display:flex;flex-direction:column}
.k4 .tfill{flex:1;min-height:0;display:flex;flex-direction:column}
.k4 .tfill>.tw{flex:1;min-height:0;display:flex;flex-direction:column}
.k4 .tsc{flex:1;min-height:0;overflow:hidden}
.k4 .scard{align-items:center;justify-content:center}.k4 .scard .empty{max-width:520px}.k4 .scard .empty .nt{text-align:left}
.k4 .csplit{display:grid;grid-template-columns:minmax(0,1fr) 600px;grid-template-rows:minmax(0,1fr);gap:20px;flex:1;min-height:0}
.k4 .ccol2{display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0}
.k4 .cpan{position:relative;background:var(--surface);border-radius:16px;box-shadow:0 1px 2px var(--shadow);display:flex;flex-direction:column;min-height:0}
.k4 .cph{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 20px 6px 24px}.k4 .cph h3{margin:0;font-size:20px;font-weight:800;color:var(--forest)}.k4 .cph p{margin:3px 0 0;font-size:13.5px;color:var(--mut)}
.k4 .ptop{margin:8px 20px 0 24px;display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.k4 .cpb{padding:12px 24px 8px;display:flex;flex-direction:column;gap:16px;flex:1 1 auto;min-height:0;overflow:hidden}.k4 .cpan>*:not(.cpb):not(.clist){flex:none}.k4 .cpan:has(.pbar) .cpb{-webkit-mask-image:linear-gradient(#000 calc(100% - 28px),transparent);mask-image:linear-gradient(#000 calc(100% - 28px),transparent)}
.k4 .frow{display:flex;gap:14px}
.k4 .frow .seg{width:100%}.k4 .frow .seg span{flex:1;text-align:center;padding:9px 0}
.k4 .addf{flex:0 0 auto}.k4 .addf .b{height:46px;align-self:flex-start}
.k4 .in.ta{height:96px;align-items:flex-start;padding-top:12px;white-space:normal}.k4 .in.ta .v{flex:none;max-width:100%}
.k4 .cmore{align-self:flex-start;margin-top:-4px}
.k4 .chg{font-size:11.5px;font-weight:700;padding:2px 7px;border-radius:6px;margin-left:4px;vertical-align:1px}.k4 .chg.y{background:var(--warnbg);color:var(--warn)}.k4 .chg.g{background:var(--mint);color:var(--pine)}
.k4 .pinfo{margin:0 20px 10px 24px}
.k4 .pft{display:flex;justify-content:space-between;align-items:center;padding:14px 20px 18px 24px;border-top:1px solid var(--line2)}
.k4 .pbar{padding:6px 20px 18px 24px}
.k4 .cbr{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
.k4 .ovl{position:absolute;inset:0;background:var(--scrim);display:flex;align-items:center;justify-content:center;z-index:8}
.k4 .ihd{display:flex;align-items:center;gap:14px}.k4 .ihd>b{font-size:19px;font-weight:800;color:var(--forest)}
.k4 .isteps{margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:600;color:var(--mut)}
.k4 .isteps>span:not(.isep){display:flex;align-items:center;gap:7px}.k4 .isteps i{font-style:normal;width:22px;height:22px;border-radius:11px;background:var(--fillh);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800}
.k4 .isteps .on{color:var(--forest);font-weight:800}.k4 .isteps .on i{background:var(--forest);color:var(--on)}.k4 .isteps .done i{background:var(--mint);color:var(--pine)}
.k4 .isep{width:28px;height:2px;border-radius:2px;background:var(--line)}
.k4 .igrid{display:grid;grid-template-columns:1fr 1fr;gap:20px;flex:1;min-height:0}
.k4 .icol{display:flex;flex-direction:column;gap:16px}
.k4 .icard{display:flex;flex-direction:column;gap:16px;flex:1;min-height:0}
.k4 .iopts{display:flex;flex-direction:column;gap:10px}
.k4 .iopt{display:flex;gap:12px;align-items:flex-start;padding:15px 16px;border-radius:12px;background:var(--fill)}
.k4 .iopt b{display:block;font-weight:700}.k4 .iopt small{display:block;color:var(--mut);font-size:13px;margin-top:2px}
.k4 .iopt .rd{flex:none;width:20px;height:20px;border-radius:10px;background:var(--surface);box-shadow:inset 0 0 0 2px var(--dis2);margin-top:1px}
.k4 .iopt.on{background:var(--mint)}.k4 .iopt.on .rd{box-shadow:inset 0 0 0 6px var(--pine)}
.k4 .iopt.kf{box-shadow:0 0 0 2px var(--surface),0 0 0 4.5px var(--pine)}
.k4 .drop{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:40px 20px;border-radius:14px;background:var(--bg);box-shadow:inset 0 0 0 2px var(--line3);color:var(--forest)}
.k4 .drop .ic{color:var(--pine);transform:rotate(180deg)}.k4 .drop small{color:var(--mut);margin-bottom:6px}
.k4 .irow{display:flex;justify-content:space-between;align-items:center;gap:12px}.k4 .irow .muted{font-size:13.5px}
.k4 .inums{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:12px}
.k4 .inum{padding:12px 16px;border-radius:12px;background:var(--bg)}.k4 .inum small{display:block;font-size:13px;color:var(--mut);font-weight:600}
.k4 .inum b{font-size:26px;font-weight:800;color:var(--forest);letter-spacing:-.02em}.k4 .inum b span{font-size:14px;font-weight:600;margin-left:2px}
.k4 .inum.m b{color:var(--mut2)}.k4 .inum.o{background:var(--carrotbg)}.k4 .inum.o b{color:var(--carrotink)}.k4 .inum.r{background:var(--redbg)}.k4 .inum.r b{color:var(--red)}
.k4 .itabs{border-bottom:1px solid var(--line)}
.k4 .icard .tw{box-shadow:inset 0 0 0 1px var(--line)}
.k4 .ifoot{display:flex;justify-content:space-between;align-items:center;gap:16px}.k4 .ifoot .nt{flex:1}
.k4 .er4{color:var(--red);font-weight:600}
`;
return { SCR, ORDER, page, index, CSS };
})();
