/* 4판 화면: 내 정보 탭(내 요청 · 계정·기기). FHD(1920 폭) 기준. 생김새는 4판 공통 조각, 흐름은 예전·지금 앱 문서와 이슈 #34·#35·#38로 맞춤. 사람·기기·숫자는 모두 지어낸 값 */
const M4 = (() => {
const { i, kb, btn, ib, tag, fld, sw, table, tr, empty, errBox, note, toast, dialog } = K4;
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const giftbox = K4.giftbox;
const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = (o = {}) => `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.filter(([, t]) => !(o.staff && t === "관리")).map(([ic, t]) => `<span class="rl">${i(ic, 22)}${t}${t === "관리" ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av on">${o.av || (o.staff ? "이" : "박")}</span></nav>`;
const TABS = ["내 요청", "계정·기기"];
const tabs = (cur) => `<div class="ut">${TABS.map((t, n) => `<span class="${n === cur ? "on" : ""}">${t}</span>`).join("")}</div>`;
/* 담당자는 탭 둘(내 요청이 먼저), 책임자는 요청을 보내지 않으니 계정·기기만 보이고 탭이 없어요 */
const shell = (body, o = {}) => {
  const staff = !!o.staff;
  const title = staff ? TABS[o.tab || 0] : "내 정보";
  return `<div class="k4 scr"><div class="shellx" style="height:950px;position:relative">${rail(o)}<div class="pmain"><div class="phd" style="position:relative"><h2>${title}</h2>${o.toast ? `<div class="ttop">${o.toast}</div>` : ""}${staff ? tabs(o.tab || 0) : ""}${o.mkTab ? mk(o.mkTab, "right:-10px;top:-6px") : ""}</div>${body}</div>${o.overlay ? `<div class="ovl">${o.overlay}</div>` : ""}</div></div>`;
};
const altHead = (cap) => `<div class="k4 sx"><h3>같은 자리의 다른 모습</h3><p class="cap">${cap}</p></div>`;
const alt = (cap, html) => altHead(cap) + html;
const fill = (html) => `<div class="tfill">${html.replace('<div class="tw"><table', '<div class="tw"><div class="tsc"><table').replace("</table>", "</table></div>")}</div>`;
const stateCard = (inner) => `<div class="tfill"><div class="tw scard">${inner}</div></div>`;
const split = (left, right) => `<div class="csplit">${left}${right}</div>`;

/* ---------- 내 요청 ---------- */
/* 지어낸 요청: 담당자 이수아가 보냄. 처리는 책임자 박지원 */
const ST = { p: ["대기", "y"], a: ["승인", "g"], r: ["거부", "r"], c: ["취소", ""] };
const TONE = (t) => (/등록|올리기/.test(t) ? "g" : /삭제|취소/.test(t) ? "r" : "");
const REQ = [
  { at: "12. 18. 16:05", day: "2026. 12. 18. 16:05", type: "고객 수정", target: "한여름", meta: "1961. 11. 30.", sum: "전화번호 010-0000-4471 → 010-0000-4479", sub: "비고는 바로 저장", st: "p" },
  { at: "12. 18. 15:58", day: "2026. 12. 18. 15:58", type: "제공 내역 수정", target: "박구름", meta: "12. 18. 15:42 제공", sum: "처리자 이수아 → 박지원", st: "p" },
  { at: "12. 18. 14:20", day: "2026. 12. 18. 14:20", type: "고객 등록", target: "문가을", meta: "1951. 2. 3.", sum: "새 고객 · 가나동", sub: "함께 보낸 3명", st: "p" },
  { at: "12. 18. 14:20", day: "2026. 12. 18. 14:20", type: "고객 등록", target: "정하린", meta: "1963. 7. 19.", sum: "새 고객 · 다라동", sub: "함께 보낸 3명", st: "p" },
  { at: "12. 18. 14:20", day: "2026. 12. 18. 14:20", type: "고객 등록", target: "백시온", meta: "1958. 10. 2.", sum: "새 고객 · 사아동", sub: "함께 보낸 3명", st: "p" },
  { at: "12. 17. 11:30", day: "2026. 12. 17. 11:30", type: "고객 수정", target: "노은별", meta: "1946. 8. 30.", sum: "이용자구분 저소득층 → 기초생활보장수급자", st: "a", by: "박지원 · 12. 17. 13:02" },
  { at: "12. 16. 10:15", day: "2026. 12. 16. 10:15", type: "고객 엑셀 올리기", target: "12월 명단.xlsx", meta: "48명", sum: "모두 지원으로 · 명단에 없는 지원 고객 12명 중단", st: "r", by: "박지원 · 12. 16. 15:40", note: "명단에 빠진 분이 있어요. 12월 최종 명단으로 다시 올려 주세요." },
  { at: "12. 15. 16:40", day: "2026. 12. 15. 16:40", type: "상품 삭제", target: "떡 소분 500g", meta: "곡물 · 1점", sum: "상품 지우기", st: "a", by: "박지원 · 12. 15. 17:10" },
  { at: "12. 12. 09:50", day: "2026. 12. 12. 09:50", type: "생명사랑 취소", target: "오하늘", meta: "12. 11. 13:20 제공", sum: "생명사랑 표시만 떼기", st: "c", by: "내가 취소 · 12. 12. 10:02" },
  { at: "12. 11. 14:00", day: "2026. 12. 11. 14:00", type: "제공 내역 삭제", target: "한가람", meta: "12. 11. 11:40 제공", sum: "쌀 10kg 외 1개 · 8점", st: "r", by: "박지원 · 12. 11. 16:30", note: "" },
  { at: "12. 10. 13:10", day: "2026. 12. 10. 13:10", type: "고객 삭제", target: null, meta: "", sum: "고객 지우기", st: "a", by: "박지원 · 12. 10. 15:00" },
];
const tgt = (r) => (r.target ? `<b class="cnm">${r.target}</b>${r.meta ? ` <span class="muted">${r.meta}</span>` : ""}` : '<span class="muted">지금 볼 수 없는 고객</span>');
const res = (r, full = true) => {
  const [t, v] = ST[r.st];
  const line = `<span class="mres">${tag(t, v)}${full && r.by ? `<span class="muted">${r.by}</span>` : ""}</span>`;
  if (!full || r.st !== "r") return line;
  return `${line}<span class="mwhy">${r.note ? `사유: ${r.note}` : '<span class="muted">사유를 적지 않았어요.</span>'}</span>`;
};
const sumCell = (r) => `<span class="msum">${r.sum}</span>${r.sub ? `<span class="msub">${r.sub}</span>` : ""}`;
const reqFoot = (o = {}) => `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Enter")} 자세히 보기 · ${kb("Delete")} 요청 취소(대기만)</span><span class="muted">${o.count || "최근 100건까지 · 11건 중 대기 5건"}</span>`;
const reqTable = (rows, o = {}) => fill(table(["요청 시각", "유형", "대상", "내용", "결과"],
  rows.map((r, n) => tr([`<span class="nw">${r.at}</span>`, tag(r.type, TONE(r.type)), tgt(r), sumCell(r), res(r)], n === (o.sel ?? 0) ? "hov" : "")), reqFoot(o)));
const reqNarrow = (o = {}) => fill(table(["요청 시각", "유형", "대상", "결과"],
  REQ.map((r, n) => tr([`<span class="nw">${r.at}</span>`, tag(r.type, TONE(r.type)), tgt(r), res(r, false)], n === (o.sel ?? 0) ? "sel" : "")),
  `<span class="muted">11건 중 대기 5건</span>`));
const reqNote = (m) => `<div style="position:relative">${m ? mk(m, "left:-12px;top:-10px") : ""}${note("책임자가 승인하거나 거부하면 결과와 사유가 여기에 나와요. 대기 중인 요청은 취소할 수 있어요. 최근 100건까지 보여요.")}</div>`;

/* 오른쪽 판: 요청 자세히 보기 */
const resBlock = (r) => {
  if (r.st === "p") return `<div class="mrb p">${tag("대기", "y")}<span>책임자가 아직 처리하지 않았어요. 승인 전까지는 예전 값 그대로예요.</span></div>`;
  if (r.st === "a") return `<div class="mrb a">${tag("승인", "g")}<span>${r.by}에 승인해서 반영됐어요.</span></div>`;
  if (r.st === "c") return `<div class="mrb">${tag("취소")}<span>${r.by}</span></div>`;
  return `<div class="mrb r">${tag("거부", "r")}<span>${r.by}에 거부했어요.</span></div><div class="mnote"><b>거부 사유</b>${r.note || '<span class="muted">사유를 적지 않았어요.</span>'}</div>`;
};
const diffBox = (rows, heads = ["칸", "지금 값", "요청한 값"]) => `<div class="rit mdf">${table(heads, rows.map((c) => tr(c)))}</div>`;
const who4 = (name, meta) => `<div class="rcu"><b>${name}</b><span class="muted">${meta}</span></div>`;
function reqPanel(o = {}) {
  const r = o.r || REQ[0];
  const body = o.body || "";
  const foot = r.st === "p"
    ? `<div class="pft">${btn("요청 취소", "d", { sm: 1, kb: ["Delete"] })}${btn("닫기", "s", { kb: ["Esc"], fo: 1 })}</div>`
    : `<div class="pft"><span></span>${btn("닫기", "s", { kb: ["Esc"], fo: 1 })}</div>`;
  return `<aside class="cpan">${o.mkPan ? mk(o.mkPan, "left:-12px;top:-10px") : ""}<div class="cph"><div><h3>${r.type} 요청</h3><p>보낸 때 ${r.day}</p></div>${ib("x", "닫기")}</div><div class="cpb" style="position:relative">
<div class="rblk" style="margin-top:4px;position:relative">${o.mkRes ? mk(o.mkRes, "left:-36px;top:-3px") : ""}<label class="rlab">결과</label>${resBlock(r)}</div>${body}</div><div style="position:relative">${o.mkFoot ? mk(o.mkFoot, "left:-12px;top:-10px") : ""}${foot}</div></aside>`;
}
const blk = (label, inner, m) => `<div class="rblk" style="position:relative">${m ? mk(m, "left:-36px;top:-3px") : ""}<label class="rlab">${label}</label>${inner}</div>`;
const bodySplit = (o = {}) => blk("대상", who4("한여름", "남 · 1961. 11. 30. · 010-0000-4471"), o.mkT)
  + blk("요청한 것", `${diffBox([["전화번호", "010-0000-4471", "<b>010-0000-4479</b>"]])}<div class="rmemo"><span>비고</span>승인 없이 바로 저장했어요 · 12. 18. 16:05</div><small class="rhint">같이 고친 비고는 요청에 들어가지 않아요. 이 요청을 취소해도 비고는 그대로예요.</small>`, o.mkD);
const bodyExcel = blk("대상", `<div class="rcu"><b>12월 명단.xlsx</b><span class="muted">올린 줄 48명</span></div>`)
  + blk("요청한 것", diffBox([["새 고객", "6명"], ["고칠 고객", "42명"], ["상태 처리", "모두 지원으로, 명단에 없는 지원 고객은 중단"], ["중단될 고객", "<b>12명</b>"]], ["", "요청한 값"]) + `<small class="rhint">다시 올리려면 고객 탭의 ‘엑셀 올리기’를 써요.</small>`);
const bodyGroup = blk("대상", `${who4("정하린", "새 고객")}<small class="rhint">함께 보낸 3명(문가을 · 정하린 · 백시온) 중 한 명이에요. 한 명씩 승인되거나 거부돼요.</small>`)
  + blk("요청한 것", diffBox([["이름", "정하린"], ["생년월일 · 성별", "1963. 7. 19. · 여"], ["상태", "지원"], ["행정구역", "다라동"], ["전화번호", "010-0000-3381"], ["이용자구분 · 분류", "차상위계층 · 일반"], ["비고", "<span class=\"muted\">없음</span>"]], ["칸", "요청한 값"]));
const bodyType = blk("대상", who4("노은별", "여 · 1946. 8. 30. · 010-0000-5128"))
  + blk("요청한 것", diffBox([["이용자구분", "저소득층", "<b>기초생활보장수급자</b>"]]));

/* ---------- 계정·기기 ---------- */
const card = (title, desc, inner, o = {}) => `<section class="mcard${o.cls ? " " + o.cls : ""}" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}<div class="mch"><h3>${title}</h3>${o.aside || ""}</div>${desc ? `<p class="mcd">${desc}</p>` : ""}${inner}</section>`;
const acct = (o = {}) => card("계정", "", `<dl class="mdl"><dt>이름</dt><dd><b>${o.name || "박지원"}</b></dd><dt>Tailscale 계정</dt><dd>${o.ts || '<span translate="no">park.jiwon@example.com</span>'}</dd><dt>역할</dt><dd>${o.role || "책임자"}</dd><dt>지금 기기</dt><dd>${o.dev || '<span translate="no">사무실-노트북</span>'}</dd>${o.lock ? `<dt>잠금</dt><dd>${o.lock}</dd>` : ""}</dl>`, { mk: o.mk });
const pc = (o = {}) => card("이 PC", "이 PC에서만 바뀌어요. 다른 PC는 그대로예요.", `<div class="mrow2">${sw(o.off ? false : true, "막혔을 때 알림음")}${btn("들어 보기", "s", { sm: 1, icon: "vol" })}</div><small class="rhint">창구에서 잘못된 바코드 · 처음 보는 바코드 · 한도 넘음 · 이번 달 이미 받은 고객일 때 울려요.</small><div class="mrow2 mfs" style="position:relative">${o.mkFs ? mk(o.mkFs, "left:-34px;top:2px") : ""}<span class="mfl">글자 크기 <small class="muted">크게는 모든 화면을 12.5% 키워요</small></span>${K4.seg(["보통", "크게"], o.big ? 1 : 0)}</div>`, { mk: o.mk });
const dots = "••••••";
const pin = (o = {}) => card("PIN", "메인 PC에서 나를 고른 뒤 넣는 숫자 6자리예요. 다른 사람이 알게 됐으면 바꾸세요.", `<div class="mpin">${fld("지금 PIN", o.cur ?? "", { ph: "숫자 6자리", err: o.errCur, fo: o.foCur })}<div class="frow">${fld("새 PIN", o.n1 ?? "", { ph: "숫자 6자리", err: o.err1, fo: o.fo1 })}${fld("새 PIN 한 번 더", o.n2 ?? "", { ph: "숫자 6자리", err: o.err2, fo: o.fo2 })}</div><div class="mpf"><small class="rhint">같은 숫자, 123456처럼 이어지는 숫자는 쓸 수 없어요.</small>${btn("PIN 바꾸기", o.ready ? "p" : "s", { kb: ["Enter"], busy: o.busy })}</div></div>`, { mk: o.mk });
/* 기기: 이름, 운영체제, 상태, 마지막 접속, 처음 접속 */
const DEV_MGR = [
  ["사무실-노트북", "Windows 11", ["지금 쓰는 기기", "g"], "지금", "2026. 9. 3."],
  ["박지원-휴대폰", "Android 15", ["등록됨", ""], "2026. 12. 17. 18:20", "2026. 12. 1."],
  ["집-데스크톱", "Windows 11", ["해제됨", ""], "2026. 11. 30. 21:05", "2026. 9. 3.", 1],
];
const DEV_STAFF = [
  ["이수아-노트북", "Windows 11", ["지금 쓰는 기기", "g"], "지금", "2026. 10. 6."],
  ["이수아-휴대폰", "iOS 18", ["등록 대기", "y"], "2026. 12. 18. 09:12", "2026. 12. 18."],
  ["예전-태블릿", "Android 13", ["책임자가 해제", "r"], "2026. 11. 2. 14:40", "2026. 3. 10.", 1],
];
const devTable = (rows, o = {}) => fill(table(["기기 이름", "운영체제", "상태", "마지막 접속", "처음 접속", ""],
  rows.map((d, n) => tr([`<b translate="no">${d[0]}</b>`, `<span class="muted">${d[1]}</span>`, tag(d[2][0], d[2][1]), `<span class="nw">${d[3]}</span>`, `<span class="muted nw">${d[4]}</span>`,
    [n === o.sel && !d[5] && d[2][0] !== "지금 쓰는 기기" ? btn("해제", "d", { sm: 1, kb: ["Delete"] }) : "", "num"]], `${n === o.sel ? "hov" : ""}${d[5] ? " gone" : ""}`)),
  `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Delete")} 해제</span><span class="muted">${o.count || "등록 2대 · 3대까지"}</span>`));
const devCard = (rows, o = {}) => card("내 기기", o.desc || "기기는 3대까지 등록돼요. 지금 2대가 등록돼 있어요. 쓰지 않는 기기를 해제하면 책임자에게 알림이 가요.",
  `${o.pre || ""}${o.inner || `<div class="tfw" style="position:relative">${devTable(rows, o)}</div>`}`, { mk: o.mk, cls: "mdev" });
const acctPage = (left, right, o = {}) => shell(`<div class="megrid">${`<div class="mcol">${left}</div>`}${right}</div>`, o);
/* 글자 크게: 앱 전체를 112.5%로 그려요. 1920×950 화면에 담기는 논리 크기는 1707×844 */
const zoomed = (html) => html.replace('<div class="k4 scr"><div class="shellx" style="height:950px', '<div class="k4 scr"><div class="zin"><div class="shellx" style="height:844px').replace(/<\/div><\/div>$/, "</div></div></div>");

/* ---------- 화면 ---------- */
const SCR = {};
SCR["ME-01"] = {
  name: "내 요청", path: "/me/requests", who: "담당자", enter: "옆 줄 맨 아래 내 이름(아바타)을 누를 때. 담당자는 이 탭부터 열려요",
  html: () => shell(`${reqNote(1)}<div class="tfw" style="position:relative">${mk(2, "left:-12px;top:-10px")}${reqTable(REQ, { sel: 0 })}</div>`, { staff: 1, tab: 0, mkTab: 3 }),
  extra: () => alt("보낸 요청이 없을 때", shell(`${reqNote()}${stateCard(empty("보낸 승인 요청이 없어요", "고객 추가 · 고치기, 제공 내역 고치기처럼 <br>승인이 필요한 일을 하면 여기에 쌓여요."))}`, { staff: 1, tab: 0 }))
    + alt("불러오지 못했을 때", shell(`${reqNote()}${stateCard(errBox("승인 요청을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`, { staff: 1, tab: 0 })),
  items: [
    ["안내", "결과가 어디에 나오는지, 대기 중이면 취소할 수 있다는 것, 최근 100건까지라는 것을 한 줄로."],
    ["요청 표", "요청 시각 · 유형(등록·올리기 초록, 지우기·취소 빨강) · 대상 · 내용 · 결과. 최근 요청이 위. 결과는 대기(노랑) · 승인(초록) · 거부(빨강) · 취소와 함께 ‘처리한 사람 · 시각’, 거부면 둘째 줄에 사유. ↑↓로 고르고 Enter로 오른쪽 판(ME-02), 대기 줄에서 Delete면 요청 취소(ME-03)."],
    ["탭", "담당자는 내 요청 · 계정·기기 두 탭. 책임자는 요청을 보내지 않으니 이 탭이 없어요(ME-04)."],
  ],
  states: [
    "고객 비고를 같이 고친 요청(#34): 내용에 비고는 없고 ‘비고는 바로 저장’ 꼬리말이 붙어요.",
    "여러 명을 한 번에 보낸 고객 등록(#38): 한 명이 한 줄이고 ‘함께 보낸 3명’ 꼬리말. 승인 · 거부도 한 명씩.",
    "상태 · 이용자구분 · 이용자분류를 고친 요청(#35)도 바뀐 칸이 내용에 나와요. 엑셀 올리기는 고른 상태 처리 방식과 중단될 고객 수까지.",
    "대상 고객이 지원이 아니게 바뀌었거나 지워졌으면 ‘지금 볼 수 없는 고객’(담당자에게 상태가 드러나지 않게).",
    "다른 자리에서 책임자가 처리하면 1분 안에, 이 창으로 돌아올 때 바로 다시 불러와요.",
    "불러오는 중: 표 줄 자리에 회색 막대 / 없음 / 불러오지 못함: 아래 ‘같은 자리의 다른 모습’.",
  ],
  why: "담당자가 내 정보에 오는 까닭은 대부분 ‘보낸 요청이 어떻게 됐나’를 보려는 거라 이 탭을 먼저 열어요. 거부 사유를 결과 칸 둘째 줄에 바로 보여 줘서 줄을 열지 않아도 왜 안 됐는지 알 수 있어요.",
  flow: "예전 앱: 내 요청을 보는 곳이 없음(마이페이지는 계정 · 로그인 기록뿐). 지금 앱: 내 정보 아래 ‘내가 보낸 승인 요청’ 표(요청 시각 · 유형 · 대상 · 내용 · 결과 · 취소), 최근 100건, 거부 사유, ‘지금 볼 수 없는 고객’. 그대로 따르고 탭으로 나눴어요.",
};
SCR["ME-02"] = {
  name: "요청 자세히 보기", path: "/me/requests/:id", who: "담당자", enter: "ME-01에서 줄을 고르고 Enter, 또는 줄을 누를 때",
  html: () => shell(`${reqNote()}${split(`<div class="ccol2"><div class="tfw">${reqNarrow({ sel: 0 })}</div></div>`, reqPanel({ r: REQ[0], body: bodySplit({ mkT: 2, mkD: 3 }), mkRes: 1, mkFoot: 4 }))}`, { staff: 1, tab: 0 }),
  extra: () => alt("거부된 엑셀 올리기 요청: 사유가 판 위쪽에, 고른 상태 처리 방식과 중단될 고객 수(#35)", shell(`${reqNote()}${split(`<div class="ccol2"><div class="tfw">${reqNarrow({ sel: 6 })}</div></div>`, reqPanel({ r: REQ[6], body: bodyExcel }))}`, { staff: 1, tab: 0 }))
    + alt("함께 보낸 고객 등록 중 한 명(#38): 적은 칸 모두와 함께 보낸 사람", shell(`${reqNote()}${split(`<div class="ccol2"><div class="tfw">${reqNarrow({ sel: 3 })}</div></div>`, reqPanel({ r: REQ[3], body: bodyGroup }))}`, { staff: 1, tab: 0 }))
    + alt("승인된 이용자구분 바꾸기(#35)", shell(`${reqNote()}${split(`<div class="ccol2"><div class="tfw">${reqNarrow({ sel: 5 })}</div></div>`, reqPanel({ r: REQ[5], body: bodyType }))}`, { staff: 1, tab: 0 })),
  items: [
    ["결과", "대기: ‘책임자가 아직 처리하지 않았어요. 승인 전까지는 예전 값 그대로예요.’ 승인: 처리한 사람 · 시각 · 반영됐어요. 거부: 처리한 사람 · 시각과 빨간 상자 ‘거부 사유’(없으면 ‘사유를 적지 않았어요.’). 취소: 내가 취소 · 시각."],
    ["대상", "고객이면 이름 · 성별 · 생년월일 · 전화번호, 제공 내역이면 고객과 제공 시각, 상품이면 이름 · 분류 · 점수, 엑셀이면 파일 이름과 줄 수."],
    ["요청한 것", "고치기는 칸 · 지금 값 · 요청한 값 표. 등록은 적은 칸 모두. 지우기는 무엇을 지우는지 한 줄. 고객 비고를 같이 고쳤으면 아래에 ‘비고 · 승인 없이 바로 저장했어요’(#34)."],
    ["판 아래", "대기면 ‘요청 취소’(Delete, ME-03)와 ‘닫기’(Esc). 처리된 요청은 ‘닫기’만. 판에서는 아무것도 고치지 않아요."],
  ],
  states: [
    "판이 열린 채 책임자가 처리하면 결과 칸이 바로 바뀌고 ‘요청 취소’가 사라져요.",
    "고객 · 제공 내역이 그사이 지워졌으면 대상 자리에 ‘지금은 없는 고객이에요’ 회색 글.",
    "불러오지 못함: 판 안에 빨간 네모 상자와 다시 불러오기.",
  ],
  why: "표 한 줄에는 바뀐 칸 하나만 겨우 들어가서, 여러 칸을 고친 요청이나 엑셀 올리기는 무엇을 보냈는지 알기 어려웠어요. 다른 탭과 같은 오른쪽 판에 결과 → 대상 → 요청한 것 순으로 세워, 거부됐을 때 왜 그런지와 무엇을 다시 할지를 위에서부터 읽게 했어요.",
  flow: "예전 앱: 없음. 지금 앱: 자세히 보는 곳 없음(표의 내용 칸이 길면 잘림, 마우스를 올려야 전체). 판은 새로 그렸고, 보여 주는 내용은 지금 앱 요청에 담긴 것 그대로예요.",
};
SCR["ME-03"] = {
  name: "요청 취소 확인", path: "/me/requests", who: "담당자", enter: "대기 중인 요청에서 ‘요청 취소’를 누르거나 Delete",
  html: () => shell(`${reqNote()}${split(`<div class="ccol2"><div class="tfw">${reqNarrow({ sel: 0 })}</div></div>`, reqPanel({ r: REQ[0], body: bodySplit() }))}`, { staff: 1, tab: 0,
    overlay: `<div style="position:relative">${mk(1, "left:-12px;top:-10px")}${dialog("고객 수정(한여름) 요청을 취소할까요?", "<p>취소한 요청은 책임자의 승인 대기 목록에서 빠지고 반영되지 않아요. <br>같이 고친 비고는 이미 저장돼 있어서 그대로예요.</p>", btn("닫기", "s", { fo: 1, kb: ["Esc"] }) + btn("요청 취소", "dd"), { d: 1, w: 480 })}</div>` }),
  extra: () => alt("함께 보낸 고객 등록 중 한 명을 취소할 때(#38)", shell(`${reqNote()}${split(`<div class="ccol2"><div class="tfw">${reqNarrow({ sel: 3 })}</div></div>`, reqPanel({ r: REQ[3], body: bodyGroup }))}`, { staff: 1, tab: 0,
    overlay: dialog("고객 등록(정하린) 요청을 취소할까요?", "<p>취소한 요청은 책임자의 승인 대기 목록에서 빠지고 반영되지 않아요. <br>함께 보낸 문가을 · 백시온 요청은 그대로예요.</p>", btn("닫기", "s", { fo: 1, kb: ["Esc"] }) + btn("요청 취소", "dd"), { d: 1, w: 480 }) }))
    + alt("취소한 뒤", shell(`${reqNote()}<div class="tfw">${reqTable([{ ...REQ[0], st: "c", by: "내가 취소 · 12. 18. 16:12" }, ...REQ.slice(1)], { sel: 0, count: "최근 100건까지 · 11건 중 대기 4건" })}</div>`, { staff: 1, tab: 0, toast: toast("요청을 취소했어요.") }))
    + alt("그사이 책임자가 처리했을 때", shell(`${reqNote()}<div class="tfw">${reqTable([{ ...REQ[0], st: "a", by: "박지원 · 12. 18. 16:11" }, ...REQ.slice(1)], { sel: 0, count: "최근 100건까지 · 11건 중 대기 4건" })}</div>`, { staff: 1, tab: 0, toast: toast("책임자가 이미 처리한 요청이에요. 목록에서 결과를 확인하세요.", "r") })),
  items: [
    ["취소 창", "제목에 유형과 대상. 무엇이 빠지는지 한 문장, 함께 남는 것(바로 저장한 비고, 함께 보낸 다른 사람)이 있으면 한 문장 더. 처음 커서는 ‘닫기’, Esc로 닫혀요."],
  ],
  states: [
    "취소함: 위 알림 ‘요청을 취소했어요.’ 판이 닫히고 그 줄 결과가 ‘취소 · 내가 취소 · 시각’으로 바뀌어요.",
    "그사이 처리됨: 위 빨간 알림 ‘책임자가 이미 처리한 요청이에요. 목록에서 결과를 확인하세요.’ 목록을 새로 불러와요.",
    "실패: 위 빨간 알림 ‘요청을 취소하지 못했어요. 잠시 뒤 다시 눌러 주세요.’",
  ],
  why: "다른 지우기 창과 같은 모양이에요. 비고를 같이 고친 요청을 취소하면 비고도 되돌아간다고 오해하기 쉬워서, 남는 것을 창 안에 적었어요.",
  flow: "예전 앱: 없음. 지금 앱: ‘{유형}({대상}) 요청을 취소할까요?’ ‘취소한 요청은 책임자의 승인 대기 목록에서 빠지고 반영되지 않아요.’ 닫기 / 요청 취소, 이미 처리됨 문구. 그대로 따르고 남는 것 한 문장을 보탰어요.",
};
SCR["ME-04"] = {
  name: "계정·기기", path: "/me", who: "책임자 · 담당자", enter: "옆 줄 맨 아래 내 이름을 누를 때(책임자), 담당자는 ‘계정·기기’ 탭",
  html: () => acctPage(`${acct({ mk: 1 })}${pc({ mk: 2, mkFs: 5 })}${pin({ mk: 3 })}`, devCard(DEV_MGR, { mk: 4, sel: 1 })),
  extra: () => alt("글자 ‘크게’를 고른 PC: 이 화면도 한 단계 커져요", zoomed(acctPage(`${acct({})}${pc({ big: 1 })}${pin({})}`, devCard(DEV_MGR, { sel: 1 }), { toast: toast("이 PC에서 글자를 크게 했어요.") })))
    + alt("글자 ‘크게’일 때 창구 물품 제공(PRV-01): FHD 한 화면에 그대로 들어와요", zoomed(S4.SCR["PRV-01"].html()))
    + alt("담당자일 때: 탭이 둘, 기기 상태 여러 가지", acctPage(`${acct({ name: "이수아", ts: '<span translate="no">lee.sua@example.com</span>', role: "담당자", dev: '<span translate="no">이수아-노트북</span>' })}${pc({})}${pin({})}`, devCard(DEV_STAFF, { sel: 1, desc: "기기는 3대까지 등록돼요. 지금 1대가 등록돼 있어요. 쓰지 않는 기기를 해제하면 책임자에게 알림이 가요.", count: "등록 1대 · 3대까지" }), { staff: 1, tab: 1 }))
    + alt("메인 PC에서 나를 골라 들어왔을 때: 지금 기기는 공용, 손대지 않으면 잠겨요", acctPage(`${acct({ name: "이수아", ts: '<span translate="no">lee.sua@example.com</span>', role: "담당자", dev: `<span translate="no">메인 PC</span> ${tag("공용", "k")}`, lock: "손대지 않으면 10분 뒤 저절로 잠겨요" })}${pc({})}${pin({})}`, devCard(DEV_STAFF, { sel: -1, pre: note("지금은 메인 PC에서 들어와 있어요. 메인 PC는 여럿이 함께 쓰는 기기라 이 목록에 없어요."), desc: "기기는 3대까지 등록돼요. 지금 1대가 등록돼 있어요. 쓰지 않는 기기를 해제하면 책임자에게 알림이 가요.", count: "등록 1대 · 3대까지" }), { staff: 1, tab: 1 }))
    + alt("메인 PC에서만 쓰는 직원: Tailscale 계정과 기기가 없어요", acctPage(`${acct({ name: "정다솜", ts: '<span class="muted">없음 · 메인 PC에서만 쓰는 계정</span>', role: "담당자", dev: `<span translate="no">메인 PC</span> ${tag("공용", "k")}`, lock: "손대지 않으면 10분 뒤 저절로 잠겨요" })}${pc({})}${pin({})}`, card("내 기기", "", `<div class="mnone">${i("info", 20)}<span>메인 PC에서만 쓰는 계정이라 등록된 기기가 없어요. 내 기기로도 쓰려면 책임자에게 Tailscale 계정을 만들어 달라고 하세요.</span></div>`, { cls: "mdev" }), { staff: 1, tab: 1, av: "정" }))
    + alt("기기 목록을 불러오지 못했을 때", acctPage(`${acct({})}${pc({})}${pin({})}`, devCard([], { desc: "기기는 3대까지 등록돼요.", inner: stateCard(errBox("기기 목록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 }))) }))),
  items: [
    ["계정", "이름 · Tailscale 계정 · 역할 · 지금 기기. 메인 PC에서 들어왔으면 지금 기기에 ‘공용’과 잠금 시간(담당자 10분, 책임자 5분)."],
    ["이 PC", "막혔을 때 알림음 켜고 끄기와 ‘들어 보기’. 울리는 곳은 창구의 넷: 잘못된 바코드(13자리 아님 · 검사 숫자 틀림), 처음 보는 바코드, 담다가 30점이나 분류 한도를 처음 넘을 때, 이번 달에 이미 받은 고객을 골랐을 때. 성공 소리는 없어요. 처음엔 켜져 있고, 이 PC(브라우저)에만 저장돼요. 바로 바뀌고 따로 저장 단추가 없어요. 구현은 #40."],
    ["PIN", "PIN을 받은 사람만 보여요. 지금 PIN · 새 PIN · 한 번 더, ‘PIN 바꾸기’(Enter). 자세한 문구는 ME-05."],
    ["내 기기", "기기 이름 · 운영체제 · 상태(지금 쓰는 기기 초록, 등록됨, 등록 대기 노랑, 책임자가 해제 빨강, 해제됨 흐리게) · 마지막 접속 · 처음 접속. 고른 줄 끝에만 ‘해제’(Delete), 지금 쓰는 기기와 해제된 기기엔 없음 → ME-06. 메인 PC에서만 쓰는 직원은 기기 대신 안내."],
    ["글자 크기", "보통 · 크게 두 단계. 크게는 앱 전체의 글자와 칸을 12.5% 키워요(브라우저 확대와 달리 앱 안에서 바꿔 다른 사이트엔 영향 없음). 이 PC(브라우저)에만 저장돼요. 담당자 · 책임자 모두, 메인 PC에서도 써요(메인 PC는 그 PC 한 곳에 저장돼서 누가 들어와도 같아요). 구현은 #41."],
  ],
  states: [
    "책임자는 탭 없이 이 화면 하나(제목 ‘내 정보’). 담당자는 ‘계정·기기’ 탭.",
    "기기 목록 없음: ‘등록된 기기가 없어요.’ 불러오지 못함: 아래 ‘같은 자리의 다른 모습’.",
    "알림음을 끄면 위 알림 ‘이 PC에서 알림음을 껐어요.’ 켜면 ‘켰어요.’",
    "글자 크기를 바꾸면 위 알림 ‘이 PC에서 글자를 크게 했어요.’ / ‘보통으로 했어요.’ 크게일 때 FHD(1920×950)에서 창구 한 화면이 넘치지 않는지 아래에 그렸어요. 표는 한 번에 보이는 줄 수만 줄어요.",
  ],
  why: "넓은 화면을 한 줄로 늘어놓으면 기기 표가 맨 아래로 밀려 안 보였어요. 왼쪽은 나에 대한 것(계정 · 이 PC · PIN), 오른쪽은 기기 표로 나눠 1920×950 한 화면에 다 들어오게 했어요.",
  flow: "예전 앱: 마이페이지(이름 · 이메일 · 로그아웃 · 최근 로그인, 소셜 연동, 비밀번호 재설정 · 다른 기기 로그아웃 · 이메일 변경 · 계정 삭제 요청, 로그인 기록 5건). 지금 앱은 로그인이 없어서 이것들이 기기 목록 · 해제와 PIN으로 바뀌었어요. 지금 앱: 계정(이름 · Tailscale 계정 · 역할 · 지금 기기), PIN, 내 기기(3대, 해제, 상태 다섯), 메인 PC 전용 직원은 기기 숨김. 그대로 따르고, 4판에서 새로 정한 알림음(예전 · 지금 앱 모두 없음) 켜고 끄기를 ‘이 PC’로 보탰어요.",
};
SCR["ME-05"] = {
  name: "PIN 바꾸기", path: "/me", who: "PIN을 받은 책임자 · 담당자", enter: "ME-04의 PIN 칸에 넣고 ‘PIN 바꾸기’ 또는 Enter",
  html: () => acctPage(`${acct({})}${pc({})}${pin({ mk: 1, cur: dots, n1: dots, n2: dots, errCur: "PIN이 맞지 않아요. 4번 더 틀리면 잠겨요.", foCur: 1 })}`, devCard(DEV_MGR, { sel: -1 })),
  extra: () => alt("새 PIN이 규칙에 맞지 않을 때", acctPage(`${acct({})}${pc({})}${pin({ cur: dots, n1: dots, n2: dots, err1: "123456처럼 이어지는 숫자는 쓸 수 없어요.", fo1: 1 })}`, devCard(DEV_MGR, { sel: -1 })))
    + alt("새 PIN 두 칸이 서로 다를 때", acctPage(`${acct({})}${pc({})}${pin({ cur: dots, n1: dots, n2: dots, err2: "새 PIN이 서로 달라요. 다시 넣어 주세요.", fo2: 1 })}`, devCard(DEV_MGR, { sel: -1 })))
    + alt("바꾼 뒤: 칸이 비고 위 알림", acctPage(`${acct({})}${pc({})}${pin({})}`, devCard(DEV_MGR, { sel: -1 }), { toast: toast("PIN을 바꿨어요.") })),
  items: [
    ["PIN 칸", "가려진 숫자, 6자리만, 숫자 아닌 글자는 지워져요. 오류는 그 칸 아래 빨간 글, 커서는 첫 틀린 칸으로."],
  ],
  states: [
    "지금 PIN이 비었거나 6자리가 아님: ‘지금 PIN을 넣으세요.’",
    "지금 PIN이 틀림: ‘PIN이 맞지 않아요. {N}번 더 틀리면 잠겨요.’ 메인 PC에서 틀린 것과 함께 세요. 5번이면 ‘PIN을 여러 번 틀려 잠겼어요. 책임자에게 풀어 달라고 하세요.’",
    "새 PIN 규칙: ‘같은 숫자만 쓴 PIN은 쓸 수 없어요.’ ‘123456처럼 이어지는 숫자는 쓸 수 없어요.’ ‘지금 PIN과 다른 숫자로 정하세요.’ ‘새 PIN이 서로 달라요. 다시 넣어 주세요.’",
    "바꿈: 위 알림 ‘PIN을 바꿨어요.’ 세 칸이 비어요. 실패: 위 빨간 알림 ‘PIN을 바꾸지 못했어요. 잠시 뒤 다시 눌러 주세요.’",
  ],
  why: "문구는 메인 PC의 임시 PIN 바꾸기 화면과 똑같이 맞췄어요. 어디서 바꾸든 같은 말로 안내돼야 헷갈리지 않아요.",
  flow: "예전 앱: 없음(비밀번호 재설정 메일). 지금 앱: 지금 PIN · 새 PIN · 한 번 더, 규칙 문구, 틀린 횟수 세기, ‘PIN을 바꿨어요.’ 그대로 따랐어요.",
};
SCR["ME-06"] = {
  name: "기기 해제 확인", path: "/me", who: "책임자 · 담당자", enter: "ME-04에서 기기 줄의 ‘해제’를 누르거나 Delete",
  html: () => acctPage(`${acct({})}${pc({})}${pin({})}`, devCard(DEV_MGR, { sel: 1 }), {
    overlay: `<div style="position:relative">${mk(1, "left:-12px;top:-10px")}${dialog("박지원-휴대폰 기기를 해제할까요?", "<p>해제한 기기로는 이 앱에 들어올 수 없어요. 그 기기로 다시 접속하면 자리가 있을 때 다시 등록돼요. 책임자에게 알림이 가요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("기기 해제", "dd"), { d: 1, w: 480 })}</div>` }),
  extra: () => alt("해제한 뒤", acctPage(`${acct({})}${pc({})}${pin({})}`, devCard([DEV_MGR[0], [...DEV_MGR[1].slice(0, 2), ["해제됨", ""], "2026. 12. 17. 18:20", "2026. 12. 1.", 1], DEV_MGR[2]], { sel: 1, desc: "기기는 3대까지 등록돼요. 지금 1대가 등록돼 있어요. 쓰지 않는 기기를 해제하면 책임자에게 알림이 가요.", count: "등록 1대 · 3대까지" }), { toast: toast("박지원-휴대폰 기기를 해제했어요.") }))
    + alt("지금 쓰는 기기에서 Delete를 눌렀을 때", acctPage(`${acct({})}${pc({})}${pin({})}`, devCard(DEV_MGR, { sel: 0 }), { toast: toast("지금 쓰는 기기는 해제할 수 없어요.", "r") })),
  items: [
    ["해제 창", "제목에 기기 이름. 해제하면 어떻게 되는지와 다시 등록되는 길을 한 문단으로. 처음 커서는 ‘취소’, Esc로 닫혀요."],
  ],
  states: [
    "해제함: 위 알림 ‘{기기} 기기를 해제했어요.’ 그 줄이 ‘해제됨’으로 흐려지고 등록 대수가 줄어요.",
    "이미 해제됨(다른 곳에서): 위 알림 ‘{기기} 기기는 이미 해제돼 있어요.’ 목록을 새로 불러와요.",
    "지금 쓰는 기기: 해제 단추가 없고, Delete를 누르면 위 빨간 알림 ‘지금 쓰는 기기는 해제할 수 없어요.’",
    "실패: 위 빨간 알림 ‘기기를 해제하지 못했어요. 잠시 뒤 다시 눌러 주세요.’",
  ],
  why: "기기를 3대 다 채운 직원이 새 기기로 들어오려면 여기서 자리를 비워야 해요(문 앞 ‘기기 수 초과’ 화면이 여기로 보내요). 다른 지우기 창과 같은 모양으로, 다시 등록되는 길까지 적어 겁먹지 않게 했어요.",
  flow: "예전 앱: ‘다른 기기 로그아웃’(확인 → 보안 확인). 지금 앱: ‘{기기} 기기를 해제할까요?’ 같은 본문, ‘기기 해제’, 이미 해제 · 지금 기기 문구. 그대로 따랐어요.",
};

const ORDER = ["ME-01", "ME-02", "ME-03", "ME-04", "ME-05", "ME-06"];
function page(id) {
  const s = SCR[id];
  const n = ORDER.indexOf(id);
  const nav = `<div class="snav">${n > 0 ? `<a href="${ORDER[n - 1]}.html">← ${ORDER[n - 1]} ${SCR[ORDER[n - 1]].name}</a>` : `<a href="rec.html">← 기록 목차</a>`}<a href="me.html">내 정보 목차</a>${n < ORDER.length - 1 ? `<a href="${ORDER[n + 1]}.html">${ORDER[n + 1]} ${SCR[ORDER[n + 1]].name} →</a>` : `<a href="adm.html">관리 목차 →</a>`}</div>`;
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
  return `<div class="spec4"><div class="snav"><a href="rec.html">← 기록 목차</a><span></span><a href="adm.html">관리 목차 →</a></div><div class="k4 smeta"><div><span class="sid">내 정보</span><h1>내 정보 화면 · 4판</h1></div><dl><div><dt>크기</dt><dd>FHD 1920×1080 모니터에서 크롬을 최대화했을 때 앱이 쓰는 1920×950</dd></div><div><dt>흐름</dt><dd>옆 줄 맨 아래 내 이름으로 들어와요. 담당자는 내 요청 → 계정·기기, 책임자는 계정·기기만. 다른 탭과 같은 손버릇: ↑↓ → Enter로 오른쪽 판</dd></div><div><dt>예시</dt><dd>사람 · 기기 · 주소는 모두 지어낸 값</dd></div></dl></div>
<div class="k4 sidx">${ORDER.map((id) => `<a href="${id}.html"><span class="sid">${id}</span><b>${SCR[id].name}</b><small>${SCR[id].enter}</small></a>`).join("")}</div></div>`;
}

const CSS = `
.k4 .rail .av.on{outline:2px solid var(--leaf);outline-offset:3px}
.k4 .nw{white-space:nowrap;font-variant-numeric:tabular-nums}
.k4 .mres{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}.k4 .mres .muted{font-size:13.5px;font-variant-numeric:tabular-nums}
.k4 .mwhy{display:block;margin-top:4px;max-width:420px;font-size:13.5px;color:var(--red);white-space:normal;line-height:1.45}
.k4 .msum{display:block;white-space:nowrap}.k4 .msub{display:block;margin-top:3px;font-size:12.5px;color:var(--mut)}
.k4 td:has(.mwhy),.k4 td:has(.msub){padding-top:9px;padding-bottom:9px;height:auto}
.k4 .t tr.gone td{color:var(--dis)}.k4 .t tr.gone td b{color:var(--mut2);font-weight:600}
.k4 .mrb{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:11px;background:var(--surface2);font-size:14.5px}
.k4 .mrb.p{background:var(--warnbg2)}.k4 .mrb.a{background:var(--mint2)}.k4 .mrb.r{background:var(--redbg)}
.k4 .mnote{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:11px;box-shadow:inset 0 0 0 1.5px var(--redline);font-size:15px;line-height:1.5;color:var(--ink2)}.k4 .mnote b{font-size:12.5px;color:var(--red)}
.k4 .mdf .t td:first-child{color:var(--mut);font-size:13.5px;white-space:nowrap}.k4 .mdf .t td{height:auto;padding-top:9px;padding-bottom:9px}
.k4 .megrid{display:grid;grid-template-columns:560px minmax(0,1fr);gap:20px;flex:1;min-height:0}
.k4 .mcol{display:flex;flex-direction:column;gap:14px;min-height:0}
.k4 .mcard{background:var(--surface);border-radius:16px;padding:16px 22px 18px;box-shadow:0 1px 2px var(--shadow);display:flex;flex-direction:column;gap:10px}
.k4 .mcard.mdev{min-height:0}.k4 .mcard.mdev .tfw{flex:1}.k4 .mcard.mdev .tw{box-shadow:inset 0 0 0 1px var(--line)}
.k4 .mch{display:flex;align-items:center;justify-content:space-between}.k4 .mch h3{margin:0;font-size:17px;font-weight:800;color:var(--forest)}
.k4 .mcd{margin:-4px 0 2px;font-size:13.5px;color:var(--mut);line-height:1.5}
.k4 .mdl{display:grid;grid-template-columns:120px 1fr;row-gap:10px;margin:2px 0 0;font-size:15px}.k4 .mdl dt{color:var(--mut);font-size:14px}.k4 .mdl dd{margin:0;display:flex;align-items:center;gap:8px}
.k4 .mrow2{display:flex;align-items:center;justify-content:space-between}
.k4 .mpin{display:flex;flex-direction:column;gap:12px}.k4 .mpf{display:flex;align-items:center;justify-content:space-between;gap:12px}.k4 .mpf .rhint{max-width:290px}
.k4 .mnone{display:flex;gap:10px;align-items:flex-start;padding:14px 16px;border-radius:11px;background:var(--surface2);color:var(--ink2);font-size:14.5px;line-height:1.55}.k4 .mnone .ic{flex:none;color:var(--pine);margin-top:2px}
.k4 .mcard .nt{margin:0}
.k4 .zin{width:1706.67px;zoom:1.125}
.k4 .mfs{margin-top:4px;padding-top:12px;border-top:1px solid var(--line)}.k4 .mfl small{font-size:13px;font-weight:500;margin-left:6px}.k4 .mfl{font-size:15px;font-weight:600}.k4 .mfs .seg span{min-width:72px;text-align:center}
`;
return { SCR, ORDER, page, index, CSS };
})();
