/* 4판 화면: 관리 탭(승인 요청 · 사용자 관리 · 알림 · 데이터 관리 · 감사 기록). FHD(1920 폭) 기준. 흐름은 예전·지금 앱 문서와 이슈 #34·#35·#38로 맞춤. 사람·기기·숫자는 모두 지어낸 값 */
const A4 = (() => {
const { i, kb, btn, ib, tag, fld, dd, chk, sw, seg, table, tr, empty, errBox, note, toast, dialog, pager } = K4;
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const giftbox = K4.giftbox;
const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = (o = {}) => `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.filter(([, t]) => !(o.staff && t === "관리")).map(([ic, t]) => `<span class="rl${t === (o.staff ? "" : "관리") ? " on" : ""}">${i(ic, 22)}${t}${t === "관리" && (o.badge ?? 12) ? `<em>${o.badge ?? 12}</em>` : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av">${o.staff ? "이" : "박"}</span></nav>`;
const TABS = ["승인 요청", "사용자 관리", "알림", "데이터 관리", "감사 기록"];
const BADGE = [11, 1, 15, 0, 0];
const tabs = (cur, b = BADGE) => `<div class="ut">${TABS.map((t, n) => `<span class="${n === cur ? "on" : ""}">${t}${b[n] ? `<em class="tbd">${b[n]}</em>` : ""}</span>`).join("")}</div>`;
const shell = (body, o = {}) => `<div class="k4 scr"><div class="shellx" style="height:950px;position:relative">${rail(o)}<div class="pmain"><div class="phd" style="position:relative"><h2>${TABS[o.tab || 0]}</h2>${o.toast ? `<div class="ttop">${o.toast}</div>` : ""}${tabs(o.tab || 0, o.badges)}${o.mkTab ? mk(o.mkTab, "right:-10px;top:-6px") : ""}</div>${body}</div>${o.overlay ? `<div class="ovl">${o.overlay}</div>` : ""}</div></div>`;
const altHead = (cap) => `<div class="k4 sx"><h3>같은 자리의 다른 모습</h3><p class="cap">${cap}</p></div>`;
const alt = (cap, html) => altHead(cap) + html;
const fill = (html) => `<div class="tfill">${html.replace('<div class="tw"><table', '<div class="tw"><div class="tsc"><table').replace("</table>", "</table></div>")}</div>`;
const stateCard = (inner) => `<div class="tfill"><div class="tw scard">${inner}</div></div>`;
const split = (left, right) => `<div class="csplit">${left}${right}</div>`;
const left = (html) => `<div class="ccol2"><div class="tfw">${html}</div></div>`;
const at = (m, pos) => (m ? mk(m, pos || "left:-12px;top:-10px") : "");
const wrap = (m, html, pos) => `<div style="position:relative">${at(m, pos)}${html}</div>`;
const sp = (m, html, pos) => `<span style="position:relative">${at(m, pos || "left:-12px;top:-12px")}${html}</span>`;
const blk = (label, inner, m) => `<div class="rblk" style="position:relative">${m ? mk(m, "left:-24px;top:-3px") : ""}<label class="rlab">${label}</label>${inner}</div>`;
const who4 = (name, meta, extra = "") => `<div class="rcu"><b>${name}</b><span class="muted">${meta}</span>${extra}</div>`;
const diffBox = (rows, heads = ["칸", "지금 값", "요청한 값"]) => `<div class="rit mdf">${table(heads, rows.map((c) => tr(c)))}</div>`;
const pinField = (val, o = {}) => `<div class="f"><label>임시 PIN</label><div class="apin"><div class="in${val ? "" : " ph"}${o.err ? " bad" : ""}${o.fo ? " fo" : ""}"><span class="v">${val || "숫자 6자리"}</span>${o.fo ? '<span class="caret"></span>' : ""}</div>${btn("무작위로", "s", { icon: "refresh" })}</div>${o.err ? `<small class="er">${i("alert", 14)}${o.err}</small>` : `<small>직원에게 직접 알려 주세요. 처음 쓸 때 자기 PIN으로 바꿔요.</small>`}</div>`;
const dlgWrap = (m, html) => `<div style="position:relative">${at(m)}${html}</div>`;

/* ---------- 승인 요청 ---------- */
/* 지어낸 요청. 요청자: 이수아 · 최도윤(담당자, 내 기기), 정다솜(메인 PC에서만 쓰는 담당자). 처리: 책임자 박지원 · 김하준 */
const TONE = (t) => (/등록|올리기/.test(t) ? "g" : /삭제|취소/.test(t) ? "r" : "");
const REQ = [
  { at: "12. 18. 16:05", day: "2026. 12. 18. 16:05", by: "이수아", type: "고객 수정", target: "한여름", meta: "1961. 11. 30.", sum: "전화번호 010-0000-4471 → 010-0000-4479", sub: "같이 고친 비고는 바로 저장됨" },
  { at: "12. 18. 15:58", day: "2026. 12. 18. 15:58", by: "이수아", type: "제공 내역 수정", target: "박구름", meta: "12. 18. 15:42 제공", sum: "처리자 이수아 → 박지원" },
  { at: "12. 18. 14:20", day: "2026. 12. 18. 14:20", by: "이수아", type: "고객 등록", target: "문가을", meta: "1951. 2. 3.", sum: "새 고객 · 가나동 · 지원", sub: "함께 보낸 3명 중 1" },
  { at: "12. 18. 14:20", day: "2026. 12. 18. 14:20", by: "이수아", type: "고객 등록", target: "정하린", meta: "1963. 7. 19.", sum: "새 고객 · 다라동 · 지원", sub: "함께 보낸 3명 중 2" },
  { at: "12. 18. 14:20", day: "2026. 12. 18. 14:20", by: "이수아", type: "고객 등록", target: "백시온", meta: "1958. 10. 2.", sum: "새 고객 · 사아동 · 지원", sub: "함께 보낸 3명 중 3" },
  { at: "12. 18. 11:02", day: "2026. 12. 18. 11:02", by: "최도윤", type: "고객 수정", target: "서다온", meta: "1955. 4. 12.", sum: "상태 지원 → 중단 · 이용자구분 차상위계층 → 저소득층" },
  { at: "12. 18. 10:40", day: "2026. 12. 18. 10:40", by: "최도윤", type: "고객 엑셀 올리기", target: "12월 명단(최종).xlsx", meta: "48명", sum: "새 6명 · 고칠 42명 · 상태: 모두 지원으로", sub: "명단에 없는 지원 고객 12명 중단" },
  { at: "12. 17. 17:15", day: "2026. 12. 17. 17:15", by: "정다솜", type: "상품 삭제", target: "떡 소분 1kg", meta: "곡물 · 2점", sum: "상품 지우기", sub: "메인 PC에서" },
  { at: "12. 17. 16:30", day: "2026. 12. 17. 16:30", by: "최도윤", type: "생명사랑 취소", target: "오하늘", meta: "12. 11. 13:20 제공", sum: "생명사랑 표시만 떼기 · 4분기" },
  { at: "12. 17. 15:10", day: "2026. 12. 17. 15:10", by: "이수아", type: "제공 내역 삭제", target: "한가람", meta: "12. 17. 11:40 제공", sum: "쌀 10kg 외 1개 · 8점" },
  { at: "12. 17. 14:00", day: "2026. 12. 17. 14:00", by: "정다솜", type: "고객 삭제", target: "유바다", meta: "1940. 5. 2.", sum: "고객 지우기", sub: "메인 PC에서" },
];
/* 처리된 요청(상태 고르기에서 ‘거부’) */
const DONE = [
  { at: "12. 16. 10:15", by: "최도윤", type: "고객 엑셀 올리기", target: "12월 명단.xlsx", meta: "48명", sum: "모두 지원으로 · 명단에 없는 지원 고객 12명 중단", done: "박지원 · 12. 16. 15:40", why: "명단에 빠진 분이 있어요. 12월 최종 명단으로 다시 올려 주세요." },
  { at: "12. 11. 14:00", by: "이수아", type: "제공 내역 삭제", target: "한가람", meta: "12. 11. 11:40 제공", sum: "쌀 10kg 외 1개 · 8점", done: "박지원 · 12. 11. 16:30", why: "" },
  { at: "12. 9. 09:30", by: "정다솜", type: "고객 수정", target: "강하늬", meta: "1949. 1. 9.", sum: "이용자분류 일반 → 긴급", done: "김하준 · 12. 9. 11:05", why: "긴급은 동 주민센터 의뢰서가 온 뒤에 바꿔 주세요." },
];
const tgt = (r) => `<b class="cnm">${r.target}</b>${r.meta ? ` <span class="muted">${r.meta}</span>` : ""}`;
const sumCell = (r) => `<span class="msum">${r.sum}</span>${r.sub ? `<span class="msub">${r.sub}</span>` : ""}`;
const rowActs = () => `<span class="aacts">${btn("거부", "d", { sm: 1 })}${btn("승인", "p", { sm: 1 })}</span>`;
const reqFoot = (o = {}) => `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Space")} 고르기 · ${kb("Enter")} 자세히 보기</span><span class="muted">${o.count || "대기 11건"}</span>`;
const reqTable = (rows, o = {}) => {
  const on = o.on || [];
  const allOn = on.length && on.length === rows.length;
  return fill(table([chk(allOn, ""), "요청 시각", "요청자", "유형", "대상", "내용", ""],
    rows.map((r, n) => tr([chk(!!on[n], ""), `<span class="nw">${r.at}</span>`, r.by, tag(r.type, TONE(r.type)), tgt(r), sumCell(r), [n === o.sel && !on.some(Boolean) ? rowActs() : "", "num"]], `${n === o.sel ? "hov" : ""}${on[n] ? " pick" : ""}`)), reqFoot(o)));
};
const doneTable = (rows) => fill(table(["요청 시각", "요청자", "유형", "대상", "내용", "처리"],
  rows.map((r, n) => tr([`<span class="nw">${r.at}</span>`, r.by, tag(r.type, TONE(r.type)), tgt(r), sumCell(r), `<span class="mres">${tag("거부", "r")}<span class="muted">${r.done}</span></span><span class="mwhy">${r.why ? `사유: ${r.why}` : '<span class="muted">사유를 적지 않았어요.</span>'}</span>`], n === 0 ? "hov" : "")),
  `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Enter")} 자세히 보기</span><span class="muted">거부 3건 · 최근 200건까지</span>`));
const reqTool = (o = {}) => `<div class="rtool">${sp(o.mkSt, seg(["대기 11", "승인", "거부", "취소"], o.st ?? 0))}<span class="muted" style="font-size:14px">${o.st ? "최근 200건까지 보여요." : "오래 기다린 요청이 아래에 있어요."}</span><span style="margin-left:auto;position:relative">${at(o.mkR)}${btn("새로 고침", "s", { icon: "refresh" })}</span></div>`;
const pickBar = (n, o = {}) => `<div class="abar" style="position:relative">${at(o.mk)}<b>${n}건 고름</b>${o.msg ? `<span class="abmsg">${o.msg}</span>` : `<span class="muted">${o.hint || "같은 고객이 든 요청은 하나씩 승인하세요."}</span>`}<span class="sp"></span>${btn("고르기 풀기", "s", { sm: 1, kb: ["Esc"] })}${btn(`고른 ${n}건 거부`, "d", { sm: 1 })}${btn(`고른 ${n}건 승인`, "p", { sm: 1 })}</div>`;

const narrowReq = (sel) => fill(table(["요청 시각", "요청자", "유형", "대상"],
  REQ.map((r, n) => tr([`<span class="nw">${r.at}</span>`, r.by, tag(r.type, TONE(r.type)), tgt(r)], n === sel ? "sel" : "")),
  `<span class="muted">대기 11건</span>`));
/* 오른쪽 판: 요청 자세히 보기(책임자) */
function aPanel(o = {}) {
  const r = o.r || REQ[0];
  const foot = o.foot ?? `<div class="pft"><span style="position:relative">${at(o.mkFoot)}${btn("닫기", "s", { kb: ["Esc"] })}</span><span class="rw c" style="gap:10px">${btn("거부", "d")}${btn("승인", "p", { kb: ["Ctrl", "Enter"], fo: 1 })}</span></div>`;
  return `<aside class="cpan">${at(o.mkPan)}<div class="cph"><div><h3>${r.type} 요청</h3><p>${r.by} · ${r.day}${r.sub && /메인 PC/.test(r.sub) ? " · 메인 PC에서" : ""}</p></div>${ib("x", "닫기")}</div><div class="cpb" style="position:relative">${o.body || ""}</div>${foot}</aside>`;
}
const bodyMemo = (o = {}) => blk("대상", who4("한여름", "남 · 1961. 11. 30. · 지원 · 가나동", `<span class="sp"></span>${btn("고객 열기", "s", { sm: 1 })}`), o.mkT)
  + blk("바뀌는 것", `${diffBox([["전화번호", "010-0000-4471", "<b>010-0000-4479</b>"]])}<small class="rhint">승인하면 이 칸만 바뀌어요.</small>`, o.mkD)
  + blk("같이 고친 비고", `<div class="rmemo"><span>이미 저장</span>이번 달부터 둘째 주 화요일 오후에 와요.</div><small class="rhint">담당자가 고친 비고는 승인 없이 바로 저장돼요(12. 18. 16:05 이수아). <br>거부해도 비고는 그대로예요. 다시 고치려면 고객 탭에서 고쳐요.</small>`, o.mkM);
const bodyType = blk("대상", who4("서다온", "여 · 1955. 4. 12. · 지원 · 마바동", `<span class="sp"></span>${btn("고객 열기", "s", { sm: 1 })}`))
  + blk("바뀌는 것", `${diffBox([["상태", "지원", "<b>중단</b>"], ["이용자구분", "차상위계층", "<b>저소득층</b>"]])}<small class="rhint">상태를 중단으로 바꾸면 담당자 화면과 창구 찾기에서 이 고객이 빠져요.</small>`)
  + note("요청한 최도윤은 상태 · 이용자구분 · 이용자분류도 적어서 보낼 수 있어요. <br>승인하면 적은 그대로 반영돼요.");
const bodyGroup = blk("대상", `${who4("정하린", "새 고객")}<div class="agrp"><span class="muted">함께 보낸 3명</span><span>문가을</span><span class="on">정하린</span><span>백시온</span></div><small class="rhint">한 명씩 승인하거나 거부해요. 이 사람을 처리해도 나머지 두 명은 대기로 남아요.</small>`)
  + blk("적은 칸", diffBox([["이름", "정하린"], ["생년월일 · 성별", "1963. 7. 19. · 여"], ["상태", "지원"], ["행정구역 · 주소", "다라동 · 다라로 12길 3"], ["전화번호", "010-0000-3381"], ["이용자구분 · 분류", "차상위계층 · 일반"], ["비고", '<span class="muted">없음</span>']], ["칸", "요청한 값"]));
const bodyProv = blk("대상", who4("박구름", "12. 18. 15:42 제공 · 처리 이수아 · 쌀 10kg 외 2개 · 9점"))
  + blk("바뀌는 것", `${diffBox([["처리자", "이수아", "<b>박지원</b>"]])}<small class="rhint">제공 내역은 고객과 처리자만 고칠 수 있어요. 받은 것은 그대로예요.</small>`);
const bodyProd = blk("대상", who4("떡 소분 1kg", "곡물 · 2점 · 바코드 2000000004512"))
  + blk("지우는 것", `<div class="rmemo"><span>지우기</span>창구에서 더 찍을 수 없어요. 이미 제공한 기록에는 상품 이름이 그대로 남아요.</div><small class="rhint">요청한 뒤에 상품이 고쳐졌거나 이미 지워졌으면 승인할 때 막혀요.</small>`);
const bodyDel = blk("대상", who4("유바다", "남 · 1940. 5. 2. · 사망 · 가나동", `<span class="sp"></span>${btn("고객 열기", "s", { sm: 1 })}`))
  + blk("지우는 것", `<div class="rmemo"><span>지우기</span>고객 정보가 사라져요. <br>이 고객의 제공 내역 27건은 이름 · 생년월일만 남은 채 그대로 있어요.</div>`);

/* 엑셀 올리기 요청(#35): 고른 방식 + 숫자 + 줄 미리 보기 */
const XSTOP = [["조은결", "1950. 3. 8.", "가나동", "2026. 9. 14."], ["임소담", "1944. 12. 1.", "다라동", "2026. 10. 2."], ["표나래", "1962. 6. 21.", "마바동", "2026. 8. 30."], ["황보리", "1957. 1. 30.", "사아동", "2026. 7. 11."], ["남궁별", "1939. 9. 9.", "가나동", "2026. 11. 5."], ["안다미", "1953. 2. 17.", "다라동", "2026. 6. 3."]];
const XNEW = [["문가람", "1960. 4. 4.", "가나동", "차상위계층"], ["채나리", "1948. 8. 18.", "마바동", "기초생활보장수급자"], ["류한별", "1965. 11. 2.", "사아동", "저소득층"], ["봉새롬", "1952. 5. 25.", "다라동", "차상위계층"], ["어진솔", "1946. 7. 7.", "가나동", "기초생활보장수급자"], ["추담비", "1958. 3. 13.", "마바동", "일반"]];
const XFIX = [["한여름", "1961. 11. 30.", "전화번호"], ["노은별", "1946. 8. 30.", "이용자구분"], ["서다온", "1955. 4. 12.", "주소 · 비고"], ["오하늘", "1950. 10. 21.", "상태 중단 → 지원"], ["강하늬", "1949. 1. 9.", "바뀐 칸 없음"], ["박구름", "1959. 6. 6.", "전화번호"]];
const xTab = (cur) => {
  const head = seg(["중단될 고객 12", "새 고객 6", "고칠 고객 42"], cur);
  const t = cur === 0 ? table(["이름", "생년월일", "행정구역", "마지막 방문"], XSTOP.slice(0, 4).map((x) => tr([`<b>${x[0]}</b>`, x[1], x[2], `<span class="nw">${x[3]}</span>`])), '<span class="muted">12명 중 4명 · ↓로 넘겨 보기</span>')
    : cur === 1 ? table(["이름", "생년월일", "행정구역", "이용자구분"], XNEW.slice(0, 4).map((x) => tr([`<b>${x[0]}</b>`, x[1], x[2], x[3]])), '<span class="muted">6명 중 4명 · ↓로 넘겨 보기</span>')
      : table(["이름", "생년월일", "바뀌는 칸"], XFIX.slice(0, 4).map((x) => tr([`<b>${x[0]}</b>`, x[1], x[2]])), '<span class="muted">42명 중 4명 · 바뀐 칸 없는 사람 9명 포함</span>');
  return `${head}<div class="axt">${t}</div>`;
};
const bodyExcel = (cur = 0, o = {}) => blk("파일", who4("12월 명단(최종).xlsx", "올린 줄 48명 · 오류 줄 없음"), o.mkF)
  + blk("고른 상태 처리 방식", `<div class="rmemo"><span>방식</span>명단의 모든 고객을 지원으로, 명단에 없는 지원 고객은 중단으로</div>`, o.mkM)
  + blk("반영되는 것", `<div class="axn"><span><b>6</b>새 고객</span><span><b>42</b>고칠 고객</span><span class="r"><b>12</b>중단될 고객</span></div>`, o.mkN)
  + blk("줄 미리 보기", xTab(cur), o.mkX);

const SCR = {};
SCR["AD-01"] = {
  name: "승인 요청", path: "/admin", who: "책임자", enter: "옆 줄 ‘관리’를 누를 때(처음 열리는 탭). 알림 탭의 ‘승인 요청으로’",
  html: () => shell(`${reqTool({ mkSt: 1, mkR: 2 })}<div class="tfw" style="position:relative">${at(3)}${reqTable(REQ, { sel: 0 })}</div>`, { mkTab: 4 }),
  extra: () => alt("처리된 요청 보기(상태 ‘거부’): 처리한 사람 · 시각과 사유", shell(`${reqTool({ st: 2, fo: false })}<div class="tfw">${doneTable(DONE)}</div>`))
    + alt("기다리는 요청이 없을 때", shell(`${reqTool({}).replace("대기 11", "대기")}${stateCard(empty("기다리는 승인 요청이 없어요", "담당자가 승인을 요청하면 여기에 쌓이고, <br>‘관리’에 숫자가 붙어요."))}`, { badges: [0, 1, 15, 0, 0], badge: 1 }))
    + alt("불러오지 못했을 때", shell(`${reqTool({ fo: false })}${stateCard(errBox("승인 요청을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`))
    + alt("담당자가 주소로 들어왔을 때: 옆 줄에 ‘관리’가 없고, 막힘 화면", `<div class="k4 scr"><div class="shellx" style="height:950px">${rail({ staff: 1 })}<div class="pmain">${stateCard(`<div class="empty">${i("lock", 40)}<b>책임자만 볼 수 있어요</b><p>필요하면 책임자에게 요청하세요.</p>${btn("오늘로 가기", "s", { fo: 1 })}</div>`)}</div></div></div>`),
  items: [
    ["상태 고르기", "대기(숫자) · 승인 · 거부 · 취소. 처음엔 대기. 대기 아닌 목록은 최근 200건까지, 맨 끝 칸이 ‘처리’(처리한 사람 · 시각, 거부면 둘째 줄에 사유)."],
    ["새로 고침", "다른 책임자가 처리했거나 새 요청이 왔을 때. 1분마다, 이 창으로 돌아올 때도 저절로 다시 불러와요."],
    ["요청 표", "고르기 · 요청 시각 · 요청자 · 유형(등록 · 올리기 초록, 지우기 · 취소 빨강) · 대상 · 내용(바뀌는 칸 요약, 둘째 줄에 꼬리말). 유형은 여덟 가지(고객 등록 · 고객 수정 · 고객 삭제 · 고객 엑셀 올리기 · 제공 내역 수정 · 제공 내역 삭제 · 생명사랑 취소 · 상품 삭제). 오래된 요청이 아래. 고른 줄 끝에만 ‘거부’ · ‘승인’. ↑↓ 옮기기, Space 고르기(AD-06), Enter 오른쪽 판(AD-02)."],
    ["탭", "승인 요청 · 사용자 관리 · 알림 · 데이터 관리 · 감사 기록. 숫자는 대기 요청 수 · 승인 대기 계정 수 · 확인 안 한 알림 수. 옆 줄 ‘관리’의 숫자는 대기 요청 + 승인 대기 계정."],
  ],
  states: [
    "고객 비고를 같이 고친 요청(#34): 내용에 비고는 없고 ‘같이 고친 비고는 바로 저장됨’ 꼬리말.",
    "여러 명을 한 번에 보낸 고객 등록(#38): 한 명이 한 줄, ‘함께 보낸 3명 중 1’ 꼬리말. 승인 · 거부도 한 명씩.",
    "상태 · 이용자구분 · 이용자분류를 바꾸는 요청(#35): 바뀌는 칸이 그대로 내용에. 엑셀 올리기는 새 · 고칠 숫자, 고른 상태 처리 방식, 중단될 고객 수 꼬리말.",
    "메인 PC에서 고른 직원이 보낸 요청: 요청자는 그 직원, 꼬리말 ‘메인 PC에서’.",
    "불러오는 중: 표 줄 자리에 회색 막대 / 없음 / 불러오지 못함 / 담당자 막힘: 아래 ‘같은 자리의 다른 모습’.",
  ],
  why: "책임자가 관리 탭에 오는 까닭은 대부분 ‘쌓인 승인 요청 처리’라서, 지금 앱의 첫 탭(사용자 관리) 대신 승인 요청을 먼저 열어요. 승인 · 거부 단추를 줄마다 늘어놓지 않고 고른 줄에만 두어 잘못 누를 일을 줄였어요.",
  flow: "예전 앱: 관리자 설정의 ‘승인 요청’ 탭(체크 · 요청시각 · 요청자 · 유형 · 대상 · 내용 · 승인/거부, 선택 승인 · 선택 거부, 새로고침), 페이지를 열 때마다 ‘관리자 확인 필요’ 창, 관리자 인증(보안 확인) 모달. 지금 앱: 상태 고르기(대기 · 승인 · 거부 · 취소), 유형 여덟 가지, 처리 칸 · 사유, 최근 200건, 메뉴 배지. 그대로 따르고 탭 순서만 바꿨어요. 로그인이 없어져서 관리자 인증 모달은 없어요(메인 PC에서는 책임자 5분 잠금).",
};
SCR["AD-02"] = {
  name: "요청 자세히 보기", path: "/admin/requests/:id", who: "책임자", enter: "AD-01에서 줄을 고르고 Enter, 또는 줄을 누를 때",
  html: () => shell(`${reqTool({ fo: false })}${split(left(narrowReq(0)), aPanel({ r: REQ[0], body: bodyMemo({ mkT: 2, mkD: 3, mkM: 4 }), mkPan: 1, mkFoot: 5 }))}`),
  extra: () => alt("상태 · 이용자구분을 바꾸는 고객 수정(#35)", shell(`${reqTool({ fo: false })}${split(left(narrowReq(5)), aPanel({ r: REQ[5], body: bodyType }))}`))
    + alt("함께 보낸 고객 등록 중 한 명(#38)", shell(`${reqTool({ fo: false })}${split(left(narrowReq(3)), aPanel({ r: REQ[3], body: bodyGroup }))}`))
    + alt("제공 내역 수정", shell(`${reqTool({ fo: false })}${split(left(narrowReq(1)), aPanel({ r: REQ[1], body: bodyProv }))}`))
    + alt("상품 삭제(메인 PC에서 보낸 요청)", shell(`${reqTool({ fo: false })}${split(left(narrowReq(7)), aPanel({ r: REQ[7], body: bodyProd }))}`))
    + alt("고객 삭제", shell(`${reqTool({ fo: false })}${split(left(narrowReq(10)), aPanel({ r: REQ[10], body: bodyDel }))}`)),
  items: [
    ["판 머리", "유형 · 요청자 · 보낸 때. 메인 PC에서 보냈으면 ‘메인 PC에서’."],
    ["대상", "고객이면 이름 · 성별 · 생년월일 · 상태 · 행정구역과 ‘고객 열기’(고객 탭의 판으로), 제공 내역이면 고객 · 제공 시각 · 처리자 · 받은 것, 상품이면 이름 · 분류 · 점수 · 바코드."],
    ["바뀌는 것", "고치기는 칸 · 지금 값 · 요청한 값 표(바뀌는 칸만). 등록은 적은 칸 모두. 지우기는 지우면 무엇이 남고 무엇이 사라지는지 한 줄."],
    ["같이 고친 비고(#34)", "담당자가 고객을 고치며 비고도 바꿨으면 비고는 이미 저장돼 있어요. 판에 저장된 비고와 ‘거부해도 비고는 그대로예요’."],
    ["판 아래", "‘닫기’(Esc) · ‘거부’(AD-05) · ‘승인’(Ctrl+Enter, AD-04). ↑↓는 왼쪽 목록에서 그대로 옮겨져 다음 요청을 바로 봐요."],
  ],
  states: [
    "판이 열린 채 다른 책임자가 처리하면: 판 위쪽에 ‘김하준이 12. 18. 16:20에 승인했어요.’ 회색 띠, 승인 · 거부 단추가 사라져요.",
    "요청자가 그사이 취소하면: ‘이수아가 요청을 취소했어요.’ 같은 자리.",
    "대상 고객 · 상품이 그사이 지워졌으면 대상 자리에 ‘지금은 없는 고객이에요’ 회색 글, 승인은 막히고 거부만.",
    "불러오지 못함: 판 안에 빨간 네모 상자와 다시 불러오기.",
  ],
  why: "표 한 줄로는 여러 칸을 바꾸는 요청이나 함께 보낸 등록을 판단하기 어려워 지금 앱은 마우스를 올려야 전체가 보였어요. 다른 탭과 같은 오른쪽 판에 대상 → 바뀌는 것 순으로 세우고, 왼쪽 목록에서 ↑↓로 다음 요청으로 넘어가며 처리하게 했어요.",
  flow: "예전 앱: 자세히 보는 곳 없음, 이용자 수정 내용이 ‘[object Object]’로 보임. 지금 앱: 내용 칸 요약 + 마우스를 올리면 전체, 승인 확인 창 안에 바뀌는 내용 상자. 판은 새로 그렸고, 보여 주는 것은 지금 앱 요청에 담긴 것 그대로예요. #34(비고 나눠 저장) · #35(세 칸 값) · #38(여러 명 한 번에)을 반영했어요.",
};
SCR["AD-03"] = {
  name: "엑셀 올리기 요청 보기", path: "/admin/requests/:id", who: "책임자", enter: "AD-01에서 ‘고객 엑셀 올리기’ 요청을 열 때",
  html: () => shell(`${reqTool({ fo: false })}${split(left(narrowReq(6)), aPanel({ r: REQ[6], body: bodyExcel(0, { mkF: 1, mkM: 2, mkN: 3, mkX: 4 }) }))}`),
  extra: () => alt("‘새 고객’ 탭", shell(`${reqTool({ fo: false })}${split(left(narrowReq(6)), aPanel({ r: REQ[6], body: bodyExcel(1) }))}`))
    + alt("‘고칠 고객’ 탭: 사람마다 바뀌는 칸", shell(`${reqTool({ fo: false })}${split(left(narrowReq(6)), aPanel({ r: REQ[6], body: bodyExcel(2) }))}`)),
  items: [
    ["파일", "파일 이름, 올린 줄 수, 오류 줄 수(오류 줄은 담당자가 보낼 때 이미 빠져요)."],
    ["고른 상태 처리 방식(#35)", "담당자도 책임자와 같은 세 방식 중 하나를 골라 보내요: 파일의 상태 그대로 / 모두 지원으로 / 모두 지원으로 + 명단에 없는 지원 고객은 중단. 고른 그대로 보여요."],
    ["반영되는 것", "새 고객 · 고칠 고객 · 중단될 고객 수. 중단될 고객이 있으면 빨간 숫자."],
    ["줄 미리 보기", "세 탭(중단될 고객이 있으면 그 탭이 먼저). 중단될 고객은 이름 · 생년월일 · 행정구역 · 마지막 방문, 새 고객은 적은 칸, 고칠 고객은 사람마다 바뀌는 칸."],
  ],
  states: [
    "중단될 고객이 없으면 숫자 칸에 ‘0’ 회색, 탭은 새 고객 · 고칠 고객 둘.",
    "그사이 고객이 바뀌어 숫자가 달라지면 승인 확인 창(AD-04)에서 새 숫자로 다시 보여 줘요.",
  ],
  why: "엑셀 승인 한 번에 지원 고객 12명이 중단될 수 있어서, 숫자만 보고 승인하지 않게 중단될 사람을 먼저 펼쳐 보여요.",
  flow: "예전 앱: 담당자 일괄 등록 승인 요청, 내용 ‘업로드: N건’만. 지금 앱: 담당자는 상태 처리 방식을 고를 수 없고(파일 상태도 버림), 요청 내용은 건수 요약. #35로 담당자도 방식을 고르고 중단될 수를 보게 되어, 책임자 판도 그것을 그대로 보여요.",
};
const reqPage = (sel, body, o = {}) => shell(`${reqTool({ fo: false })}${split(left(narrowReq(sel)), aPanel({ r: REQ[sel], body }))}`, o);
const apDlg = (title, inner, okLabel, o = {}) => dialog(title, inner, btn("취소", "s", { kb: ["Esc"], fo: !o.foOk }) + btn(okLabel, o.d ? "dd" : "p", { kb: ["Enter"], fo: !!o.foOk }), { w: o.w || 520, d: o.d });
const taBox = (val, o = {}) => `<div class="f"><label>거부 사유 <span class="opt">비워도 돼요</span></label><div class="in ta${val ? "" : " ph"}${o.fo ? " fo" : ""}"><span class="v">${val || "왜 거부하는지 적으면 요청한 사람이 내 정보에서 봐요…"}</span>${o.fo ? '<span class="caret"></span>' : ""}</div><small>요청한 사람이 내 정보의 ‘내 요청’에서 봐요. ${o.n ?? 0}/200자</small></div>`;
SCR["AD-04"] = {
  name: "승인 확인", path: "/admin", who: "책임자", enter: "판이나 고른 줄의 ‘승인’ 또는 Ctrl+Enter",
  html: () => reqPage(0, bodyMemo(), { overlay: dlgWrap(1, apDlg("고객 수정(한여름) 요청을 승인할까요?", `<p>승인하면 바로 반영돼요.</p>${diffBox([["전화번호", "010-0000-4471", "<b>010-0000-4479</b>"]])}`, "승인", { foOk: 1 })) }),
  extra: () => alt("엑셀 올리기 승인: 중단될 고객 수를 한 번 더", reqPage(6, bodyExcel(0), { overlay: apDlg("고객 엑셀 올리기 요청을 승인할까요?", `<p>승인하면 새 고객 6명을 더하고 42명을 고쳐요.</p><div class="awarn">${i("alert", 18)}<span>명단에 없는 지원 고객 <b>12명</b>이 중단으로 바뀌어요. <br>중단된 고객은 담당자 화면과 창구 찾기에서 빠져요.</span></div>`, "승인하고 12명 중단", { foOk: 1, w: 560 }) }))
    + alt("같은 이름 · 생년월일 고객이 이미 있을 때", reqPage(3, bodyGroup, { overlay: apDlg("같은 고객이 이미 있어요", `<p>고객 등록(정하린) 요청과 이름 · 생년월일이 같은 고객이 이미 있어요.</p><p>다른 사람이 맞으면 그래도 승인하세요.</p><div class="rcu asame"><div><b>정하린</b><span class="muted">여 · 1963. 7. 19. · 지원</span><span class="muted">다라동 · 010-0000-9920</span></div>${btn("있는 고객 열기", "s", { sm: 1 })}</div>`, "그래도 승인", { w: 560 }) }))
    + alt("승인한 뒤: 판이 다음 요청으로", reqPage(0, bodyProv, { toast: toast("승인했어요."), badges: [10, 1, 15, 0, 0], badge: 11 }).replace(narrowReq(0), fill(table(["요청 시각", "요청자", "유형", "대상"], REQ.slice(1).map((r, n) => tr([`<span class="nw">${r.at}</span>`, r.by, tag(r.type, TONE(r.type)), tgt(r)], n === 0 ? "sel" : "")), '<span class="muted">대기 10건</span>'))).replace("고객 수정 요청</h3><p>이수아 · 2026. 12. 18. 16:05", "제공 내역 수정 요청</h3><p>이수아 · 2026. 12. 18. 15:58"))
    + alt("그사이 상품이 고쳐졌을 때(상품 삭제 승인)", reqPage(7, bodyProd, { toast: toast("요청한 뒤에 이 상품이 고쳐졌어요. 거부하고, 바뀐 상품을 보고 다시 요청하게 해 주세요.", "r", { close: 1 }) })),
  items: [
    ["승인 창", "제목에 유형과 대상. ‘승인하면 바로 반영돼요.’와 바뀌는 내용 상자. 처음 커서는 ‘승인’, Enter로 승인 · Esc로 닫혀요."],
    ["엑셀 승인", "더하는 · 고치는 수와, 중단될 고객이 있으면 노란 상자로 그 수를 한 번 더. 단추 이름에 숫자를 넣었어요(‘승인하고 12명 중단’)."],
    ["같은 고객 확인", "승인 때 서버가 이름 · 생년월일을 다시 봐요. 겹치면 있는 고객을 보여 주고 ‘그래도 승인’. 처음 커서는 ‘취소’."],
  ],
  states: [
    "승인함: 위 알림 ‘승인했어요.’ 그 줄이 빠지고 판은 다음 대기 요청으로 넘어가요(마지막이면 판이 닫혀요). 탭 · 옆 줄 숫자가 하나 줄어요.",
    "이미 처리된 요청: 위 빨간 알림 ‘이미 처리된 요청이에요.’ 목록을 새로 불러와요.",
    "상품 삭제 요청 다시 검사: ‘요청한 상품이 이미 지워졌어요. 거부해 주세요.’ / ‘요청한 뒤에 이 상품이 고쳐졌어요. 거부하고, 바뀐 상품을 보고 다시 요청하게 해 주세요.’ 오류 알림은 닫을 때까지 남아요.",
    "그 밖의 실패: 위 빨간 알림 ‘승인하지 못했어요. {서버 문구}’.",
  ],
  why: "엑셀 한 건이 수십 명을 바꾸므로 가장 위험한 결과(중단)를 단추 이름까지 올렸어요. 그 밖의 승인은 판에서 이미 내용을 봤으니 창은 짧게 두었어요.",
  flow: "예전 앱: ‘승인 확인 — 이 요청을 승인하시겠습니까?’, ‘승인되었습니다.’ 지금 앱: ‘{유형} 요청을 승인할까요? 바로 반영돼요.’ + 바뀌는 내용, ‘같은 고객이 이미 있어요 … 그래도 승인’, 서버 다시 검사 문구, ‘승인했어요.’ 그대로 따르고 엑셀 중단 수 상자를 보탰어요(#35).",
};
SCR["AD-05"] = {
  name: "거부와 사유", path: "/admin", who: "책임자", enter: "판이나 고른 줄의 ‘거부’",
  html: () => reqPage(6, bodyExcel(0), { overlay: dlgWrap(1, dialog("고객 엑셀 올리기 요청을 거부할까요?", `<p>거부한 요청은 반영되지 않아요.</p>${taBox("명단에 빠진 분이 있어요. 12월 최종 명단으로 다시 올려 주세요.", { fo: 1, n: 35 })}`, btn("취소", "s", { kb: ["Esc"] }) + btn("거부", "dd", { kb: ["Ctrl", "Enter"] }), { w: 560, d: 1 })) }),
  extra: () => alt("비고를 같이 고친 요청을 거부할 때(#34): 비고는 남는다는 한 문장", reqPage(0, bodyMemo(), { overlay: dialog("고객 수정(한여름) 요청을 거부할까요?", `<p>거부한 요청은 반영되지 않아요. 같이 고친 비고는 이미 저장돼 있어서 그대로예요.</p>${taBox("", { fo: 1 })}`, btn("취소", "s", { kb: ["Esc"] }) + btn("거부", "dd", { kb: ["Ctrl", "Enter"] }), { w: 560, d: 1 }) }))
    + alt("거부한 뒤", reqPage(7, bodyProd, { toast: toast("거부했어요."), badges: [10, 1, 15, 0, 0], badge: 11 }).replace(narrowReq(7), fill(table(["요청 시각", "요청자", "유형", "대상"], REQ.filter((_, n) => n !== 6).map((r, n) => tr([`<span class="nw">${r.at}</span>`, r.by, tag(r.type, TONE(r.type)), tgt(r)], n === 6 ? "sel" : "")), '<span class="muted">대기 10건</span>')))),
  items: [
    ["거부 창", "제목에 유형과 대상. ‘거부한 요청은 반영되지 않아요.’, 함께 남는 것(바로 저장한 비고)이 있으면 한 문장 더. 처음 커서는 사유 칸."],
    ["거부 사유", "적지 않아도 돼요. 200자까지, 글자 수가 칸 아래에. 요청한 사람이 내 정보의 ‘내 요청’에서 봐요(ME-01 · ME-02). 줄바꿈은 Shift+Enter, 거부는 Ctrl+Enter."],
  ],
  states: [
    "거부함: 위 알림 ‘거부했어요.’ 그 줄이 빠지고 판은 다음 요청으로. 요청한 사람의 내 요청에 거부와 사유가 나와요.",
    "200자를 넘기면 더 적히지 않고 글자 수가 빨개져요.",
    "이미 처리된 요청 · 실패: 승인과 같은 빨간 알림(‘이미 처리된 요청이에요.’ / ‘거부하지 못했어요. {서버 문구}’).",
  ],
  why: "예전 앱은 거부하면 요청이 그냥 지워지고 요청자는 몰랐어요. 사유 칸을 창 안에 바로 두어 한 번에 적고, 비워도 되게 해 손이 덜 가게 했어요.",
  flow: "예전 앱: ‘거부 확인 — 이 요청을 거부하시겠습니까?’, 사유 없음, 요청 삭제, 알림 없음. 지금 앱: ‘{유형} 요청을 거부할까요? 거부한 요청은 반영되지 않아요.’ + ‘거부 사유 (적지 않아도 돼요)’ 200자, ‘요청한 사람이 내 정보 화면에서 봐요’, ‘거부했어요.’ 그대로 따랐어요.",
};
SCR["AD-06"] = {
  name: "여러 건 한 번에", path: "/admin", who: "책임자", enter: "AD-01에서 Space로 줄을 고르거나 머리 칸으로 모두 고를 때",
  html: () => shell(`${reqTool({ fo: false })}${pickBar(3, { mk: 1 })}<div class="tfw" style="position:relative">${at(2)}${reqTable(REQ, { sel: 4, on: [0, 0, 1, 1, 1], count: "대기 11건 · 3건 고름" })}</div>`),
  extra: () => alt("고른 3건 승인 확인", shell(`${reqTool({ fo: false })}${pickBar(3)}<div class="tfw">${reqTable(REQ, { sel: 4, on: [0, 0, 1, 1, 1] })}</div>`, { overlay: apDlg("고른 3건을 승인할까요?", `<p>하나씩 승인해요. 처리하지 못한 요청이 나오면 거기서 멈춰요. <br>같은 고객이 든 요청은 하나씩 승인하세요.</p><div class="alist"><span>${tag("고객 등록", "g")} 문가을</span><span>${tag("고객 등록", "g")} 정하린</span><span>${tag("고객 등록", "g")} 백시온</span></div>`, "3건 승인", { foOk: 1 }) }))
    + alt("고른 3건 거부: 모두에 같은 사유", shell(`${reqTool({ fo: false })}${pickBar(3)}<div class="tfw">${reqTable(REQ, { sel: 4, on: [0, 0, 1, 1, 1] })}</div>`, { overlay: dialog("고른 3건을 거부할까요?", `<p>거부한 요청은 반영되지 않아요. 적은 사유는 세 요청 모두에 남아요.</p>${taBox("주소가 비어 있어요. 주소까지 적어서 다시 보내 주세요.", { fo: 1, n: 29 })}`, btn("취소", "s", { kb: ["Esc"] }) + btn("3건 거부", "dd", { kb: ["Ctrl", "Enter"] }), { w: 560, d: 1 }) }))
    + alt("가다가 멈췄을 때: 처리한 것은 빠지고 남은 것만 고른 채로", shell(`${reqTool({ fo: false })}${pickBar(2, { msg: "1건 처리한 뒤 멈췄어요. 정하린: 같은 고객이 이미 있어요. 다시 누르면 남은 것부터 이어 해요." })}<div class="tfw">${reqTable(REQ.filter((_, n) => n !== 2), { sel: 2, on: [0, 0, 1, 1], count: "대기 10건 · 2건 고름" })}</div>`, { toast: toast("1건 승인하고 멈췄어요.", "r", { close: 1 }), badges: [10, 1, 15, 0, 0], badge: 11 })),
  items: [
    ["고른 띠", "표 위 연초록 띠: ‘{N}건 고름’, 안내 한 줄, ‘고르기 풀기’(Esc) · ‘고른 {N}건 거부’ · ‘고른 {N}건 승인’. 고른 동안에는 줄 끝 단추가 숨어요."],
    ["고르기", "Space로 한 줄씩, 머리 칸 체크로 보이는 줄 모두. 고른 줄은 옅은 초록."],
  ],
  states: [
    "일괄 승인 창: 고른 요청을 유형 · 대상으로 나열, ‘하나씩 승인해요 … 거기서 멈춰요.’ 단추 ‘{N}건 승인’.",
    "일괄 거부 창: 같은 사유가 고른 요청 모두에 남아요. 단추 ‘{N}건 거부’.",
    "중간에 멈춤: 띠에 ‘{N}건 처리한 뒤 멈췄어요. {대상}: {까닭} 다시 누르면 남은 것부터 이어 해요.’ 처리한 줄은 빠지고 남은 줄만 고른 채로. 같은 고객 확인이 필요한 요청은 여기서 멈춰요.",
    "다 됨: 위 알림 ‘3건 승인했어요.’ / ‘3건 거부했어요.’ 띠가 사라져요.",
  ],
  why: "함께 보낸 고객 등록(#38)은 한 사람이 세 줄로 들어와서, 맞으면 한 번에 승인할 수 있어야 해요. 멈춘 자리에서 이어 하게 해 몇 건이 됐는지 헷갈리지 않게 했어요.",
  flow: "예전 앱: 체크 · ‘선택 N건’ · ‘선택 승인’ / ‘선택 거부’, 일괄 확인 창. 지금 앱: ‘{N}건 고름’ + ‘고른 요청 승인’ · ‘고른 요청 거부’, 하나씩 처리하다 멈춤, 같은 사유. 그대로 따랐어요.",
};

/* ---------- 사용자 관리 ---------- */
/* [이름, 로그인, 역할, 상태, 기기, PIN, 마지막 접속, 표시] */
const ACC = [
  ["박지원", "park.jiwon@example.com", "책임자", "사용 중", "2대", "있음", "지금", "me"],
  ["김하준", "kim.hajun@example.com", "책임자", "사용 중", "1대", "있음", "12. 18. 15:30"],
  ["이수아", "lee.sua@example.com", "담당자", "사용 중", "1대", "있음", "12. 18. 16:05"],
  ["최도윤", "choi.doyun@example.com", "담당자", "사용 중", "2대", "잠김", "12. 18. 11:02"],
  ["정다솜", "", "담당자", "사용 중", "", "임시 PIN", "12. 17. 17:15", "mpc"],
  ["사무실 메인 PC", "office-main@example.com", "담당자", "사용 중", "1대", "", "12. 18. 16:20", "shared"],
  ["윤서진", "yoon.seojin@example.com", "", "승인 대기", "1대", "없음", "12. 18. 09:40"],
  ["강민재", "kang.minjae@example.com", "담당자", "사용 중지", "1대", "있음", "10. 30. 17:45"],
];
const ST4 = { "사용 중": "", "승인 대기": "y", "사용 중지": "r" };
const PIN4 = { 있음: "", 잠김: "r", "임시 PIN": "y", 없음: "", "": "" };
const nameCell = (a) => `<b class="cnm">${a[0]}</b>${a[7] === "me" ? ' <span class="muted">(나)</span>' : ""}${a[7] === "shared" ? ` ${tag("공용 계정", "y")}` : ""}${a[7] === "mpc" ? `<span class="msub">메인 PC 전용</span>` : ""}`;
const accActs = (a) => a[3] === "승인 대기" ? btn("승인", "p", { sm: 1 }) : a[3] === "사용 중지" ? btn("사용 재개", "s", { sm: 1 }) : a[5] === "잠김" ? `${btn("잠금 풀기", "s", { sm: 1 })}${btn("사용 중지", "d", { sm: 1 })}` : a[7] === "shared" ? btn("사용 중지", "d", { sm: 1 }) : `${btn("임시 PIN", "s", { sm: 1 })}${btn("사용 중지", "d", { sm: 1 })}`;
const accFoot = (o = {}) => `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Space")} 고르기 · ${kb("Enter")} 자세히 보기</span><span class="muted">${o.count || "8명 · 승인 대기 1명"}</span>`;
const accTable = (rows, o = {}) => {
  const on = o.on || [];
  return fill(table([chk(false, ""), "이름", "로그인", "역할", "상태", "기기", "PIN", "마지막 접속", ""],
    rows.map((a, n) => tr([chk(!!on[n], ""), nameCell(a), a[1] ? `<span class="muted" translate="no">${a[1]}</span>` : '<span class="muted">없음</span>', a[2] || '<span class="muted">정하지 않음</span>', a[3] === "사용 중" ? a[3] : tag(a[3], ST4[a[3]]), a[4] || '<span class="muted">-</span>', a[5] ? (PIN4[a[5]] ? tag(a[5], PIN4[a[5]]) : a[5]) : '<span class="muted">-</span>', `<span class="nw">${a[6]}</span>`, [n === o.sel && !on.some(Boolean) ? `<span class="aacts">${accActs(a)}</span>` : "", "num"]], `${n === o.sel ? "hov" : ""}${on[n] ? " pick" : ""}${a[3] === "사용 중지" ? " gone" : ""}`)), accFoot(o)));
};
const narrowAcc = (sel, rows = ACC) => fill(table(["이름", "역할", "상태", "PIN"],
  rows.map((a, n) => tr([nameCell(a), a[2] || '<span class="muted">-</span>', a[3] === "사용 중" ? a[3] : tag(a[3], ST4[a[3]]), a[5] ? (PIN4[a[5]] ? tag(a[5], PIN4[a[5]]) : a[5]) : '<span class="muted">-</span>'], n === sel ? "sel" : "")),
  `<span class="muted">${rows.length}명</span>`));
const chg = (title, xs) => `<div class="achg"><span class="rl4">${title}</span>${xs.map(([t, n]) => `<span><b>${n}</b>${t}</span>`).join("")}</div>`;
const chgCards = (m) => `<div class="achgs" style="position:relative">${at(m)}${chg("오늘 변동", [["계정 승인", 0], ["역할 변경", 1], ["사용 중지", 0], ["기기 해제", 1]])}${chg("최근 7일 변동", [["계정 승인", 2], ["역할 변경", 1], ["사용 중지", 1], ["기기 해제", 3]])}</div>`;
const accTool = (o = {}) => `<div class="rtool"><span class="rq" style="position:relative">${at(o.mkQ)}${fld("", o.q || "", { lead: "search", ph: "사용자 검색하기", fo: o.fo !== false && !o.q })}</span>${sp(o.mkF, fld("", "모든 역할", { trail: i("down", 18, "lead") }))}${sp(null, fld("", "모든 상태", { trail: i("down", 18, "lead") }))}<span style="margin-left:auto;position:relative">${at(o.mkAdd)}${btn("메인 PC 전용 직원 추가", "s", { icon: "plus" })}</span></div>`;
const accPick = (n, o = {}) => `<div class="abar" style="position:relative">${at(o.mk)}<b>${n}명 고름</b>${o.msg ? `<span class="abmsg">${o.msg}</span>` : ""}<span class="sp"></span>${btn("고르기 풀기", "s", { sm: 1, kb: ["Esc"] })}${fld("", "담당자", { trail: i("down", 18, "lead") }).replace('style="flex:1 1 0"', 'style="width:130px;flex:none"')}${btn("역할 적용", "s", { sm: 1 })}${btn("사용 재개", "s", { sm: 1 })}${btn("사용 중지", "d", { sm: 1 })}</div>`;
const accPage = (body, o = {}) => shell(`${chgCards(o.mkC)}${accTool({ fo: false, ...o.tool })}${body}`, { tab: 1, ...o });

/* 오른쪽 판: 계정 자세히 보기(역할 · 상태 · PIN · 기기 · 공용 계정) */
const devRows = (rows, o = {}) => `<div class="rit adev">${table(["기기", "상태", "마지막 접속", ""], rows.map((d, n) => tr([`<b translate="no">${d[0]}</b><span class="msub">${d[1]}</span>`, tag(d[2][0], d[2][1]), `<span class="nw">${d[3]}</span>`, [n === o.sel ? (d[2][0] === "막아 둠" || d[2][0] === "해제됨" ? btn("다시 허용", "s", { sm: 1 }) : btn("해제", "d", { sm: 1, kb: ["Delete"] })) : "", "num"]], `${n === o.sel ? "hov" : ""}${d[2][0] === "해제됨" ? " gone" : ""}`)))}</div>`;
const sharedBox = (k) => k === "can" ? `<div class="ashr"><span>메인 PC에 로그인한 사무실 계정이면 공용 계정으로 정하세요. 그 뒤로 이 계정의 기기에서는 직원을 고르고 PIN을 넣어야 써요.</span>${btn("공용 계정으로 정하기", "s", { sm: 1 })}</div>`
  : k === "on" ? `<div class="ashr on"><span>공용 계정이에요. <br>이 계정으로 들어온 기기에서는 직원을 고르고 PIN을 넣어야 쓸 수 있어요.</span>${btn("공용 계정 해제", "s", { sm: 1 })}</div>`
    : `<div class="ashr off"><span>${k}</span></div>`;
const roleRow = (role, o = {}) => `<div class="arole"><span class="muted">역할</span>${o.fixed ? `<span>${role} <small class="muted">${o.fixed}</small></span>` : seg(["담당자", "책임자"], role === "책임자" ? 1 : 0)}${o.save ? btn("역할 저장", "p", { sm: 1 }) : ""}</div>`;
const stRow = (st, o = {}) => `<div class="arole"><span class="muted">상태</span><span>${st === "사용 중" ? st : tag(st, ST4[st])}</span>${o.act || ""}</div>`;
function accPanel(o = {}) {
  const foot = o.foot || `<div class="pft"><span></span>${btn("닫기", "s", { kb: ["Esc"], fo: 1 })}</div>`;
  return `<aside class="cpan">${at(o.mkPan)}<div class="cph"><div><h3>${o.name}</h3><p>${o.sub}</p></div>${ib("x", "닫기")}</div><div class="cpb" style="position:relative">${o.pre || ""}${blk("역할 · 상태", `${roleRow(o.role, o.roleO || {})}${stRow(o.st || "사용 중", { act: o.stAct ?? btn("사용 중지", "d", { sm: 1 }) })}`, o.mkR)}${blk("PIN", `<div class="arole"><span class="muted">메인 PC PIN</span><span>${o.pin}</span>${o.pinAct ?? btn("임시 PIN 주기", "s", { sm: 1 })}</div>${o.pinHint ? `<small class="rhint">${o.pinHint}</small>` : ""}`, o.mkP)}${blk(o.devTitle || "기기", o.dev, o.mkD)}${o.shared ? blk("공용 계정", sharedBox(o.shared), o.mkS) : ""}</div>${foot}</aside>`;
}
const DEV_SUA = [["이수아-노트북", "Windows 11", ["등록됨", ""], "12. 18. 16:05"], ["예전-태블릿", "Android 13", ["막아 둠", "r"], "11. 2. 14:40"]];
const pSua = (o = {}) => accPanel({ name: "이수아", sub: '<span translate="no">lee.sua@example.com</span> · 처음 접속 2026. 10. 6.', role: "담당자", pin: "있음", dev: `${devRows(DEV_SUA, { sel: o.devSel ?? 0 })}<small class="rhint">기기는 3대까지 등록돼요. 지금 1대가 등록돼 있어요.</small>`, devTitle: "기기 1 / 3대", shared: "can", ...o });
const pShared = (o = {}) => accPanel({ name: "사무실 메인 PC", sub: '<span translate="no">office-main@example.com</span> · 공용 계정', role: "담당자", roleO: { fixed: "공용 계정은 담당자로만 둬요" }, pin: '<span class="muted">-</span>', pinAct: "", pinHint: "공용 계정에는 PIN을 주지 않아요. 메인 PC에서 고를 직원에게 주세요.", dev: devRows([["메인 PC", "Windows 11", ["지금 쓰는 기기", "g"], "12. 18. 16:20"]], { sel: -1 }), devTitle: "기기 1 / 3대", shared: "on", ...o });
const pMpc = (o = {}) => accPanel({ name: "정다솜", sub: "메인 PC 전용 직원 · 만든 때 2026. 12. 1. · 박지원", role: "담당자", pin: tag("임시 PIN", "y"), pinHint: "아직 처음 들어오지 않았어요. 처음 들어올 때 자기 PIN으로 바꿔요.", dev: `<div class="mnone">${i("info", 20)}<span>Tailscale 계정이 없는 직원이라 등록된 기기가 없어요. <br>메인 PC에서 이름을 고르고 PIN을 넣어 들어와요.</span></div>`, devTitle: "기기", ...o });
const pLock = (o = {}) => accPanel({ name: "최도윤", sub: '<span translate="no">choi.doyun@example.com</span> · 처음 접속 2026. 9. 20.', role: "담당자", pin: tag("잠김", "r"), pinAct: `<span class="rw c" style="gap:8px">${btn("임시 PIN 주기", "s", { sm: 1 })}${btn("잠금 풀기", "p", { sm: 1 })}</span>`, pinHint: "12. 18. 14:02 메인 PC에서 5번 틀려 잠겼어요. <br>본인이 맞으면 잠금을 풀고, 다른 사람이 알게 됐을 수 있으면 임시 PIN을 주세요.", dev: devRows([["최도윤-노트북", "Windows 11", ["등록됨", ""], "12. 18. 11:02"], ["최도윤-휴대폰", "Android 15", ["등록됨", ""], "12. 15. 19:10"]], { sel: -1 }), devTitle: "기기 2 / 3대", shared: "can", ...o });
const pPend = (o = {}) => accPanel({ name: "윤서진", sub: '<span translate="no">yoon.seojin@example.com</span> · 처음 접속 12. 18. 09:40', role: "담당자", st: "승인 대기", stAct: "", pre: `<div class="mrb p">${tag("승인 대기", "y")}<span>처음 접속해 승인을 기다려요. 역할을 고르고 승인하면 바로 쓸 수 있어요.</span></div>`, pin: '<span class="muted">없음</span>', pinAct: "", pinHint: "승인한 뒤에 임시 PIN을 줄 수 있어요.", dev: devRows([["윤서진-노트북", "Windows 11", ["등록 대기", "y"], "12. 18. 09:40"]], { sel: -1 }), devTitle: "기기 0 / 3대", foot: `<div class="pft">${btn("닫기", "s", { kb: ["Esc"] })}${btn("담당자로 승인", "p", { kb: ["Ctrl", "Enter"], fo: 1 })}</div>`, ...o });
const pMe = (o = {}) => accPanel({ name: "박지원", sub: '<span translate="no">park.jiwon@example.com</span> · 나', role: "책임자", pin: "있음", dev: devRows([["사무실-노트북", "Windows 11", ["지금 쓰는 기기", "g"], "지금"], ["박지원-휴대폰", "Android 15", ["등록됨", ""], "12. 17. 18:20"]], { sel: -1 }), devTitle: "기기 2 / 3대", shared: "책임자 계정은 공용 계정이 될 수 없어요. 먼저 담당자로 바꾸세요.", ...o });
const accSplit = (sel, panel, o = {}) => accPage(split(left(narrowAcc(sel, o.rows)), panel), o);

SCR["AD-07"] = {
  name: "사용자 관리", path: "/admin/users", who: "책임자", enter: "관리의 ‘사용자 관리’ 탭. 알림 탭의 ‘사용자 관리로’",
  html: () => accPage(`<div class="tfw" style="position:relative">${at(5)}${accTable(ACC, { sel: 2 })}</div>`, { mkC: 1, tool: { mkQ: 2, mkF: 3, mkAdd: 4 }, mkTab: 6 }),
  extra: () => alt("승인 대기 계정에 올렸을 때: 줄 끝 ‘승인’", accPage(`<div class="tfw">${accTable(ACC, { sel: 6 })}</div>`))
    + alt("여러 명 고름: 역할 적용 · 사용 재개 · 사용 중지", accPage(`${accPick(2, {})}<div class="tfw">${accTable(ACC, { sel: 3, on: [0, 0, 1, 1], count: "8명 · 2명 고름" })}</div>`))
    + alt("찾은 사람이 없을 때", accPage(stateCard(empty("조건에 맞는 계정이 없어요", "찾는 말을 줄이거나 역할 · 상태를 ‘모든’으로 바꿔 보세요.", btn("필터 해제", "s", { fo: 1 }))), { tool: { q: "한결" } }))
    + alt("불러오지 못했을 때", accPage(stateCard(errBox("계정 목록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 }))))),
  items: [
    ["변동 숫자", "오늘 · 최근 7일 각각 계정 승인 · 역할 변경 · 사용 중지 · 기기 해제 건수. 감사 기록에서 세요."],
    ["찾기", "이름이나 로그인으로 찾기. ‘/’로 바로 커서."],
    ["역할 · 상태", "모든 역할 / 담당자 / 책임자, 모든 상태 / 승인 대기 / 사용 중 / 사용 중지."],
    ["메인 PC 전용 직원 추가", "Tailscale 계정이 없는 직원을 이름 · 역할 · 임시 PIN으로 만들어요(AD-10)."],
    ["계정 표", "고르기 · 이름(나, 공용 계정 노랑, 메인 PC 전용) · 로그인 · 역할 · 상태(승인 대기 노랑, 사용 중지 빨강 · 줄 흐리게) · 기기 수 · PIN(잠김 빨강, 임시 PIN 노랑, 있음, 없음, 공용 계정은 -) · 마지막 접속. 고른 줄 끝에만 그 계정에 맞는 단추(승인 / 임시 PIN · 사용 중지 / 잠금 풀기 / 사용 재개). Enter로 오른쪽 판(AD-08)."],
    ["탭", "사용자 관리 숫자는 승인 대기 계정 수."],
  ],
  states: [
    "역할 이름은 담당자(승인 요청을 보냄) · 책임자(승인함). 예전 이름 사무직 · 관리직에서 바꿨고, DB 값은 그대로 두고 보이는 말만 바꿔요(#43).",
    "승인 대기 줄의 ‘승인’은 오른쪽 판을 열어 역할을 고르게 해요(AD-08 다른 모습).",
    "여러 명 고름: 표 위 연초록 띠 ‘{N}명 고름’, 역할 고르기 + ‘역할 적용’ · ‘사용 재개’ · ‘사용 중지’ · ‘고르기 풀기’. 하나씩 처리하다 실패하면 멈춰요(‘{N}명 처리한 뒤 멈췄어요. {이름}: {까닭} 다시 누르면 남은 것부터 이어 해요.’).",
    "알림: ‘{이름}을/를 담당자로 승인했어요.’ ‘{이름}의 역할을 책임자로 바꿨어요.’ ‘{N}명을 사용 재개했어요.’ ‘{이름}의 PIN 잠금을 풀었어요.’ ‘고른 계정은 모두 이미 사용 중지 상태예요.’ ‘공용 계정 {N}개는 담당자로만 둘 수 있어 뺐어요.’ 조사(을/를 등)는 이름의 받침에 맞게 하나로 써요(#46).",
    "없음: ‘아직 계정이 없어요.’ / ‘조건에 맞는 계정이 없어요.’ 불러오지 못함: 아래.",
  ],
  why: "역할 고르기 · 저장 · 기기 · PIN 단추가 줄마다 다 있으면 표가 단추 밭이 되고 잘못 누르기 쉬웠어요. 표는 읽기만 하고, 바꾸는 일은 고른 줄 끝과 오른쪽 판에 모았어요. 감사 기록은 따로 탭으로 빼서 이 화면이 한 번에 보이게 했어요.",
  flow: "예전 앱: 사용자 관리 탭(오늘 · 7일 변동 카드, 검색 · 역할 · 로그인 수단 · 정렬, 선택 줄 역할 일괄 변경 · 비활성 · 활성 · PW초기화 · 강제로그아웃, 표에 역할 드롭다운 · 상태 ‘확인’ 배지, 감사 로그). 지금 앱: 비밀번호 · 로그인 수단이 없어져 PW초기화 · 강제로그아웃 대신 기기 · PIN, 변동 카드(계정 승인 · 역할 변경 · 사용 중지 · 기기 해제), 찾기 · 역할 · 상태, 메인 PC 전용 직원 추가, 계정 표, 고른 띠, 기기 창 · 임시 PIN 창. 기능은 그대로, 기기 창 · PIN을 오른쪽 판 하나로 모았어요.",
};
SCR["AD-08"] = {
  name: "계정 자세히 보기", path: "/admin/users/:id", who: "책임자", enter: "AD-07에서 줄을 고르고 Enter, 또는 줄을 누를 때",
  html: () => accSplit(2, pSua({ mkPan: 1, mkR: 2, mkP: 3, mkD: 4, mkS: 5 })),
  extra: () => alt("승인 대기 계정: 역할을 고르고 승인", accSplit(6, pPend()))
    + alt("PIN이 잠긴 직원", accSplit(3, pLock()))
    + alt("공용 계정(메인 PC의 사무실 계정)", accSplit(5, pShared()))
    + alt("메인 PC 전용 직원: 기기 없음, 아직 임시 PIN", accSplit(4, pMpc()))
    + alt("내 계정에서 역할을 담당자로 고쳤을 때: ‘역할 저장’이 나타나요", accSplit(0, pMe({ roleO: { save: 1 } }).replace(seg(["담당자", "책임자"], 1), seg(["담당자", "책임자"], 0)))),
  items: [
    ["판 머리", "이름, 로그인(메인 PC 전용 직원은 ‘메인 PC 전용 직원 · 만든 때’), 처음 접속."],
    ["역할 · 상태", "역할은 담당자 · 책임자 고르기. 바꾸면 ‘역할 저장’이 나타나요. 공용 계정은 ‘담당자로만 둬요’ 고정. 상태 옆 ‘사용 중지’ / ‘사용 재개’(AD-11)."],
    ["PIN", "있음 · 없음 · 임시 PIN · 잠김과 ‘임시 PIN 주기’(AD-09), 잠겼으면 ‘잠금 풀기’. 공용 계정은 PIN이 없어요."],
    ["기기", "등록 수 / 3대, 기기마다 이름 · 운영체제 · 상태(지금 쓰는 기기 · 등록됨 · 등록 대기 · 막아 둠 · 해제됨) · 마지막 접속. 고른 줄 끝 ‘해제’(Delete) 또는 ‘다시 허용’(AD-12)."],
    ["공용 계정", "담당자 계정만: ‘공용 계정으로 정하기’ / ‘공용 계정 해제’(AD-12). 책임자 계정은 안내만."],
  ],
  states: [
    "승인 대기: 판 위쪽 노란 띠, 역할을 고르면 아래 단추가 ‘{역할}로 승인’. PIN · 공용 계정은 승인 뒤에.",
    "잠김: 언제 어디서 몇 번 틀렸는지 한 줄과 ‘잠금 풀기’(주) · ‘임시 PIN 주기’.",
    "메인 PC 전용 직원: 기기 대신 안내. 공용 계정 상자는 없어요.",
    "서버가 막는 것(위 빨간 알림): ‘책임자가 최소 한 명은 있어야 해요.’ ‘승인 대기 계정은 먼저 승인하세요.’ ‘공용 계정은 담당자여야 해요. 관리 기능은 메인 PC에서 고른 책임자에게 열려요.’ ‘내 계정은 공용 계정으로 정할 수 없어요.’ ‘사용 중인 계정만 공용 계정으로 정할 수 있어요.’",
    "기기 없음: ‘아직 접속한 기기가 없어요.’",
  ],
  why: "지금 앱은 기기는 창, PIN은 또 다른 창, 역할은 표 안 고르기로 흩어져 있었어요. 한 사람에 대한 일을 오른쪽 판 하나에 모아, 메인 PC 설정(공용 계정 → 직원마다 임시 PIN)을 판 두 개만 오가며 끝내게 했어요.",
  flow: "예전 앱: 역할 드롭다운 + 저장 아이콘, 삭제 아이콘(꺼져 있음). 지금 앱: 표 안 역할 고르기 · 승인 · 저장, 기기 창(공용 계정 상자, 기기 목록 · 해제 · 다시 허용), 임시 PIN 창, 잠금 풀기, 서버 규칙 문구. 모두 판으로 옮겼고 빠진 것은 없어요.",
};
SCR["AD-09"] = {
  name: "임시 PIN 주기", path: "/admin/users/:id", who: "책임자", enter: "AD-07 줄 끝이나 AD-08의 ‘임시 PIN 주기’",
  html: () => accSplit(3, pLock(), { overlay: dlgWrap(1, dialog("최도윤에게 임시 PIN 주기", `<p>지금 PIN은 더 쓸 수 없게 되고, 메인 PC에 열어 둔 화면도 잠겨요. <br>잠긴 PIN도 이걸로 풀려요.</p>${pinField("730481", { fo: 1 })}`, btn("취소", "s", { kb: ["Esc"] }) + btn("임시 PIN 주기", "p", { kb: ["Enter"] }), { w: 520 })) }),
  extra: () => alt("숫자가 6자리가 아닐 때", accSplit(3, pLock(), { overlay: dialog("최도윤에게 임시 PIN 주기", `<p>지금 PIN은 더 쓸 수 없게 되고, 메인 PC에 열어 둔 화면도 잠겨요. <br>잠긴 PIN도 이걸로 풀려요.</p>${pinField("7304", { fo: 1, err: "숫자 6자리를 넣거나 ‘무작위로’를 누르세요." })}`, btn("취소", "s", { kb: ["Esc"] }) + btn("임시 PIN 주기", "p", { kb: ["Enter"] }), { w: 520 }) }))
    + alt("준 뒤: PIN이 ‘임시 PIN’으로", accSplit(3, pLock({ pin: tag("임시 PIN", "y"), pinAct: btn("임시 PIN 주기", "s", { sm: 1 }), pinHint: "직원이 메인 PC에서 처음 들어올 때 자기 PIN으로 바꿔요." }), { rows: ACC.map((a, n) => (n === 3 ? [...a.slice(0, 5), "임시 PIN", ...a.slice(6)] : a)), toast: toast("최도윤에게 임시 PIN을 줬어요. 직원에게 알려 주세요.") })),
  items: [
    ["임시 PIN 창", "제목에 이름. PIN이 이미 있으면 ‘지금 PIN은 더 쓸 수 없게 되고 … 잠긴 PIN도 이걸로 풀려요.’, 없으면 ‘메인 PC에서 이 직원을 고를 수 있게 돼요.’ 숫자는 가리지 않고 보여요(직원에게 불러 줘야 해서). ‘무작위로’, 처음 커서는 숫자 칸."],
  ],
  states: [
    "6자리 아님: ‘숫자 6자리를 넣거나 ‘무작위로’를 누르세요.’",
    "줌: 위 알림 ‘{이름}에게 임시 PIN을 줬어요. 직원에게 알려 주세요.’ 표 · 판의 PIN이 ‘임시 PIN’.",
    "공용 계정: 단추가 없고, 서버도 ‘공용 계정에는 PIN을 주지 않아요. 메인 PC에서 고를 직원에게 주세요.’",
    "사용 중인 계정만 받을 수 있어요(승인 대기 · 사용 중지는 단추 없음).",
  ],
  why: "지금 앱과 같은 창이에요. 직원이 임시 PIN으로 처음 들어오면 문 앞 화면에서 자기 PIN으로 바꾸므로, 책임자는 숫자만 불러 주면 돼요.",
  flow: "예전 앱: 없음(비밀번호 초기화 링크). 지금 앱: ‘{이름}에게 임시 PIN 주기’, 두 가지 설명, 임시 PIN 칸 + 무작위로, 오류 · 결과 문구, 공용 계정 막힘. 그대로 따랐어요.",
};
SCR["AD-10"] = {
  name: "메인 PC 전용 직원 추가", path: "/admin/users/new", who: "책임자", enter: "AD-07 찾기 줄 오른쪽 ‘메인 PC 전용 직원 추가’",
  html: () => accPage(split(left(narrowAcc(-1)), `<aside class="cpan">${at(1)}<div class="cph"><div><h3>메인 PC 전용 직원 추가</h3><p>Tailscale 계정이 없는 직원도 메인 PC에서 이름을 고르고 PIN을 넣어 일할 수 있어요. <br>기록에는 이 이름이 남아요.</p></div>${ib("x", "닫기")}</div><div class="cpb">${wrap(2, fld("이름", "한결", { fo: 1, hint: "40자까지. 같은 이름이 있으면 구별되게 적어 주세요." }), "left:-24px;top:20px")}${wrap(3, `<div class="f"><label>역할</label>${seg(["담당자", "책임자"], 0)}</div>`, "left:-24px;top:20px")}${wrap(4, `${pinField("")}`, "left:-24px;top:20px")}</div><div class="pft">${btn("취소", "s", { kb: ["Esc"] })}${btn("추가", "p", { kb: ["Ctrl", "Enter"] })}</div></aside>`)),
  extra: () => alt("같은 이름이 이미 있을 때", accPage(split(left(narrowAcc(-1)), `<aside class="cpan"><div class="cph"><div><h3>메인 PC 전용 직원 추가</h3><p>Tailscale 계정이 없는 직원도 메인 PC에서 이름을 고르고 PIN을 넣어 일할 수 있어요. <br>기록에는 이 이름이 남아요.</p></div>${ib("x", "닫기")}</div><div class="cpb">${fld("이름", "이수아", { fo: 1, err: "같은 이름의 계정이 이미 있어요. 구별되게 적어 주세요." })}<div class="f"><label>역할</label>${seg(["담당자", "책임자"], 0)}</div>${pinField("215960")}</div><div class="pft">${btn("취소", "s", { kb: ["Esc"] })}${btn("추가", "p", { kb: ["Ctrl", "Enter"] })}</div></aside>`)))
    + alt("추가한 뒤: 판이 그 직원으로", accSplit(8, pMpc({ name: "한결", sub: "메인 PC 전용 직원 · 만든 때 2026. 12. 18. · 박지원" }), { rows: [...ACC, ["한결", "", "담당자", "사용 중", "", "임시 PIN", "-", "mpc"]], toast: toast("한결을 담당자로 추가했어요. 임시 PIN을 직원에게 알려 주세요.") })),
  items: [
    ["설명", "누구를 위한 계정인지, 기록에 이 이름이 남는다는 것."],
    ["이름", "40자까지. 처음 커서."],
    ["역할", "담당자 · 책임자. 처음은 담당자."],
    ["임시 PIN", "숫자 6자리 + ‘무작위로’. 직원이 처음 들어올 때 자기 PIN으로 바꿔요. 판 아래 ‘추가’(Ctrl+Enter) · ‘취소’(Esc)."],
  ],
  states: [
    "오류(칸 아래 빨간 글): ‘이름을 적으세요.’ ‘이름은 40자까지예요.’ ‘같은 이름의 계정이 이미 있어요. 구별되게 적어 주세요.’ ‘숫자 6자리를 넣거나 ‘무작위로’를 누르세요.’",
    "추가함: 위 알림 ‘{이름}을/를 {역할}로 추가했어요. 임시 PIN을 직원에게 알려 주세요.’ 판이 새 직원으로 바뀌어요. 조사는 이름의 받침에 맞게 하나로 써요(#46).",
    "적다가 닫으면 ‘적은 내용을 버릴까요?’ 띠(다른 탭의 판과 같음).",
  ],
  why: "고객 · 상품 추가처럼 오른쪽 판에서 적어요. 칸이 셋뿐이라 창도 되지만, 추가한 뒤 바로 그 직원의 판으로 이어져 PIN · 역할을 확인하기 좋아요.",
  flow: "예전 앱: 없음. 지금 앱: 메인 PC 전용 직원 추가 창(설명, 이름 40자, 역할, 임시 PIN + 무작위로, 오류 · 결과 문구). 그대로 따르고 판으로 옮겼어요.",
};
SCR["AD-11"] = {
  name: "사용 중지 · 재개", path: "/admin/users", who: "책임자", enter: "줄 끝 · 판 · 고른 띠의 ‘사용 중지’ / ‘사용 재개’, 판의 ‘역할 저장’",
  html: () => accSplit(3, pLock(), { overlay: dlgWrap(1, dialog("최도윤 사용 중지", "<p>사용을 멈춘 계정은 기기가 등록돼 있어도 들어오지 못해요. <br>기록은 지우지 않고, 언제든 다시 재개할 수 있어요.</p>", btn("취소", "s", { kb: ["Esc"], fo: 1 }) + btn("사용 중지", "dd", { kb: ["Enter"] }), { d: 1, w: 480 })) }),
  extra: () => alt("고른 사람에 내 계정이 들어 있을 때", accPage(`${accPick(2)}<div class="tfw">${accTable(ACC, { sel: 1, on: [1, 1], count: "8명 · 2명 고름" })}</div>`, { overlay: dialog("내 계정이 들어 있어요", "<p>지금 쓰는 본인 계정이 들어 있어요. <br>본인의 관리 권한이 사라지면 이 화면을 더 쓸 수 없어요.</p>", btn("취소", "s", { kb: ["Esc"], fo: 1 }) + btn("본인 빼고 하기", "s") + btn("그래도 사용 중지", "dd"), { d: 1, w: 560 }) }))
    + alt("다시 재개할 때", accSplit(7, accPanel({ name: "강민재", sub: '<span translate="no">kang.minjae@example.com</span> · 처음 접속 2026. 4. 2.', role: "담당자", st: "사용 중지", stAct: btn("사용 재개", "s", { sm: 1 }), pin: "있음", pinAct: "", dev: devRows([["강민재-노트북", "Windows 10", ["등록됨", ""], "10. 30. 17:45"]], { sel: -1 }), devTitle: "기기 1 / 3대", shared: "can" }), { overlay: dialog("강민재 사용 재개", "<p>다시 들어올 수 있게 해요. <br>등록된 기기와 PIN은 그대로 써요.</p>", btn("취소", "s", { kb: ["Esc"] }) + btn("사용 재개", "p", { kb: ["Enter"], fo: 1 }), { w: 480 }) }))
    + alt("마지막 책임자를 담당자로 바꾸려 할 때", accSplit(1, accPanel({ name: "김하준", sub: '<span translate="no">kim.hajun@example.com</span> · 처음 접속 2026. 9. 3.', role: "담당자", roleO: { save: 1 }, pin: "있음", dev: devRows([["김하준-데스크톱", "Windows 11", ["등록됨", ""], "12. 18. 15:30"]], { sel: -1 }), devTitle: "기기 1 / 3대", shared: "책임자 계정은 공용 계정이 될 수 없어요. 먼저 담당자로 바꾸세요." }), { rows: ACC.map((a, n) => (n === 0 ? [...a.slice(0, 2), "담당자", ...a.slice(3)] : a)), toast: toast("책임자가 최소 한 명은 있어야 해요.", "r", { close: 1 }) })),
  items: [
    ["사용 중지 창", "제목 ‘{이름} 사용 중지’. ‘사용을 멈춘 계정은 기기가 등록돼 있어도 들어오지 못해요. 기록은 지우지 않고, 언제든 다시 재개할 수 있어요.’ 처음 커서는 ‘취소’. 여러 명이면 제목 ‘{N}명 사용 중지’."],
    ["재개 창", "‘다시 들어올 수 있게 해요.’ 처음 커서는 ‘사용 재개’."],
    ["내 계정 확인", "고른 사람(또는 역할을 바꾸는 사람)에 내 계정이 있으면 한 번 더: ‘본인 빼고 하기’ · ‘그래도 사용 중지’ / ‘본인 역할 바꾸기’."],
  ],
  states: [
    "사용 중지함: 위 알림 ‘{이름}을/를 사용 중지했어요.’ 줄이 흐려지고 그 사람의 메인 PC 화면도 잠겨요.",
    "재개함: ‘{이름}을/를 사용 재개했어요.’ / ‘{N}명을 사용 재개했어요.’",
    "이미 그 상태: ‘고른 계정은 모두 이미 사용 중지 상태예요.’",
    "막힘(위 빨간 알림): ‘책임자가 최소 한 명은 있어야 해요.’ ‘승인 대기 계정은 먼저 승인하세요.’ ‘공용 계정 {N}개는 담당자로만 둘 수 있어 뺐어요.’",
  ],
  why: "지금 앱 문구 그대로예요. 내 계정이 섞였을 때 ‘본인 빼고 하기’를 더해, 취소하고 다시 고르지 않아도 되게 했어요.",
  flow: "예전 앱: ‘계정 비활성화 — 선택한 N명 … 로그인이 차단됩니다.’, ‘본인 계정 포함됨 — 위험 감수하고 진행’, ‘계정 활성화’. 지금 앱: ‘{이름} 사용 중지’ 문구, 재개 문구, 본인 계정 확인(‘본인 역할 바꾸기’ / ‘그래도 사용 중지’), 서버 규칙 세 가지. 그대로 따르고 ‘본인 빼고 하기’를 보탰어요.",
};
SCR["AD-12"] = {
  name: "기기 해제 · 공용 계정", path: "/admin/users/:id", who: "책임자", enter: "AD-08 기기 줄의 ‘해제’ · ‘다시 허용’, 공용 계정 상자의 단추",
  html: () => accSplit(2, pSua(), { overlay: dlgWrap(1, dialog("이수아-노트북 해제", "<p>이 기기로는 더 들어오지 못해요. <br>다시 쓰게 하려면 여기서 ‘다시 허용’을 누르세요.</p>", btn("취소", "s", { kb: ["Esc"], fo: 1 }) + btn("기기 해제", "dd", { kb: ["Enter"] }), { d: 1, w: 480 })) }),
  extra: () => alt("막아 둔 기기를 다시 허용한 뒤", accSplit(2, pSua({ devSel: 1, dev: `${devRows([DEV_SUA[0], ["예전-태블릿", "Android 13", ["해제됨", ""], "11. 2. 14:40"]], { sel: -1 })}<small class="rhint">기기는 3대까지 등록돼요. 지금 1대가 등록돼 있어요.</small>` }), { toast: toast("예전-태블릿을 다시 허용했어요. 다음에 접속할 때 자리가 있으면 등록돼요.") }))
    + alt("공용 계정으로 정할 때", accSplit(5, pShared({ name: "사무실 메인 PC", shared: "can", roleO: {}, sub: '<span translate="no">office-main@example.com</span> · 처음 접속 2026. 12. 1.', pin: '<span class="muted">없음</span>', pinHint: "" }), { overlay: dialog("사무실 메인 PC를 공용 계정으로 정할까요?", "<p>여러 직원이 함께 쓰는 메인 PC의 계정에 써요. <br>이 계정으로 들어온 기기는 모두 사무실 메인 PC로 쓰이지 않고, 직원을 고르고 PIN을 넣어야 해요. 기록은 고른 직원으로 남아요.</p>", btn("취소", "s", { kb: ["Esc"] }) + btn("공용 계정으로 정하기", "p", { kb: ["Enter"], fo: 1 }), { w: 520 }) }))
    + alt("공용 계정을 해제할 때", accSplit(5, pShared(), { overlay: dialog("사무실 메인 PC의 공용 계정을 해제할까요?", "<p>이 계정의 기기에서 직원이 고른 화면은 모두 잠기고, <br>다시 사무실 메인 PC로 들어가요.</p>", btn("취소", "s", { kb: ["Esc"], fo: 1 }) + btn("공용 계정 해제", "dd", { kb: ["Enter"] }), { d: 1, w: 520 }) })),
  items: [
    ["기기 해제 창", "‘{기기} 해제’, ‘이 기기로는 더 들어오지 못해요. 다시 쓰게 하려면 여기서 ‘다시 허용’을 누르세요.’ 잃어버린 기기는 ‘막아 둠’으로 남아요."],
    ["공용 계정 창", "정하기: 무엇이 바뀌는지와 기록이 고른 직원으로 남는다는 것. 해제: 직원 화면이 모두 잠긴다는 것."],
  ],
  states: [
    "해제함: 위 알림 ‘{기기}을/를 해제했어요.’ 다시 허용: ‘{기기}을/를 다시 허용했어요. 다음에 접속할 때 자리가 있으면 등록돼요.’",
    "공용 계정 정함 · 해제: 위 알림 ‘{이름}을/를 공용 계정으로 정했어요.’ / ‘{이름}의 공용 계정을 해제했어요.’ 표 이름 옆 꼬리표가 생기거나 사라져요.",
    "막힘: ‘내 계정은 공용 계정으로 정할 수 없어요.’ ‘메인 PC 전용 직원은 공용 계정이 될 수 없어요.’ ‘사용 중인 계정만 공용 계정으로 정할 수 있어요.’",
  ],
  why: "메인 PC를 처음 설정할 때(공용 계정 → 직원마다 임시 PIN) 쓰는 창들이에요. 지금 앱 문구를 그대로 두었어요.",
  flow: "예전 앱: 없음. 지금 앱: 기기 창의 해제 · 다시 허용 문구, 공용 계정 정하기 · 해제 확인 문구, 막힘 문구. 그대로 따랐어요.",
};

/* ---------- 알림 ---------- */
const NOTI = [
  ["승인 요청", "12. 18. 16:05", "고객 수정 승인 요청이 왔어요. 이수아 · 한여름", "승인 요청으로"],
  ["승인 요청", "12. 18. 15:58", "제공 내역 수정 승인 요청이 왔어요. 이수아 · 박구름", "승인 요청으로"],
  ["승인 요청", "12. 18. 14:20", "고객 등록 승인 요청이 왔어요. 이수아 · 문가을", "승인 요청으로"],
  ["승인 요청", "12. 18. 14:20", "고객 등록 승인 요청이 왔어요. 이수아 · 정하린", "승인 요청으로"],
  ["승인 요청", "12. 18. 14:20", "고객 등록 승인 요청이 왔어요. 이수아 · 백시온", "승인 요청으로"],
  ["PIN 잠김", "12. 18. 14:02", "최도윤의 PIN이 5번 틀려 잠겼어요. 본인이 맞으면 잠금을 풀거나 임시 PIN을 주세요.", "사용자 관리로"],
  ["승인 요청", "12. 18. 11:02", "고객 수정 승인 요청이 왔어요. 최도윤 · 서다온", "승인 요청으로"],
  ["승인 요청", "12. 18. 10:40", "고객 엑셀 올리기 승인 요청이 왔어요. 최도윤 · 48명", "승인 요청으로"],
  ["승인 대기 계정", "12. 18. 09:40", "윤서진이 처음 접속해 승인을 기다려요.", "사용자 관리로"],
  ["새 버전", "12. 18. 03:10", "새 버전 1.4.0이 나왔어요. 왼쪽 ‘프로그램 버전’에서 업데이트할 수 있어요.", ""],
  ["3년 지난 기록", "12. 18. 03:00", "2023. 12. 18. 이전 기록 1,284건을 정리할 수 있어요.", "데이터 관리로"],
];
const NOTI_OLD = [
  ["기기 해제", "12. 17. 18:40", "이수아가 자기 기기 예전-태블릿을 해제했어요.", "사용자 관리로", 1],
  ["백업 파일", "12. 15. 17:20", "김하준이 전체 백업 파일(48 MB)을 내려받았어요.", "", 1],
  ["오래 안 쓴 기기", "12. 14. 03:00", "강민재의 기기 강민재-노트북을 90일 넘게 쓰지 않았어요. 필요 없으면 해제하세요.", "사용자 관리로", 1],
];
const notiRow = (n, k, o = {}) => `<div class="anr${n[4] ? " done" : ""}${k === o.sel ? " hov" : ""}"><div class="anm"><b>${n[0]}</b><span class="muted nw">${n[1]}${n[4] ? " · 확인함" : ""}</span></div><p>${n[2]}</p><span class="ana">${n[3] ? btn(n[3], "s", { sm: 1 }) : ""}${n[4] ? "" : btn("확인", "s", { sm: 1, icon: "check" })}</span></div>`;
const notiCard = (rows, o = {}) => `<section class="mcard aln" style="position:relative">${at(o.mk)}<div class="mch"><h3>알림</h3>${sp(o.mkV, seg([`확인 안 한 알림${o.all ? "" : " 15"}`, "모든 알림(최근 30일)"], o.all ? 1 : 0))}</div><p class="mcd">계정 승인 · 요청 처리처럼 일을 마치면 그 알림은 저절로 확인돼요.</p>${o.inner || `<div class="anl">${rows.map((n, k) => notiRow(n, k, o)).join("")}</div>`}<div class="tf"><span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("Enter")} 그 탭으로 · ${kb("Space")} 확인</span><span class="muted">${o.count || "확인 안 한 알림 15건 · 아래로 4건 더"}</span></div></section>`;
const verCard = (o = {}) => `<section class="mcard" style="position:relative">${at(o.mk)}<div class="mch"><h3>프로그램 버전</h3>${btn("지금 확인", "s", { sm: 1, icon: "refresh", busy: o.checking })}</div><p class="mcd">새 버전은 메인 PC가 하루 한 번 확인해 알려 줘요. 저절로 바꾸지는 않아요.</p><dl class="mdl"><dt>지금 버전</dt><dd><b>1.3.2</b></dd><dt>최신 버전</dt><dd><b>${o.latest || "1.4.0"}</b>${o.latest === "1.3.2" ? tag("최신이에요", "g") : tag("새 버전 있음", "y")}<span class="muted">(12. 18. 03:10 확인)</span></dd><dt>지난 업데이트</dt><dd>1.3.1 → 1.3.2 마침 <span class="muted">· 12. 2. 19:40</span></dd></dl>${o.body ?? `<div class="aupd">${btn("1.4.0으로 업데이트", "p", { icon: "dl" })}<small class="rhint">업데이트하는 동안(보통 몇 분) 모든 PC에서 앱을 쓸 수 없어요. 손님 응대가 없을 때 하세요.</small></div>`}</section>`;
const notiPage = (lft, rgt, o = {}) => shell(`<div class="megrid"><div class="mcol">${lft}</div>${rgt}</div>`, { tab: 2, ...o });
SCR["AD-13"] = {
  name: "알림", path: "/admin/alerts", who: "책임자", enter: "관리의 ‘알림’ 탭",
  html: () => notiPage(verCard({ mk: 1 }), notiCard(NOTI, { mk: 2, mkV: 3, sel: 0 })),
  extra: () => alt("업데이트 확인 창", notiPage(verCard(), notiCard(NOTI, {}), { overlay: dialog("1.4.0으로 업데이트할까요?", "<p>업데이트하는 동안(보통 몇 분) 모든 PC에서 앱을 쓸 수 없어요. <br>손님 응대가 없을 때 하세요.</p><p>먼저 백업을 하고, 새 버전이 제대로 켜지지 않으면 지금 버전으로 되돌려요.</p>", btn("취소", "s", { kb: ["Esc"], fo: 1 }) + btn("업데이트 시작", "p", { kb: ["Enter"] }), { w: 520 }) }))
    + alt("업데이트하는 중", notiPage(verCard({ body: `<div class="mrb p"><span class="spin"></span><span>1.4.0으로 업데이트하는 중이에요. <br>앱이 잠깐 멈췄다가 다시 켜지면 결과가 여기 보여요.</span></div>` }), notiCard(NOTI, {}), { toast: toast("업데이트를 시작했어요. 몇 분 동안 앱이 멈췄다가 다시 켜져요.") }))
    + alt("Scoop으로 설치한 메인 PC: 화면에서 업데이트하지 않아요", notiPage(verCard({ body: `<div class="mnone">${i("info", 20)}<span>이 메인 PC는 Scoop으로 설치해서, <br>메인 PC의 관리자 권한 PowerShell에서 <code>pos update</code>로 업데이트해요.</span></div>` }), notiCard(NOTI, {})))
    + alt("모든 알림 보기(최근 30일): 확인한 알림은 흐리게", notiPage(verCard({ latest: "1.3.2", body: "" }), notiCard([...NOTI.slice(0, 6), ...NOTI_OLD], { all: 1, count: "최근 30일 · 9건" })))
    + alt("확인할 알림이 없을 때", notiPage(verCard({ latest: "1.3.2", body: "" }), notiCard([], { count: "확인 안 한 알림 없음", inner: `<div class="anl anle">${empty("확인할 알림이 없어요", "새 계정 · 승인 요청 · 잠긴 PIN · 정리할 기록 같은 일이 생기면 여기에 쌓이고, 탭에 숫자가 붙어요.")}</div>` }), { badges: [0, 0, 0, 0, 0], badge: 0 })),
  items: [
    ["프로그램 버전", "지금 버전 · 최신 버전(새 버전 있음 노랑 / 최신이에요 초록, 확인한 때) · 지난 업데이트 결과. ‘지금 확인’. .exe로 설치한 메인 PC는 ‘{버전}으로 업데이트’, Scoop으로 설치했으면 안내만."],
    ["알림 목록", "줄마다 종류(굵게) · 시각, 내용, 오른쪽 ‘…로’(그 탭으로) · ‘확인’. ↑↓ 옮기기, Enter 그 탭으로, Space 확인."],
    ["보기", "확인 안 한 알림(숫자) / 모든 알림(최근 30일). 확인 안 한 알림은 기간과 상관없이 확인할 때까지 남아요. 모든 알림은 30일이 지난 것부터 목록에서 빠지고, 확인한 알림은 흐리게 ‘확인함’."],
  ],
  states: [
    "알림 종류: 승인 대기 계정 · 승인 요청 · 3년 지난 기록 · 오래된 비활성 고객 · PIN 잠김 · 오래 안 쓴 기기(90일) · 직원이 해제한 기기 · 백업 파일 내려받음 · 자동 백업 실패 · 오래된 백업 · 새 버전 · 업데이트 실패.",
    "승인 요청은 지금 앱처럼 한 건마다 한 줄(‘{유형} 승인 요청이 왔어요.’ + 요청자 · 대상). 그 요청을 승인하거나 거부하면 그 줄이 저절로 확인돼요.",
    "지금 확인: ‘최신 버전이에요.’ / ‘새 버전 {v}이 있어요.’ / 빨간 알림 ‘새 버전을 확인하지 못했어요. 메인 PC의 인터넷 연결을 확인하세요.’",
    "업데이트: 확인 창 → ‘업데이트를 시작했어요. 몇 분 동안 앱이 멈췄다가 다시 켜져요.’ → 하는 중 노란 띠 → 마친 뒤 ‘지난 업데이트’ 줄이 바뀌어요. 실패하면 알림 ‘업데이트 실패’와 되돌린 버전.",
    "없음: ‘확인할 알림이 없어요.’ / ‘최근 30일 동안 알림이 없어요.’",
  ],
  why: "버전은 가끔 보는 것이라 왼쪽에 작게, 날마다 보는 알림은 오른쪽에 넓게 두었어요. 알림 줄의 ‘…로’ 단추로 처리할 탭에 바로 가요.",
  flow: "예전 앱: 페이지를 열 때마다 ‘관리자 확인 필요’ 창(사용자 권한 부여 대기 · 물품 승인 대기 · 변경 승인 대기 N건). 지금 앱: 알림 탭(프로그램 버전 판, 지금 확인 · 업데이트 · Scoop 안내, 확인 안 한 알림 / 모든 알림(최근 200건), 알림 열두 종류, ‘…로’ · ‘확인’, 저절로 확인). 그대로 따랐어요. 승인 요청 알림도 지금 앱처럼 한 건마다 한 줄이에요. 모든 알림은 개수(200건) 대신 최근 30일로 바꿨어요(12. 20. 정함, #44).",
};

/* ---------- 데이터 관리 ---------- */
/* 3년 지난 기록 정리: 기록과 함께 오래된 비활성 고객도 지워요(중단 · 제외 · 사망이면서 3년간 방문 없음, 지원 중은 남김) */
const OLD = [["물품 제공 내역", "812"], ["방문 기록", "377"], ["처리된 승인 요청", "41"], ["감사 기록", "36"], ["접속 기록", "12"], ["확인한 알림", "6"]];
const DORM = [["유하람", "1938. 2. 14.", "사망", "2023. 6. 2.", "가나동"], ["진새벽", "1951. 9. 1.", "중단", "2023. 9. 27.", "다라동"], ["탁가온", "1960. 3. 30.", "제외", "2023. 10. 5.", "마바동"], ["편아름", "1947. 12. 12.", "중단", "2023. 11. 19.", "사아동"], ["설온유", "1955. 5. 8.", "중단", "등록 2023. 4. 11.", "가나동"]];
const dcard = (title, desc, inner, o = {}) => `<section class="mcard adc${o.cls ? " " + o.cls : ""}" style="position:relative">${at(o.mk)}<div class="mch"><h3>${title}</h3>${o.aside || ""}</div><p class="mcd">${desc}</p>${inner}</section>`;
const cExcel = (o = {}) => dcard("기간 엑셀 백업", "고른 기간의 물품 제공 내역과 방문 기록을 엑셀로 내려받아요. 끝일도 포함해요.", `${seg(["오늘", "어제", "최근 7일", "이번 달", "지난 달", "1년", "기본(작년 3월~올해 2월)"], o.q ?? 6)}<div class="frow">${fld("시작일", o.a || "2025. 3. 1.", { lead: "cal", err: o.bad ? "시작일과 끝일을 확인하세요. 시작일이 끝일보다 늦을 수 없어요." : "", fo: o.bad })}${fld("끝일", o.b || "2026. 2. 28.", { lead: "cal" })}</div><div class="rw c" style="gap:10px">${btn("제공 내역 백업", "s", { icon: "dl", off: o.bad, busy: o.busy })}${btn("방문 기록 백업", "s", { icon: "dl", off: o.bad })}<small class="rhint">엑셀에는 이번 제공 비고 칸도 들어가요(#33).</small></div>`, { mk: o.mk });
const cFull = (o = {}) => dcard("전체 백업 파일", "모든 데이터를 암호로 잠근 파일 하나로 내려받아요. 메인 PC가 고장 났을 때 되살리는 데 써요.", `<div class="frow">${fld("암호", o.p1 ?? "••••••••••", { hint: o.err1 ? "" : "8자 이상", err: o.err1, fo: o.fo1 })}${fld("암호 다시", o.p2 ?? "••••••••••", { err: o.err2, fo: o.fo2 })}</div><ul class="aul"><li>암호를 잊으면 아무도 파일을 열 수 없어요. 암호는 파일과 따로 보관하세요.</li><li>되살리기는 메인 PC에서 <code>pos restore</code>로 해요. 앱 화면에는 없어요.</li><li>매일 밤 02:00 자동 백업은 메인 PC가 해요. 실패하면 알림이 와요.</li></ul><div class="rw c" style="gap:12px">${btn("백업 파일 내려받기", o.busy ? "s" : "p", { icon: "dl", busy: o.busy })}${o.busy ? '<small class="rhint">데이터가 많으면 몇 분 걸릴 수 있어요. 그동안 이 화면을 닫지 마세요.</small>' : ""}</div>`, { mk: o.mk });
const confirmRow = (o = {}) => `<div class="f"><label>확인 문구</label><div class="apin"><div class="in${o.typed ? "" : " ph"}${o.err ? " bad" : ""}${o.fo ? " fo" : ""}"><span class="v">${o.typed || "DELETE-DATA를 그대로 적기"}</span>${o.fo ? '<span class="caret"></span>' : ""}</div>${btn("기록 정리", "dd", { off: !o.typed })}</div>${o.err ? `<small class="er">${i("alert", 14)}${o.err}</small>` : "<small>칸에 DELETE-DATA를 적어야 단추가 눌려요.</small>"}</div>`;
const cOld = (o = {}) => dcard("3년 지난 기록 정리", "기록은 3년까지 보관해요. 그보다 오래된 기록과, 중단 · 제외 · 사망 상태로 3년간 방문이 없는 고객을 함께 지울 수 있어요. <br>지원 중인 고객은 방문이 없어도 남아요. 앱이 저절로 지우지는 않아요.", o.none ? `<div class="mnone">${i("check", 20)}<span>2023. 12. 18. 이전 기록과 정리할 고객이 없어요.</span></div>` : `<div class="aoldw"><div class="aold"><div class="rw c" style="justify-content:space-between"><b>2023. 12. 18. 이전 기록 1,284건 · 고객 5명</b><span style="position:relative">${at(o.mkV)}${btn("자세히 보기", "s", { sm: 1 })}</span></div><div class="aoldl">${OLD.map(([t, n]) => `<span>${t} <b>${n}</b></span>`).join("")}<span class="r">지울 고객 <b>5명</b></span></div><div class="adorml">${DORM.map((d) => `<span><b>${d[0]}</b> ${d[1]} · ${d[2]}</span>`).join("")}</div></div><div class="aoldr"><div class="awarn">${i("alert", 18)}<span>지운 기록과 고객은 되돌릴 수 없어요. <br>먼저 엑셀 백업이나 전체 백업 파일을 받아 두세요.</span></div>${wrap(o.mkC, confirmRow(o), "left:-36px;top:-2px")}</div></div>`, { mk: o.mk, cls: "wide" });
const dataPage = (o = {}) => shell(`<div class="adg">${o.c1 || cExcel({ mk: o.mk && 1 })}${o.c2 || cFull({ mk: o.mk && 2 })}${o.c3 || cOld({ mk: o.mk && 3, mkV: o.mk && 4, mkC: o.mk && 5 })}</div>`, { tab: 3, ...o });
/* 지워질 기록 자세히 보기: 넓은 창, 종류마다 탭 */
const DTABS = ["지울 고객 5", "물품 제공 내역 812", "방문 기록 377", "처리된 승인 요청 41", "감사 기록 36", "접속 기록 12", "확인한 알림 6"];
const DROWS = {
  0: [["이름", "생년월일", "상태", "행정구역", "마지막 방문 · 제공"], DORM.map((d) => [`<b>${d[0]}</b>`, d[1], d[2], d[4], d[3]])],
  1: [["제공일시", "고객", "받은 것", "합계", "처리자"], [["2023. 12. 15. 14:20", "<b>한가람</b>", "쌀 10kg 외 1개", "8점", "박지원"], ["2023. 12. 15. 11:05", "<b>오하늘</b>", "라면 5개입", "3점", "이수아"], ["2023. 12. 14. 16:40", "<b>유하람</b>", "두유 190ml 외 2개", "4.5점", "이수아"], ["2023. 12. 14. 10:12", "<b>박구름</b>", "통조림 참치 외 1개", "5점", "김하준"], ["2023. 12. 13. 15:30", "<b>진새벽</b>", "세제 1L", "3점", "이수아"], ["2023. 12. 13. 09:50", "<b>노은별</b>", "쌀 4kg", "4점", "박지원"]]],
  4: [["시각", "행위자", "종류", "대상", "내용"], [["2023. 12. 15. 17:02", "박지원", "승인 요청", "고객 수정 · 강하늬", "승인"], ["2023. 12. 14. 09:30", "김하준", "계정·기기", "이수아-노트북", "기기 등록"], ["2023. 12. 12. 13:11", "박지원", "상품", "떡 소분 500g", "점수 1 → 2"], ["2023. 12. 11. 10:40", "이수아", "고객", "탁가온", "상태 지원 → 제외 · 승인 요청"]]],
};
const detailDlg = (cur = 0, o = {}) => {
  const [heads, rows] = DROWS[cur] || DROWS[0];
  const body = o.err ? `<div class="aderr">${errBox("지울 기록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 }))}</div>` : `<div class="adtw">${table(heads, rows.map((r, n) => tr(r.map((c) => `<span class="nw">${c}</span>`), n === 0 ? "hov" : "")), `<span class="muted hint">${kb("←", "→")} 종류 옮기기 · ${kb("↑", "↓")} 줄 옮기기</span><span class="rw c" style="gap:14px"><span class="muted">${o.count || "5명"}</span>${o.pages ? pager(1, o.pages) : ""}</span>`)}</div>`;
  return `<div style="position:relative">${at(o.mk)}${dialog("2023. 12. 18. 이전 기록 1,284건 · 고객 5명", `<p>‘기록 정리’를 누르면 아래 기록과 고객이 함께 지워져요. 여기서는 보기만 해요.</p>${sp(o.mkT, seg(DTABS, cur))}${body}`, btn("닫기", "s", { kb: ["Esc"], fo: !o.err }), { w: 1180, x: 1 })}</div>`;
};
SCR["AD-14"] = {
  name: "데이터 관리", path: "/admin/data", who: "책임자", enter: "관리의 ‘데이터 관리’ 탭. 알림 탭의 ‘데이터 관리로’",
  html: () => dataPage({ mk: 1 }),
  extra: () => alt("기간이 거꾸로일 때", dataPage({ c1: cExcel({ q: -1, a: "2026. 3. 1.", b: "2026. 2. 28.", bad: 1 }) }))
    + alt("엑셀을 내려받은 뒤", dataPage({ toast: toast("제공 내역 11,402건을 엑셀로 내려받았어요.") }))
    + alt("두 암호가 다를 때", dataPage({ c2: cFull({ p2: "•••••••••", err2: "두 암호가 달라요.", fo2: 1 }) }))
    + alt("전체 백업 파일을 만드는 중", dataPage({ c2: cFull({ busy: 1 }) }))
    + alt("전체 백업 파일을 받은 뒤", dataPage({ c2: cFull({ p1: "", p2: "" }), toast: toast("전체 백업 파일(48 MB)을 내려받았어요. 암호는 따로 잘 적어 두세요.") })),
  items: [
    ["기간 엑셀 백업", "바로 고르기(오늘 · 어제 · 최근 7일 · 이번 달 · 지난 달 · 1년 · 기본(작년 3월~올해 2월), 처음은 기본), 시작일 · 끝일 달력(기록 탭과 같은 기간 고르기), ‘제공 내역 백업’ · ‘방문 기록 백업’."],
    ["전체 백업 파일", "암호(8자 이상) · 암호 다시, 안내 세 줄(암호를 잊으면 못 엶, 되살리기는 메인 PC 명령, 매일 밤 자동 백업), ‘백업 파일 내려받기’."],
    ["3년 지난 기록 정리", "기준 날짜 이전 기록 수와 종류별 수, 함께 지울 고객 수(빨강)와 이름 · 생년월일 · 상태. 대상 고객은 중단 · 제외 · 사망 상태이면서 3년간 방문 · 제공이 없는 고객(둘 다 없으면 등록일로 셈). 지원 중인 고객은 방문이 없어도 남아요."],
    ["자세히 보기", "지울 기록과 고객을 종류마다 실제 줄로 보는 창(AD-16)."],
    ["확인 문구 · 기록 정리", "DELETE-DATA를 적어야 단추가 눌려요. 칸과 단추가 한 줄 · 같은 높이. 누르면 정리 창(AD-15)."],
  ],
  states: [
    "엑셀: ‘제공 내역 {N}건을 엑셀로 내려받았어요.’ / ‘이 기간에는 제공 내역이 없어요.’(방문도 같음). 기간 거꾸로면 두 단추가 흐려지고 칸 아래 빨간 글.",
    "전체 백업: ‘암호는 8자 이상으로 정하세요.’ ‘두 암호가 달라요.’ 만드는 중엔 단추가 돌고 ‘그동안 이 화면을 닫지 마세요.’ 다 되면 ‘전체 백업 파일({크기})을 내려받았어요. 암호는 따로 잘 적어 두세요.’ 다른 책임자에게 알림이 가요.",
    "정리할 것이 없으면 판에 초록 체크와 한 줄(AD-15 다른 모습).",
    "기록 정리와 고객 정리를 하나로 합친 건 앱 동작이 바뀌는 일이라 구현 이슈 #45.",
  ],
  why: "고객 정리를 기록 정리에 합쳐 지우는 일을 한 판으로 모았어요. 위는 받는 일(백업), 아래는 지우는 일(정리). 지우기 전에 무엇이 사라지는지 숫자 · 이름 · 자세히 보기로 먼저 보여 줘요.",
  flow: "예전 앱: 연간 백업 및 데이터 정리(전년도 3/1~당해 3/1 버튼, 조회 기간, 제공 · 방문 XLSX, 확인 문구 + 데이터 영구 삭제). 지금 앱: 기간 엑셀 백업, 전체 백업 파일, 3년 지난 기록 정리(표별 수, DELETE-DATA), 오래된 비활성 고객 정리(따로, 골라서 500명까지). 4판: 기록 정리와 고객 정리를 하나로(12. 20. 정함, 지원 중은 남기기, #45). 엑셀의 비고 칸은 #33.",
};
SCR["AD-15"] = {
  name: "3년 지난 기록 정리", path: "/admin/data", who: "책임자", enter: "AD-14에서 확인 문구를 적고 ‘기록 정리’",
  html: () => dataPage({ c3: cOld({ typed: "DELETE-DATA" }), overlay: dlgWrap(1, dialog("2023. 12. 18. 이전 기록 1,284건과 고객 5명을 영구히 지울까요?", `<p>물품 제공 내역 812건, 방문 기록 377건 등 기록 1,284건과, <br>3년간 방문이 없는 중단 · 제외 · 사망 고객 5명(유하람, 진새벽 외 3명)이에요.</p><div class="awarn">${i("alert", 18)}<span>되돌릴 수 없어요. 지원 중인 고객은 지우지 않아요.</span></div>`, btn("취소", "s", { kb: ["Esc"], fo: 1 }) + btn("영구 삭제", "dd"), { d: 1, w: 560 })) }),
  extra: () => alt("확인 문구가 다를 때", dataPage({ c3: cOld({ typed: "delete data", err: "삭제 확인 문구가 일치하지 않아요.", fo: 1 }) }))
    + alt("정리한 뒤", dataPage({ c3: cOld({ none: 1 }), toast: toast("정리했어요: 기록 1,284건, 고객 5명") }))
    + alt("그사이 방문한 고객이 있을 때: 그 고객은 남겨요", dataPage({ c3: cOld({ none: 1 }), toast: toast("정리했어요: 기록 1,284건, 고객 4명. 1명은 그사이 방문했거나 정보가 바뀌어 남겼어요.") })),
  items: [
    ["정리 창", "제목에 기준 날짜, 기록 수, 고객 수. 큰 종류 두 개의 수와 고객 이름 둘 + 나머지 수. 처음 커서는 ‘취소’, ‘영구 삭제’는 Enter로 눌리지 않아요(마우스나 Tab으로만)."],
  ],
  states: [
    "확인 문구가 다르면 칸 아래 ‘삭제 확인 문구가 일치하지 않아요.’ 비어 있으면 단추가 흐려요.",
    "정리함: 위 알림 ‘정리했어요: 기록 {N}건, 고객 {M}명’. 판은 ‘정리할 것이 없어요’로.",
    "그사이 방문했거나 바뀐 고객은 남겨요: ‘{K}명은 그사이 방문했거나 정보가 바뀌어 남겼어요.’",
    "지운 고객의 3년 안쪽 제공 내역은 없어요(3년간 방문이 없는 고객만 지워서). 더 오래된 제공 내역은 같은 정리에서 함께 지워져요.",
    "실패: 위 빨간 알림 ‘정리하지 못했어요. {서버 문구}’.",
  ],
  why: "되돌릴 수 없는 일이라 문구 적기와 창, 두 번 멈추게 했어요. 고객이 함께 지워진다는 것과 지원 중인 고객은 남는다는 것을 창에 한 번 더 적었어요.",
  flow: "예전 앱: 확인 문구 + ‘기간 데이터 삭제 — 되돌릴 수 없습니다. 반드시 백업 후 진행하세요.’ 지금 앱: DELETE-DATA, ‘{날짜} 이전 기록 {N}건을 영구히 지워요. 되돌릴 수 없어요.’ → ‘영구 삭제’. 고객 삭제는 따로 ‘고객 삭제’ 창. 4판은 둘을 한 창으로(#45).",
};
SCR["AD-16"] = {
  name: "지울 기록 자세히 보기", path: "/admin/data", who: "책임자", enter: "AD-14 기록 정리 판의 ‘자세히 보기’",
  html: () => dataPage({ overlay: detailDlg(0, { mk: 1, mkT: 2 }) }),
  extra: () => alt("‘물품 제공 내역’ 탭", dataPage({ overlay: detailDlg(1, { count: "812건 중 1–20", pages: 41 }) }))
    + alt("‘감사 기록’ 탭", dataPage({ overlay: detailDlg(4, { count: "36건 중 1–20", pages: 2 }) }))
    + alt("불러오지 못했을 때", dataPage({ overlay: detailDlg(0, { err: 1 }) })),
  items: [
    ["자세히 보기 창", "제목에 기준 날짜 · 기록 수 · 고객 수. ‘여기서는 보기만 해요.’ 넓은 창(1180px)이라 표가 다른 탭 표와 같은 칸 너비로 보여요. Esc · 닫기."],
    ["종류 탭", "지울 고객 · 물품 제공 내역 · 방문 기록 · 처리된 승인 요청 · 감사 기록 · 접속 기록 · 확인한 알림, 숫자와 함께. ←→로 옮겨요. 표 칸은 기록 탭 · 감사 기록 탭과 같고, 20개씩 쪽 넘기기."],
  ],
  states: [
    "고객 탭은 이름 · 생년월일 · 상태 · 행정구역 · 마지막 방문 · 제공(없으면 ‘등록’ 날짜).",
    "수가 0인 종류는 탭에 흐리게 ‘0’.",
    "불러오는 중: 표 줄 자리에 회색 막대. 불러오지 못함: 빨간 네모 상자.",
  ],
  why: "숫자만 보고 지우면 무엇이 사라지는지 알 수 없어서, 지우기 전에 실제 줄을 볼 수 있게 했어요. 왼쪽에 둘 목록이 없는 화면이라 오른쪽 판 대신 넓은 창으로 띄웠어요.",
  flow: "예전 앱 · 지금 앱: 없음(지금 앱은 표별 건수만). 4판에서 새로 넣었어요(12. 20. 요청, #45에 포함).",
};

/* ---------- 감사 기록 ---------- */
const AUD = [
  ["12. 18. 16:21", "박지원", "승인 요청", "제공 내역 수정 · 박구름", "승인"],
  ["12. 18. 16:05", "이수아", "고객", "한여름", "비고 고침(바로 저장) · 수정 승인 요청"],
  ["12. 18. 15:30", "김하준", "계정·기기", "이수아-노트북", "기기 등록"],
  ["12. 18. 14:20", "이수아", "고객", "문가을 외 2명", "등록 승인 요청 3건"],
  ["12. 18. 14:02", "메인 PC", "계정·기기", "최도윤", "PIN 5번 틀려 잠김 · 메인 PC에서"],
  ["12. 18. 11:40", "정다솜", "물품 제공", "한가람", "제공 8점 · 메인 PC에서"],
  ["12. 18. 10:40", "최도윤", "고객", "12월 명단(최종).xlsx", "엑셀 올리기 승인 요청 · 48명"],
  ["12. 18. 09:40", "윤서진", "계정·기기", "윤서진", "처음 접속 · 승인 대기"],
  ["12. 17. 18:40", "이수아", "계정·기기", "예전-태블릿", "자기 기기 해제"],
  ["12. 17. 17:15", "정다솜", "상품", "떡 소분 1kg", "삭제 승인 요청 · 메인 PC에서"],
  ["12. 17. 16:02", "박지원", "상품", "두유 190ml", "점수 1 → 0.5"],
  ["12. 17. 13:10", "김하준", "데이터 관리", "제공 내역", "엑셀 백업 · 2026. 12. 1.~12. 17."],
  ["12. 16. 15:40", "박지원", "승인 요청", "고객 엑셀 올리기 · 12월 명단.xlsx", "거부 · 사유 있음"],
];
const audTool = (o = {}) => `<div class="rtool"><span class="rq" style="position:relative">${at(o.mkQ)}${fld("", o.q || "", { lead: "search", ph: "감사 기록 검색하기", fo: o.fo !== false && !o.q, trail: o.q ? ib("x", "지우기") : "" })}</span>${sp(o.mkK, fld("", o.k || "모든 종류", { trail: i("down", 18, "lead") }))}${sp(o.mkW, fld("", "행위자 · 대상 모두", { trail: i("down", 18, "lead") }).replace('style="flex:1 1 0"', 'style="width:190px;flex:none"'))}</div>`;
const audTable = (rows, o = {}) => fill(table(["시각", "행위자", "종류", "대상", "내용"], rows.map((r, n) => tr([`<span class="nw">${r[0]}</span>`, r[1] === "메인 PC" ? '<span class="muted">메인 PC</span>' : r[1], tag(r[2], ""), r[3], r[4]], n === (o.sel ?? 0) ? "hov" : "")),
  `<span class="muted hint">${kb("↑", "↓")} 옮기기 · ${kb("/")} 찾기</span><span class="rw c" style="gap:14px"><span class="muted">${o.count || "1,206건 중 1–20"}</span>${pager(1, o.pages || 61)}</span>`));
SCR["AD-17"] = {
  name: "감사 기록", path: "/admin/audit", who: "책임자", enter: "관리의 ‘감사 기록’ 탭",
  html: () => shell(`${note("누가 언제 무엇을 했는지 남겨 둔 기록이에요. 3년이 지나면 데이터 관리에서 정리할 수 있어요.")}${audTool({ mkQ: 1, mkK: 2, mkW: 3 })}<div class="tfw" style="position:relative">${at(4)}${audTable(AUD)}</div>`, { tab: 4 }),
  extra: () => alt("옮겨 온 예전 앱 기록: ‘예전 앱’ 꼬리표", shell(`${note("누가 언제 무엇을 했는지 남겨 둔 기록이에요. 3년이 지나면 데이터 관리에서 정리할 수 있어요.")}${audTool({ q: "role", fo: false })}<div class="tfw">${audTable([["2026. 3. 4. 10:12", "admin@example.com", "예전 앱", "user1@example.com", "역할 설정 user → admin"], ["2025. 11. 20. 15:40", "admin@example.com", "예전 앱", "user7@example.com", "다량 역할 설정 · 3명"]], { count: "2건", pages: 1 })}</div>`, { tab: 4 }))
    + alt("찾은 기록이 없을 때", shell(`${note("누가 언제 무엇을 했는지 남겨 둔 기록이에요. 3년이 지나면 데이터 관리에서 정리할 수 있어요.")}${audTool({ q: "한결", fo: false, k: "상품" })}${stateCard(empty("조건에 맞는 기록이 없어요", "찾는 말을 줄이거나 종류를 ‘모든 종류’로 바꿔 보세요.", btn("필터 해제", "s", { fo: 1 })))}`, { tab: 4 }))
    + alt("불러오지 못했을 때", shell(`${note("누가 언제 무엇을 했는지 남겨 둔 기록이에요. 3년이 지나면 데이터 관리에서 정리할 수 있어요.")}${audTool({ fo: false })}${stateCard(errBox("감사 기록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 })))}`, { tab: 4 })),
  items: [
    ["찾기", "이름 · 로그인 · 대상에서 찾아요. 적는 대로 표가 줄어요."],
    ["종류", "모든 종류 / 계정·기기 / 승인 요청 / 고객 / 상품 / 물품 제공 / 데이터 관리."],
    ["검색 대상", "행위자 · 대상 모두 / 행위자 / 대상."],
    ["기록 표", "시각 · 행위자(사람이 아니면 ‘메인 PC’) · 종류 · 대상 · 내용(메인 PC에서 한 일엔 ‘메인 PC에서’). 최근이 위, 20개씩 쪽 넘기기."],
  ],
  states: [
    "옮겨 온 예전 앱 기록은 종류 ‘예전 앱’, 내용은 예전 문구 그대로(‘모든 종류’에서만 보여요).",
    "없음: ‘조건에 맞는 기록이 없어요.’ + 필터 해제. 불러오지 못함: 빨간 네모 상자.",
  ],
  why: "지금 앱은 사용자 관리 탭 맨 아래에 있어 계정 표와 함께 길게 내려야 했어요. 탭으로 빼고 다른 표와 같은 찾기 줄 · 쪽 넘기기를 썼어요.",
  flow: "예전 앱: 감사 로그(최근 60일), 액션 · 검색 대상 · 검색 · 조회, 표(시각 · 행위자 · 액션 · 대상 · 상태). 지금 앱: 사용자 관리 탭 아래, 종류 일곱 · 검색 대상 · 이름이나 로그인 · 조회, 표 다섯 칸, ‘50개 더 보기’, 예전 앱 기록. 기능은 그대로, 자리를 탭으로 옮기고 ‘조회’ 단추 대신 적는 대로 찾기, ‘50개 더 보기’ 대신 다른 표와 같은 쪽 넘기기로 했어요.",
};

const ORDER = ["AD-01", "AD-02", "AD-03", "AD-04", "AD-05", "AD-06", "AD-07", "AD-08", "AD-09", "AD-10", "AD-11", "AD-12", "AD-13", "AD-14", "AD-15", "AD-16", "AD-17"];
function page(id) {
  const s = SCR[id];
  const n = ORDER.indexOf(id);
  const nav = `<div class="snav">${n > 0 ? `<a href="${ORDER[n - 1]}.html">← ${ORDER[n - 1]} ${SCR[ORDER[n - 1]].name}</a>` : `<a href="me.html">← 내 정보 목차</a>`}<a href="adm.html">관리 목차</a>${n < ORDER.length - 1 ? `<a href="${ORDER[n + 1]}.html">${ORDER[n + 1]} ${SCR[ORDER[n + 1]].name} →</a>` : `<a href="acc.html">접속·PIN 목차 →</a>`}</div>`;
  return `<div class="spec4">${nav}
<div class="k4 smeta"><div><span class="sid">${id}</span><h1>${s.name}</h1></div><dl><div><dt>경로</dt><dd>${s.path}</dd></div><div><dt>쓰는 사람</dt><dd>${s.who}</dd></div><div><dt>들어오는 길</dt><dd>${s.enter}</dd></div></dl></div>
${s.html()}
${(typeof s.extra === "function" ? s.extra() : s.extra) || ""}
<div class="k4 sbody"><section><h2>항목 설명</h2><table class="st">${s.items.map(([t, d], k) => `<tr><td><b class="mk st">${k + 1}</b></td><th>${t}</th><td>${d}</td></tr>`).join("")}</table></section>
<section><h2>상태와 문구</h2><ul>${s.states.map((x) => `<li>${x}</li>`).join("")}</ul></section>
<section class="two"><div><h2>고른 까닭</h2><p>${s.why}</p></div><div><h2>빠지지 않게 확인한 흐름</h2><p>${s.flow}</p></div></section></div>
${nav}</div>`;
}
const GROUPS = [["승인 요청", ["AD-01", "AD-02", "AD-03", "AD-04", "AD-05", "AD-06"]], ["사용자 관리", ["AD-07", "AD-08", "AD-09", "AD-10", "AD-11", "AD-12"]], ["알림", ["AD-13"]], ["데이터 관리", ["AD-14", "AD-15", "AD-16"]], ["감사 기록", ["AD-17"]]];
function index() {
  return `<div class="spec4"><div class="snav"><a href="me.html">← 내 정보 목차</a><span></span><a href="acc.html">접속·PIN 목차 →</a></div><div class="k4 smeta"><div><span class="sid">관리</span><h1>관리 화면 · 4판</h1></div><dl><div><dt>크기</dt><dd>FHD 1920×1080 모니터에서 크롬을 최대화했을 때 앱이 쓰는 1920×950</dd></div><div><dt>흐름</dt><dd>책임자만. 옆 줄 ‘관리’로 들어와 승인 요청 탭부터 열려요. 탭 다섯: 승인 요청 · 사용자 관리 · 알림 · 데이터 관리 · 감사 기록. 다른 탭과 같은 손버릇: ↑↓ → Enter로 오른쪽 판</dd></div><div><dt>예시</dt><dd>사람 · 기기 · 주소는 모두 지어낸 값</dd></div></dl></div>
${GROUPS.map(([g, ids]) => `<div class="k4 sx"><h3>${g}</h3></div><div class="k4 sidx">${ids.map((id) => `<a href="${id}.html"><span class="sid">${id}</span><b>${SCR[id].name}</b><small>${SCR[id].enter}</small></a>`).join("")}</div>`).join("")}</div>`;
}

const CSS = `
.k4 .apin{display:flex;gap:10px;align-items:stretch}.k4 .apin .in{flex:1}.k4 .apin .b{flex:none;height:auto}
.k4 .asame{justify-content:space-between}.k4 .asame>div{display:flex;flex-direction:column;gap:2px}.k4 .asame .muted{white-space:nowrap;font-size:14px}
.k4 .ut .tbd{font-style:normal;margin-left:6px;display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:var(--carrot);color:var(--ink);font-size:12px;font-weight:800;vertical-align:1px}
.k4 .aacts{display:inline-flex;gap:8px;justify-content:flex-end;white-space:nowrap}
.k4 .t tr.pick td{background:var(--mint2)}
.k4 .abar{display:flex;align-items:center;gap:12px;flex:none;padding:10px 14px 10px 18px;border-radius:14px;background:var(--mint);font-size:15px}.k4 .abar>b{color:var(--forest);white-space:nowrap}.k4 .abar .sp{flex:1}.k4 .abar .muted{font-size:14px}.k4 .abar .abmsg{font-size:14px;color:var(--red);font-weight:600}.k4 .abar .f .in{background:var(--surface);height:36px}
.k4 .agrp{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px}.k4 .agrp span:not(.muted){padding:4px 10px;border-radius:8px;background:var(--surface2)}.k4 .agrp span.on{background:var(--mint);color:var(--forest);font-weight:700}
.k4 .axn{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.k4 .axn span{display:flex;flex-direction:column;padding:10px 14px;border-radius:11px;background:var(--surface2);font-size:13.5px;color:var(--mut)}.k4 .axn b{font-size:24px;color:var(--forest);font-variant-numeric:tabular-nums}.k4 .axn span.r{background:var(--redbg2)}.k4 .axn span.r b{color:var(--red)}
.k4 .axt{margin-top:8px}.k4 .axt .tw{box-shadow:inset 0 0 0 1px var(--line)}.k4 .axt .t td{height:40px}
.k4 .awarn{display:flex;gap:10px;align-items:flex-start;padding:11px 14px;border-radius:11px;background:var(--warnbg2);color:var(--warn2);font-size:14.5px;line-height:1.5}.k4 .awarn .ic{flex:none;color:var(--warn);margin-top:1px}
.k4 .alist{display:flex;flex-direction:column;gap:6px;font-size:14.5px}.k4 .alist span{display:flex;align-items:center;gap:8px}
.k4 .achgs{display:grid;grid-template-columns:1fr 1fr;gap:14px;flex:none}
.k4 .achg{display:flex;align-items:center;gap:26px;background:var(--surface);border-radius:16px;padding:12px 20px;box-shadow:0 1px 2px var(--shadow)}.k4 .achg .rl4{font-weight:700;color:var(--forest);margin-right:6px;white-space:nowrap}.k4 .achg span:not(.rl4){display:flex;align-items:baseline;gap:6px;font-size:13.5px;color:var(--mut);white-space:nowrap}.k4 .achg b{font-size:22px;color:var(--ink);font-variant-numeric:tabular-nums}
.k4 .arole{display:flex;align-items:center;gap:14px;min-height:40px;font-size:15px}.k4 .arole>.muted:first-child{width:96px;flex:none;font-size:14px}.k4 .arole>.b,.k4 .arole>.rw{margin-left:auto}
.k4 .adev .tw{box-shadow:inset 0 0 0 1px var(--line)}.k4 .adev .t td{height:auto;padding-top:9px;padding-bottom:9px}
.k4 .ashr{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:11px;background:var(--surface2);font-size:14px;line-height:1.5;color:var(--ink2)}.k4 .ashr .b{flex:none}.k4 .ashr.on{background:var(--warnbg2)}.k4 .ashr.off{color:var(--mut)}
.k4 .aln{min-height:0}.k4 .anl{flex:1;min-height:0;display:flex;flex-direction:column;border-radius:12px;box-shadow:inset 0 0 0 1px var(--line);overflow:hidden}.k4 .anl.anle{justify-content:center}.k4 .aderr{display:flex;align-items:center;justify-content:center;min-height:420px;border-radius:12px;box-shadow:inset 0 0 0 1px var(--line)}
.k4 .anr{display:grid;grid-template-columns:220px minmax(0,1fr) auto;align-items:center;gap:18px;padding:14px 18px;border-bottom:1px solid var(--line2)}.k4 .anr.hov{background:var(--surface2);box-shadow:inset 3px 0 0 var(--pine)}.k4 .anr p{margin:0;font-size:15px;line-height:1.5;color:var(--ink2)}.k4 .anr.done p,.k4 .anr.done b{color:var(--mut2)}
.k4 .anm{display:flex;flex-direction:column;gap:2px}.k4 .anm b{font-size:15px;color:var(--forest)}.k4 .anm .muted{font-size:13px}.k4 .ana{display:inline-flex;gap:8px}
.k4 .aln .tf{border-top:0;padding:4px 2px 0}
.k4 .aupd{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin-top:4px;padding-top:12px;border-top:1px solid var(--line)}
.k4 .mcard code,.k4 .mnone code,.k4 .aul code{font-size:13.5px;padding:1px 6px;border-radius:6px;background:var(--chip)}
.k4 .adg{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto;align-content:start;gap:16px;flex:1;min-height:0}.k4 .adc.wide{grid-column:1/-1}.k4 .aoldw{display:grid;grid-template-columns:minmax(0,1fr) 520px;gap:28px;align-items:start}.k4 .aoldr{display:flex;flex-direction:column;gap:14px}.k4 .aoldl .r{color:var(--red)}.k4 .aoldl .r b{color:var(--red)}.k4 .adorml{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.k4 .adorml span{padding:5px 10px;border-radius:8px;background:var(--redbg2);font-size:13.5px;color:var(--ink2);white-space:nowrap}.k4 .adtw .tw{box-shadow:inset 0 0 0 1px var(--line)}.k4 .adtw .t td{height:44px}.k4 .dlg .db .seg{align-self:flex-start}
.k4 .adc{gap:12px}.k4 .adc .seg span{padding-left:11px;padding-right:11px}
.k4 .aul{margin:0;padding-left:18px;font-size:13.5px;line-height:1.6;color:var(--mut)}
.k4 .aold{display:flex;flex-direction:column;gap:8px}.k4 .aold>b{font-size:17px;color:var(--forest)}.k4 .aoldl{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 14px;font-size:13.5px;color:var(--mut)}.k4 .aoldl b{color:var(--ink);margin-left:4px;font-variant-numeric:tabular-nums}
.k4 .adorm .tw{box-shadow:inset 0 0 0 1px var(--line)}.k4 .adorm .t td{height:40px}
`;
return { SCR, ORDER, page, index, CSS };
})();
