/* 4판 공통: 열린 옆 줄 + 전체 찾기(C안의 Ctrl+K) 시안. 모든 값은 지어낸 값 */
const N4 = (() => {
const { i, kb, btn, ib, tag, giftbox } = K4;
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const NP = {
  pclose: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M16 15l-3-3 3-3"/>',
  popen: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M14 9l3 3-3 3"/>',
  aclose: '<path d="M4 5v14M20 12H9M13 7l-5 5 5 5"/>',
  aopen: '<path d="M20 5v14M4 12h11M11 7l5 5-5 5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
};
const ni = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NP[n]}</svg>`;
const tip = (t) => `<span class="ntip">${t}</span>`;
/* 아래쪽 단추 모음: 잠금(메인 PC만) · 다크 모드(#42) · 옆 줄 접기/펴기. 열리면 가로, 접히면 세로 */
const tools = (o = {}, open = true) => {
  const m = o.mk || {};
  const t = [];
  if (o.pin !== false) t.push(["lock", "잠금", m.lock, o.hov === "lock"]);
  if (o.dark !== false) t.push(["moon", "다크 모드", m.dark, o.hov === "moon"]);
  t.push([open ? (o.ic === "a" ? "aclose" : "pclose") : (o.ic === "a" ? "aopen" : "popen"), open ? "옆 줄 접기" : "옆 줄 펴기", m.fold, o.hov === "fold"]);
  return `<div class="${open ? "stools" : "rtools"}">${t.map(([ic, label, mm, h]) => `<span class="tb${h ? " hov" : ""}" title="${label}" aria-label="${label}" style="position:relative">${mk(mm, "right:-10px;top:-10px")}${ic === "lock" ? i("lock", 19) : ni(ic, 19)}${h ? tip(label) : ""}</span>`).join("")}</div>`;
};
/* 대안 A: 다크 모드는 내 정보 › 이 PC로 옮기고, 잠금 · 접기만 사용자 줄 오른쪽에 둠. 접히면 접기 → 잠금 → 사용자 순으로 세로 */
const ub = (ic, label, h, mm) => `<span class="ub${h ? " hov" : ""}" title="${label}" aria-label="${label}"${ic === "pclose" ? ' aria-expanded="true"' : ic === "popen" ? ' aria-expanded="false"' : ""} style="position:relative">${mk(mm, "right:-10px;top:-10px")}${ic === "lock" ? i("lock", 18) : ni(ic, 18)}${h ? tip(label) : ""}</span>`;
const altRow = (o = {}, open = true) => {
  const m = o.mk || {};
  const lock = o.pin !== false ? ub("lock", "잠금", o.hov === "lock", m.lock) : "";
  const fold = ub(open ? "pclose" : "popen", open ? "옆 줄 접기 · Ctrl+\\" : "옆 줄 펴기 · Ctrl+\\", o.hov === "fold", m.fold);
  if (!open) return `<div class="rtools2">${fold}${lock}</div><span class="av">${o.av || "박"}</span>`;
  return `<div class="sdu sdu2" style="position:relative">${mk(m.me, "left:-10px;top:-10px")}<span class="av">${o.av || "박"}</span><span class="who2"><b>${o.name || "박하늘"}</b><small>${o.staff ? "담당자" : "책임자"}${o.pin === false ? "" : " · 메인 PC"}</small></span><span class="uba">${lock}${fold}</span></div>`;
};
const ITEMS = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];

/* 열린 옆 줄(기본). o: cur, staff, av, name, badge, pin, mk */
const side = (o = {}) => {
  const m = o.mk || {};
  const items = ITEMS.filter(([, t]) => !(o.staff && t === "관리"));
  return `<nav class="side" style="position:relative">
<div class="sdl">${giftbox(30)}<b>FoodBank POS</b></div>
<span class="sq${o.qfo ? " fo" : ""}" style="position:relative">${mk(m.q, "right:-10px;top:-10px")}${i("search", 18)}<span>찾기</span><span class="sk">${kb("Ctrl", "K")}</span></span>
<div class="sdn" style="position:relative">${mk(m.nav, "right:-10px;top:-10px")}${items.map(([ic, t]) => `<span class="si${t === o.cur ? " on" : ""}" style="position:relative">${i(ic, 20)}<span>${t}</span>${t === "관리" && (o.badge ?? 12) ? `<em>${o.badge ?? 12}</em>${t === "관리" ? mk(m.badge, "right:-10px;top:-8px") : ""}` : ""}</span>`).join("")}</div>
<span class="sp"></span>
${o.alt ? altRow(o, true) : `${tools(o, true)}
<div class="sdu" style="position:relative">${mk(m.me, "left:-10px;top:-10px")}<span class="av">${o.av || "박"}</span><span class="who2"><b>${o.name || "박하늘"}</b><small>${o.staff ? "담당자" : "책임자"}${o.pin === false ? "" : " · 메인 PC"}</small></span></div>`}
</nav>`;
};
/* 접힌 옆 줄: 지금의 좁은 줄 + 위에 찾기, 아래에 펴기 */
const rail = (o = {}) => {
  const m = o.mk || {};
  const items = ITEMS.filter(([, t]) => !(o.staff && t === "관리"));
  return `<nav class="rail">${giftbox(30)}<span style="height:6px"></span><span class="rl rq2" style="position:relative">${mk(m.q, "right:-6px;top:-6px")}${i("search", 22)}찾기</span><span class="rdiv"></span>${items.map(([ic, t]) => `<span class="rl${t === o.cur ? " on" : ""}">${i(ic, 22)}${t}${t === "관리" ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span>${o.alt ? altRow(o, false) : `${tools(o, false)}<span class="av">${o.av || "박"}</span>`}</nav>`;
};

/* 다른 탭 시안의 첫 화면을 가져와 옆 줄만 바꿔 끼우고, 그 화면의 설명 번호는 지움 */
const firstScreen = (S, id) => {
  const h = S.SCR[id].html();
  const cut = h.indexOf('<div class="k4 sx">');
  return cut > 0 ? h.slice(0, cut) : h;
};
const swap = (html, o = {}) => html
  .replace(/<b class="mk"[^>]*>[^<]*<\/b>/g, "")
  .replace(/<nav class="rail">[\s\S]*?<\/nav>/, (r) => {
    const cur = (r.match(/<span class="rl on">(?:<svg[\s\S]*?<\/svg>)([^<]+)/) || [])[1];
    const staff = !/관리/.test(r);
    const av = (r.match(/<span class="av">([^<]*)<\/span>/) || [])[1] || "박";
    return o.fold ? rail({ cur, staff, av, ...o.side }) : side({ cur, staff, av, name: staff ? "이솔" : "박하늘", ...o.side });
  });

/* 찾기 창 */
const row = (left, right, o = {}) => `<div class="${o.on ? "on" : ""}"><span class="pr">${o.icon ? i(o.icon, 18, "lead") : ""}<span>${left}</span></span>${right || ""}</div>`;
const pal = (o = {}) => `<div class="pal dlg" style="position:relative">
<div class="pin">${i("search", 22, "lead")}<span class="v${o.q ? "" : " ph"}">${o.q || "고객 이름, 상품 이름·바코드, 화면 이름"}</span>${o.q ? '<span class="caret"></span>' : ""}<span class="sk">${kb("Esc")}</span></div>
<div class="opts pbody"><div class="ol">${o.body}<div class="of"><span>${kb("↑")}${kb("↓")} 옮기기</span><span>${kb("Enter")} ${o.enter || "열기"}</span><span>${kb("Esc")} 닫기</span></div></div>${o.pv ? `<div class="pv">${o.pv}</div>` : ""}</div></div>`;
const gh = (t, n) => `<p class="gh">${t}${n != null ? ` <span>${n}</span>` : ""}</p>`;

const palCus = (o = {}) => pal({
  q: "박구", enter: "고객 정보 열기", ...o,
  body: gh("고객", 3)
    + row(`<mark>박구</mark>름 <small>1948. 3. 12. · 010-0000-2817</small>`, tag("지원", "g"), { on: 1, icon: "user" })
    + row(`<mark>박구</mark>슬 <small>1955. 7. 30. · 전화번호 없음</small>`, tag("중단"), { icon: "user" })
    + row(`<mark>박구</mark>영 <small>생년월일 없음 · 010-0000-5512</small>`, tag("이번 달 받음", "y"), { icon: "user" })
    + gh("상품", 0) + `<div class="none">맞는 상품이 없어요</div>`,
  pv: `<b>박구름</b><span>여 · 가나동 12-3</span><span class="muted">최근 방문 2026. 11. 14.</span><span>비고: 거동이 불편해 대신 수령 가능</span>`,
});
const palScr = (o = {}) => pal({
  q: "기록", enter: "그 화면으로 가기", ...o,
  body: gh("화면", 4)
    + row("<mark>기록</mark> › 제공 내역", "", { on: 1, icon: "chart" })
    + row("<mark>기록</mark> › 방문 일자", "", { icon: "chart" })
    + row("<mark>기록</mark> › 생명사랑", "", { icon: "chart" })
    + row("관리 › 감사 <mark>기록</mark>", "", { icon: "gear" })
    + gh("고객", 0) + `<div class="none">‘기록’이 이름에 든 고객은 없어요</div>`,
});
const palPrd = () => pal({
  q: "8801234567890", enter: "상품 고치기",
  body: gh("상품", 1) + row(`두유 190ml <small><mark>8801234567890</mark> · 음료 · 1.5점</small>`, `<span class="ct" style="--c:var(--cat-drink)">음료</span>`, { on: 1, icon: "box" }),
});
const palEmpty = () => pal({
  body: gh("화면")
    + row("오늘", "", { on: 1, icon: "home" }) + row("창구 › 물품 제공", "", { icon: "scan" }) + row("창구 › 물품 교환", "", { icon: "scan" })
    + row("고객", "", { icon: "user" }) + row("상품 › 상품", "", { icon: "box" }) + row("상품 › 분류 정책", "", { icon: "box" })
    + `<div class="more">기록 · 내 정보 · 관리 화면 9개 더, 글자를 치면 좁혀져요</div>`,
  enter: "그 화면으로 가기",
});
const palNone = () => pal({
  q: "김바다", enter: "고객 등록하러 가기",
  body: `<div class="nores"><b>‘김바다’와 맞는 것이 없어요</b><p>새로 오신 분이면 고객 탭에서 등록할 수 있어요.</p>${btn("고객 등록하러 가기", "s", { sm: 1, fo: 1, icon: "plus" })}</div>`,
});
const palStaff = () => pal({
  q: "기록", enter: "그 화면으로 가기",
  body: gh("화면", 3) + row("<mark>기록</mark> › 제공 내역", "", { on: 1, icon: "chart" }) + row("<mark>기록</mark> › 방문 일자", "", { icon: "chart" }) + row("<mark>기록</mark> › 생명사랑", "", { icon: "chart" })
    + gh("고객", 0) + `<div class="none">‘기록’이 이름에 든 고객은 없어요</div>`,
});


const icDemo = (o, name, why) => `<div class="card"><h4>${name}</h4><p class="cap" style="margin:0">${why}</p><div class="row">
<div><p class="cap">열린 옆 줄 맨 아래</p><div class="mini2 side" style="width:232px;box-sizing:border-box;padding:12px">${tools(o, true)}<div class="sdu" style="padding:10px 4px 0 8px"><span class="av">박</span><span class="who2"><b>박하늘</b><small>책임자${o.pin === false ? "" : " · 메인 PC"}</small></span></div></div></div>
<div><p class="cap">접힌 줄 맨 아래</p><div class="mini2 rail" style="width:84px;box-sizing:border-box;padding:12px 0">${tools(o, false)}<span class="av">박</span></div></div>
</div></div>`;
const altDemo = (o, name, why) => `<div class="card"><h4>${name}</h4><p class="cap" style="margin:0">${why}</p><div class="row">
<div><p class="cap">열린 옆 줄 맨 아래</p><div class="mini2 side" style="width:232px;box-sizing:border-box;padding:12px">${altRow(o, true)}</div></div>
<div><p class="cap">접힌 줄 맨 아래</p><div class="mini2 rail" style="width:84px;box-sizing:border-box;padding:12px 0">${altRow(o, false)}</div></div>
</div></div>`;
const over = (screen, p, o = {}) => `<div class="k4 palw">${screen}<div class="palo${o.fold ? " fold" : ""}"><div class="palp">${p}</div></div></div>`;
const head = (t, cap) => `<div class="k4 sx" id="s${t.split(".")[0]}"><h3>${t}</h3><p class="cap">${cap}</p></div>`;

function page() {
  const prv = firstScreen(S4, "PRV-01");
  const cus = firstScreen(C4, "CUS-01");
  const rec = firstScreen(R4, "REC-01");
  const tdAlt = T4.SCR["TD-01"].extra().split('<div class="k4 sx">')[1];
  const td = tdAlt.slice(tdAlt.indexOf("</p></div>") + 10);
  const prd = firstScreen(P4, "PRD-01");
  const items = [
    ["찾기", "누르거나 어느 화면에서든 Ctrl+K로 전체 찾기 창을 열어요. 창구 바코드 칸에 커서가 있어도 열리고, 닫으면 커서가 원래 칸으로 돌아가요."],
    ["메뉴", "아이콘과 이름을 한 줄로 둬서 넓게 읽혀요. 지금 화면은 진한 초록 바탕에 잎색 아이콘. 담당자에게는 관리가 없어요."],
    ["처리할 일 수", "책임자의 관리 옆 당근색 숫자(승인 대기 수). 지금과 같아요."],
    ["사용자", "이름·역할·메인 PC 여부. 눌러서 내 정보로 가요."],
    ["잠금", "아래 단추 모음 첫 칸. 메인 PC에서만 보여요."],
    ["다크 모드", "#42에서 넣을 자리. 그 전엔 숨겨요."],
    ["옆 줄 접기", "아래 단추 모음 끝 칸. 누르면 지금의 좁은 줄로 접히고, 접힌 줄에선 같은 자리(사용자 바로 위)의 펴기 단추로 다시 열어요."],
  ];
  return `<div class="spec4"><div class="snav"><a href="components.html">← 공통 조각</a><span></span><a href="prv.html">창구 목차 →</a></div>
<div class="k4 smeta"><div><span class="sid">공통</span><h1>열린 옆 줄과 전체 찾기</h1></div><dl><div><dt>바뀌는 곳</dt><dd>모든 탭의 왼쪽 옆 줄. 기본은 넓게 열고, 접기 단추로 지금의 좁은 줄이 돼요</dd></div><div><dt>새로 넣는 것</dt><dd>C안의 전체 찾기(Ctrl+K): 고객 · 상품 · 화면을 한 칸에서 찾아 바로 가요</dd></div><div><dt>본문 폭</dt><dd>옆 줄 84 → 232. FHD에서 본문이 1836에서 1688로 148 줄어요</dd></div></dl></div>

${head("1. 열린 옆 줄 (기본) · 창구", "책임자, 메인 PC. 숫자는 아래 항목 설명 번호예요.")}
${swap(prv, { side: { mk: { q: 1, nav: 2, badge: 3, me: 4, lock: 5, dark: 6, fold: 7 } } })}

${head("2. 접힌 옆 줄 · 창구", "접기를 누른 뒤. 지금 앱과 같은 좁은 줄에 위쪽 ‘찾기’를 더하고, 맨 아래 사용자 바로 위에 잠금 · 다크 모드 · 펴기를 세로로 뒀어요. 접혀 있어도 Ctrl+K는 그대로예요.")}
${swap(prv, { fold: 1 })}

<div class="k4 sx" id="sic"><h3>아래쪽 단추 모음</h3><p class="cap">잠금 · 다크 모드 · 옆 줄 접기를 아이콘 단추로 모아, 열리면 사용자 칸 바로 위에 가로 한 줄, 접히면 사용자 바로 위에 세로 한 줄로 둬요. 사용자는 늘 맨 아래예요. 마우스를 올리면 이름이 떠요. 1, 2번 화면은 후보 1로 그렸어요.</p></div>
<div class="k4 icmp">${icDemo({ hov: "fold" }, "후보 1 · 옆 판 열고 닫기(추천)", "네모 안 왼쪽 판과 화살표. 옆 줄을 접고 편다는 뜻이 바로 보이고 다른 앱에서도 흔히 써요. 접기와 펴기는 화살표 방향만 바뀌어요.")}${icDemo({ hov: "fold", ic: "a" }, "후보 2 · 벽으로 가는 화살표", "세로 선 쪽으로 가는 화살표. 더 단순하지만 ‘뒤로 가기’와 헷갈릴 수 있어요.")}${icDemo({ dark: false, hov: "lock" }, "지금 구현할 때(다크 모드 넣기 전)", "다크 모드 단추는 #42에서 다크 모드를 넣을 때 함께 보이게 하고, 그 전엔 숨겨요. 눌러도 아무 일 없는 단추는 현장에서 헷갈려서예요.")}${icDemo({ pin: false, hov: "moon" }, "메인 PC가 아닐 때", "잠금은 메인 PC에서만 있어서, 다른 PC에선 다크 모드와 옆 줄 접기만 남아요.")}</div>

<div class="k4 sx" id="salt"><h3>대안 A · 사용자 줄 하나로 (디자인 점검 뒤 추천)</h3><p class="cap">다크 모드는 글자 크기 · 알림음이 이미 있는 내 정보 › ‘이 PC’ 카드로 옮기고, 옆 줄에는 자주 쓰는 잠금과 접기만 사용자 줄 오른쪽에 둬요. 아래 자리가 두 줄에서 한 줄이 되고, 접기는 Ctrl+\\로도 돼요. 접힌 줄은 펴기 → 잠금 → 사용자 순이에요.</p></div>
${swap(prv, { side: { alt: 1, mk: { me: "A1", lock: "A2", fold: "A3" } } })}
<div class="k4 sx"><h3>대안 A · 접힌 옆 줄</h3><p class="cap">사용자 바로 위에 잠금, 그 위에 펴기. 단추 둘만 남아 지금 앱의 좁은 줄과 거의 같아요.</p></div>
${swap(prv, { fold: 1, side: { alt: 1 } })}
<div class="k4 icmp">${altDemo({ hov: "lock" }, "대안 A · 잠금에 마우스", "잠금은 사용자 바로 옆이라 ‘내 자리 잠그기’로 읽혀요. 하루에 여러 번 누르는 단추라 손이 가장 먼저 가는 자리예요.")}${altDemo({ hov: "fold" }, "대안 A · 접기에 마우스", "접기는 옆 줄 오른쪽 끝, 본문과 닿는 쪽이라 ‘이쪽을 접는다’는 뜻이 맞아요. 이름에 단축키를 같이 보여요.")}${altDemo({ pin: false, hov: "fold" }, "대안 A · 메인 PC가 아닐 때", "잠금이 없어 접기 하나만 남아요.")}${altDemo({ staff: 1, av: "이", name: "이솔", hov: "" }, "대안 A · 담당자", "담당자도 같은 줄이에요. 이름 칸을 누르면 지금처럼 내 정보로 가요.")}</div>

${head("3. 전체 찾기 · 고객 이름", "‘박구’를 쳤을 때. 고객은 생년월일·전화로 같은 이름을 가려 보고, 오른쪽에 고른 분의 주소·최근 방문·비고가 보여요. Enter는 고객 정보 창을 열어요. 창구에서 대기에 넣는 일은 지금처럼 창구의 고객 찾기 칸에서 해요.")}
${over(swap(cus), palCus())}

${head("4. 전체 찾기 · 화면 이름", "‘기록’을 쳤을 때. 탭 › 안쪽 탭 순으로 보여요. Enter로 그 화면으로 바로 가요. 접힌 옆 줄에서도 같은 창이에요.")}
${over(swap(prv, { fold: 1 }), palScr(), { fold: 1 })}

<div class="k4 sx"><h3>찾기 창의 다른 모습</h3><p class="cap">왼쪽부터: 아무것도 안 쳤을 때(갈 수 있는 화면), 바코드를 찍었을 때(상품), 맞는 게 없을 때, 담당자(관리 화면은 안 나옴)</p></div>
<div class="k4 palg"><div class="stage">${palEmpty()}</div><div class="stage">${palPrd()}</div><div class="stage">${palNone()}</div><div class="stage">${palStaff()}</div></div>

${head("5. 다른 탭에 적용 · 고객", "책임자. 목록 표가 148 좁아져도 칸은 그대로 다 들어가요.")}
${swap(cus)}

${head("6. 다른 탭에 적용 · 상품", "책임자.")}
${swap(prd)}

${head("7. 다른 탭에 적용 · 기록", "책임자.")}
${swap(rec)}

${head("8. 다른 탭에 적용 · 오늘 (담당자)", "담당자는 메뉴에 관리가 없고, 사용자 칸에 ‘담당자’로 보여요. 요청 카드는 내 요청이에요.")}
${swap(td)}

<div class="k4 sbody"><section><h2>항목 설명 (1번 화면)</h2><table class="st">${items.map(([t, d], k) => `<tr><td><b class="mk st">${k + 1}</b></td><th>${t}</th><td>${d}</td></tr>`).join("")}</table></section>
<section><h2>찾는 것과 고르면 일어나는 일</h2><ul>
<li><b>고객:</b> 이름(앞부분이나 가운데), 전화번호 끝 4자리. Enter는 고객 정보 창. 지원·중단·제외·사망 꼬리표를 같이 보여요.</li>
<li><b>상품:</b> 이름이나 바코드. Enter는 상품 고치기 창(담당자는 지금처럼 바꾸면 승인 요청).</li>
<li><b>화면:</b> 탭과 안쪽 탭 이름. Enter는 그 화면으로 가기. 담당자에게는 관리 화면이 안 나와요.</li>
<li>기록(제공 내역 하나하나)은 찾지 않아요. 기록 탭의 기간·검색이 더 맞아서예요.</li>
<li>순서: 고객 → 상품 → 화면. 한 묶음에 5개까지, 더 있으면 ‘더 보기’로 그 탭의 검색으로 넘겨요.</li>
</ul></section>
<section><h2>단축키</h2><ul><li>${kb("Ctrl", "K")} 어디서든 찾기 열기 · ${kb("↑")}${kb("↓")} 옮기기 · ${kb("Enter")} 열기 · ${kb("Esc")} 닫고 원래 칸으로</li><li>창구의 바코드 스캐너는 글자 뒤에 Enter만 보내서 Ctrl+K와 겹치지 않아요.</li><li>크롬의 Ctrl+K(주소창 검색)는 앱 화면 안에서만 막아요.</li></ul></section>
<section class="two"><div><h2>접힘을 어디에 기억할지 (제안)</h2><p><b>PC마다 기억하기</b>를 권해요. 이 브라우저에 저장해서 서버나 DB를 건드리지 않고, 메인 PC에서 PIN으로 직원이 바뀌어도 옆 줄이 열렸다 접혔다 하지 않아요. 화면은 모두 FHD라 사람마다 다르게 둘 까닭도 적어요. 직원마다 기억하려면 ‘오늘’ 카드 순서(#49)처럼 계정에 저장하면 돼요.</p></div><div><h2>폭이 줄어드는 영향</h2><p>창구는 담은 물품 표가 148 좁아지지만 상품 이름 칸만 줄고 점수·수량·소계 칸은 그대로예요. 고객·상품·기록 표도 칸이 다 들어가요. 좁게 쓰고 싶은 PC는 접어 두면 지금과 똑같아요.</p></div></section></div>
<div class="snav"><a href="components.html">← 공통 조각</a><span></span><a href="prv.html">창구 목차 →</a></div></div>`;
}

const CSS = `
.k4 .side{width:232px;flex:none;box-sizing:border-box;background:var(--forest);color:var(--on);display:flex;flex-direction:column;gap:6px;padding:16px 12px 12px}
.k4 .sdl{display:flex;align-items:center;gap:10px;padding:0 6px 8px;font-size:16px;font-weight:800;letter-spacing:-.02em}
.k4 .sq{display:flex;align-items:center;gap:9px;height:42px;padding:0 10px 0 12px;border-radius:11px;background:var(--forest2);color:var(--on-soft);font-weight:600;margin-bottom:8px}
.k4 .sq.fo,.k4 .si.fo,.k4 .rl.fo{box-shadow:0 0 0 2px var(--forest),0 0 0 4.5px var(--leaf)}
.k4 .sk{margin-left:auto;display:inline-flex;gap:2px}.k4 .side kbd,.k4 .pin kbd{background:transparent;border-color:var(--on-line);color:var(--on-soft);box-shadow:none}
.k4 .pin kbd{border-color:var(--line);color:var(--mut)}
.k4 .sdn{display:flex;flex-direction:column;gap:2px}
.k4 .si{display:flex;align-items:center;gap:12px;height:46px;padding:0 12px;border-radius:12px;color:var(--on-soft);font-size:15.5px;font-weight:600}
.k4 .si.on{background:var(--forest2);color:var(--on);font-weight:800}.k4 .si.on .ic{color:var(--leaf)}
.k4 .si em{margin-left:auto;font-style:normal;font-size:11.5px;font-weight:800;min-width:20px;height:20px;border-radius:10px;background:var(--carrot);color:var(--ink);display:inline-flex;align-items:center;justify-content:center;padding:0 6px}
.k4 .sdu{display:flex;align-items:center;gap:10px;padding:10px 4px 0 8px;margin-top:6px;border-top:1px solid var(--on-line2,rgba(255,255,255,.14))}
.k4 .sdu .av{margin:0;flex:none}.k4 .who2{display:flex;flex-direction:column;min-width:0;font-size:14px}.k4 .who2 small{color:var(--on-soft);font-size:12px}
.k4 .side .sp{flex:1}
.k4 .rail .rdiv{width:40px;height:1px;background:rgba(255,255,255,.14);margin:4px 0}
.k4 .stools{display:flex;gap:6px;padding:0 4px 2px}.k4 .rtools{display:flex;flex-direction:column;gap:6px;align-items:center;margin:0 0 4px}
.k4 .tb{width:40px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--on-soft);background:var(--forest2)}
.k4 .stools .ntip{left:50%;top:auto;bottom:calc(100% + 8px);transform:translateX(-50%)}.k4 .tb.hov{background:var(--forest3);color:var(--on);box-shadow:inset 0 0 0 1px var(--on-line)}
.k4 .ntip.st{position:static;transform:none;display:inline-block}.k4 .ntip{position:absolute;left:calc(100% + 10px);top:50%;transform:translateY(-50%);white-space:nowrap;background:var(--ink);color:var(--on);font-size:12.5px;font-weight:600;padding:5px 9px;border-radius:7px;z-index:10}
.k4.icmp{width:1280px;margin:0 auto 24px;display:grid;grid-template-columns:1fr 1fr;gap:18px}.k4.icmp .card{display:flex;flex-direction:column;gap:12px}.k4.icmp .row{display:flex;gap:20px;align-items:flex-start}.k4.icmp .mini2{background:var(--forest);color:var(--on);border-radius:14px;padding:14px 12px;display:flex;flex-direction:column;gap:10px}
.k4 .sdu2{gap:8px;padding-left:4px;padding-right:0}.k4 .sdu2 .av{width:30px;height:30px}.k4 .sdu2 .who2{flex:1}.k4 .sdu2 .who2 b,.k4 .sdu2 .who2 small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.k4 .uba{display:flex;gap:2px;flex:none}
.k4 .ub{width:32px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--on-soft);background:var(--forest2)}.k4 .ub.hov{background:var(--forest3);color:var(--on);box-shadow:inset 0 0 0 1px var(--on-line)}
.k4 .uba .ntip{left:auto;right:0;top:auto;bottom:calc(100% + 8px);transform:none}
.k4 .rtools2{display:flex;flex-direction:column;gap:6px;align-items:center;margin:0 0 6px}.k4 .rtools2 .ub{width:40px;height:36px;border-radius:10px}.k4 .sdu2 small{letter-spacing:-.02em}
.k4.palw{position:relative;width:1920px;margin:0 auto}
.k4 .palo{position:absolute;inset:0;background:var(--scrim);z-index:9}
.k4 .palp{position:absolute;top:92px;left:calc(232px + (100% - 232px) / 2);transform:translateX(-50%)}.k4 .palo.fold .palp{left:calc(84px + (100% - 84px) / 2)}
.k4 .pal{width:760px;padding:8px}.k4 .pal .pin{display:flex;align-items:center;gap:12px;height:60px;padding:0 14px 0 16px;font-size:20px;border-bottom:1px solid var(--line);margin-bottom:6px}
.k4 .pal .pin .v.ph{color:var(--ph);font-size:17px}.k4 .pal .pin .lead{color:var(--forest)}.k4 .pal .pin .caret{margin-left:-10px;height:24px}
.k4 .pal .pbody{box-shadow:none;padding:0}
.k4 .pal .gh{margin:0;padding:10px 12px 4px;font-size:12.5px;font-weight:700;color:var(--mut)}.k4 .pal .gh span{font-variant-numeric:tabular-nums}
.k4 .pal .pr{display:flex;align-items:center;gap:10px;min-width:0}.k4 .pal .pr .lead{color:var(--mut)}.k4 .pal .on .pr .lead{color:var(--forest)}
.k4 .pal .none,.k4 .pal .more{padding:6px 12px 10px;font-size:13.5px;color:var(--mut)}
.k4 .pal .nores{display:flex;flex-direction:column;align-items:center;gap:6px;padding:26px 12px 22px;text-align:center}.k4 .pal .nores b{font-size:16px;color:var(--forest)}.k4 .pal .nores p{margin:0 0 6px;color:var(--mut);font-size:14px}
.k4.palg{width:1920px;margin:0 auto 24px;display:grid;grid-template-columns:1fr 1fr;gap:18px}.k4.palg .stage{padding:22px}.k4.palg .pal{width:100%;max-width:760px}
`;
return { page, CSS };
})();
