/* 4판 화면: 오늘 탭(예전 · 지금 앱의 대시보드). FHD(1920 폭) 기준. 흐름과 문구는 지금 앱(DashboardPage)과 문서로 맞춤. 날짜 계산기는 #28대로 막아 둠. 숫자 · 상품 이름은 모두 지어낸 값 */
const T4 = (() => {
const { i, kb, btn, errBox, fld, dialog, sw } = K4;
const giftbox = K4.giftbox;
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const altHead = (cap) => `<div class="k4 sx"><h3>같은 자리의 다른 모습</h3><p class="cap">${cap}</p></div>`;
const alt = (cap, html) => altHead(cap) + html;

const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = (o = {}) => `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.filter(([, t]) => !(o.staff && t === "관리")).map(([ic, t]) => `<span class="rl${t === "오늘" ? " on" : ""}">${i(ic, 22)}${t}${t === "관리" ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av">${o.staff ? "이" : "박"}</span></nav>`;
const shell = (body, o = {}) => `<div class="k4 scr"><div class="shellx" style="height:950px;position:relative">${rail(o)}<div class="pmain"><div class="phd" style="position:relative"><h2>오늘</h2><span class="tdhr"><span class="tdday" style="position:relative">${o.mkDay ? mk(o.mkDay, "left:-32px;top:-2px") : ""}기준일 <b>12월 18일 (금)</b></span><span style="position:relative">${o.mkSet ? mk(o.mkSet, "left:-14px;top:-12px") : ""}${btn("오늘 설정", "s", { sm: 1, icon: "gear", fo: o.setFo })}</span></span>${o.toast ? `<div class="ttop">${o.toast}</div>` : ""}</div>${body}</div>${o.overlay ? `<div class="ovl">${o.overlay}</div>` : ""}</div></div>`;

/* 지어낸 숫자: 최근 10영업일 방문 인원(12. 7.~12. 18.) */
const VIS = [["12. 7.", 49], ["12. 8.", 55], ["12. 9.", 40], ["12. 10.", 63], ["12. 11.", 58], ["12. 14.", 44], ["12. 15.", 61], ["12. 16.", 47], ["12. 17.", 52], ["12. 18.", 57]];
const TOP = [["쌀 10kg", 38], ["라면 5입", 31], ["두유 24입", 22]];
const RECENT = [["떡 소분 1kg", "12. 18."], ["참치캔 150g", "12. 17."], ["김 도시락용 10봉", "12. 17."], ["두유 24입", "12. 16."], ["세탁 세제 2.5L", "12. 15."], ["식용유 900ml", "12. 14."]];

const up = (t) => `<span class="tdvs up">${i("up", 14)}${t}</span>`;
const chart = (o = {}) => {
  const W = 1000, H = o.chartH || 260, padX = 30, top = 20, bot = 26;
  const max = 70, min = 30;
  const xs = VIS.map((_, k) => padX + (k * (W - padX * 2)) / (VIS.length - 1));
  const ys = VIS.map(([, v]) => top + ((max - v) / (max - min)) * (H - top - bot));
  const pts = xs.map((x, k) => `${x.toFixed(1)},${ys[k].toFixed(1)}`).join(" ");
  const area = `${xs[0]},${H - bot} ${pts} ${xs[xs.length - 1]},${H - bot}`;
  const hk = o.hover ?? 9;
  return `<svg class="tdch" style="height:${H}px" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
<polygon points="${area}" class="tda"/><polyline points="${pts}" class="tdl"/>
${xs.map((x, k) => `<circle cx="${x}" cy="${ys[k]}" r="${k === hk ? 6 : 3.5}" class="${k === hk ? "tdp on" : "tdp"}"/>`).join("")}
</svg><div class="tdx">${VIS.map(([d]) => `<span>${d}</span>`).join("")}</div>${hk >= 0 ? `<div class="tdtip" style="left:calc(${((xs[hk] / W) * 100).toFixed(2)}% - 52px);top:${Math.max(0, ys[hk] - 52)}px">${VIS[hk][0]} <b>${VIS[hk][1]}명</b></div>` : ""}`;
};
const GRIP = `<span class="tdgrip" title="끌어서 자리 옮기기"><svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true">${[3, 9].map((x) => [3, 9, 15].map((y) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join("")).join("")}</svg></span>`;
const cardHead = (title, go, m, mg) => `<div class="tdh" style="position:relative">${m ? mk(m, "left:-34px;top:0") : ""}${mg ? mk(mg, "left:-6px;top:-30px") : ""}<span class="tdht">${GRIP}<h3>${title}</h3></span>${go ? `<span class="tdgo">${go}${i("right", 16)}</span>` : ""}</div>`;
const visitCard = (o = {}) => `<section class="tdc tdv${o.fo ? " fo" : ""}">${cardHead("이용 고객 수", "기록 탭으로", o.m ? 1 : null, o.m ? 13 : null)}
<div class="tdbig"><b>57</b><span>명</span>${up("이전 대비 5명(9.6%) 늘었어요")}</div>
<div class="tdchw" style="position:relative">${o.m ? mk(2, "left:-34px;top:0") : ""}${o.table ? visitTable() : chart(o)}</div>
<div class="tdft" style="position:relative">${o.m ? mk(3, "left:-34px;top:2px") : ""}<span class="muted">최근 10영업일 방문 인원</span>${btn(o.table ? "그래프로 보기" : "표로 보기", "s", { sm: 1, icon: o.table ? "chart" : "bars", fo: o.tableFo })}</div></section>`;
const visitTable = () => `<div class="tdtb"><table class="t"><thead><tr>${VIS.map(([d]) => `<th class="num">${d}</th>`).join("")}</tr></thead><tbody><tr>${VIS.map(([, v], k) => `<td class="num${k === VIS.length - 1 ? " last" : ""}">${v}명</td>`).join("")}</tr></tbody></table></div>`;
const giveCard = (o = {}) => `<section class="tdc tdg${o.foCard === "give" ? " fo" : ""}">${cardHead("오늘 제공된 물품", "기록 탭으로", o.m ? 4 : null)}
<div class="tdbig"><b>186</b><span>개</span>${up("이전 대비 15개(8.8%) 늘었어요")}</div>
<div class="tdtopw" style="position:relative">${o.m ? mk(5, "left:-34px;top:6px") : ""}<p class="tdsub">많이 나간 품목</p><ol class="tdtop">${TOP.map(([n, c], k) => `<li><span class="tdr">${k + 1}</span><b>${n}</b><span class="tdbar"><i style="width:${(c / TOP[0][1]) * 100}%"></i></span><span class="tdn">${c}개</span></li>`).join("")}</ol></div></section>`;
const recentCard = (o = {}) => `<section class="tdc${o.fo ? " fo" : ""}">${cardHead("최근 상품 내역", "상품 탭으로", o.m ? 6 : null)}
<p class="tdsub">최근 추가하거나 고친 상품</p><ul class="tdrec">${RECENT.map(([n, d]) => `<li><b>${n}</b><span class="muted">${d}</span></li>`).join("")}</ul></section>`;
const expCard = (o = {}) => `<section class="tdc tde${o.fo ? " fo" : ""}">${`<div class="tdh" style="position:relative">${o.m ? mk(7, "left:-34px;top:0") : ""}<span class="tdht">${GRIP}<h3>임박 기준일</h3></span>${o.calc ? `<span class="tdgo">날짜 계산기${i("right", 16)}</span>` : ""}</div>`}
<dl class="tdexp"><div><dt>오늘</dt><dd>2026. 12. 18. (금)</dd></div><div><dt>제과류 · 음료수 <small>+20일</small></dt><dd class="hi">2027. 1. 7. (목)</dd></div><div><dt>식료품 · 생필품 <small>+30일</small></dt><dd class="hi">2027. 1. 17. (일)</dd></div></dl>
<p class="tdsub">오늘에서 20일, 30일 뒤예요.${o.calc ? " 누르면 다른 날로 계산할 수 있어요." : ""}</p></section>`;
const foot = (o = {}) => `<p class="tdnote" style="position:relative">${o.m ? mk(8, "left:-34px;top:-2px") : ""}${i("info", 16)}<span>기준일 12월 18일 (금), 견준 날 12월 17일 (목). 주말 · 공휴일은 건너뛰어요.${o.noHoliday ? " 공휴일 목록을 받아오지 못해 이번에는 주말과 근로자의 날만 건너뛰었어요." : ""}</span><span class="tdkey">${kb("Tab")}으로 카드를 고르고 ${kb("Enter")}로 열어요 · ${kb("Alt")}+${kb("←")}${kb("→")}${kb("↑")}${kb("↓")}로 자리를 바꿔요</span></p>`;
const DEF = ["visit", "give", "req", "recent", "exp", "noti"];
const SLOTROW = [0, 0, 0, 1, 1, 1];
const card = (k, o, row) => ({
  visit: () => visitCard({ ...o, chartH: o.x ? (row ? 110 : 150) : row ? 150 : o.chartH, fo: o.foCard === "visit" }),
  give: () => giveCard(o),
  req: () => reqCard({ staff: o.staff, m: o.m ? 10 : null, fo: o.foCard === "req" }),
  recent: () => recentCard({ ...o, fo: o.foCard === "recent" }),
  exp: () => expCard(o.exp || { m: o.m }),
  noti: () => notiCard({ staff: o.staff, m: o.m ? 11 : null, backupFail: o.backupFail }),
})[k]();
/* 끌어 옮기는 중: 집어 든 카드는 손을 따라 떠 있고, 원래 자리는 점선, 놓일 카드는 초록 점선 */
const slot = (k, o, n) => {
  const d = o.drag;
  if (d && k === d.from) return `<div class="tdhole"><span>원래 자리</span></div>`;
  if (d && k === d.to) return `<div class="tdslot tdtgt">${card(k, o, SLOTROW[n])}<span class="tdtl">${o.mDrag ? mk(2, "left:-34px;top:2px") : ""}${i("sort", 15)}놓으면 이 카드와 자리를 바꿔요</span><div class="tdlift" style="position:absolute">${o.mDrag ? mk(1, "left:-14px;top:-14px") : ""}${card(d.from, o, SLOTROW[(o.order || DEF).indexOf(d.from)])}<svg class="tdcur" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 8-6 1.6L10 19z"/></svg></div></div>`;
  return card(k, o, SLOTROW[n]);
};
const grid = (o = {}) => `<div class="tdgrid${o.x ? " withx" : ""}${o.drag ? " dragging" : ""}">${(o.order || DEF).map((k, n) => slot(k, o, n)).join("")}</div>${o.x ? strip(o.x) : ""}${foot(o)}`;


/* 역할에 따라 바뀌는 요청 카드: 책임자는 처리할 승인 요청, 담당자는 기다리는 내 요청 */
const reqLine = (at, type, tone, who) => `<li><span class="nw">${at}</span><span class="tg ${tone}">${type}</span><b>${who}</b></li>`;
const reqCard = (o = {}) => o.staff
  ? `<section class="tdc">${cardHead("내 요청", "내 정보로", o.m)}<div class="tdbig"><b>5</b><span>건</span><span class="tdvs y">책임자 확인 기다림</span></div><p class="tdsub">오래 기다린 요청</p><ul class="tdrq">${reqLine("12. 18. 14:20", "고객 등록", "g", "문가을 외 2명")}${reqLine("12. 18. 15:58", "제공 내역 수정", "", "박구름")}${reqLine("12. 18. 16:05", "고객 수정", "", "한여름")}</ul></section>`
  : `<section class="tdc${o.fo ? " fo" : ""}">${cardHead("승인 요청", "관리 탭으로", o.m)}<div class="tdbig"><b>11</b><span>건</span><span class="tdvs y">처리할 요청</span></div><p class="tdsub">오래 기다린 요청</p><ul class="tdrq">${reqLine("12. 17. 14:00", "고객 삭제", "r", "정다솜 · 유바다")}${reqLine("12. 17. 15:10", "제공 내역 삭제", "r", "이수아 · 한가람")}${reqLine("12. 17. 16:30", "생명사랑 취소", "r", "최도윤 · 오하늘")}</ul></section>`;
/* 알림 카드: 책임자는 확인 안 한 알림과 지난밤 자동 백업, 담당자는 내 요청 승인 · 거부 소식(#47) */
const backupLine = (fail) => fail
  ? `<p class="tdbk bad">${i("alert", 16)}<span>지난밤 자동 백업이 실패했어요. 백업 폴더를 찾지 못했어요. <br>외장 디스크가 꽂혀 있는지 확인하세요.</span></p>`
  : `<p class="tdbk">${i("check", 16)}<span>지난밤 자동 백업 됐어요 · 12. 18. 02:00 · 48 MB</span></p>`;
const notiCard = (o = {}) => o.staff
  ? `<section class="tdc">${cardHead("알림", "내 요청으로", o.m)}<div class="tdbig sm"><b>2</b><span>건</span><span class="tdvs">확인 안 함</span></div><ul class="tdal"><li><span class="tg g">승인</span><span>고객 수정(노은별) 요청이 승인됐어요.</span><span class="muted">12. 17.</span></li><li><span class="tg r">거부</span><span>고객 엑셀 올리기 요청이 거부됐어요. 사유를 확인하세요.</span><span class="muted">12. 16.</span></li></ul></section>`
  : `<section class="tdc">${cardHead("알림", "알림 탭으로", o.m)}<div class="tdbig sm"><b>15</b><span>건</span><span class="tdvs">확인 안 함</span></div><ul class="tdal"><li><span class="tg r">PIN 잠김</span><span>최도윤이 PIN을 여러 번 틀려 잠겼어요.</span><span class="muted">12. 18.</span></li><li><span class="tg y">승인 대기 계정</span><span>윤서진이 처음 접속해 승인을 기다려요.</span><span class="muted">12. 18.</span></li></ul>${backupLine(o.backupFail)}</section>`;


/* 오늘 설정에서 켜면 보이는 카드(기본은 꺼짐, 직원 계정마다): 이번 달 방문 · 방문률, 오래 안 온 지원 고객, 이번 분기 생명사랑 */
const XS = {
  month: () => `<section class="tdc tdx">${cardHead("이번 달 방문", "기록 탭으로")}<div class="tdxr"><b>612</b><span>명</span><span class="tdvs">방문률 68%</span></div><p class="tdsub">12월에 온 고객 · 지원 고객 900명 가운데</p></section>`,
  idle: () => `<section class="tdc tdx">${cardHead("오래 안 온 지원 고객", "")}<div class="tdxr"><b>23</b><span>명</span><span class="tdxn">강하늬 · 노은별 · 표나래 외 20명</span></div><p class="tdsub">지원 중인데 3개월 넘게 오지 않은 고객</p></section>`,
  life: () => `<section class="tdc tdx">${cardHead("이번 분기 생명사랑", "기록 탭으로")}<div class="tdxr"><b>41</b><span>명</span><span class="tdvs">4분기</span></div><p class="tdsub">10월 1일부터 생명사랑을 받은 고객</p></section>`,
};
const strip = (keys) => `<div class="tdxs" style="grid-template-columns:repeat(${keys.length},minmax(0,1fr))">${keys.map((k) => XS[k]()).join("")}</div>`;

/* 빈 상태 */
const emptyLine = (t) => `<div class="tdemp">${giftbox(36, true)}<p>${t}</p></div>`;
const emptyGrid = () => `<div class="tdgrid">
<section class="tdc tdv">${cardHead("이용 고객 수", "기록 탭으로")}<div class="tdbig"><b>0</b><span>명</span><span class="tdvs">변동 없음</span></div><div class="tdchw">${emptyLine("표시할 방문 기록이 없어요.")}</div><div class="tdft"><span class="muted">최근 10영업일 방문 인원</span></div></section>
<section class="tdc tdg">${cardHead("오늘 제공된 물품", "기록 탭으로")}<div class="tdbig"><b>0</b><span>개</span><span class="tdvs">변동 없음</span></div>${emptyLine("기준일에 제공한 물품이 없어요. 제공을 등록하면 많이 나간 품목 3개가 보여요.")}</section>
<section class="tdc">${cardHead("승인 요청", "관리 탭으로")}${emptyLine("기다리는 승인 요청이 없어요.")}</section>
<section class="tdc">${cardHead("최근 상품 내역", "상품 탭으로")}${emptyLine("최근 추가하거나 고친 상품이 없어요. 상품을 등록하면 최근 6개가 여기에 보여요.")}</section>
${expCard()}<section class="tdc">${cardHead("알림", "알림 탭으로")}${emptyLine("확인할 알림이 없어요.")}${backupLine()}</section></div>${foot()}`;
/* 불러오는 중: 회색 자리 */
const sk = (w, h = 18) => `<i class="tdsk" style="width:${w};height:${h}px"></i>`;
const loadGrid = () => `<div class="tdgrid">
<section class="tdc tdv">${cardHead("이용 고객 수", "기록 탭으로")}${sk("180px", 48)}<div class="tdchw">${sk("100%", 200)}</div></section>
<section class="tdc tdg">${cardHead("오늘 제공된 물품", "기록 탭으로")}${sk("160px", 48)}${sk("100%", 28)}${sk("100%", 28)}${sk("100%", 28)}</section>
<section class="tdc">${cardHead("승인 요청", "관리 탭으로")}${sk("120px", 48)}${sk("100%", 26)}${sk("100%", 26)}${sk("100%", 26)}</section>
<section class="tdc">${cardHead("최근 상품 내역", "상품 탭으로")}${[1, 2, 3, 4, 5, 6].map(() => sk("100%", 22)).join("")}</section>
${expCard()}<section class="tdc">${cardHead("알림", "알림 탭으로")}${sk("120px", 40)}${sk("100%", 24)}${sk("100%", 24)}</section></div>`;



/* 오늘 설정 창 */
const setDlg = (on = {}) => `<div style="position:relative">${mk(1, "left:-12px;top:-10px")}${dialog("오늘 설정", `<p>내 오늘 화면에 더 보일 카드를 골라요. 다른 직원의 화면은 그대로예요.</p><div class="tdset" style="position:relative">${mk(2, "left:-46px;top:12px")}<p class="tdsub">늘 보이는 카드</p><p class="tdfix">이용 고객 수 · 오늘 제공된 물품 · ${on.staff ? "내 요청" : "승인 요청"} · 최근 상품 내역 · 임박 기준일 · 알림</p></div><div class="tdset" style="position:relative">${mk(3, "left:-46px;top:12px")}<p class="tdsub">더 볼 카드</p>${[["month", "이번 달 방문", "이번 달 온 고객 수와 지원 고객 대비 방문률"], ["idle", "오래 안 온 지원 고객", "지원 중인데 3개월 넘게 오지 않은 고객 수와 이름"], ["life", "이번 분기 생명사랑", "이번 분기에 생명사랑을 받은 고객 수"]].map(([k, t, d], n) => `<div class="tdopt${n === 0 && on.fo ? " fo" : ""}"><div><b>${t}</b><small>${d}</small></div>${sw(!!on[k], "")}</div>`).join("")}</div><div class="tdset" style="position:relative">${mk(4, "left:-46px;top:12px")}<p class="tdsub">카드 자리</p><div class="tdord"><span>오늘 화면에서 카드 제목 왼쪽 손잡이를 끌어 옮겨요.</span>${btn("처음 자리로", "s", { sm: 1, icon: "undo" })}</div></div>`, btn("취소", "s", { kb: ["Esc"] }) + btn("저장", "p", { kb: ["Ctrl", "Enter"] }), { x: 1, w: 600 })}</div>`;

/* 날짜 계산기(지금은 주석으로 숨김, #28). 살리면 임박 기준일 카드를 누를 때 열려요 */
const hidden = `<div class="k4 tdhid">${i("info", 18)}<span><b>지금은 주석으로 숨겨 둔 화면이에요(#28).</b> 살리면 오늘 화면의 임박 기준일 카드가 눌리고, 누르면 이렇게 열려요.</span></div>`;
const calcRes = (rows) => `<dl class="tdexp tdcr">${rows.map(([t, d, hi]) => `<div><dt>${t}</dt><dd class="${hi ? "hi" : ""}">${d}</dd></div>`).join("")}</dl>`;
const calcDlg = (o = {}) => {
  const base = o.noBase ? "" : "2026. 12. 18. (금)";
  const res = o.noBase ? [["제과/음료 <small>+20일</small>", "-"], ["식료/생필 <small>+30일</small>", "-"]] : [["제과/음료 <small>+20일</small>", "2027. 1. 7. (목)", 1], ["식료/생필 <small>+30일</small>", "2027. 1. 17. (일)", 1]];
  const custom = o.open
    ? `<div class="tdcc"><span class="tdct">${i("up", 16)}사용자 지정 계산</span><div class="tdcrow">${fld("더할 일수", o.days ?? "", { ph: "예: 45…", err: o.errDays, fo: o.foDays, w: 1 })}${btn("계산", "p", { kb: ["Enter"] })}</div>${o.result ? calcRes([[`${o.days}일 뒤`, o.result, 1]]) : ""}</div>`
    : `<div class="tdcc"><span class="tdct">${i("down", 16)}사용자 지정 계산</span></div>`;
  return `<div style="position:relative">${o.m ? mk(1, "left:-12px;top:-10px") : ""}${dialog("날짜 계산기", `<p>기준 날짜를 골라 며칠 뒤가 언제인지 계산해요.</p><div class="tdcrow" style="position:relative">${o.m ? mk(2, "left:-46px;top:30px") : ""}${fld("기준 날짜", base, { ph: "날짜 고르기", lead: "cal", err: o.errBase, fo: o.foBase, w: 1 })}${btn("오늘", "s")}</div><div style="position:relative">${o.m ? mk(3, "left:-46px;top:8px") : ""}${calcRes(res)}</div><div style="position:relative">${o.m ? mk(4, "left:-46px;top:4px") : ""}${custom}</div>`, btn("닫기", "s", { kb: ["Esc"], fo: !o.foBase && !o.foDays }), { x: 1, w: 560 })}</div>`;
};

const SCR = {};
SCR["TD-01"] = {
  name: "오늘", path: "/", who: "책임자 · 담당자", enter: "옆 줄 ‘오늘’. 앱을 열면 처음 보이는 화면",
  html: () => shell(grid({ m: 1 }), { mkDay: 9, mkSet: 12 }),
  extra: () => alt("담당자로 들어왔을 때: 요청 카드는 내 요청, 알림 카드는 내 요청 승인 · 거부 소식(백업 줄 없음)", shell(grid({ hover: -1, staff: 1 }), { staff: 1 }))
    + alt("지난밤 자동 백업이 실패했을 때(책임자)", shell(grid({ hover: -1, backupFail: 1 })))
    + alt("공휴일 목록을 받아오지 못했을 때: 맨 아래 한 줄 더", shell(grid({ hover: -1, noHoliday: 1 }))),
  items: [
    ["이용 고객 수", "기준일 방문 인원(큰 숫자)과 견준 날 대비. 카드 어디를 눌러도 기록 탭으로 가요."],
    ["방문 추이", "최근 10영업일 선 그래프. 아래에 날짜, 점에 마우스를 올리면 그날 인원. 기준일 점은 크게."],
    ["표로 보기", "그래프 대신 날짜 · 인원 표로 바꿔요. 그래프와 이 단추는 카드 이동과 따로 눌려요."],
    ["오늘 제공된 물품", "기준일에 나간 물품 수와 견준 날 대비. 카드를 누르면 기록 탭으로."],
    ["많이 나간 품목", "1 · 2 · 3위. 이름, 1위에 견준 막대, 개수."],
    ["최근 상품 내역", "최근 추가하거나 고친 상품 6개(이름 · 날짜). 카드를 누르면 상품 탭으로."],
    ["임박 기준일", "오늘, +20일(제과류 · 음료수), +30일(식료품 · 생필품). 누르는 곳은 없어요. 날짜 계산기는 #28대로 막아 뒀어요."],
    ["맨 아래 안내", "기준일 · 견준 날과 건너뛰는 날. 오른쪽에 손버릇."],
    ["기준일", "머리 줄 오른쪽에 한 번 더. 오늘이 영업일이 아니면 바로 앞 영업일이에요."],
    ["요청 카드(새로, 역할마다)", "책임자: ‘승인 요청’ 처리할 수와 가장 오래 기다린 3건(시각 · 유형 · 요청자 · 대상), 누르면 관리 → 승인 요청. 담당자: ‘내 요청’ 기다리는 수와 가장 오래 기다린 3건, 누르면 내 정보 → 내 요청."],
    ["알림 카드(새로, 역할마다)", "책임자: 확인 안 한 알림 수와 최근 2건, 아래에 지난밤 자동 백업 결과(됐으면 초록, 실패면 빨강과 다음 할 일). 누르면 관리 → 알림. 담당자: 내 요청이 승인되거나 거부된 소식(#47) 수와 최근 2건, 누르면 내 정보 → 내 요청. 백업 줄은 책임자만 봐요."],
    ["오늘 설정(새로)", "내 오늘 화면에 카드를 더 켜는 창(TD-05). 처음엔 아무것도 안 켜져 있어요."],
    ["손잡이(새로)", "카드 제목 왼쪽. 끌어서 다른 카드와 자리를 바꿔요(TD-06). 자리는 직원 계정마다 저장돼요."],
  ],
  states: [
    "기준일: 오늘이 영업일이면 오늘, 아니면 바로 앞 영업일. 견준 날은 그 앞 영업일. 영업일은 주말 · 공휴일 · 5월 1일을 뺀 날이에요(토요일에 열면 금요일 숫자).",
    "대비: ‘이전 대비 {N}명({%}%) 늘었어요’ 초록 위 화살표, ‘… 줄었어요’ 빨간 아래 화살표, 같으면 ‘변동 없음’. 견준 날이 0이면 %는 빼요.",
    "공휴일 목록을 못 받으면 맨 아래에 ‘공휴일 목록을 받아오지 못해 이번에는 주말과 근로자의 날만 건너뛰었어요.’",
    "역할에 따라 요청 카드와 알림 카드만 달라요. 숫자 카드 넷은 담당자도 같은 숫자를 봐요.",
    "카드 자리와 오늘 설정은 직원 계정마다 따로 저장돼요. 메인 PC를 여럿이 써도 PIN으로 들어온 사람의 배치로 보여요.",
    "알림 카드의 승인 · 거부 소식은 담당자가 내 정보 → 내 요청에서 그 요청을 열면 확인한 것으로 바뀌어요(#47).",
    "날짜 계산기 창(지금 앱의 임박 기준일 카드를 누르면 열림)은 #28에서 주석으로 막아요. 다시 살리면 이 카드가 눌리게 돼요.",
  ],
  why: "선 채로 오가며 보는 화면이라 숫자 두 개(오늘 온 사람, 나간 물품)를 가장 크게 두고, 방문 추이는 FHD 폭을 살려 날짜까지 함께 보이게 넓혔어요. 순위는 메달 그림 대신 숫자와 막대로 바꿔 차이가 한눈에 보이게 했어요.",
  flow: "예전 앱: 카드 4개 한 줄(이용 고객 수 + 그래프, 오늘 제공된 물품 Top 3, 최근 상품 내역, 임박 기준일 → 날짜 계산기). 지금 앱: 같은 카드 4개(2×2), 이전 대비, 표로 보기, 맨 아래 기준일 안내, 빈 · 불러오는 중 · 실패 문구. 그대로 따랐고, 화면 이름을 ‘오늘’로, 대비 문구를 해요체 한 문장으로, 계산기는 #28대로 막았어요.",
};
SCR["TD-02"] = {
  name: "방문 추이 표로 보기", path: "/", who: "책임자 · 담당자", enter: "TD-01 이용 고객 수 카드의 ‘표로 보기’",
  html: () => shell(grid({ table: 1, tableFo: 1, hover: -1 })),
  items: [
    ["방문 추이 표", "그래프와 같은 10영업일을 한 줄 표로. 기준일 칸은 굵게. 단추 이름이 ‘그래프로 보기’로 바뀌어요."],
  ],
  states: [
    "펼친 상태는 그 화면에서만 기억해요(다시 열면 그래프).",
    "방문 기록이 없으면 표 대신 ‘표시할 방문 기록이 없어요.’",
  ],
  why: "그래프는 흐름을, 표는 정확한 숫자를 볼 때 써요. 화면 낭독기로 듣는 사람도 표로 같은 숫자를 들을 수 있어요.",
  flow: "예전 앱: 없음(그래프만). 지금 앱: ‘표로 보기’ 접기(날짜 · 방문 인원 표). 접기 대신 같은 자리에서 그래프와 표를 바꾸게 했어요.",
};
SCR["TD-03"] = {
  name: "빈 상태 · 불러오기", path: "/", who: "책임자 · 담당자", enter: "기록이 아직 없을 때, 숫자를 불러오는 중이거나 못 불러왔을 때",
  html: () => shell(emptyGrid()),
  extra: () => alt("불러오는 중: 카드 자리에 회색 깜빡임", shell(loadGrid()))
    + alt("불러오지 못했을 때", shell(`<div class="tfill"><div class="tw scard">${errBox("오늘 기록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh", fo: 1 }))}</div></div>`)),
  items: [
    ["빈 카드", "카드는 그대로 두고 숫자는 0, 대비는 ‘변동 없음’. 그래프 · 순위 · 최근 상품 자리에 무엇을 하면 채워지는지 한 줄."],
  ],
  states: [
    "방문 그래프: ‘표시할 방문 기록이 없어요.’",
    "많이 나간 품목: ‘기준일에 제공한 물품이 없어요. 제공을 등록하면 많이 나간 품목 3개가 보여요.’",
    "최근 상품: ‘최근 추가하거나 고친 상품이 없어요. 상품을 등록하면 최근 6개가 여기에 보여요.’",
    "불러오는 중: 카드 틀은 먼저 그리고 숫자 자리만 회색으로. 임박 기준일은 서버 없이 계산해서 바로 보여요.",
    "못 불러옴: 다른 탭과 같은 빨간 상자 ‘오늘 기록을 불러오지 못했어요’ + ‘다시 불러오기’.",
  ],
  why: "처음 설치한 날에는 모든 카드가 비어 있어요. 빈 카드가 다음에 무엇을 하면 되는지 알려 주도록 했어요.",
  flow: "예전 앱: ‘표시할 방문 데이터가 없습니다’ 등 합쇼체. 지금 앱: 세 빈 문구, 회색 깜빡이는 자리, 위 상자 ‘대시보드 숫자를 불러오지 못했어요.’ + ‘다시 불러오기’. 실패는 4판 공통 빨간 상자로, 이름은 ‘오늘’로 맞췄어요.",
};

SCR["TD-04"] = {
  name: "날짜 계산기(숨김)", path: "/", who: "책임자 · 담당자", enter: "지금은 없음(#28에서 주석으로 숨김). 살리면 TD-01 임박 기준일 카드를 누를 때",
  html: () => hidden + shell(grid({ hover: -1, exp: { calc: 1, fo: 1 } }), { overlay: calcDlg({ m: 1 }) }),
  extra: () => alt("사용자 지정 계산을 펼치고 계산했을 때", shell(grid({ hover: -1, exp: { calc: 1 } }), { overlay: calcDlg({ open: 1, days: "45", result: "2027. 2. 1. (월)" }) }))
    + alt("더할 일수가 맞지 않을 때", shell(grid({ hover: -1, exp: { calc: 1 } }), { overlay: calcDlg({ open: 1, days: "5000", errDays: "더할 일수를 0에서 3,650 사이의 정수로 적어 주세요.", foDays: 1 }) }))
    + alt("기준 날짜를 비웠을 때", shell(grid({ hover: -1, exp: { calc: 1 } }), { overlay: calcDlg({ noBase: 1, open: 1, days: "45", errBase: "기준 날짜를 골라 주세요.", foBase: 1 }) })),
  items: [
    ["계산기 창", "제목과 한 줄 설명, 오른쪽 위 닫기. 열 때마다 기준 날짜가 오늘로 돌아가요."],
    ["기준 날짜", "날짜 칸(4판 공통 달력)과 ‘오늘’ 단추."],
    ["바로 계산", "제과/음료 +20일, 식료/생필 +30일. 기준 날짜가 잘못되면 ‘-’."],
    ["사용자 지정 계산", "접어 둔 칸. 펼치면 ‘더할 일수’(0~3,650)와 ‘계산’(Enter), 아래에 결과 날짜."],
  ],
  states: [
    "오류: ‘기준 날짜를 골라 주세요.’ ‘더할 일수를 0에서 3,650 사이의 정수로 적어 주세요.’(그 칸 아래 빨간 글)",
    "닫기: ‘닫기’ 단추나 Esc. 닫으면 초점이 임박 기준일 카드로 돌아가요.",
    "살리는 법: #28에서 남긴 주석을 풀면 카드가 다시 눌리고 이 창이 열려요. 카드 제목 옆에 ‘날짜 계산기 >’, 아래 문구에 ‘누르면 다른 날로 계산할 수 있어요.’가 다시 붙어요.",
  ],
  why: "쓰는 사람이 드물어 숨기기로 했지만, 다시 필요하면 바로 살릴 수 있게 4판 모양으로 미리 그려 뒀어요. 다른 창과 같은 칸 · 단추 모양이에요.",
  flow: "예전 앱: 날짜 계산기 창(기준 날짜 달력 + 오늘, +20 · +30일, 사용자 지정 계산, 닫기 · 바깥 클릭 · Esc). 지금 앱: 같은 내용, 해요체 문구와 오류 문구, 닫으면 카드로 초점. 그대로 따랐고, #28대로 지금은 숨겨요.",
};

SCR["TD-05"] = {
  name: "오늘 설정", path: "/", who: "책임자 · 담당자", enter: "TD-01 머리 줄 오른쪽 ‘오늘 설정’",
  html: () => shell(grid({ hover: -1 }), { setFo: 1, overlay: setDlg({ fo: 1 }) }),
  extra: () => alt("담당자가 열었을 때: 늘 보이는 카드에 ‘내 요청’", shell(grid({ hover: -1, staff: 1 }), { staff: 1, overlay: setDlg({ staff: 1 }) }))
    + alt("세 카드를 모두 켰을 때: 맨 아래 한 줄로(그래프는 낮게)", shell(grid({ hover: -1, x: ["month", "idle", "life"] })))
    + alt("하나만 켰을 때(오래 안 온 지원 고객)", shell(grid({ hover: -1, x: ["idle"] })))
    + alt("담당자가 두 카드를 켰을 때: 그 담당자 화면에만", shell(grid({ hover: -1, staff: 1, x: ["month", "life"] }), { staff: 1, toast: K4.toast("오늘 설정을 저장했어요.") })),
  items: [
    ["오늘 설정 창", "직원 계정마다 저장돼요. 메인 PC를 여럿이 써도 PIN으로 들어온 사람의 설정으로 보여요. 다른 PC에서 들어와도 같아요."],
    ["늘 보이는 카드", "끌 수 없는 여섯 카드 이름을 한 줄로. 요청 카드는 들어온 사람 역할대로 책임자는 ‘승인 요청’, 담당자는 ‘내 요청’ 하나만 적어요."],
    ["더 볼 카드", "이번 달 방문 · 오래 안 온 지원 고객 · 이번 분기 생명사랑. 처음엔 모두 꺼짐. 켜면 오늘 화면 맨 아래에 한 줄로 붙어요. ‘저장’(Ctrl+Enter) · ‘취소’(Esc)."],
    ["카드 자리", "끌어 옮기는 법 한 줄과 ‘처음 자리로’ 단추."],
  ],
  states: [
    "이번 달 방문: 기준일이 든 달의 방문 수와 방문률(월간 방문 ÷ 지원 고객 수). 기록 탭 카드와 같은 계산. 누르면 기록 탭.",
    "오래 안 온 지원 고객: 상태가 지원이고 마지막 방문(없으면 등록일)이 3개월을 넘은 고객 수와 앞 세 명 이름. 누르는 곳은 없어요. 담당자에게도 지원 고객만 세니 그대로 보여요.",
    "이번 분기 생명사랑: 이번 분기에 생명사랑으로 제공한 고객 수. 누르면 기록 탭 생명사랑 제공 현황.",
    "켜면 위 카드들이 조금 낮아지고 방문 그래프 높이가 줄어서 한 화면에 그대로 들어가요.",
    "카드 자리: 순서는 여기서 바꾸지 않고 오늘 화면에서 끌어 옮겨요(TD-06). ‘처음 자리로’를 누르고 저장하면 처음 배치로 돌아가요.",
    "저장함: 위 알림 ‘오늘 설정을 저장했어요.’",
  ],
  why: "현장에 따라 필요한 숫자가 달라서, 넣지 않기로 한 후보도 버리지 않고 골라 켤 수 있게 했어요. 기본은 꺼 두어 처음 보는 화면은 단순하게 두었어요.",
  flow: "예전 앱 · 지금 앱: 없음. 4판에서 새로(12. 20. 결정, #49). 이름은 화면 이름을 따라 ‘오늘 설정’. 이번 달 방문 · 방문률은 지금 앱 기록 탭의 월간 방문 카드와 같은 계산이에요.",
};

SCR["TD-06"] = {
  name: "카드 자리 옮기기", path: "/", who: "책임자 · 담당자", enter: "TD-01 카드 제목 왼쪽 손잡이를 끌거나, 카드를 고른 채 Alt+화살표",
  html: () => shell(grid({ hover: -1, drag: { from: "noti", to: "req" }, mDrag: 1 })),
  extra: () => alt("놓은 뒤: 두 카드가 자리를 바꾸고 위에 알림", shell(grid({ hover: -1, order: ["visit", "give", "noti", "recent", "exp", "req"] }), { toast: K4.toast("카드 자리를 바꿨어요.") }))
    + alt("크기가 다른 자리로 옮겼을 때: 카드가 자리에 맞춰요(이용 고객 수를 가운데로)", shell(grid({ hover: -1, order: ["give", "visit", "req", "recent", "exp", "noti"] })))
    + alt("키보드로: 카드를 고른 채 Alt+화살표(최근 상품 내역을 오른쪽으로)", shell(grid({ hover: -1, order: ["visit", "give", "req", "exp", "recent", "noti"], foCard: "recent" }), { toast: K4.toast("카드 자리를 바꿨어요.") }))
    + alt("더 볼 카드도 아래 줄 안에서 옮겨요", shell(grid({ hover: -1, x: ["life", "month", "idle"] }))),
  items: [
    ["집어 든 카드", "손잡이를 누른 채 끌면 카드가 살짝 떠서 손을 따라와요. 원래 자리에는 점선 ‘원래 자리’."],
    ["놓을 자리", "다른 카드 위에 오면 그 카드에 초록 점선과 ‘놓으면 이 카드와 자리를 바꿔요’. 놓으면 두 카드가 자리를 바꿔요."],
  ],
  states: [
    "자리 크기는 그대로예요(왼쪽 위가 가장 넓고 위 줄이 높아요). 옮긴 카드가 그 자리에 맞춰 그래프 높이 · 목록 줄 수를 줄이거나 늘려요.",
    "위 여섯 카드끼리, 아래 줄 더 볼 카드끼리만 바꿔요. 다른 줄 위에서는 놓을 자리 표시가 안 나오고, 놓으면 원래 자리로 돌아가요.",
    "Esc를 누르거나 화면 밖에서 놓으면 옮기지 않아요.",
    "키보드: Tab으로 카드를 고르고 Alt+←→↑↓로 그 방향 카드와 자리를 바꿔요. 초점은 옮긴 카드에 그대로.",
    "놓으면 바로 저장하고 위 알림 ‘카드 자리를 바꿨어요.’ 직원 계정마다 따로 저장돼서, 메인 PC에서 다른 직원이 PIN으로 들어오면 그 사람 배치로 보여요.",
    "처음 배치로 돌리려면 오늘 설정의 ‘처음 자리로’(TD-05).",
    "끄는 중에는 카드를 눌러 탭으로 가지 않아요. 손잡이가 아닌 곳을 누르면 지금처럼 그 탭으로 가요.",
  ],
  why: "사람마다 먼저 보는 숫자가 달라서 끌어서 바로 바꾸게 했어요. 카드를 누르면 탭으로 가는 동작과 헷갈리지 않게 손잡이로만 집고, 키보드 흐름(C안)을 위해 Alt+화살표로도 같은 일을 하게 했어요.",
  flow: "예전 앱 · 지금 앱: 없음(카드 자리 고정). 4판에서 새로(12. 20. 결정, #49).",
};

const ORDER = ["TD-01", "TD-02", "TD-03", "TD-04", "TD-05", "TD-06"];
function page(id) {
  const s = SCR[id];
  const k = ORDER.indexOf(id);
  const nav = `<div class="snav">${k > 0 ? `<a href="${ORDER[k - 1]}.html">← ${ORDER[k - 1]} ${SCR[ORDER[k - 1]].name}</a>` : `<a href="components.html">← 공통 조각</a>`}<a href="today.html">오늘 목차</a>${k < ORDER.length - 1 ? `<a href="${ORDER[k + 1]}.html">${ORDER[k + 1]} ${SCR[ORDER[k + 1]].name} →</a>` : `<a href="prv.html">창구 목차 →</a>`}</div>`;
  return `<div class="spec4">${nav}
<div class="k4 smeta"><div><span class="sid">${id}</span><h1>${s.name}</h1></div><dl><div><dt>경로</dt><dd>${s.path}</dd></div><div><dt>쓰는 사람</dt><dd>${s.who}</dd></div><div><dt>들어오는 길</dt><dd>${s.enter}</dd></div></dl></div>
${s.html()}
${(typeof s.extra === "function" ? s.extra() : s.extra) || ""}
<div class="k4 sbody"><section><h2>항목 설명</h2><table class="st">${s.items.map(([t, d], x) => `<tr><td><b class="mk st">${x + 1}</b></td><th>${t}</th><td>${d}</td></tr>`).join("")}</table></section>
<section><h2>상태와 문구</h2><ul>${s.states.map((x) => `<li>${x}</li>`).join("")}</ul></section>
<section class="two"><div><h2>고른 까닭</h2><p>${s.why}</p></div><div><h2>빠지지 않게 확인한 흐름</h2><p>${s.flow}</p></div></section></div>
${nav}</div>`;
}
function index() {
  return `<div class="spec4"><div class="snav"><a href="components.html">← 공통 조각</a><span></span><a href="prv.html">창구 목차 →</a></div><div class="k4 smeta"><div><span class="sid">오늘</span><h1>오늘 화면 · 4판</h1></div><dl><div><dt>크기</dt><dd>FHD 1920×1080 모니터에서 크롬을 최대화했을 때 앱이 쓰는 1920×950</dd></div><div><dt>흐름</dt><dd>앱을 열면 처음 보이는 화면. 카드 넷이 기록 · 상품 탭으로 가는 입구예요. Tab으로 옮기고 Enter로 열어요</dd></div><div><dt>예시</dt><dd>숫자 · 상품 이름은 모두 지어낸 값</dd></div></dl></div>
<div class="k4 sidx">${ORDER.map((id) => `<a href="${id}.html"><span class="sid">${id}</span><b>${SCR[id].name}</b><small>${SCR[id].enter}</small></a>`).join("")}</div></div>`;
}

const CSS = `
.k4 .tdday{margin:0 0 12px;font-size:15px;color:var(--mut)}.k4 .tdday b{color:var(--ink);font-weight:700}
.k4 .tdgrid{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr);grid-template-rows:minmax(0,1.3fr) minmax(0,1fr);gap:14px}
.k4 .tdc{position:relative;background:var(--surface);border-radius:16px;box-shadow:0 1px 2px var(--shadow);padding:20px 26px 20px;display:flex;flex-direction:column;gap:12px;min-height:0}
.k4 .tdc.fo{box-shadow:0 0 0 2.5px var(--pine),0 0 0 6px var(--glow)}
.k4 .tdh{display:flex;align-items:center;justify-content:space-between}.k4 .tdh h3{margin:0;font-size:18px;font-weight:800;color:var(--forest)}
.k4 .tdht{display:inline-flex;align-items:center;gap:8px;margin-left:-12px}.k4 .tdgrip{display:inline-flex;width:14px;justify-content:center;fill:var(--mut2);opacity:.7}.k4 .tdx .tdht{gap:6px}
.k4 .tdslot{position:relative;min-height:0;display:flex}.k4 .tdslot>.tdc{flex:1}
.k4 .tdtgt>.tdc{box-shadow:none;background:var(--mint2)}.k4 .tdtgt>.tdc>*{opacity:.35}.k4 .tdtgt::after{content:"";position:absolute;inset:0;border-radius:16px;border:2.5px dashed var(--pine);pointer-events:none}
.k4 .tdtl{position:absolute;left:50%;top:74px;transform:translateX(-50%);z-index:2;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:10px;background:var(--forest);color:var(--on);font-size:14px;font-weight:700;white-space:nowrap}
.k4 .tdlift{inset:0;z-index:5;display:flex;transform:translate(-30px,128px) rotate(-1.5deg);height:72%}.k4 .tdlift>.tdc{flex:1;overflow:hidden;box-shadow:0 22px 48px var(--shadow4),0 0 0 2px var(--pine)}.k4 .tdlift .tdgrip{fill:var(--pine);opacity:1}
.k4 .tdcur{position:absolute;left:4px;top:22px;fill:var(--ink);stroke:var(--surface);stroke-width:1.6;stroke-linejoin:round}
.k4 .tdhole{border-radius:16px;border:2px dashed var(--line);display:flex;align-items:center;justify-content:center;font-size:14px;color:var(--mut2)}
.k4 .tdord{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 10px 10px 14px;border-radius:11px;background:var(--surface2);font-size:14px;color:var(--ink2)}
.k4 .tdgo{display:inline-flex;align-items:center;gap:2px;font-size:13.5px;font-weight:600;color:var(--mut)}
.k4 .tdbig{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}.k4 .tdbig b{font-size:52px;line-height:1.1;font-weight:800;letter-spacing:-.03em;color:var(--ink);font-variant-numeric:tabular-nums}.k4 .tdbig>span:not(.tdvs){font-size:20px;font-weight:700;color:var(--ink2)}
.k4 .tdvs{margin-left:14px;align-self:center;display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 12px;border-radius:9px;background:var(--chip);font-size:14px;font-weight:700;color:var(--mut)}
.k4 .tdvs.up{background:var(--mint);color:var(--pine)}
.k4 .tdchw{position:relative;flex:1;min-height:0;display:flex;flex-direction:column}
.k4 .tdch{width:100%;height:260px;display:block}.k4 .tda{fill:var(--mint)}.k4 .tdl{fill:none;stroke:var(--pine);stroke-width:2.5;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.k4 .tdp{fill:var(--surface);stroke:var(--pine);stroke-width:2;vector-effect:non-scaling-stroke}.k4 .tdp.on{fill:var(--pine)}
.k4 .tdx{display:flex;justify-content:space-between;padding:4px 12px 0;font-size:12.5px;color:var(--mut2);font-variant-numeric:tabular-nums}
.k4 .tdtip{position:absolute;width:104px;height:34px;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:9px;background:var(--forest);color:var(--on);font-size:13px;box-shadow:0 4px 14px var(--shadow2)}
.k4 .tdft{display:flex;align-items:center;justify-content:space-between;font-size:13.5px}
.k4 .tdtb{flex:1;display:flex;align-items:center}.k4 .tdtb .t{width:100%}.k4 .tdtb th{font-size:13px}.k4 .tdtb td{font-size:16px;font-variant-numeric:tabular-nums}.k4 .tdtb td.last{font-weight:800;color:var(--forest)}
.k4 .tdsub{margin:0;font-size:13.5px;color:var(--mut)}
.k4 .tdtopw{flex:1;display:flex;flex-direction:column;justify-content:center}.k4 .tdtop{margin:14px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:22px}
.k4 .tdtop li{display:grid;grid-template-columns:30px 120px 1fr 56px;align-items:center;gap:12px;font-size:16.5px}
.k4 .tdr{width:28px;height:28px;border-radius:8px;background:var(--forest);color:var(--on);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800}
.k4 .tdtop li:nth-child(n+2) .tdr{background:var(--chip);color:var(--forest)}
.k4 .tdbar{height:10px;border-radius:5px;background:var(--surface2);overflow:hidden}.k4 .tdbar i{display:block;height:100%;border-radius:5px;background:var(--leaf)}
.k4 .tdn{text-align:right;font-weight:700;font-variant-numeric:tabular-nums}
.k4 .tdrec{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;column-gap:28px}
.k4 .tdrec li{display:flex;justify-content:space-between;align-items:center;height:52px;border-bottom:1px solid var(--line2);font-size:16px}.k4 .tdrec li b{font-weight:600}.k4 .tdrec .muted{font-size:13.5px;font-variant-numeric:tabular-nums}
.k4 .tdexp{margin:2px 0 0;display:flex;flex-direction:column;gap:10px}
.k4 .tdexp div{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;border-radius:12px;background:var(--surface2)}
.k4 .tdexp dt{font-size:15px;color:var(--ink2)}.k4 .tdexp dt small{margin-left:6px;font-size:12.5px;color:var(--mut)}
.k4 .tdexp dd{margin:0;font-size:17px;font-weight:700;font-variant-numeric:tabular-nums}.k4 .tdexp dd.hi{color:var(--carrotink)}
.k4 .tdnote{margin:0;display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--mut)}.k4 .tdnote .ic{flex:none;color:var(--pine)}
.k4 .tdkey{margin-left:auto;display:inline-flex;align-items:center;gap:5px}
.k4 .tdemp{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center}.k4 .tdemp p{margin:0;max-width:380px;font-size:14.5px;color:var(--mut);line-height:1.55}
.k4 .tdvs.y{background:var(--warnbg2);color:var(--warn)}
.k4 .tdbig.sm b{font-size:40px}
.k4 .tdrq{margin:0;padding:0;list-style:none;display:flex;flex-direction:column}.k4 .tdrq li{display:grid;grid-template-columns:104px auto 1fr;align-items:center;gap:10px;height:46px;border-bottom:1px solid var(--line2);font-size:15px}.k4 .tdrq li .nw{font-size:13.5px;color:var(--mut)}.k4 .tdrq li b{font-weight:600;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.k4 .tdal{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}.k4 .tdal li{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;font-size:14.5px;line-height:1.45}.k4 .tdal li .muted{font-size:13px;font-variant-numeric:tabular-nums}
.k4 .tdbk{margin:auto 0 0;display:flex;align-items:flex-start;gap:8px;padding:10px 12px;border-radius:11px;background:var(--mint2);color:var(--pine);font-size:13.5px;line-height:1.45}.k4 .tdbk .ic{flex:none;margin-top:1px}.k4 .tdbk.bad{background:var(--redbg);color:var(--red)}
.k4 .tdhr{display:flex;align-items:center;gap:16px;margin:0 0 8px}.k4 .tdhr .tdday{margin:0}
.k4 .tdgrid.withx{grid-template-rows:minmax(0,1.25fr) minmax(0,1fr)}.k4 .tdgrid.withx .tdc{padding-top:16px;padding-bottom:16px;gap:10px}.k4 .tdgrid.withx .tdbig b{font-size:44px}.k4 .tdgrid.withx .tdrq li{height:40px}.k4 .tdgrid.withx .tdrec li{height:44px}.k4 .tdgrid.withx .tdtop{gap:14px}.k4 .tdgrid.withx .tdexp{gap:8px}.k4 .tdgrid.withx .tdexp div{padding:8px 16px}
.k4 .tdxs{display:grid;gap:14px;flex:none}
.k4 .tdx{padding:14px 22px;gap:6px}.k4 .tdx .tdh h3{font-size:16px}
.k4 .tdxr{display:flex;align-items:baseline;gap:6px}.k4 .tdxr b{font-size:32px;line-height:1.1;font-weight:800;font-variant-numeric:tabular-nums}.k4 .tdxr>span:not(.tdvs):not(.tdxn){font-size:16px;font-weight:700;color:var(--ink2)}.k4 .tdxr .tdvs{height:26px;font-size:13px}.k4 .tdxn{margin-left:12px;font-size:14.5px;color:var(--ink2);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.k4 .tdset{display:flex;flex-direction:column;gap:8px}.k4 .tdfix{margin:0;padding:10px 14px;border-radius:11px;background:var(--surface2);font-size:14px;color:var(--ink2);line-height:1.55}
.k4 .tdopt{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 16px;border-radius:12px;background:var(--surface2)}.k4 .tdopt.fo{background:var(--surface);box-shadow:0 0 0 2px var(--pine),0 0 0 5px var(--glow)}.k4 .tdopt b{display:block;font-size:15.5px}.k4 .tdopt small{display:block;margin-top:2px;font-size:13px;color:var(--mut)}
.k4 .tdsk{display:block;border-radius:8px;background:var(--surface2)}
.k4.tdhid{width:1280px;margin:16px auto 0;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:14px 18px;border-radius:14px;background:var(--warnbg);color:var(--warn2);font-size:15px}.k4.tdhid b{font-weight:800}
.k4 .tdcrow{display:flex;align-items:flex-start;gap:10px}.k4 .tdcrow .b{height:46px;margin-top:25.5px}
.k4 .tdcr{margin:0}.k4 .tdcr div{padding:10px 16px}
.k4 .tdcc{display:flex;flex-direction:column;gap:12px;padding-top:12px;border-top:1px solid var(--line2)}
.k4 .tdct{display:inline-flex;align-items:center;gap:6px;font-size:14.5px;font-weight:700;color:var(--forest)}
`;
return { SCR, ORDER, page, index, CSS };
})();
