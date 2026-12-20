/* FoodBank POS 4판 공통 조각. 운영 중인 예전 앱의 손버릇 위에 C 키보드 흐름·푸드뱅크 색을 얹는다 */
const K4 = (() => {
const P = {
  x: '<path d="M18 6 6 18M6 6l12 12"/>', down: '<path d="m6 9 6 6 6-6"/>', up: '<path d="m6 15 6-6 6 6"/>',
  left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', first: '<path d="m11 17-5-5 5-5M18 17l-5-5 5-5"/>', last: '<path d="m13 17 5-5-5-5M6 17l5-5-5-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>', plus: '<path d="M5 12h14M12 5v14"/>', minus: '<path d="M5 12h14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', alert: '<path d="M10.3 4.1 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.1a2 2 0 0 0-3.4 0Z"/><path d="M12 9.5v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5M12 8h.01"/>', trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M8 8v8M12 8v8M16 8v8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>', vol: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', sort: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>', lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>', box: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>', refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/>', cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', print: '<path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="7" rx="1"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>', unplug: '<path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.8M19 13a10 10 0 0 0-2-1.5M2 8.8a15 15 0 0 1 4.2-2.7M22 8.8A15 15 0 0 0 11 5"/><path d="M12 20h.01"/>', bars: '<path d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14"/>',
};
const i = (n, s = 18, c = "") => `<svg class="ic ${c}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const kb = (...ks) => ks.map((x) => `<kbd>${x}</kbd>`).join("");
const btn = (t, v = "s", o = {}) => `<span class="b ${v}${o.sm ? " sm" : ""}${o.lg ? " lg" : ""}${o.off ? " off" : ""}${o.fo ? " fo" : ""}${o.hov ? " hov" : ""}${o.act ? " act" : ""}${o.busy ? " busy" : ""}">${o.busy ? '<span class="spin"></span>' : o.icon ? i(o.icon, o.sm ? 16 : 18) : ""}<span>${t}</span>${o.kb ? `<span class="bk">${kb(...o.kb)}</span>` : ""}</span>`;
const ib = (n, label, v = "") => `<span class="ib ${v}" title="${label}" aria-label="${label}">${i(n, 18)}</span>`;
const tag = (t, v = "") => `<span class="tg ${v}">${t}</span>`;
/* 입력 칸: 옅은 채움만, 선 없음 */
const fld = (label, val, o = {}) => `<div class="f" style="flex:${o.w || 1} 1 0">${label ? `<label>${label}${o.opt ? ' <span class="opt">비워도 돼요</span>' : ""}</label>` : ""}<div class="in${val ? "" : " ph"}${o.err ? " bad" : ""}${o.fo ? " fo" : ""}${o.ro ? " ro" : ""}${o.big ? " big" : ""}${o.off ? " off" : ""}">${o.lead ? i(o.lead, o.big ? 24 : 18, "lead") : ""}<span class="v">${val || o.ph || ""}</span>${o.fo && !o.big ? '<span class="caret"></span>' : ""}${o.trail || ""}</div>${o.err ? `<small class="er">${i("alert", 14)}${o.err}</small>` : o.hint ? `<small>${o.hint}</small>` : ""}</div>`;
const dd = (label, val, o = {}) => fld(label, val, { ...o, trail: i("down", 18, "lead") });
const chk = (on, t) => `<span class="ck${on ? " on" : ""}"><i>${on ? i("check", 14) : ""}</i>${t}</span>`;
const sw = (on, t) => `<span class="swr"><span class="sw${on ? " on" : ""}"></span>${t}</span>`;
const seg = (xs, cur = 0) => `<span class="seg">${xs.map((x, n) => `<span class="${n === cur ? "on" : ""}">${x}</span>`).join("")}</span>`;
const CAT = { 곡물: "var(--cat-grain)", 음료: "var(--cat-drink)", 통조림: "var(--cat-can)", 면: "var(--cat-noodle)", 신선: "var(--cat-fresh)", 생필품: "var(--cat-daily)" };
function giftbox(s = 22, outline = false) {
  const c = outline ? ["none", "none", "none", "none"] : ["var(--cat-can)", "var(--cat-drink)", "var(--cat-grain)", "var(--cat-fresh)"];
  const st = outline ? ";stroke:var(--logo-line);stroke-width:1.6px" : "";
  return `<svg class="gb" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="9.5" height="9.5" rx="1.6" style="fill:${c[0]}${st}"/><rect x="12.5" y="2" width="9.5" height="9.5" rx="1.6" style="fill:${c[1]}${st}"/><rect x="2" y="12.5" width="9.5" height="9.5" rx="1.6" style="fill:${c[2]}${st}"/><rect x="12.5" y="12.5" width="9.5" height="9.5" rx="1.6" style="fill:${c[3]}${st}"/></svg>`;
}
function pointBox(parts, max = 30, o = {}) {
  const cells = [];
  for (const [, p, c] of parts) for (let n = 0; n < Math.ceil(p); n++) cells.push({ c, half: n === Math.ceil(p) - 1 && p % 1 !== 0 });
  const used = parts.reduce((a, [, p]) => a + p, 0);
  const html = Array.from({ length: Math.max(max, cells.length) }, (_, n) => {
    const x = cells[n];
    const ob = o.orig && n === o.orig - 1 ? " ob" : "";
    if (!x) return `<i class="${ob}"></i>`;
    return `<i class="${n >= max ? "over" : "on"}${ob}" style="--c:${x.c}${x.half ? ";--h:50%" : ""}"></i>`;
  }).join("");
  return `<div class="pbox${o.line ? " line" : ""}" role="img" aria-label="${max}점 중 ${used}점">${html}</div>`;
}
const ct = (n) => `<span class="ct" style="--c:${CAT[n]}">${n}</span>`;
const legend = (parts) => `<div class="leg">${parts.map(([n, p, c]) => `<span style="--c:${c}">${n} ${p}점</span>`).join("")}</div>`;
const scoreCard = (parts, o = {}) => {
  const used = parts.reduce((a, [, p]) => a + p, 0);
  const over = used > 30;
  return `<div class="score${over ? " over" : ""}"><div class="sh"><span class="sn">${used}<small> / 30점</small></span>${over ? tag(`${used - 30}점 넘음`, "r") : tag(`${30 - used}점 남음`, "g")}</div>${pointBox(parts)}${legend(parts)}</div>`;
};
const tr = (cells, cls = "") => `<tr class="${cls}">${cells.map((c) => (typeof c === "string" ? `<td>${c}</td>` : `<td class="${c[1]}">${c[0]}</td>`)).join("")}</tr>`;
const th = (h, o = {}) => `<th class="${o.num ? "num" : ""}${o.sort ? " srt" : ""}">${h}${o.sort ? i(o.sort === "up" ? "up" : "down", 14) : ""}</th>`;
const table = (heads, rows, foot = "") => `<div class="tw"><table class="t"><thead><tr>${heads.map((h) => (typeof h === "string" ? th(h) : th(h[0], h[1]))).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>${foot ? `<div class="tf">${foot}</div>` : ""}</div>`;
const pager = (cur = 2, total = 7) => `<span class="pgr">${ib("first", "맨 처음")}${ib("left", "이전 쪽")}${[1, 2, 3, 4, 5].slice(0, Math.min(5, total)).map((n) => `<span class="pn${n === cur ? " on" : ""}">${n}</span>`).join("")}${ib("right", "다음 쪽")}${ib("last", "맨 끝")}<span class="muted">${total}쪽</span></span>`;
const empty = (title, body, action = "") => `<div class="empty">${giftbox(44, true)}<b>${title}</b><p>${body}</p>${action}</div>`;
const errBox = (title, body, action = "") => `<div class="errb" role="alert"><span class="eic">${i("unplug", 28)}</span><b>${title}</b><p>${body}</p>${action}</div>`;
const note = (t, v = "", icon = "info") => `<p class="nt ${v}">${i(icon, 18)}<span>${t}</span></p>`;
const toast = (t, v = "", o = {}) => `<div class="toast ${v}">${i(v === "r" ? "alert" : "check", 18)}<span>${t}</span>${o.close ? ib("x", "닫기", "tx") : ""}</div>`;
const dialog = (title, body, foot, o = {}) => `<div class="dlg${o.d ? " d" : ""}" style="width:${o.w || 440}px"><div class="dh"><h3>${title}</h3>${o.x ? ib("x", "닫기") : ""}</div><div class="db">${body}</div><div class="df">${foot}</div></div>`;

/* 색 묶음(토큰): [이름, 값, 무리, 쓰는 곳]. 모든 색은 이 이름으로만 써요. 다크 모드는 같은 이름에 값만 다른 묶음을 하나 더 두면 돼요 */
const TOKENS = [
  ["bg", "#F3F6EE", "면", "앱 바탕"],
  ["band", "#E4EEDC", "면", "띠 · 머리 줄 바탕"],
  ["surface", "#FFFFFF", "면", "카드 · 판 · 표"],
  ["surface2", "#F4F7F1", "면", "판 안의 옅은 상자"],
  ["surface3", "#FAFBF8", "면", "아주 옅은 줄 바탕"],
  ["fill", "#EEF3EA", "면", "입력 칸"],
  ["fillh", "#E6EDE1", "면", "입력 칸에 마우스"],
  ["chip", "#ECEFE8", "면", "기본 꼬리표 · 조각"],
  ["btn", "#ECEDEA", "면", "보조 단추"],
  ["btnh", "#E2E4DF", "면", "보조 단추에 마우스"],
  ["btnp", "#D7DAD3", "면", "보조 단추 누름"],
  ["off", "#F5F6F4", "면", "못 누르는 단추"],
  ["line", "#DCE3D5", "선", "테두리 · 나눔 줄"],
  ["line2", "#EDF1E9", "선", "옅은 나눔 줄"],
  ["line3", "#C9D3C2", "선", "진한 테두리 · 키 모양"],
  ["ink", "#1B1F1A", "글자", "본문"],
  ["ink2", "#30362E", "글자", "본문 중 조금 옅게"],
  ["mut", "#5F625C", "글자", "설명 · 머리글"],
  ["mut2", "#8C9188", "글자", "덜 중요한 숫자 · 날짜"],
  ["ph", "#686D64", "글자", "칸 안 자리표시"],
  ["under", "#7A8673", "글자", "칸 밑줄"],
  ["dis", "#A2A69E", "글자", "못 누르는 글자"],
  ["dis2", "#C3C9BE", "글자", "고를 수 없는 날짜"],
  ["on", "#FFFFFF", "글자", "진한 바탕 위 글자"],
  ["forest", "#163D20", "브랜드", "주 단추 · 옆 줄 · 제목"],
  ["forest2", "#21512C", "브랜드", "옆 줄 고른 메뉴"],
  ["forest3", "#0F2E17", "브랜드", "주 단추에 마우스"],
  ["forest4", "#0A2311", "브랜드", "주 단추 누름"],
  ["pine", "#237A33", "브랜드", "초점 · 선택 · 켜짐"],
  ["leaf", "#40AD49", "브랜드", "지금 메뉴 표시"],
  ["mint", "#E7F4E5", "브랜드", "고른 줄 · 좋은 상태"],
  ["mint2", "#EEF7E6", "브랜드", "바꿀 값 · 승인 상자"],
  ["sprout", "#EEF5C7", "브랜드", "기간 칠하기 · 고른 줄"],
  ["carrot", "#F7941C", "상태", "처리할 일 수 · 주의"],
  ["carrotbg", "#FFEBD3", "상태", "주의 꼬리표 바탕"],
  ["carrotink", "#8A4A00", "상태", "주의 꼬리표 글자"],
  ["yolk", "#FFDD00", "상태", "노란 강조"],
  ["warnbg", "#FFF3B0", "상태", "경고 띠 바탕"],
  ["warnbg2", "#FFF8DB", "상태", "옅은 경고 · 대기"],
  ["warn", "#6B5300", "상태", "경고 글자"],
  ["warn2", "#4A3A00", "상태", "경고 진한 글자"],
  ["red", "#B33A12", "상태", "오류 · 지우기"],
  ["red2", "#8A3B24", "상태", "오류 설명 글자"],
  ["redbg", "#FDE6DC", "상태", "오류 바탕"],
  ["redbg2", "#FDF1EE", "상태", "옅은 오류 바탕"],
  ["redh", "#F9D3C3", "상태", "지우기 단추에 마우스"],
  ["redline", "#F3B9A3", "상태", "오류 테두리"],
  ["info", "#2B59C3", "상태", "설계서 번호 표시"],
  ["print-ink", "#111111", "인쇄", "바코드 인쇄 미리보기 막대(종이라 다크 모드에서도 그대로)"],
  ["logo-line", "#9DB394", "브랜드", "빈 상태 로고 선"],
  ["cat-grain", "#FFDD00", "분류", "곡물"],
  ["cat-drink", "#40AD49", "분류", "음료"],
  ["cat-can", "#F7941C", "분류", "통조림"],
  ["cat-noodle", "#9BC53D", "분류", "면"],
  ["cat-fresh", "#2E8A3C", "분류", "신선"],
  ["cat-daily", "#F6AB00", "분류", "생필품"],
  ["cat-none", "#C9D2C2", "분류", "분류 없음"],
  ["shadow", "rgba(20,40,20,.06)", "그림자", "카드"],
  ["shadow2", "rgba(20,40,20,.12)", "그림자", "떠 있는 조각"],
  ["shadow3", "rgba(10,30,14,.14)", "그림자", "화면 틀 · 창"],
  ["shadow4", "rgba(10,30,14,.24)", "그림자", "가운데 창"],
  ["scrim", "rgba(22,61,32,.32)", "그림자", "창 뒤 가림막"],
  ["glow", "rgba(64,173,73,.22)", "그림자", "초점 번짐"],
  ["on-soft", "rgba(255,255,255,.74)", "글자", "진한 바탕 위 옅은 글자"],
  ["on-line", "rgba(255,255,255,.4)", "선", "진한 바탕 위 키 테두리"],
];
const ROOT = `:root{${TOKENS.map(([n, v]) => `--${n}:${v}`).join(";")}}`;
const CSS = `
${ROOT}
.k4{font:15px/1.5 "Asta Sans Variable","Malgun Gothic",system-ui,sans-serif;color:var(--ink);word-break:keep-all;overflow-wrap:anywhere;font-feature-settings:"tnum";letter-spacing:0}
.k4 *{box-sizing:border-box}.k4 .ic{flex:none;display:block}
.k4 kbd{font-size:11.5px;font-weight:600;line-height:1;min-width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;padding:0 6px;border-radius:6px;background:var(--surface);border:1px solid var(--line3);box-shadow:inset 0 -2px 0 var(--btnh);color:var(--mut);margin-left:3px;font-family:inherit}
.k4 .muted{color:var(--mut)}
/* 보드 */
.k4.board{box-sizing:border-box;width:1280px;margin:0 auto;background:var(--bg);border-radius:18px;padding:36px 40px 48px;box-shadow:0 12px 40px var(--shadow3)}
.k4 .bh{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding-bottom:22px;border-bottom:2px solid var(--forest);margin-bottom:8px}
.k4 .bh h1{margin:0;font-size:30px;font-weight:800;letter-spacing:-.03em;color:var(--forest)}.k4 .bh p{margin:6px 0 0;color:var(--mut);max-width:720px}
.k4 .sec{display:grid;grid-template-columns:260px 1fr;gap:32px;padding:30px 0;border-bottom:1px solid var(--line)}
.k4 .sec:last-child{border-bottom:0}
.k4 .why h2{margin:0 0 10px;font-size:19px;font-weight:800;color:var(--forest);letter-spacing:-.02em}
.k4 .why dl{margin:0;display:flex;flex-direction:column;gap:10px;font-size:13.5px;line-height:1.55}
.k4 .why dt{font-weight:700;color:var(--mut);font-size:12.5px}.k4 .why dd{margin:2px 0 0}
.k4 .why dd.new{color:var(--forest)}
.k4 .demo{display:flex;flex-direction:column;gap:18px;min-width:0}
.k4 .cap{font-size:12.5px;font-weight:700;color:var(--mut);margin:0 0 8px}
.k4 .rw{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}.k4 .rw.c{align-items:center}
.k4 .card{background:var(--surface);border-radius:16px;padding:20px 22px;box-shadow:0 1px 2px var(--shadow)}
.k4 .card h4{margin:0 0 14px;font-size:17px;font-weight:800;color:var(--forest)}
/* 머리줄 */
.k4 .hd{height:60px;display:flex;align-items:center;gap:20px;padding:0 20px;background:var(--forest);color:var(--on);border-radius:14px}
.k4 .logo{display:flex;align-items:center;gap:9px;font-weight:800;font-size:16px}
.k4 .gn{display:flex;gap:4px}.k4 .gn span{display:flex;align-items:center;gap:6px;height:38px;padding:0 14px;border-radius:10px;color:var(--on-soft);font-weight:600}
.k4 .gn span.on{background:var(--surface);color:var(--forest);font-weight:800}
.k4 .gn em{font-style:normal;font-size:11px;font-weight:800;min-width:18px;height:18px;border-radius:9px;background:var(--carrot);color:var(--ink);display:inline-flex;align-items:center;justify-content:center;padding:0 5px}
.k4 .who{margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13.5px}.k4 .who small{display:block;color:var(--on-soft);font-size:12px}
.k4 .av{width:32px;height:32px;border-radius:10px;background:var(--leaf);color:var(--forest);font-weight:900;display:flex;align-items:center;justify-content:center}
.k4 .hdb{display:flex;align-items:center;gap:6px;height:36px;padding:0 12px;border-radius:10px;background:var(--forest2);font-weight:700;font-size:13.5px}
.k4 .tabs{display:flex;gap:4px;padding:4px;background:var(--surface);border-radius:12px;width:max-content;box-shadow:0 1px 2px var(--shadow)}
.k4 .tabs span{padding:8px 16px;border-radius:9px;font-weight:600;color:var(--mut)}.k4 .tabs span.on{background:var(--mint);color:var(--forest);font-weight:800}
/* 옆 줄(레일) */
.k4 .shellx{display:flex;height:560px;border-radius:16px;overflow:hidden;background:var(--bg);box-shadow:0 1px 2px var(--shadow),0 0 0 1px var(--line)}
.k4 .rail{width:84px;flex:none;background:var(--forest);color:var(--on);display:flex;flex-direction:column;align-items:center;padding:14px 0 12px;gap:4px}
.k4 .rail .rl{width:64px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 0 8px;border-radius:13px;color:var(--on-soft);font-size:12.5px;font-weight:600;position:relative}
.k4 .rail .rl.on{background:var(--forest2);color:var(--on);font-weight:800}.k4 .rail .rl.on .ic{color:var(--leaf)}
.k4 .rail .rl em{position:absolute;top:5px;right:9px;font-style:normal;font-size:10.5px;font-weight:800;min-width:17px;height:17px;border-radius:9px;background:var(--carrot);color:var(--ink);display:flex;align-items:center;justify-content:center;padding:0 4px}
.k4 .rail .sp{flex:1}.k4 .rail .av{margin-top:6px}
.k4 .pmain{flex:1;padding:18px 22px;display:flex;flex-direction:column;gap:14px;min-width:0}
.k4 .phd{display:flex;align-items:flex-end;justify-content:space-between;border-bottom:1px solid var(--line)}
.k4 .phd h2{margin:0 0 10px;font-size:24px;font-weight:800;letter-spacing:-.03em;color:var(--forest)}
.k4 .ut{display:flex;gap:22px}.k4 .ut span{padding:0 2px 10px;font-weight:600;color:var(--mut);position:relative}.k4 .ut span.on{color:var(--forest);font-weight:800}.k4 .ut span.on::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:3px;border-radius:3px 3px 0 0;background:var(--pine)}
.k4 .ghost{border-radius:12px;background:repeating-linear-gradient(135deg,var(--fillh) 0 10px,var(--fill) 10px 20px)}
/* 진열 라벨 꼬리표(분류) */
.k4 .ct{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:700;height:24px;padding:0 9px 0 0;border-radius:6px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;white-space:nowrap}
.k4 .ct::before{content:"";width:6px;align-self:stretch;background:var(--c)}
/* 단추 */
.k4 .b{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:42px;padding:0 16px;border-radius:11px;font-weight:700;font-size:14.5px;white-space:nowrap;background:var(--btn);color:var(--forest)}
.k4 .b.hov{background:var(--btnh)}.k4 .b.act{background:var(--btnp);transform:scale(.97)}
.k4 .b.p{background:var(--forest);color:var(--on);box-shadow:none}.k4 .b.p.hov{background:var(--forest3)}.k4 .b.p.act{background:var(--forest4)}
.k4 .b.p kbd,.k4 .b.dd kbd{background:transparent;border-color:var(--on-line);color:var(--on);box-shadow:none}
.k4 .b.q{background:transparent;color:var(--pine);padding:0 8px;box-shadow:none}
.k4 .b.d{background:var(--redbg);color:var(--red)}.k4 .b.d.hov{background:var(--redh)}.k4 .b.dd{background:var(--red);color:var(--on);box-shadow:none}
.k4 .b.sm{height:34px;padding:0 12px;font-size:13.5px;border-radius:9px}
.k4 .b.lg{height:58px;padding:0 24px;font-size:17px;border-radius:14px}
.k4 .b.off{background:var(--off);color:var(--dis)}
.k4 .b.fo,.k4 .ib.fo{box-shadow:0 0 0 2px var(--surface),0 0 0 4.5px var(--pine)}
.k4 .spin{width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent}
.k4 .bk{display:inline-flex;margin-left:2px}
.k4 .ib{width:38px;height:38px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;color:var(--mut)}.k4 .ib.hov{background:var(--fill);color:var(--forest)}
/* 입력 칸 */
.k4 .f{display:flex;flex-direction:column;gap:6px;min-width:0}
.k4 .f label{font-size:13.5px;font-weight:700}.k4 .f label .opt{font-weight:500;color:var(--mut);font-size:12.5px}
.k4 .in{height:46px;display:flex;align-items:center;gap:9px;padding:0 14px;border-radius:11px;background:var(--fillh);white-space:nowrap;overflow:hidden}
.k4 .in .v{flex:1;overflow:hidden;text-overflow:ellipsis}.k4 .in.ph .v{color:var(--ph)}.k4 .in .lead{color:var(--mut)}
.k4 .in.fo{background:var(--surface);box-shadow:0 0 0 2px var(--pine),0 0 0 5px var(--glow)}
.k4 .in.fo .v{flex:none}.k4 .caret{width:1.5px;height:20px;background:var(--ink);margin-left:-8px}
.k4 .in.bad{background:var(--redbg2);box-shadow:inset 0 0 0 1.5px var(--red)}
.k4 .in.ro{background:transparent;box-shadow:none;padding-left:0;color:var(--mut)}
.k4 .in.off{background:var(--bg);box-shadow:none;color:var(--mut2)}
.k4 .in.big{height:64px;font-size:22px;padding:0 18px;gap:14px;border-radius:15px}.k4 .in.big.fo{background:var(--surface)}
.k4 .in.big.fo{box-shadow:0 0 0 2.5px var(--forest),0 0 0 6px var(--glow)}
.k4 .in.big.ph .v{font-size:19px;font-weight:500}.k4 .in.big .lead{color:var(--forest)}
.k4 .f small{font-size:12.5px;color:var(--mut)}.k4 .f small.er{color:var(--red);font-weight:600;display:flex;gap:5px;align-items:center}
.k4 .ck{display:inline-flex;align-items:center;gap:9px}.k4 .ck i{width:22px;height:22px;border-radius:7px;background:var(--fill);box-shadow:inset 0 0 0 1.5px var(--under);display:flex;align-items:center;justify-content:center;color:var(--on)}.k4 .ck.on i{background:var(--pine);box-shadow:none}
.k4 .swr{display:inline-flex;align-items:center;gap:10px}.k4 .sw{width:42px;height:26px;border-radius:13px;background:var(--dis2);position:relative;display:inline-block}.k4 .sw::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:var(--surface);box-shadow:0 1px 2px var(--shadow4)}.k4 .sw.on{background:var(--pine)}.k4 .sw.on::after{left:19px}
.k4 .seg{display:inline-flex;padding:4px;border-radius:12px;background:var(--fill);gap:2px;font-weight:600}.k4 .seg span{padding:7px 14px;border-radius:9px;color:var(--mut)}.k4 .seg span.on{background:var(--surface);color:var(--forest);font-weight:800;box-shadow:0 1px 2px var(--shadow2)}
.k4 .opts{background:var(--surface);border-radius:14px;box-shadow:0 14px 34px var(--shadow3),0 0 0 1px var(--line);padding:6px;display:flex}
.k4 .opts .ol{flex:1;display:flex;flex-direction:column}
.k4 .opts .ol>div{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 12px;border-radius:10px}.k4 .opts .ol>div.on{background:var(--mint)}
.k4 .opts .ol small{color:var(--mut);font-size:13px}.k4 .opts mark{background:none;color:var(--forest);font-weight:800}
.k4 .opts .pv{width:250px;border-left:1px solid var(--line);margin-left:6px;padding:10px 14px;font-size:13.5px;display:flex;flex-direction:column;gap:6px}
.k4 .opts .pv b{font-size:16px;color:var(--forest)}
.k4 .opts .ol>div.of{justify-content:flex-start;gap:18px;display:flex;font-size:12px;color:var(--mut);padding:8px 12px 4px;border-top:1px solid var(--line2);margin-top:4px}.k4 .of>span{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
/* 꼬리표·띠 */
.k4 .tg{display:inline-flex;align-items:center;gap:4px;font-size:12.5px;font-weight:700;line-height:1;padding:5px 9px;border-radius:7px;background:var(--chip);color:var(--mut);white-space:nowrap}
.k4 .tg.g{background:var(--mint);color:var(--pine)}.k4 .tg.o{background:var(--carrotbg);color:var(--carrotink)}.k4 .tg.r{background:var(--redbg);color:var(--red)}.k4 .tg.y{background:var(--warnbg);color:var(--warn)}.k4 .tg.k{background:var(--forest);color:var(--on)}
.k4 .nt{margin:0;display:flex;gap:10px;align-items:flex-start;border-radius:12px;padding:12px 14px;font-size:14px;background:var(--chip)}
.k4 .nt.y{background:var(--warnbg);color:var(--warn)}.k4 .nt.r{background:var(--redbg);color:var(--red)}.k4 .nt.g{background:var(--mint);color:var(--forest)}
.k4 .bar{display:flex;align-items:center;gap:12px;padding:12px 14px 12px 16px;border-radius:13px;background:var(--warnbg);color:var(--warn)}
.k4 .bar b{color:var(--warn2)}.k4 .bar .gap{margin-left:auto;display:flex;gap:8px}

/* 표 */
.k4 .tw{background:var(--surface);border-radius:16px;overflow:hidden;box-shadow:0 1px 2px var(--shadow)}
.k4 .t{width:100%;border-collapse:collapse;font-size:14.5px}
.k4 .t th{background:var(--surface2);text-align:left;font-size:13px;font-weight:700;color:var(--mut);padding:0 16px;height:42px;white-space:nowrap}
.k4 .t th .ic{display:inline-block;vertical-align:-3px;margin-left:3px}.k4 .t th.srt{color:var(--forest)}
.k4 .t td{padding:0 16px;height:50px;border-top:1px solid var(--line2)}
.k4 .t .num{text-align:right}.k4 .t tr.hov td{background:var(--off)}.k4 .t tr.sel td{background:var(--sprout)}.k4 .t tr.cf td{background:var(--warnbg2)}
.k4 .t .acts{display:flex;justify-content:flex-end;gap:2px}
.k4 .tf{display:flex;justify-content:space-between;align-items:center;padding:8px 12px 8px 16px;border-top:1px solid var(--line);font-size:13.5px}
.k4 .pgr{display:inline-flex;align-items:center;gap:2px}.k4 .pgr .muted{margin-left:10px}
.k4 .pn{min-width:34px;height:34px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;font-weight:600;color:var(--mut)}.k4 .pn.on{background:var(--forest);color:var(--on);font-weight:800}
.k4 .skel{height:12px;border-radius:6px;background:var(--fillh)}
/* 창 */
.k4 .dlg{background:var(--surface);border-radius:18px;box-shadow:0 24px 60px var(--shadow4)}
.k4 .dh{display:flex;justify-content:space-between;align-items:center;padding:20px 22px 4px 24px}.k4 .dh h3{margin:0;font-size:19px;font-weight:800;color:var(--forest);letter-spacing:-.02em}
.k4 .dlg.d .dh h3{color:var(--red)}
.k4 .db{padding:8px 24px 20px;font-size:14.5px;line-height:1.6;color:var(--ink2);display:flex;flex-direction:column;gap:16px}.k4 .db>*{margin:0}.k4 .nb{white-space:nowrap}.k4 span.nb{display:inline!important;padding:0!important;margin:0!important;background:none!important;box-shadow:none!important;border-radius:0!important;font:inherit!important;color:inherit!important}.k4 .db p{margin:0}
.k4 .df{display:flex;justify-content:flex-end;gap:8px;padding:14px 20px 18px}
.k4 .stage{position:relative;border-radius:16px;padding:28px;background:var(--scrim);display:flex;justify-content:center;gap:24px;align-items:flex-start}
/* 알림·빈 화면 */
.k4 .toast{display:inline-flex;gap:10px;align-items:center;padding:11px 12px 11px 16px;border-radius:13px;background:var(--forest);color:var(--on);font-weight:600;box-shadow:0 12px 32px var(--shadow4);white-space:nowrap}
.k4 .toast.r{background:var(--red)}.k4 .toast .ib.tx{width:28px;height:28px;color:var(--on);margin-left:4px}
.k4 .toast:not(:has(.tx)){padding-right:18px}
.k4 .errb{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;width:440px;box-sizing:border-box;padding:30px 32px 26px;border-radius:16px;background:var(--redbg)}.k4 .errb .eic{width:56px;height:56px;border-radius:28px;background:var(--surface);color:var(--red);display:flex;align-items:center;justify-content:center;margin-bottom:4px}.k4 .errb b{font-size:17px;color:var(--red)}.k4 .errb p{margin:0 0 8px;color:var(--red2);font-size:14px}.k4 .errb .b{background:var(--surface)}
.k4 .empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:34px 24px}.k4 .empty b{font-size:17px;color:var(--forest)}.k4 .empty p{margin:0;color:var(--mut);font-size:14px;max-width:340px}
/* 점수 상자 */
.k4 .score{display:flex;flex-direction:column;gap:12px;width:330px}
.k4 .score .sh{display:flex;justify-content:space-between;align-items:center}
.k4 .score .sn{font-size:40px;line-height:1;font-weight:800;letter-spacing:-.03em;color:var(--forest)}.k4 .score .sn small{font-size:16px;font-weight:600;color:var(--mut);letter-spacing:0}
.k4 .score.over .sn{color:var(--red)}
.k4 .pbox{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}
.k4 .pbox i{aspect-ratio:1;border-radius:5px;background:var(--fillh)}
.k4 .pbox i.on{background:linear-gradient(90deg,var(--c) var(--h,100%),var(--fillh) var(--h,100%))}
.k4 .pbox i.over{background:repeating-linear-gradient(135deg,var(--red) 0 4px,var(--redh) 4px 8px)}
.k4 .pbox i.ob{box-shadow:3px 0 0 var(--ink)}.k4 .pbox.line{grid-template-columns:repeat(30,1fr);gap:2px}.k4 .pbox.line i{aspect-ratio:auto;height:6px;border-radius:2px}
.k4 .leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:var(--mut)}.k4 .leg span{display:inline-flex;gap:6px;align-items:center}.k4 .leg span::before{content:"";width:10px;height:10px;border-radius:3px;background:var(--c)}
.k4 .qi{display:flex;flex-direction:column;gap:7px;width:260px;padding:12px 14px;border-radius:13px;background:var(--surface);box-shadow:0 1px 2px var(--shadow)}
.k4 .qi .r1{display:flex;justify-content:space-between;align-items:center}.k4 .qi b{font-size:15.5px}
.k4 .mini{position:relative;width:300px;height:180px;border-radius:12px;background:var(--bg);box-shadow:0 0 0 1px var(--line);overflow:hidden;flex:none}
.k4 .mini .mr{position:absolute;left:0;top:0;bottom:0;width:26px;background:var(--forest)}
.k4 .mini .mb{position:absolute;left:38px;top:14px;right:96px;bottom:14px;border-radius:8px;background:var(--surface)}
.k4 .mini .ma{position:absolute;right:12px;top:14px;width:74px;bottom:14px;border-radius:8px;background:var(--surface)}
.k4 .mini .mt{position:absolute;left:calc(50% + 13px);top:6px;transform:translateX(-50%);width:120px;height:20px;border-radius:7px;background:var(--forest)}
.k4 .mini .mk{position:absolute;right:18px;bottom:20px;width:62px;height:18px;border-radius:6px;background:var(--pine)}
.k4 .mini .ms{position:absolute;left:46px;top:22px;width:110px;height:16px;border-radius:5px;background:var(--fillh);box-shadow:inset 0 -2px 0 var(--forest)}
/* 소리 */
.k4 .snd{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:14px;background:var(--surface);box-shadow:0 1px 2px var(--shadow)}
.k4 .snd .wave{display:flex;align-items:flex-end;gap:3px;height:28px}.k4 .snd .wave i{width:5px;border-radius:2px;background:var(--carrot)}
.k4 .gs{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.k4 .tkg{display:grid;grid-template-columns:1fr 1fr;gap:14px 28px}.k4 .tkb h4{margin:0 0 6px;font-size:14px;color:var(--forest)}.k4 .tkr{display:grid;grid-template-columns:28px 128px 150px 1fr;gap:10px;align-items:center;padding:4px 0;border-bottom:1px solid var(--line2);font-size:13px}.k4 .tkr i{width:24px;height:24px;border-radius:7px;box-shadow:inset 0 0 0 1px var(--line)}.k4 .tkr code{font-size:12.5px;color:var(--ink)}.k4 .tkr .muted{font-size:12px;font-variant-numeric:tabular-nums}
.k4 .sw6{border-radius:12px;overflow:hidden;background:var(--surface);box-shadow:0 1px 2px var(--shadow);font-size:12px}
.k4 .sw6 i{display:block;height:46px}.k4 .sw6 div{padding:7px 9px}.k4 .sw6 b{display:block;font-size:13px}
`;
return { ct, i, kb, btn, ib, tag, fld, dd, chk, sw, seg, CAT, giftbox, pointBox, legend, scoreCard, tr, th, table, pager, empty, errBox, note, toast, dialog, TOKENS, CSS };
})();
