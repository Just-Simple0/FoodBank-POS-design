/* 4판 화면: 기록 탭(통계 및 제공 이력). FHD(1920 폭) 기준. 생김새는 4판 공통 조각, 흐름은 예전·지금 앱 문서로 맞춤. 고객·처리자·숫자는 모두 지어낸 값 */
const R4 = (() => {
const { i, kb, btn, ib, tag, fld, chk, seg, table, tr, pager, empty, errBox, note, toast, dialog, CAT } = K4;
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const giftbox = K4.giftbox;
const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = (o = {}) => `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.filter(([, t]) => !(o.staff && t === "관리")).map(([ic, t]) => `<span class="rl${t === "기록" ? " on" : ""}">${i(ic, 22)}${t}${t === "관리" ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av">${o.staff ? "이" : "박"}</span></nav>`;
const TABS = ["제공 내역", "방문 일자", "생명사랑"];
const tabs = (cur) => `<div class="ut">${TABS.map((t, n) => `<span class="${n === cur ? "on" : ""}">${t}</span>`).join("")}</div>`;
const shell = (body, o = {}) => `<div class="k4 scr"><div class="shellx" style="height:${o.h || 950}px;position:relative">${rail(o)}<div class="pmain"><div class="phd" style="position:relative"><h2>${TABS[o.tab || 0]}</h2>${o.toast ? `<div class="ttop">${o.toast}</div>` : ""}${tabs(o.tab || 0)}${o.mkTab ? mk(o.mkTab, "right:-10px;top:-6px") : ""}</div>${body}</div>${o.overlay ? `<div class="ovl">${o.overlay}</div>` : ""}</div></div>`;
const altHead = (cap) => `<div class="k4 sx"><h3>같은 자리의 다른 모습</h3><p class="cap">${cap}</p></div>`;
const alt = (cap, html) => altHead(cap) + html;
const fill = (html) => `<div class="tfill">${html.replace('<div class="tw"><table', '<div class="tw"><div class="tsc"><table').replace("</table>", "</table></div>")}</div>`;
const stateCard = (inner) => `<div class="tfill"><div class="tw scard">${inner}</div></div>`;

/* 숫자 카드: 기준일은 가장 최근 문 연 날(오늘 2026. 12. 18. 금), 견준 날은 그 앞 문 연 날 */
const nums = (o = {}) => `<div class="rnums" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}
<div class="rnum"><div><span class="rl4">일일 방문 인원 <em>12. 18.(금)</em></span><b class="big">42<small>명</small></b><span class="dlt">${i("up", 14)}12. 17.(목)보다 5명(13.5%) 늘었어요</span></div></div>
<div class="rnum"><div><span class="rl4">일일 제공 수량 <em>12. 18.(금)</em></span><b class="big">131<small>개</small></b><span class="dlt">${i("up", 14)}12. 17.(목)보다 13개(11.0%) 늘었어요</span></div></div>
<div class="rnum"><div><span class="rl4">월간 방문 인원 <em>12월</em></span><b class="big">342<small>명</small></b><span class="dlt">방문률 67% · 지원 고객 512명 중</span></div><span style="position:relative">${o.mkDay ? mk(o.mkDay, "left:-12px;top:-12px") : ""}${btn("날짜별 보기", "s", { sm: 1, icon: "cal", fo: o.foDay })}</span></div></div>`;

/* 지어낸 제공 내역: 시각, 고객, 생년월일, 생명사랑, [상품, 수량, 점수], 처리자, 이번 제공 비고 */
const PROV = [
  ["15:42", "박구름", "1948. 3. 12.", 1, [["쌀 10kg", 1, 6], ["두유 190ml", 2, 1.5], ["참치캔 150g", 1, 2]], "이수아", "계단이 힘드셔서 문 앞까지 들어 드림"],
  ["15:20", "한여름", "1961. 11. 30.", 0, [["두부", 2, 2], ["라면 5입", 1, 3]], "박지원"],
  ["14:58", "최다온", "1952. 7. 2.", 0, [["쌀 10kg", 1, 6]], "이수아"],
  ["14:31", "윤솔", "1958. 1. 9.", 0, [["깍두기 소분 500g", 1, 2], ["콩나물 소분 300g", 2, 1], ["두유 190ml", 2, 1.5]], "이수아", "콩나물은 다음 방문 때 한 봉 더 드리기로 함"],
  ["13:05", "오하늘", "1949. 5. 21.", 1, [["참치캔 150g", 2, 2], ["라면 5입", 1, 3]], "박지원"],
  ["11:40", "한가람", "1960. 8. 14.", 0, [["쌀 10kg", 1, 6], ["두부", 1, 2]], "이수아"],
  ["11:12", "서다온", "1955. 12. 2.", 0, [["밀가루 1kg", 1, 2], ["두유 190ml", 1, 1.5]], "박지원"],
];
const qn = (r) => r[4].reduce((a, [, q]) => a + q, 0);
const pn = (r) => r[4].reduce((a, [, q, p]) => a + q * p, 0);
const f1 = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(1));
const life = tag("생명사랑", "g");
const who = (r) => `<span class="nmb"><b class="cnm">${r[1]}</b>${r[3] ? life : ""}</span>`;
const sl = (xs, sub) => `${xs.map((x) => `<div class="sl">${x}</div>`).join("")}<div class="sl sub">${sub}</div>`;
const provRow = (r, cls = "", day = "2026. 12. 18.") => tr([
  [`<div class="sl">${day} ${r[0]}</div>`, ""], [`<div class="sl">${who(r)}</div>`, ""], [`<div class="sl muted">${r[2]}</div>`, ""],
  [sl(r[4].map(([n]) => n), "소계"), ""], [sl(r[4].map(([, q]) => q), qn(r)), "num"], [sl(r[4].map(([, , p]) => `${f1(p)}점`), ""), "num"],
  [sl(r[4].map(([, q, p]) => `${f1(q * p)}점`), `${f1(pn(r))}점`), "num"], [`<div class="sl">${r[5]}</div>`, ""], [r[6] ? `<div class="memo">${r[6]}</div>` : "", ""],
], cls);
const PH0 = "기록 검색하기";
const pageFoot = (o = {}) => `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${o.noOpen ? "" : `${kb("Enter")} 열기 · `}${kb("/")} 찾기</span><span class="rw c" style="gap:14px"><span class="muted">${o.count || "오늘 42건 중 1–20"}</span><span class="rper">${K4.dd ? K4.dd("", o.per || "20개씩", { w: 0 }) : ""}</span>${pager(1, o.pages || 3)}</span>`;
const provTable = (rows, o = {}) => `<div class="rv">${fill(table([["제공일시", { sort: "down" }], ["고객", { sort: o.sortName }], "생년월일", "받은 것", ["수량", { num: 1 }], ["점수", { num: 1 }], ["합계", { num: 1 }], "처리자", "비고"],
  rows.map((r, n) => provRow(r, n < (o.chg || 0) ? "chg4" : n === (o.sel ?? 0) ? "hov" : "")), pageFoot(o)))}</div>`;

/* 찾기 줄: 찾기 칸 + 찾을 칸 + 정확히 일치 + 기간(탭마다 다름) + 엑셀 */
const field = (val, o = {}) => `<span style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-12px") : ""}${fld("", val, { trail: i("down", 18, "lead"), fo: o.fo }).replace('<div class="f" style="', `<div class="f" style="${o.wd ? `width:${o.wd}px;` : ""}`)}${o.pop || ""}</span>`;
const exact = (on) => `<span class="rck">${chk(on, "정확히 일치")}</span>`;
const dateRange = (o = {}) => `<span class="rdate" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-12px") : ""}${fld("", o.a || "2026. 12. 18.", { lead: "cal", err: o.bad ? " " : "", fo: o.fo })}<span class="muted">~</span>${fld("", o.b || "2026. 12. 18.", { lead: "cal" })}${o.pop || ""}</span>`;
const quick = (cur = 0, m) => `<span style="position:relative">${m ? mk(m, "left:-12px;top:-12px") : ""}${seg(["오늘", "어제", "최근 7일", "이번 달", "지난 달"], cur)}</span>`;
const excel = (o = {}) => `<span style="position:relative;margin-left:auto">${o.mk ? mk(o.mk, "left:-12px;top:-12px") : ""}${btn("엑셀 내려받기", "s", { icon: "dl", off: o.off, busy: o.busy })}</span>`;
const search = (o = {}) => `<span class="rq" style="position:relative">${o.mk ? mk(o.mk, "left:-12px;top:-10px") : ""}${fld("", o.val || "", { lead: "search", fo: o.fo !== false && !o.val, ph: o.ph || PH0, trail: o.val ? ib("x", "지우기") : "" })}</span>`;
const fieldMenu = (xs, on = 0) => `<div class="opts rpop" style="width:260px"><div class="ol">${xs.map((x, k) => `<div class="${k === on ? "on" : ""}"><span>${x}</span>${k === on ? i("check", 16) : ""}</div>`).join("")}<div class="of"><span>${kb("↑")}${kb("↓")} 옮기기</span><span>${kb("Enter")} 고르기</span></div></div></div>`;
const toolProv = (o = {}) => `<div class="rtool">${search({ ...o, fo: o.bad || o.calPop || o.colPop ? false : o.fo })}${field(o.col || "모든 칸", { mk: o.mkCol, pop: o.colPop, fo: !!o.colPop })}${exact(o.exact)}${dateRange({ mk: o.mkDate, bad: o.bad, a: o.a, b: o.b, pop: o.calPop, fo: !!o.calPop || !!o.bad })}${quick(o.quick ?? 0, o.mkQuick)}${excel({ mk: o.mkX, off: o.xOff, busy: o.xBusy })}</div>`;

/* 왼쪽 좁은 목록: 판이 열리면 한 제공 = 한 줄 */
const brief = (r) => (r[4].length > 1 ? `${r[4][0][0]} 외 ${r[4].length - 1}개` : r[4][0][0]);
const narrow = (rows, o = {}) => fill(table(["제공일시", "고객", "받은 것", ["합계", { num: 1 }]],
  rows.map((r, n) => tr([`<span class="muted">12. 18.</span> ${r[0]}`, who(r), brief(r), [`${f1(pn(r))}점`, "num"]], n < (o.chg || 0) ? "chg4" : n === (o.sel ?? 0) ? "sel" : "")),
  `<span class="muted">${o.count || "1–20 / 42건"}</span>${pager(1, 3)}`));
const leftList = (o = {}) => `<div class="ccol2"><div class="rtool">${search({ fo: false })}${dateRange({})}</div><div class="tfw">${narrow(o.rows || PROV, o)}</div></div>`;
const split = (left, right) => `<div class="csplit">${left}${right}</div>`;

/* 오른쪽 판: 제공 내역 열기·고치기 */
const itemsBox = (r) => `<div class="rit">${table(["받은 것", ["수량", { num: 1 }], ["점수", { num: 1 }], ["합계", { num: 1 }]], r[4].map(([n, q, p]) => tr([n, [q, "num"], [`${f1(p)}점`, "num"], [`${f1(q * p)}점`, "num"]])).concat(tr([`<b>소계</b>`, [`<b>${qn(r)}</b>`, "num"], "", [`<b>${f1(pn(r))}점</b>`, "num"]], "subr")))}</div>`;
const custCard = (o = {}) => {
  const now = `<div class="rcu${o.to ? " was" : ""}"><b>박구름</b>${life}<span class="muted">여 · 1948. 3. 12. · 010-0000-2817</span></div>`;
  if (!o.to) return now;
  return `${now}<div class="rcu to"><span class="chg g">바꿀 고객</span><b>${o.to}</b><span class="muted">${o.toMeta}</span>${btn("되돌리기", "q", { sm: 1, icon: "undo" })}</div>`;
};
const custPop = `<div class="opts rpop cpk" style="width:552px"><div class="ol"><div class="ph2">‘한여’로 시작하는 지원 고객 3명</div><div class="on"><span><mark>한여</mark>울 <small>여 · 1957. 4. 8. · 010-0000-6610</small></span>${kb("Enter")}</div><div class="dis"><span><mark>한여</mark>름 <small>여 · 1961. 11. 30.</small></span><small>12월에 이미 받았어요</small></div><div><span><mark>한여</mark>진 <small>남 · 1950. 2. 17. · 전화번호 없음</small></span></div><div class="of"><span>${kb("↑")}${kb("↓")} 옮기기</span><span>${kb("Enter")} 고르기</span><span>${kb("Esc")} 닫기</span></div></div></div>`;
function panel(o = {}) {
  const r = PROV[0];
  const body = `<div class="frow">${fld('제공일시 <span class="opt">고칠 수 없어요</span>', "2026. 12. 18. 15:42", { ro: 1 })}<div style="position:relative;flex:1 1 0">${o.mkHand ? mk(o.mkHand, "right:-12px;top:-6px") : ""}${fld("처리자", o.hand || "이수아", { fo: o.foHand })}</div></div>
<div class="rblk" style="position:relative">${o.mkCust ? mk(o.mkCust, "left:-36px;top:-3px") : ""}<label class="rlab">고객</label>${custCard(o)}${o.to ? "" : `<div style="position:relative">${fld("", o.q || "", { lead: "search", ph: "고객 검색하기", fo: !!o.q, trail: o.q ? ib("x", "지우기") : "" })}${o.q ? custPop : ""}</div>`}<small class="rhint">${o.to ? "다시 찾으려면 되돌리기를 누르거나 이름을 바로 쳐요." : "지원 고객 중 이 달에 안 받은 분만 나와요. 방문 기록도 함께 옮겨 가요."}</small></div>
<div class="rblk" style="position:relative">${o.mkItems ? mk(o.mkItems, "left:-36px;top:-3px") : ""}<label class="rlab">받은 것</label>${itemsBox(r)}<div class="rmemo"><span>비고</span>${r[6]}</div><small class="rhint">받은 것과 비고는 여기서 고칠 수 없어요. 바꾸려면 창구의 ‘물품 교환’을 써 주세요(최근 50일 제공만).</small></div>`;
  const foot = o.bar || `<div class="pft">${btn(o.staff ? "삭제 요청" : "제공 내역 지우기", "d", { sm: 1 })}<span class="rw c" style="gap:8px">${btn("취소", "s", { kb: ["Esc"] })}${btn(o.staff ? "승인 요청" : "저장", "p", { kb: ["Ctrl", "Enter"], off: !o.changed })}</span></div>`;
  const sub = o.staff ? "저장하면 책임자에게 승인 요청이 가요." : "처리 이수아 · 2026. 12. 18. 15:42";
  return `<aside class="cpan">${o.mkPan ? mk(o.mkPan, "left:-12px;top:-10px") : ""}<div class="cph"><div><h3>박구름 고객 제공 내역</h3><p>${sub}</p></div>${ib("x", "닫기")}</div><div class="cpb" style="position:relative">${body}</div><div style="position:relative">${o.mkFoot ? mk(o.mkFoot, "left:-12px;top:-10px") : ""}${foot}</div></aside>`;
}
const lifeBar = `<div class="cbar"><b>${i("alert", 20)}그래도 한여울 고객으로 옮길까요?</b><ul><li>한여울 고객은 이 제공의 분기(2026년 4분기)에 이미 생명사랑을 받았어요.</li></ul><div class="cbr">${btn("그래도 저장", "s")}${btn("다시 고르기", "p", { kb: ["Esc"], fo: 1 })}</div></div>`;
const discardBar = `<div class="cbar"><b>${i("alert", 20)}고친 내용을 버릴까요?</b><ul><li>고객을 한여울로 바꿨어요. 저장하지 않으면 사라져요.</li></ul><div class="cbr">${btn("버리고 닫기", "d")}${btn("계속 고치기", "p", { kb: ["Esc"], fo: 1 })}</div></div>`;
const TO = { to: "한여울", toMeta: "여 · 1957. 4. 8. · 010-0000-6610" };

/* 달력: 기간 칸을 누르면. 오늘(12. 18.) 뒤는 못 골라요 */
function month(y, m, first, days, o = {}) {
  const cells = [];
  for (let k = 0; k < first; k++) cells.push('<i class="nil"></i>');
  for (let d = 1; d <= days; d++) {
    const inR = o.a && d >= o.a && d <= o.b, edge = (d === o.a && !o.noA) || (d === o.b && !o.noB);
    cells.push(`<i class="${o.after && d > o.after ? "off" : ""}${inR ? " in" : ""}${edge ? " ed" : ""}${o.today === d ? " td" : ""}${o.cur === d ? " cu" : ""}">${d}</i>`);
  }
  return `<div class="mo"><b>${y}년 ${m}월</b><div class="wk">${["일", "월", "화", "수", "목", "금", "토"].map((x) => `<span>${x}</span>`).join("")}</div><div class="dg">${cells.join("")}</div></div>`;
}
const QP = ["오늘", "어제", "최근 7일", "이번 달", "지난 달"];
const QV = ["올해 회계연도", "지난 회계연도", "이번 달", "지난 달"];
const calKeys = `<div class="of"><span>${kb("←")}${kb("→")}${kb("↑")}${kb("↓")} 날짜 옮기기</span><span>${kb("PageUp")}${kb("PageDown")} 달 넘기기</span><span>${kb("Enter")} 시작일·끝일 고르기</span><span>${kb("Esc")} 닫기</span></div>`;
const calPopF = (o = {}) => `<div class="opts rpop cal4"><div class="cq">${(o.qs || QP).map((x, k) => `<span class="${k === (o.q ?? 2) ? "on" : ""}">${x}</span>`).join("")}</div><div class="cms"><div class="cmh">${ib("left", "이전 달")}<span></span>${ib("right", "다음 달", o.nextOn ? "" : "off")}</div><div class="cmr">${o.months || month(2026, 11, 0, 30, {}) + month(2026, 12, 2, 31, { a: 12, b: 18, after: 18, today: 18, cur: 12 })}</div>${calKeys}</div></div>`;
const calPop = calPopF();

/* 월별 일일 방문 창 */
const DAYS = [[1, "화", 24], [2, "수", 19], [3, "목", 22], [4, "금", 25], [7, "월", 21], [8, "화", 23], [9, "수", 20], [10, "목", 26], [11, "금", 18], [14, "월", 22], [15, "화", 24], [16, "수", 19], [17, "목", 37], [18, "금", 42]];
const NOV = (() => { const w = ["일", "월", "화", "수", "목", "금", "토"], n = [21, 18, 23, 20, 25, 19, 22, 24, 17, 21, 26, 20, 18, 23, 22, 19, 24, 20, 18, 21]; const out = []; let k = 0; for (let d = 1; d <= 30; d++) { const wd = (d - 1) % 7; if (wd > 0 && wd < 6) out.push([d, w[wd], n[k++ % n.length]]); } return out; })();
const nextBtn = (on) => `<span class="b s sm${on ? "" : " off"}"><span>다음 달</span>${i("right", 16)}</span>`;
const dayTable = (xs, m) => table(["일자", ["방문 인원", { num: 1 }]], xs.map(([d, w, n]) => tr([`${m}. ${d}.(${w})`, [`${n}명`, "num"]])));
const monthDlg = (o = {}) => { const xs = o.nov ? NOV : DAYS, m = o.nov ? 11 : 12, h = Math.ceil(xs.length / 2);
  return dialog("월별 일일 방문", `<div class="mrow" style="position:relative">${o.mk ? mk(o.mk, "left:-14px;top:-4px") : ""}${btn("이전 달", "s", { sm: 1, icon: "left" })}<b>${o.m || "2026년 12월"}</b>${nextBtn(o.next)}</div>${o.err ? `<div class="merr">${errBox(`${m}월 방문 기록을 불러오지 못했어요`, "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 }))}</div>` : `<div class="mtb" style="position:relative">${o.mk2 ? mk(o.mk2, "left:-14px;top:-4px") : ""}<div class="mgrid">${dayTable(xs.slice(0, h), m)}${dayTable(xs.slice(h), m)}</div><div class="mtot"><b>${m}월 합계 · 문 연 날 ${xs.length}일</b><b>${xs.reduce((a, x) => a + x[2], 0)}명</b></div></div>`}`, btn("닫기", "p", { kb: ["Esc"], fo: !o.err }), { x: 1, w: 560 }); };

/* 방문 일자 탭 */
const lab = (t) => `<span class="tlab">${t}</span>`;
const quickV = (cur = 0, m) => `<span style="position:relative">${m ? mk(m, "left:-12px;top:-12px") : ""}${seg(QV, cur)}</span>`;
const toolVisit = (o = {}) => `<div class="rtool">${search({ mk: o.mkQ, fo: o.calPop ? false : o.fo, val: o.val })}${field("모든 칸", {})}${exact(false)}${dateRange({ mk: o.mkDate, a: o.a || "2026. 3. 1.", b: o.b || "2026. 12. 18.", pop: o.calPop, fo: !!o.calPop })}${quickV(o.quick ?? 0, o.mkQuick)}${excel({ mk: o.mkX, off: o.xOff })}</div>`;
const VIS = [
  ["강바다", "1953. 6. 3.", ["3. 5.", "4. 2.", "5. 7.", "6. 4.", "7. 2.", "8. 6.", "9. 3.", "10. 8.", "11. 5.", "12. 3."]],
  ["박구름", "1948. 3. 12.", ["3. 12.", "4. 16.", "5. 14.", "6. 11.", "7. 16.", "8. 13.", "9. 10.", "10. 15.", "11. 20.", "12. 18."]],
  ["서다온", "1955. 12. 2.", ["3. 20.", "5. 22.", "7. 24.", "9. 25.", "12. 18."]],
  ["오하늘", "1949. 5. 21.", ["4. 9.", "5. 8.", "6. 5.", "8. 7.", "9. 4.", "10. 2.", "11. 6.", "12. 18."]],
  ["윤솔", "1958. 1. 9.", ["3. 3.", "4. 7.", "5. 6.", "6. 2.", "7. 7.", "8. 4.", "9. 1.", "10. 6.", "11. 3.", "12. 18."]],
  ["최다온", "1952. 7. 2.", ["6. 18.", "7. 23.", "8. 20.", "9. 17.", "10. 22.", "11. 18.", "12. 18."]],
  [null, "1946. 9. 9.", ["3. 6.", "4. 3.", "5. 8."]],
  ["한가람", "1960. 8. 14.", ["3. 13.", "4. 10.", "6. 12.", "7. 10.", "8. 14.", "9. 11.", "10. 16.", "11. 13.", "12. 18."]],
  ["한여름", "1961. 11. 30.", ["11. 27.", "12. 18."]],
  ["한여울", "1957. 4. 8.", ["3. 27.", "4. 24.", "5. 29.", "6. 26.", "7. 31.", "8. 28.", "9. 25.", "10. 30.", "11. 27.", "12. 4."]],
];
const chips = (xs, y = "2026", on = -1) => `<span class="dch">${xs.map((d, k) => `<span class="${k === on ? "on" : ""}">${/^\d{4}\./.test(d) ? d : `${y}. ${d}`}</span>`).join("")}</span>`;
const visitTable = (rows, o = {}) => fill(table([["고객", { sort: "up" }], "생년월일", "방문일"], rows.map((r, n) => tr([r[0] ? `<b class="cnm">${r[0]}</b>` : '<span class="muted">지워진 고객</span>', `<span class="muted">${r[1]}</span>`, chips(r[2], "2026", n === (o.sel ?? 1) ? (o.chip ?? -1) : -1)], n === (o.sel ?? 1) ? "hov" : "")),
  `<span class="muted hint">${kb("↑", "↓")} 줄 옮기기 · ${kb("←", "→")} 날짜 옮기기 · ${kb("Enter")} 그날 보기 · ${kb("/")} 찾기</span><span class="rw c" style="gap:14px"><span class="muted">${o.count || "2026. 3. 1.–12. 18. 방문한 고객 386명 중 1–20"}</span><span class="rper">${K4.dd("", "20개씩", { w: 0 })}</span>${pager(1, o.pages || 20)}</span>`));
/* 해를 넘긴 기간(2025. 11. 1.~2026. 1. 31.) */
const VIS2 = [
  ["강바다", "1953. 6. 3.", ["2025. 11. 6.", "2025. 12. 4.", "2026. 1. 8."]],
  ["박구름", "1948. 3. 12.", ["2025. 11. 13.", "2025. 12. 11.", "2026. 1. 15."]],
  ["오하늘", "1949. 5. 21.", ["2025. 12. 5.", "2026. 1. 9."]],
  ["윤솔", "1958. 1. 9.", ["2025. 11. 4.", "2025. 12. 2.", "2026. 1. 6."]],
  [null, "1946. 9. 9.", ["2025. 11. 7.", "2025. 12. 5."]],
  ["한가람", "1960. 8. 14.", ["2025. 11. 14.", "2026. 1. 16."]],
];
/* 방문 날짜를 누르면: 오른쪽 판에 그날 제공 */
const vnarrow = (o = {}) => fill(table(["고객", "방문일"], VIS.map((r, n) => tr([r[0] ? `<b class="cnm">${r[0]}</b><small class="muted bd">${r[1]}</small>` : '<span class="muted">지워진 고객</span>', chips(r[2], "2026", n === 1 ? 9 : -1)], n === 1 ? "sel" : "")), `<span class="muted">1–20 / 386명</span>${pager(1, 20)}`));
const vleft = () => `<div class="ccol2"><div class="rtool">${search({ fo: false })}${dateRange({ a: "2026. 3. 1.", b: "2026. 12. 18." })}</div><div class="tfw">${vnarrow()}</div></div>`;
function vpanel(o = {}) {
  const r = PROV[0];
  const body = `<div class="vtime"><b>15:42</b><span>처리 이수아</span>${life}</div><div class="rblk" style="position:relative">${o.mkItems ? mk(o.mkItems, "left:-36px;top:-3px") : ""}<label class="rlab">받은 것</label>${itemsBox(r)}<div class="rmemo"><span>비고</span>${r[6]}</div></div>`;
  return `<aside class="cpan">${o.mkPan ? mk(o.mkPan, "left:-12px;top:-10px") : ""}<div class="cph"><div><h3>박구름 고객 12. 18.(금) 방문</h3><p>이날 제공 1건</p></div>${ib("x", "닫기")}</div><div class="cpb" style="position:relative">${body}</div><div class="pft" style="position:relative">${o.mkFoot ? mk(o.mkFoot, "left:-12px;top:-10px") : ""}<span></span><span class="rw c" style="gap:8px">${btn("닫기", "s", { kb: ["Esc"] })}${btn("제공 내역에서 열기", "p", { kb: ["Enter"] })}</span></div></aside>`;
}

/* 생명사랑 탭 */
const toolLife = (o = {}) => `<div class="rtool">${search({ mk: o.mkQ, fo: o.fo })}${field("모든 칸", {})}${exact(false)}<span class="rfy" style="position:relative">${o.mkY ? mk(o.mkY, "left:-12px;top:-12px") : ""}${lab("연도")}${field("2026년", { wd: 120 })}${seg(["1분기", "2분기", "3분기", "4분기"], o.q ?? 3)}</span>${excel({ mk: o.mkX, off: o.xOff })}</div>`;
const LIFE = [
  ["박구름", "1948. 3. 12.", "여", "기초생활보장수급자", "독거어르신"],
  ["오하늘", "1949. 5. 21.", "여", "차상위계층", "독거어르신"],
  ["강바다", "1953. 6. 3.", "남", "기초생활보장수급자", "장애인"],
  ["윤봄", "1950. 10. 27.", "여", "긴급지원대상자", "노인부부"],
  ["한여울", "1957. 4. 8.", "여", "차상위계층", "한부모가정"],
  ["문가을", "1944. 1. 30.", "남", "기초생활보장수급자", "독거어르신"],
];
const lifeTable = (o = {}) => fill(table([["성명", { sort: "up" }], "생년월일", "성별", ...(o.staff ? [] : ["이용자구분", "이용자분류"]), ""],
  LIFE.map((r, n) => tr([`<b class="cnm">${r[0]}</b>`, `<span class="muted">${r[1]}</span>`, r[2], ...(o.staff ? [] : [r[3], r[4]]), [n === (o.sel ?? 1) ? `<span style="position:relative">${o.mkDel ? mk(o.mkDel, "left:-26px;top:4px") : ""}${btn(o.staff ? "삭제 요청" : "생명사랑 지우기", "d", { sm: 1 })} <span class="muted hint">${kb("Delete")}</span></span>` : "", "num"]], n === (o.sel ?? 1) ? "hov" : "")),
  `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Delete")} 지우기 · ${kb("/")} 찾기</span><span class="muted">2026년 4분기 6명</span>`));

const staffNote = (m, t) => `<div style="position:relative">${m ? mk(m, "left:-12px;top:-10px") : ""}${note(t || "지원 중인 고객의 내역만 보여요. 고치기·지우기는 책임자가 승인하면 반영돼요. 위 숫자는 모든 고객을 세요.")}</div>`;

const SCR = {};
SCR["REC-01"] = {
  name: "제공 내역", path: "/records", who: "책임자(담당자는 REC-02)", enter: "옆 줄 ‘기록’을 누를 때",
  html: () => shell(`${nums({ mk: 1, mkDay: 2 })}${toolProv({ mk: 3, mkCol: 4, mkDate: 5, mkQuick: 6, mkX: 7 })}<div class="tfw" style="position:relative">${mk(8, "left:-12px;top:-10px")}${provTable(PROV)}</div>`, { mkTab: 9 }),
  extra: () => alt("찾을 칸을 고를 때: 고르면 그 칸에서만 찾고, ‘정확히 일치’를 켜면 글자가 똑같은 것만", shell(`${nums()}${toolProv({ val: "박구름", col: "고객명", exact: 1, colPop: fieldMenu(["모든 칸", "제공일", "고객명", "생년월일", "받은 것", "처리자"], 2) })}<div class="tfw">${provTable([PROV[0]], { count: "1건" })}</div>`))
    + alt("기간 칸을 누를 때: 두 달 달력. 왼쪽은 기간 바로 고르기와 같아요", shell(`${nums()}${toolProv({ a: "2026. 12. 12.", b: "2026. 12. 18.", quick: 2, calPop })}<div class="tfw">${provTable(PROV, { count: "12. 12.–12. 18. 238건 중 1–20", pages: 12 })}</div>`))
    + alt("찾은 내역이 없을 때(엑셀 단추는 흐리게)", shell(`${nums()}${toolProv({ val: "박하늘", xOff: 1 })}${stateCard(empty("‘박하늘’로 찾은 제공 내역이 없어요", "검색어를 바꾸거나 기간을 다시 골라 보세요.", btn("검색어 지우기", "s", { sm: 1, fo: 1 })))}`))
    + alt("고른 기간에 제공이 없을 때(문 닫은 날 등)", shell(`${nums()}${toolProv({ a: "2026. 12. 13.", b: "2026. 12. 13.", quick: -1, xOff: 1 })}${stateCard(empty("이 기간에 제공 내역이 없어요", "기간을 다시 골라 보세요. 주말·공휴일엔 제공이 없어요."))}`))
    + alt("기간이 거꾸로일 때", shell(`${nums()}${toolProv({ a: "2026. 12. 18.", b: "2026. 12. 11.", quick: -1, bad: 1, xOff: 1 })}${stateCard(empty("기간을 다시 골라 주세요", "시작일 12. 18.이 끝일 12. 11.보다 늦어요. <br>날짜를 고치거나 기간 바로 고르기를 눌러요."))}`))
    + alt("목록을 불러오지 못했을 때", shell(`${nums()}${toolProv({ xOff: 1 })}${stateCard(errBox("제공 내역을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`))
    + alt("엑셀을 만드는 동안: 단추에 도는 표시, 다 되면 위 알림", shell(`${nums()}${toolProv({ a: "2026. 12. 1.", b: "2026. 12. 18.", quick: 3, xBusy: 1 })}<div class="tfw">${provTable(PROV, { count: "12월 518건 중 1–20", pages: 26 })}</div>`, { toast: toast("물품제공내역_2026.12.18.xlsx를 내려받았어요.") })),
  items: [
    ["숫자 카드", "일일 방문 인원 · 일일 제공 수량 · 월간 방문 인원. 기준일은 가장 최근 문 연 날, 견준 날은 그 앞 문 연 날(주말·공휴일은 건너뛰어요). 변화는 화살표와 말로만 보여요(늘어도 줄어도 좋고 나쁨이 아니라 색은 쓰지 않아요). 방문률 = 월간 방문 ÷ 지원 고객 수. 숫자는 모든 고객을 세요(담당자도). 세 탭 모두 위에 있어요."],
    ["날짜별 보기", "월별 일일 방문 창(REC-05)을 열어요."],
    ["찾기 칸", "들어오면 커서가 여기 있어요. 치다가 멈추면 찾아요. 이름은 띄어쓰기·하이픈·대소문자를, 날짜는 . - : 를 무시해요. 어디서든 / 로 이 칸에. 탭을 바꾸면 비워져요."],
    ["찾을 칸", "지금 앱의 ‘상세 검색’을 펼치지 않고 한 칸으로 줄였어요. ‘모든 칸’이면 통합 검색, 칸을 고르면 그 칸에서만(제공일 · 고객명 · 생년월일 · 받은 것 · 처리자)."],
    ["기간", "시작일 ~ 끝일. 누르면 두 달 달력(검증된 달력 부품 react-day-picker를 앱에 묶어 써요. 마음에 안 들면 그때 직접 만들어요). 오늘 뒤는 못 골라요. ←→↑↓ 날짜, PageUp·PageDown 달, Enter로 시작일·끝일, Esc로 닫혀요. 칸에 직접 쳐도 되고, 칸을 떠나거나 Enter 때 반영. 처음엔 오늘. 방문 일자 탭도 같은 부품이에요."],
    ["기간 바로 고르기", "오늘 · 어제 · 최근 7일 · 이번 달 · 지난 달. 지금 기간에 맞는 것이 켜져 있어요. 직접 고른 기간이면 아무것도 안 켜져요."],
    ["엑셀 내려받기", "지금 조건·정렬 그대로 ‘물품제공내역_2026.12.18.xlsx’(시트 ‘제공내역’, 품목 줄 + 굵은 소계 줄 + 비고 칸, 칸 이름은 지금 앱 그대로). 내려받을 게 없으면 흐리게."],
    ["제공 내역 표", "한 제공 = 한 줄. 품목이 여럿이면 칸 안에 품목마다 한 줄씩, 아래 소계(수량 합 · 점수 합). 생명사랑을 받은 제공은 고객 이름 옆 초록 꼬리표. 창구에서 적은 이번 제공 비고는 맨 끝 칸(두 줄까지, 넘치면 판에서 전부). 제공일시 · 고객 · 처리자로 정렬, 처음엔 최신순. 화면 아래까지 채우고 안에서 넘겨요. ↑↓로 줄을 옮기고 Enter(또는 줄을 누름)로 오른쪽 판(REC-03). 한 쪽 줄 수는 10 · 20 · 50 · 100(처음 20)."],
    ["탭", "제공 내역 · 방문 일자(REC-06) · 생명사랑(REC-08). 제목도 탭 이름으로 바뀌어요."],
  ],
  states: [
    "불러오는 중: 표 줄 자리에 옅은 자리표시. 숫자 카드도 같은 자리표시.",
    "찾은 것 없음(‘검색어 지우기’) / 기간에 없음 / 기간 거꾸로 / 불러오지 못함(빨간 네모 상자) / 엑셀 만드는 중: 아래 ‘같은 자리의 다른 모습’.",
    "엑셀 다 됨: ‘물품제공내역_2026.12.18.xlsx를 내려받았어요.’ 못 만듦: 위 빨간 알림 ‘엑셀 파일을 만들지 못했어요. 잠시 뒤 다시 눌러 주세요.’",
    "숫자 카드를 불러오지 못하면 카드 안 숫자 자리에 ‘—’와 작은 ‘다시 불러오기’(표는 그대로 써요).",
  ],
  why: "예전·지금 앱은 위에 카드, 그 아래 검색 줄 · 상세 검색 줄 · 기간 줄이 따로 있어 표가 화면 아래로 밀렸어요. 4판은 찾기 · 찾을 칸 · 정확히 일치 · 기간 · 바로 고르기 · 엑셀을 한 줄에 모아 표가 화면 대부분을 쓰게 했어요. 고치기·지우기 단추를 줄마다 두지 않고, 고객·상품 탭과 같은 손버릇(↑↓ → Enter로 오른쪽 판)으로 맞췄어요. 변화 색은 예전 앱(늘면 빨강)과 오늘 화면(늘면 초록)이 반대였어서, 색을 빼고 말로 적었어요.",
  flow: "예전 앱: 카드 3(일일 방문을 누르면 월별 일일 방문), 통합 검색 + 검색 단추, 정확히 일치, 상세 검색(목록 선택 + 검색어 + 조회), 조회 기간 두 달 달력(빠른 선택 · Esc로 안 닫힘), 표시 수, 제공 한 건 = 품목 줄 여럿 + 소계, 연필 · 휴지통, 1000건씩 더 불러오기, 엑셀. 지금 앱: 같은 카드(월간 카드에 ‘날짜별 보기’), 상세 검색 펼침, 시작일 · 끝일 + 기간 바로 고르기 다섯, 기간 거꾸로 문구, 한 줄에 품목 쌓기, 정렬 셋, 빈 상태 · 불러오기 실패, 엑셀 파일 이름. 달력은 Esc로 닫히게 했어요.",
};
SCR["REC-02"] = {
  name: "담당자가 보는 제공 내역", path: "/records", who: "담당자", enter: "담당자가 옆 줄 ‘기록’을 누를 때",
  html: () => shell(`${nums()}${toolProv({})}${staffNote(1)}<div class="tfw" style="position:relative">${mk(2, "left:-12px;top:-10px")}${provTable(PROV.filter((r) => r[1] !== "서다온"), { count: "오늘 지원 고객 39건 중 1–20" })}</div>`, { staff: 1 }),
  items: [
    ["안내 한 줄", "지금 앱 설명 문장(‘지원 중인 고객의 내역만 보이고, 고치기·지우기는 책임자 승인 뒤 반영돼요.’)을 표 위 안내로. 숫자 카드는 모든 고객을 센다는 것도 함께 적어 숫자가 안 맞아 보이는 일을 막아요."],
    ["제공 내역 표", "지원 중인 고객의 제공만 보여요. 칸과 손버릇은 책임자와 같고, 오른쪽 판에서 고치면 승인 요청, 지우면 삭제 요청(REC-03 · REC-04)."],
  ],
  states: ["옆 줄에 ‘관리’가 없어요. 나머지 빈 상태 · 실패는 REC-01과 같아요."],
  why: "담당자와 책임자의 화면을 따로 익히지 않도록 칸과 자리는 같게 두고, 다른 점(보이는 범위, 승인)만 한 줄로 알려요.",
  flow: "예전 앱: 직원은 수정·삭제가 승인 요청. 지금 앱: 담당자는 지원 중인 고객 내역만, 고치기·지우기는 승인 뒤 반영, 카드는 모두를 셈. 그대로 따랐어요.",
};
SCR["REC-03"] = {
  name: "제공 내역 열기·고치기", path: "/records/:id", who: "책임자(담당자는 승인 요청)", enter: "REC-01에서 줄을 고르고 Enter, 또는 줄을 누를 때",
  html: () => shell(`${nums()}${split(leftList({}), panel({ mkPan: 1, mkHand: 2, mkCust: 3, mkItems: 4, mkFoot: 5 }))}`),
  extra: () => alt("다른 고객을 찾을 때: 창구에서 고객을 찾을 때와 같은 목록. 이 달에 이미 받은 고객은 흐리게, 까닭과 함께", shell(`${nums()}${split(leftList({}), panel({ q: "한여" }))}`))
    + alt("바꿀 고객을 고른 뒤: 지금 고객은 흐리게, 바꿀 고객은 초록 표시와 되돌리기. 저장이 켜져요", shell(`${nums()}${split(leftList({}), panel({ ...TO, changed: 1 }))}`))
    + alt("바꿀 고객이 이 분기에 이미 생명사랑을 받았을 때: 판 안에서 한 번 더 물어요", shell(`${nums()}${split(leftList({}), panel({ ...TO, changed: 1, bar: lifeBar }))}`))
    + alt("고친 채로 닫으려 할 때(Esc · 닫기 · 다른 줄)", shell(`${nums()}${split(leftList({}), panel({ ...TO, changed: 1, bar: discardBar }))}`))
    + alt("저장한 뒤: 판이 닫히고 고친 줄이 옅은 초록으로 잠깐", shell(`${nums()}${toolProv({ fo: false })}<div class="tfw">${provTable([["15:42", "한여울", "1957. 4. 8.", 0, PROV[0][4], "이수아"], ...PROV.slice(1)], { chg: 1 })}</div>`, { toast: toast("제공 내역을 고쳤어요.") }))
    + alt("담당자일 때: 단추가 ‘승인 요청’ · ‘삭제 요청’", shell(`${nums()}${split(leftList({ count: "1–20 / 39건" }), panel({ staff: 1, ...TO, changed: 1 }))}`, { staff: 1 })),
  items: [
    ["판 머리", "누구의 제공 내역인지와 처리자 · 제공일시. 담당자는 ‘저장하면 책임자에게 승인 요청이 가요.’"],
    ["제공일시 · 처리자", "제공일시는 보기만(‘제공일시는 고칠 수 없어요.’). 처리자는 고칠 수 있어요."],
    ["고객", "지금 고객과 그 아래 바꿀 고객 찾기 칸. 창구의 고객 찾기와 같은 목록(↑↓ Enter Esc). 지원 중인 고객만 나오고, 이 달에 이미 받은 고객은 흐린 줄에 까닭. 고르면 ‘바꿀 고객’ 줄과 되돌리기."],
    ["받은 것 · 비고", "품목 · 수량 · 점수 · 합계 · 소계와 이번 제공 비고. 보기만. 바꾸려면 창구의 ‘물품 교환’을 써요(최근 50일 제공만, 비고도 거기서 고쳐요)."],
    ["판 아래", "왼쪽 옅은 빨강 ‘제공 내역 지우기’(담당자 ‘삭제 요청’) → REC-04. 오른쪽 취소(Esc) · 저장(Ctrl+Enter, 담당자 ‘승인 요청’). 바뀐 게 없으면 저장이 흐려요."],
  ],
  states: [
    "저장: ‘제공 내역을 고쳤어요.’ 판이 닫히고 그 줄이 잠깐 옅은 초록. 고객을 바꾸면 방문 기록도 새 고객으로 옮겨 가요.",
    "담당자: ‘승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’ 승인 전엔 표가 그대로.",
    "생명사랑 겹침: 판 아래가 노란 띠로 바뀌어요. ‘다시 고르기’(Esc, 처음 커서) / ‘그래도 저장’(담당자 ‘그래도 승인 요청’).",
    "그사이 바뀜: 위 빨간 알림 ‘그사이 다른 자리에서 바뀌었어요. 목록을 새로 불러왔으니 다시 확인하세요.’ 판은 새 내용으로.",
    "실패: 위 빨간 알림 ‘저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.’ 판은 고친 채로.",
  ],
  why: "예전 앱은 수정 창 안에서 또 이용자 선택 창을 열어 창이 두 겹이었어요. 4판은 고객·상품 탭처럼 오른쪽 판에서 열고, 고객 찾기는 칸 아래 목록으로 바로 보여요. 못 고치는 것(제공일시, 품목, 비고)은 칸처럼 보이지 않게 흐린 글과 표로 두어, 고칠 수 있는 것이 고객과 처리자뿐이라는 게 한눈에 보이게 했어요. 경고 띠는 공통 규칙대로 판 크기 안에서.",
  flow: "예전 앱: 제공일시 잠김, 이용자 조회 → 선택 창, 처리자 직접 입력, 품목 수정 불가 안내, 에러 상세 펼침, 취소 · 수정 저장, Esc 없음. 지금 앱: 바꿀 고객 찾기 + 되돌리기, 지원 고객만 · 방문 기록 옮김 · 같은 달 받은 고객 불가 안내, 처리자(비우면 그대로), 생명사랑 겹침 확인, 바뀐 내용 없음, 성공 · 담당자 문구. 모두 넣었어요.",
};
SCR["REC-04"] = {
  name: "제공 내역 지우기 확인", path: "/records/:id", who: "책임자(담당자는 삭제 요청)", enter: "REC-03에서 ‘제공 내역 지우기’를 누를 때",
  html: () => shell(`${nums()}${split(leftList({}), panel({}))}`, {
    overlay: `<div style="position:relative">${mk(1, "left:-12px;top:-10px")}${dialog("박구름 고객의 제공 내역을 지울까요?", "<p>2026. 12. 18. 15:42 제공이에요. 지우면 되돌릴 수 없어요. <br>그날 박구름 고객의 다른 제공이 없으면 방문 기록도 함께 지워져요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("제공 내역 지우기", "dd"), { d: 1, w: 480 })}</div>` }),
  extra: () => alt("담당자일 때", shell(`${nums()}${split(leftList({ count: "1–20 / 39건" }), panel({ staff: 1 }))}`, { staff: 1,
    overlay: dialog("박구름 고객의 제공 내역 삭제를 요청할까요?", "<p>2026. 12. 18. 15:42 제공이에요. 책임자가 승인하면 지워져요. <br>그날 다른 제공이 없으면 방문 기록도 함께 지워져요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("삭제 요청", "dd"), { d: 1, w: 480 }) }))
    + alt("그사이 다른 자리에서 지워졌을 때", shell(`${nums()}${toolProv({ fo: false })}<div class="tfw">${provTable(PROV.slice(1))}</div>`, { toast: toast("이미 지워진 제공 내역이에요. 목록을 새로 불러왔어요.", "r", { close: 1 }) })),
  items: [
    ["지우기 창", "되돌릴 수 없는 일이라 가운데 창으로 물어요. 처음 커서는 ‘취소’, Esc로 닫혀요. 무엇이 함께 지워지는지(그날 다른 제공이 없으면 방문 기록) 한 문장으로."],
  ],
  states: [
    "지움: ‘제공 내역을 지웠어요.’ 판이 닫히고 표에서 빠져요. 커서는 다음 줄. 숫자 카드도 다시 세요.",
    "담당자: ‘승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’ 승인 전엔 표에 그대로.",
    "그사이 바뀜: ‘그사이 다른 자리에서 바뀌었어요. 목록을 새로 불러왔으니 다시 확인하세요.’ / 이미 지워짐: ‘이미 지워진 제공 내역이에요. 목록을 새로 불러왔어요.’(위 빨간 알림)",
    "실패: ‘지우지 못했어요. 잠시 뒤 다시 눌러 주세요.’ 창은 열린 채.",
  ],
  why: "고객·상품 지우기와 같은 공통 규칙: 판 아래 단추는 옅은 빨강(창을 여는 단추), 창 안 단추만 진한 빨강(실제로 지우는 단추), 처음 커서는 취소.",
  flow: "예전 앱: ‘삭제 확인 · 정말 이 내역을 삭제하시겠습니까?’, 직원은 ‘삭제 승인 요청’. 지금 앱: 이름 · 날짜 시각, 되돌릴 수 없음, 방문 기록 함께 지움, ‘제공 내역 지우기’ / ‘삭제 요청’, 그사이 바뀜 · 이미 지워짐 문구. 그대로 따랐어요.",
};
SCR["REC-05"] = {
  name: "월별 일일 방문", path: "/records (창)", who: "담당자·책임자", enter: "숫자 카드의 ‘날짜별 보기’를 누를 때",
  html: () => shell(`${nums({ foDay: 1 })}${toolProv({ fo: false })}<div class="tfw">${provTable(PROV)}</div>`, { overlay: `<div style="position:relative">${mk(1, "left:-14px;top:-10px")}${monthDlg({ mk: 2, mk2: 3 })}</div>` }),
  extra: () => alt("지난 달로 넘겼을 때: ‘다음 달’이 켜져요", shell(`${nums({ foDay: 1 })}${toolProv({ fo: false })}<div class="tfw">${provTable(PROV)}</div>`, { overlay: monthDlg({ m: "2026년 11월", next: 1, nov: 1 }) }))
    + alt("불러오지 못했을 때: 창 안에 빨간 네모 상자", shell(`${nums({ foDay: 1 })}${toolProv({ fo: false })}<div class="tfw">${provTable(PROV)}</div>`, { overlay: monthDlg({ err: 1 }) })),
  items: [
    ["창", "가운데 창, Esc · 닫기로 닫혀요. 닫으면 커서는 ‘날짜별 보기’로 돌아가요."],
    ["달 넘기기", "이전 달 · 다음 달. 이번 달 뒤로는 못 가서 ‘다음 달’이 흐려요."],
    ["표", "문 연 날마다 일자 · 방문 인원, 맨 아래 합계. 합계는 숫자 카드의 월간 방문 인원과 같아요. 길면 창 안에서 넘겨요."],
  ],
  states: ["불러오는 중: 표 자리에 옅은 자리표시. 불러오지 못함: 창 안 빨간 네모 상자(다시 불러오기). 그 달에 방문이 없으면 ‘이 달에는 방문 기록이 없어요.’"],
  why: "예전 앱은 일일 방문 카드를 누르면 열려서 숨은 기능이었어요. 지금 앱처럼 월간 카드에 ‘날짜별 보기’ 단추로 드러냈어요. 달 고르기 칸 대신 앞뒤 단추만 두어 키보드로 Tab 두 번이면 넘겨요.",
  flow: "예전 앱: 제목 ‘월별 일일 방문’, ‹ 이전 달 · 달 선택 칸 · 다음 달 ›, 일자 | 방문인원, 합계, 닫기. 지금 앱: 같은 창, 이번 달 뒤로 못 감. 달 선택 칸은 앞뒤 단추로 충분해서 뺐어요(필요하면 되살려요).",
};
SCR["REC-06"] = {
  name: "이용자별 방문 일자", path: "/records/visits", who: "담당자·책임자", enter: "기록 탭에서 ‘방문 일자’를 누를 때",
  html: () => shell(`${nums()}${toolVisit({ mkQ: 1, mkDate: 2, mkQuick: 3, mkX: 4 })}<div class="tfw" style="position:relative">${mk(5, "left:-12px;top:-10px")}${visitTable(VIS)}</div>`, { tab: 1, mkTab: 6 }),
  extra: () => alt("기간 칸을 누를 때: 제공 내역과 같은 달력. 해를 넘겨도 돼요(2025. 11. 1.~2026. 1. 31.)", shell(`${nums()}${toolVisit({ a: "2025. 11. 1.", b: "2026. 1. 31.", quick: -1, calPop: calPopF({ qs: QV, q: -1, nextOn: 1, months: month(2025, 12, 1, 31, { a: 1, b: 31, noA: 1, noB: 1 }) + month(2026, 1, 4, 31, { a: 1, b: 31, noA: 1, cur: 31 }) }) })}<div class="tfw">${visitTable(VIS2, { sel: -1, count: "2025. 11. 1.–2026. 1. 31. 방문한 고객 402명 중 1–20" })}</div>`, { tab: 1 }))
    + alt("해를 넘긴 기간을 고른 뒤: 날짜 조각은 고른 기간 것만, 연도까지 적어요", shell(`${nums()}${toolVisit({ a: "2025. 11. 1.", b: "2026. 1. 31.", quick: -1, fo: false })}<div class="tfw">${visitTable(VIS2, { sel: 1, count: "2025. 11. 1.–2026. 1. 31. 방문한 고객 402명 중 1–20" })}</div>`, { tab: 1 }))
    + alt("찾은 방문 기록이 없을 때", shell(`${nums()}${toolVisit({ val: "문가을", xOff: 1 })}${stateCard(empty("‘문가을’로 찾은 방문 기록이 없어요", "검색어를 바꾸거나 기간을 다시 골라 보세요.", btn("검색어 지우기", "s", { sm: 1, fo: 1 })))}`, { tab: 1 }))
    + alt("불러오지 못했을 때", shell(`${nums()}${toolVisit({ fo: false, xOff: 1 })}${stateCard(errBox("방문 기록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`, { tab: 1 }))
    + alt("담당자일 때: 지원 중인 고객만", shell(`${nums()}${toolVisit({})}${staffNote(0, "지원 중인 고객의 방문 기록만 보여요.")}<div class="tfw">${visitTable(VIS.filter((r) => r[0] && r[0] !== "서다온"), { sel: 0, count: "2026. 3. 1.–12. 18. 방문한 지원 고객 371명 중 1–20" })}</div>`, { tab: 1, staff: 1 })),
  items: [
    ["찾기 칸", "고객명 · 생년월일 · 방문일로 찾아요. 찾을 칸과 정확히 일치는 제공 내역과 같아요(고객명 · 생년월일 · 방문일)."],
    ["기간", "제공 내역과 같은 시작일 ~ 끝일과 두 달 달력. 11월만, 11~1월처럼 해를 넘겨도 돼요. 오늘 뒤는 못 골라요. 처음엔 올해 회계연도(3월 1일 ~ 오늘)."],
    ["기간 바로 고르기", "올해 회계연도 · 지난 회계연도(3월 ~ 이듬해 2월) · 이번 달 · 지난 달. 지금 기간에 맞는 것이 켜져요."],
    ["엑셀 내려받기", "고른 기간 그대로 ‘방문일자목록_2026.12.18.xlsx’. 없으면 흐리게."],
    ["방문 일자 표", "고른 기간에 다녀간 고객만, 날짜 조각도 그 기간 것만(넘치면 다음 줄로). 기간이 해를 넘기면 조각에 연도까지. 지워진 고객은 흐린 ‘지워진 고객’. 고객 · 생년월일로 정렬. ↑↓로 줄, ←→로 날짜를 옮기고 Enter(또는 조각을 누름)로 그날 본 것을 오른쪽 판에(REC-07)."],
    ["탭", "방문 일자가 켜지고 제목도 바뀌어요. 탭을 바꾸면 찾기 칸은 비워져요."],
  ],
  states: ["불러오는 중 / 찾은 것 없음 / 불러오지 못함 / 담당자: 아래 ‘같은 자리의 다른 모습’. 그 기간에 기록이 없으면 ‘이 기간에는 방문 기록이 없어요.’ 기간이 거꾸로면 제공 내역과 같은 문구."],
  why: "회계연도 단위로만 보던 것을 제공 내역과 같은 기간 고르기로 바꿔, 한 달만 보거나 해를 넘겨 보는 일도 되게 했어요. 달력 부품 하나를 두 탭이 같이 쓰니 익힐 것도 하나예요. 지금처럼 1년을 보는 건 ‘올해 회계연도’ 한 번이면 돼요. 날짜 조각은 넘치면 다음 줄로 이어 붙여 가로로 끝없이 늘어나지 않게 했어요.",
  flow: "예전 앱: 연도 구간 드롭다운(25-26, 최근 6개, 3월 시작), 고객명↕ · 생년월일↕ · 방문일자 목록 칩, 동작 없음. 지금 앱: 회계연도 고르기, 지워진 고객 ‘-’, 빈 상태 · 엑셀 문구. 회계연도 고르기는 기간 고르기 안의 바로 고르기로 옮겼어요(12월 20일 결정).",
};
SCR["REC-07"] = {
  name: "방문한 날 보기", path: "/records/visits", who: "담당자·책임자", enter: "REC-06에서 날짜 조각을 누르거나, ←→로 옮겨 Enter",
  html: () => shell(`${nums()}${split(vleft(), vpanel({ mkPan: 1, mkItems: 2, mkFoot: 3 }))}`, { tab: 1 }),
  extra: () => alt("담당자일 때: 같아요(지원 중인 고객의 방문만)", shell(`${nums()}${split(vleft(), vpanel({}))}`, { tab: 1, staff: 1 })),
  items: [
    ["판 머리", "누가 언제 다녀갔는지와 그날 제공 건수. 왼쪽 표에서 고른 날짜 조각은 진한 초록."],
    ["그날 제공", "다녀간 시각, 처리자, 생명사랑이면 초록 꼬리표, 받은 것(수량 · 점수 · 합계 · 소계), 이번 제공 비고. 모두 그날 제공 내역에서 가져와요. 하루에 제공이 둘이면 시각 순으로 차례로."],
    ["판 아래", "닫기(Esc) · 제공 내역에서 열기(Enter): 제공 내역 탭의 그 줄을 오른쪽 판으로 열어요(REC-03). 고치기는 거기서."],
  ],
  states: [
    "←→로 날짜를 옮기면 판이 그 날로 바뀌어요. ↑↓로 다른 고객 줄로 가면 그 줄의 첫 날짜.",
    "그날 제공 내역을 찾지 못하면(지워졌거나 옮겨 온 옛 기록): 판에 ‘이날 받은 것 기록이 없어요.’ 회색 안내만.",
    "불러오지 못함: 판 안에 빨간 네모 상자와 다시 불러오기.",
  ],
  why: "방문 날짜만 늘어서 있으면 그날 무엇을 받았는지 보려고 제공 내역 탭으로 가서 다시 찾아야 했어요. 조각을 누르면 바로 옆에 보이게 해서 고객이 ‘지난번에 뭐 받았지?’ 물을 때 한 번에 답할 수 있어요. 고객·상품 탭과 같은 오른쪽 판 자리예요.",
  flow: "예전 앱·지금 앱: 없음(방문일자 칩은 동작 없음). 12월 20일에 새로 정한 기능이라 이슈로 남겼어요.",
};
SCR["REC-08"] = {
  name: "생명사랑 제공 현황", path: "/records/life", who: "담당자·책임자", enter: "기록 탭에서 ‘생명사랑’을 누를 때",
  html: () => shell(`${nums()}${toolLife({ mkQ: 1, mkY: 2, mkX: 3 })}<div class="tfw" style="position:relative">${mk(4, "left:-12px;top:-10px")}${lifeTable({ mkDel: 5 })}</div>`, { tab: 2, mkTab: 6 }),
  extra: () => alt("그 분기에 생명사랑 제공이 없을 때", shell(`${nums()}${toolLife({ q: 0, xOff: 1, fo: false })}${stateCard(empty("2026년 1분기에는 생명사랑 제공 내역이 없어요", "연도나 분기를 다시 골라 보세요."))}`, { tab: 2 }))
    + alt("불러오지 못했을 때", shell(`${nums()}${toolLife({ fo: false, xOff: 1 })}${stateCard(errBox("생명사랑 제공 현황을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`, { tab: 2 }))
    + alt("담당자일 때: 이용자구분·분류 칸이 없고, 단추는 ‘삭제 요청’", shell(`${nums()}${toolLife({ staff: 1 })}${staffNote(0, "지원 중인 고객만 보여요. 생명사랑 지우기는 책임자가 승인하면 반영돼요.")}<div class="tfw">${lifeTable({ staff: 1 })}</div>`, { tab: 2, staff: 1 })),
  items: [
    ["찾기 칸", "성명 · 생년월일 · 성별 · 이용자구분 · 이용자분류(담당자는 앞의 셋)."],
    ["연도 · 분기", "연도는 올해부터 6년, 분기는 1~4분기(처음엔 지금 분기). 바꾸면 바로 다시 불러와요."],
    ["엑셀 내려받기", "‘생명사랑 현황_2026.12.18.xlsx’. 없으면 흐리게."],
    ["생명사랑 표", "성명 · 생년월일 · 성별 · (책임자만) 이용자구분 · 이용자분류. 이름순. 고른 줄 끝에만 옅은 빨강 ‘생명사랑 지우기’(Delete), 담당자는 ‘삭제 요청’ → REC-09."],
    ["단추", "제공 기록은 남기고 생명사랑 표시만 떼는 일이라 판을 열지 않고 줄에서 바로 물어요."],
    ["탭", "생명사랑이 켜지고 제목도 바뀌어요."],
  ],
  states: ["불러오는 중 / 그 분기에 없음 / 불러오지 못함 / 담당자: 아래 ‘같은 자리의 다른 모습’."],
  why: "예전 앱은 줄마다 휴지통이 있어 무엇을 지우는지 헷갈렸어요(생명사랑 해제인데 제공 삭제처럼 보임). 고른 줄에만 ‘생명사랑 지우기’라고 적어 두었어요.",
  flow: "예전 앱: 연도(5년 전까지) · 분기, 성명↕ · 생년월일↕ · 성별↕ · 이용자구분↕ · 이용자분류↕, 생명사랑 해제(휴지통), 직원은 승인 요청. 지금 앱: 연도 6년, 담당자는 구분·분류 칸 없음, 지우기 = 표시만 떼기, 빈 상태 · 엑셀 문구. 그대로 따랐어요.",
};
SCR["REC-09"] = {
  name: "생명사랑 지우기 확인", path: "/records/life", who: "책임자(담당자는 삭제 요청)", enter: "REC-08에서 ‘생명사랑 지우기’를 누르거나 Delete",
  html: () => shell(`${nums()}${toolLife({ fo: false })}<div class="tfw">${lifeTable({})}</div>`, { tab: 2,
    overlay: `<div style="position:relative">${mk(1, "left:-12px;top:-10px")}${dialog("오하늘 고객의 생명사랑 표시를 지울까요?", "<p>2026. 12. 18. 13:05 제공이에요. <br>생명사랑 표시만 떼고 제공 내역은 그대로 남아요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("생명사랑 지우기", "dd"), { d: 1, w: 460 })}</div>` }),
  extra: () => alt("담당자일 때", shell(`${nums()}${toolLife({ fo: false, staff: 1 })}${staffNote(0, "지원 중인 고객만 보여요. 생명사랑 지우기는 책임자가 승인하면 반영돼요.")}<div class="tfw">${lifeTable({ staff: 1 })}</div>`, { tab: 2, staff: 1,
    overlay: dialog("오하늘 고객의 생명사랑 표시 삭제를 요청할까요?", "<p>2026. 12. 18. 13:05 제공이에요. <br>책임자가 승인하면 표시가 떼어져요. 제공 내역은 그대로 남아요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("삭제 요청", "dd"), { d: 1, w: 460 }) })),
  items: [
    ["지우기 창", "처음 커서는 ‘취소’, Esc로 닫혀요. 무엇이 남는지(제공 내역) 한 문장으로."],
  ],
  states: [
    "지움: ‘생명사랑 표시를 지웠어요.’ 줄이 표에서 빠지고, 제공 내역 탭의 그 줄에서도 초록 꼬리표가 사라져요.",
    "담당자: ‘승인 요청을 보냈어요. 책임자가 승인하면 반영돼요.’",
    "이미 표시가 없음: 위 빨간 알림 ‘이미 생명사랑 표시가 없는 제공이에요. 목록을 새로 불러왔어요.’ 실패: ‘지우지 못했어요. 잠시 뒤 다시 눌러 주세요.’",
  ],
  why: "다른 지우기 창과 같은 모양. 제목에 ‘표시’를 넣어 제공 내역 전체가 지워지는 게 아니라는 걸 먼저 읽히게 했어요.",
  flow: "예전 앱: ‘생명사랑 내역 삭제 · [이름] 님의 이번 분기 생명사랑 제공내역을 삭제하시겠습니까?’, 직원은 승인 요청. 지금 앱: 이름 · 날짜 시각, 표시만 떼고 제공 내역은 남음, ‘생명사랑 내역 지우기’ / ‘삭제 요청’, 이미 없음 문구. 버튼 말만 ‘생명사랑 지우기’로 줄였어요.",
};

const ORDER = ["REC-01", "REC-02", "REC-03", "REC-04", "REC-05", "REC-06", "REC-07", "REC-08", "REC-09"];
function page(id) {
  const s = SCR[id];
  const n = ORDER.indexOf(id);
  const nav = `<div class="snav">${n > 0 ? `<a href="${ORDER[n - 1]}.html">← ${ORDER[n - 1]} ${SCR[ORDER[n - 1]].name}</a>` : `<a href="prd.html">← 상품 목차</a>`}<a href="rec.html">기록 목차</a>${n < ORDER.length - 1 ? `<a href="${ORDER[n + 1]}.html">${ORDER[n + 1]} ${SCR[ORDER[n + 1]].name} →</a>` : `<a href="me.html">내 정보 목차 →</a>`}</div>`;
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
  return `<div class="spec4"><div class="snav"><a href="prd.html">← 상품 목차</a><span></span><a href="me.html">내 정보 목차 →</a></div><div class="k4 smeta"><div><span class="sid">기록</span><h1>기록 화면 · 4판</h1></div><dl><div><dt>크기</dt><dd>FHD 1920×1080 모니터에서 크롬을 최대화했을 때 앱이 쓰는 1920×950</dd></div><div><dt>흐름</dt><dd>고객·상품 탭과 같은 손버릇: 찾기 칸 → ↑↓ → Enter로 오른쪽 판. 예전 앱(운영 중)과 지금 앱 문서로 빠진 흐름이 없는지 맞춤</dd></div><div><dt>예시</dt><dd>고객·처리자·숫자는 모두 지어낸 값. 오늘은 2026. 12. 18.(금)로 그렸어요</dd></div></dl></div>
<div class="k4 sidx">${ORDER.map((id) => `<a href="${id}.html"><span class="sid">${id}</span><b>${SCR[id].name}</b><small>${SCR[id].enter}</small></a>`).join("")}</div></div>`;
}

const CSS = `
.k4 .nmb{display:inline-flex;align-items:center;gap:8px}
.k4 .rcu .tg{margin-left:-2px}
.k4 .rv .t .memo{max-width:230px;font-size:13.5px;line-height:1.45;color:var(--mut);padding-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal}
.k4 .rmemo{display:flex;gap:10px;align-items:baseline;padding:9px 14px;border-radius:11px;background:var(--surface2);font-size:14px;color:var(--ink2)}.k4 .rmemo span{flex:none;font-size:12.5px;font-weight:700;color:var(--mut)}
.k4 .vtime{display:flex;align-items:center;gap:12px;padding:4px 0 2px}.k4 .vtime b{font-size:26px;font-weight:800;color:var(--forest);font-variant-numeric:tabular-nums}.k4 .vtime span{color:var(--mut);font-size:14px}
.k4 .dch span.on{background:var(--forest);color:var(--on);font-weight:700}
.k4 small.bd{display:block;font-size:12.5px;margin-top:2px}
.k4 .t td:has(.bd){padding-top:8px;padding-bottom:8px}
.k4 .rnums{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;flex:none}
.k4 .rnum{background:var(--surface);border-radius:16px;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 1px 2px var(--shadow)}
.k4 .rnum>div{display:flex;flex-direction:column;gap:2px}
.k4 .rl4{font-size:13px;font-weight:700;color:var(--mut)}.k4 .rl4 em{font-style:normal;font-weight:600;margin-left:6px;color:var(--mut2)}
.k4 .rnum .big{font-size:28px;line-height:1.15;font-weight:800;color:var(--forest);font-variant-numeric:tabular-nums;letter-spacing:-.02em}.k4 .rnum .big small{font-size:15px;font-weight:700;margin-left:2px}
.k4 .rnum .dlt{display:inline-flex;align-items:center;gap:4px;font-size:13px;color:var(--mut)}
.k4 .rtool{display:flex;gap:12px;align-items:center;flex:none}
.k4 .rtool>span{display:flex;align-items:center;gap:8px;flex:none}
.k4 .rtool>.rq{flex:1;min-width:0}.k4 .rtool>.rq>.f{flex:1}
.k4 .rtool>span>.f{width:150px;flex:none}
.k4 .rtool .rdate>.f{width:172px}
.k4 .rtool .rfy>span{position:relative}
.k4 .rtool .rfy .seg{margin-left:4px}
.k4 .rtool .ck{white-space:nowrap;font-size:14px;font-weight:600}
.k4 .tlab{font-size:13.5px;font-weight:700;color:var(--mut);white-space:nowrap}
.k4 .in.bad{box-shadow:inset 0 0 0 2px var(--red)}
.k4 .rtool .f small.er{display:none}
.k4 .rpop{position:absolute;top:54px;left:0;z-index:6}
.k4 .rpop .ol>div{font-size:14.5px}.k4 .rpop .ol>div .ic{color:var(--pine)}
.k4 .rpop .ol>div.dis{opacity:.55}.k4 .rpop .ol>div.dis small{font-size:12.5px}
.k4 .rper .f{width:110px}.k4 .rper .in{height:34px;font-size:13.5px}
.k4 .rv .t td{vertical-align:top;padding-top:9px;padding-bottom:9px;height:auto}
.k4 .rv .t .sl{height:27px;display:flex;align-items:center;white-space:nowrap}.k4 .rv .t td.num .sl{justify-content:flex-end}
.k4 .rv .t .sl.sub{margin-top:3px;border-top:1px dashed var(--line);font-weight:800;color:var(--forest)}
.k4 .rv .t td:first-child .sl,.k4 .rv .t td:nth-child(2) .sl,.k4 .rv .t td:nth-child(3) .sl,.k4 .rv .t td:last-child .sl{height:27px}
.k4 .cpk{top:54px}
.k4 .rblk{display:flex;flex-direction:column;gap:8px;margin-top:14px}
.k4 .rlab{font-size:13px;font-weight:700;color:var(--mut)}
.k4 .rhint{font-size:12.5px;color:var(--mut);line-height:1.5}
.k4 .rcu{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:11px;background:var(--surface2);font-size:14.5px}.k4 .rcu b{font-size:16px;color:var(--forest)}
.k4 .rcu.was{opacity:.5}.k4 .rcu.was b{text-decoration:line-through}
.k4 .rcu.to{background:var(--mint2)}.k4 .rcu.to .chg{margin:0}.k4 .rcu.to .b{margin-left:auto}
.k4 .rblk .in .v{flex:1}.k4 .rit .tw{box-shadow:inset 0 0 0 1px var(--line)}.k4 .rit .t th{height:34px}.k4 .rit .t td{height:34px}.k4 .rit .t tr.subr td{background:var(--surface2)}
.k4 .cal4{display:flex;padding:8px;width:760px;top:54px;left:0}
.k4 .cal4 .cq{display:flex;flex-direction:column;gap:2px;padding:6px 8px 6px 4px;border-right:1px solid var(--line);margin-right:10px;min-width:110px}
.k4 .cal4 .cq span{padding:9px 12px;border-radius:9px;white-space:nowrap;font-weight:600;color:var(--mut)}.k4 .cal4 .cq span.on{background:var(--mint);color:var(--forest);font-weight:800}
.k4 .cal4 .cms{flex:1;display:flex;flex-direction:column}
.k4 .cal4 .cmh{display:flex;justify-content:space-between;padding:0 2px}.k4 .cal4 .ib.off{opacity:.35}
.k4 .cal4 .cmr{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:-30px}
.k4 .cal4 .mo b{display:block;text-align:center;font-size:15px;color:var(--forest);height:30px;line-height:30px}
.k4 .cal4 .wk,.k4 .cal4 .dg{display:grid;grid-template-columns:repeat(7,1fr)}
.k4 .cal4 .wk span{text-align:center;font-size:12px;color:var(--mut);padding:6px 0}
.k4 .cal4 .dg i{font-style:normal;text-align:center;height:34px;line-height:34px;font-size:14px;font-variant-numeric:tabular-nums;border-radius:9px}
.k4 .cal4 .dg i.off{color:var(--dis2)}.k4 .cal4 .dg i.in{background:var(--sprout);border-radius:0}.k4 .cal4 .dg i.ed{background:var(--forest);color:var(--on);font-weight:800;border-radius:9px}
.k4 .cal4 .dg i.td{font-weight:800}.k4 .cal4 .dg i.cu{box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--pine)}
.k4 .cal4 .of{display:flex;gap:18px;font-size:12px;color:var(--mut);padding:8px 4px 2px;border-top:1px solid var(--line2);margin-top:6px}
.k4 .mrow{display:flex;align-items:center;justify-content:space-between;margin:2px 0 12px}.k4 .mrow b{font-size:17px;color:var(--forest)}
.k4 .mrow .b.off{opacity:.4}
.k4 .mgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start}.k4 .mtb .tw{box-shadow:inset 0 0 0 1px var(--line)}.k4 .mtb .t th{height:34px}.k4 .mtb .t td{height:33px}.k4 .mtot{display:flex;justify-content:space-between;margin-top:10px;padding:10px 14px;border-radius:11px;background:var(--surface2);color:var(--forest);font-size:15px}
.k4 .merr .errb{width:auto;margin:4px 0}
.k4 .dch{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0}.k4 .dch span{padding:3px 9px;border-radius:7px;background:var(--fill);font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap}
.k4 td:has(.dch){padding-top:8px;padding-bottom:8px;height:auto}
`;
return { SCR, ORDER, page, index, CSS };
})();
