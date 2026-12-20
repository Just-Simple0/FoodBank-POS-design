/* 4판 화면: 접속 · PIN(앱 앞에서 만나는 화면과 앱 안의 막힘 화면). FHD(1920 폭) 기준. 흐름과 문구는 지금 앱(Gate · StateScreen · PinScreens)과 문서로 맞춤. 사람 · 기기 · 주소는 모두 지어낸 값 */
const AC4 = (() => {
const { i, kb, btn, tag, fld, empty, toast } = K4;
const giftbox = K4.giftbox;
const mk = (n, pos) => (n == null ? "" : `<b class="mk" style="${pos}">${n}</b>`);
const altHead = (cap) => `<div class="k4 sx"><h3>같은 자리의 다른 모습</h3><p class="cap">${cap}</p></div>`;
const alt = (cap, html) => altHead(cap) + html;

/* ---------- 문 앞 화면 틀: 왼쪽 숲색 띠(앱의 옆 줄을 넓힌 것) + 오른쪽 안내 ---------- */
const motif = `<svg class="dmo" width="420" height="420" viewBox="0 0 24 24" aria-hidden="true">${[[2, 2], [12.5, 2], [2, 12.5], [12.5, 12.5]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9.5" height="9.5" rx="1.6"/>`).join("")}</svg>`;
/* who: [[이름표, 값, 작은 글], ...] 왼쪽 아래에 접속한 계정 · 기기 */
const side = (o = {}) => `<aside class="dside">${motif}<div class="dbrand">${giftbox(40)}<span translate="no">FoodBank POS</span></div>${o.who ? `<dl class="dwho" style="position:relative">${o.mkWho ? mk(o.mkWho, "left:-34px;top:-2px") : ""}${o.who.map(([t, v, s]) => `<div><dt>${t}</dt><dd>${v}${s ? ` <small translate="no">${s}</small>` : ""}</dd></div>`).join("")}${o.sideNote ? `<p class="dsn">${o.sideNote}</p>` : ""}</dl>` : ""}</aside>`;
const door = (body, o = {}) => `<div class="k4 scr"><div class="shellx" style="height:950px;position:relative">${side(o)}<main class="dmain">${o.toast ? `<div class="ttop dtt">${o.toast}</div>` : ""}<div class="dbody${o.wide ? " wide" : ""}">${body}</div></main></div></div>`;
const head = (t, title, o = {}) => `${t ? `<div style="position:relative;align-self:flex-start">${o.mkTag ? mk(o.mkTag, "left:-34px;top:-1px") : ""}${t}</div>` : ""}<h1 style="position:relative">${o.mkTitle ? mk(o.mkTitle, "left:-38px;top:8px") : ""}${title}</h1>`;
const text = (ps, m) => `<div class="dtext" style="position:relative">${m ? mk(m, "left:-38px;top:2px") : ""}${ps.map((p) => `<p>${p}</p>`).join("")}</div>`;
const acts = (html, m, note = "") => `<div class="dact" style="position:relative">${m ? mk(m, "left:-38px;top:9px") : ""}${html}</div>${note ? `<p class="dnote">${note}</p>` : ""}`;
const retry = (o = {}) => btn(o.t || "다시 확인", "p", { kb: ["Enter"], fo: !o.busy, busy: o.busy, lg: 1 });
const n = (x) => `<b class="dn">${x}</b>`;

/* 사람 · 기기(지어낸 값). 관리 탭의 계정 목록과 같은 사람들 */
const WHO = {
  seojin: [["접속한 계정", "윤서진", "seojin@example.com"], ["이 기기", "윤서진-노트북"]],
  minjae: [["접속한 계정", "강민재", "minjae@example.com"], ["이 기기", "강민재-노트북"]],
  suaNew: [["접속한 계정", "이수아", "sua@example.com"], ["이 기기", "이수아-새노트북"]],
  suaOld: [["접속한 계정", "이수아", "sua@example.com"], ["이 기기", "예전-태블릿"]],
  hajun: [["접속한 계정", "김하준", "hajun@example.com"], ["이 기기", "사무실-태블릿"]],
  mpc: [["접속한 계정", "사무실 메인 PC", "office-main@example.com"], ["이 기기", "사무실-메인PC"]],
};
const MPC_NOTE = "여러 직원이 함께 쓰는 메인 PC예요. 다 쓰면 옆 줄의 ‘잠금’을 누르세요. 한동안 손대지 않아도 저절로 잠겨요.";

const SCR = {};

/* ---------- AC-01 확인 중 ---------- */
SCR["AC-01"] = {
  name: "기기 확인 중", path: "모든 주소(앱을 처음 열 때)", who: "모두", enter: "앱 주소를 열거나 새로 고칠 때. 보통 1초 안에 지나가요",
  html: () => door(`<div class="dwait" style="position:relative">${mk(1, "left:-38px;top:0")}<span class="spin dsp"></span><span>접속한 기기를 확인하고 있어요…</span></div>`),
  items: [
    ["확인 중", "돌기와 한 줄. 결과가 오면 상태에 맞는 화면(AC-02~AC-08)이나 앱 안쪽으로 바로 바뀌어요."],
  ],
  states: [
    "확인이 끝나면: 승인되고 등록된 기기는 앱 안쪽, 메인 PC는 AC-08, 그 밖에는 AC-02~AC-07.",
    "앱 안에서 다시 확인하다 연결이 잠깐 끊기거나 서버 오류가 나면 화면을 바꾸지 않고 하던 화면을 그대로 둬요.",
    "다른 사람이 같은 기기로 들어오게 되면(Tailscale 로그인이 바뀜) 앞사람이 불러 둔 목록을 비운 뒤 새로 그려요. 그사이 이 화면이 잠깐 보여요.",
  ],
  why: "앱 안쪽 틀을 먼저 그렸다가 막힘 화면으로 바꾸면, 잠깐이라도 쓸 수 없는 메뉴가 보여요. 왼쪽 띠만 먼저 보여 줘서 같은 앱이라는 것만 알리고, 결과가 오면 한 번에 바꿔요.",
  flow: "예전 앱: 로그인 화면이 먼저 떴어요(이메일 · 비밀번호 · 소셜 로그인). 지금 앱: 로그인 없이 계정과 기기로 알아봐요. 가운데 돌기 + ‘접속한 기기를 확인하고 있어요…’. 그대로 따랐어요.",
};

/* ---------- AC-02 승인 대기 ---------- */
SCR["AC-02"] = {
  name: "승인 대기", path: "모든 주소", who: "처음 접속한 계정", enter: "책임자가 아직 승인하지 않은 계정으로 들어올 때",
  html: () => door(head(tag("승인 대기", "y"), "책임자 승인을 기다리고 있어요", { mkTag: 1, mkTitle: 2 })
    + text(["처음 접속한 계정이라 책임자가 승인해야 쓸 수 있어요. 책임자에게 알림이 갔어요.", "승인되면 이 화면이 저절로 바뀌어요. 이 창은 닫아도 돼요."], 3)
    + `<p class="dlive" style="position:relative">${mk(4, "left:-38px;top:-2px")}<span class="ddot"></span>30초마다 다시 확인하고 있어요.</p>`,
  { who: WHO.seojin, mkWho: 5 }),
  extra: () => alt("승인된 뒤: 저절로 앱 안쪽으로(따로 누를 것 없음)", door(`<div class="dwait"><span class="spin dsp"></span><span>접속한 기기를 확인하고 있어요…</span></div>`, { who: WHO.seojin })),
  items: [
    ["상태 꼬리표", "노란 ‘승인 대기’."],
    ["제목", "무슨 일인지 한 줄."],
    ["설명", "왜 기다리는지, 누가 알고 있는지, 기다리는 동안 무엇을 해도 되는지."],
    ["다시 확인 표시", "단추 대신, 저절로 다시 확인하고 있다는 한 줄. 지금 앱도 30초마다 확인해요."],
    ["접속한 계정 · 이 기기", "왼쪽 띠 아래. 다른 계정으로 잘못 들어왔는지 바로 알 수 있게 계정 이름과 로그인 주소를 함께."],
  ],
  states: [
    "책임자가 승인하면: 다음 확인 때 앱 안쪽으로 바뀌어요(처음 들어온 기기는 그때 등록돼요).",
    "책임자가 사용 중지하면: AC-03으로 바뀌어요.",
    "창으로 돌아올 때도 바로 다시 확인해요.",
  ],
  why: "기다리는 사람이 할 일은 없어요. 그래서 단추를 두지 않고, 저절로 바뀐다는 것과 책임자에게 이미 알림이 갔다는 것만 크게 적었어요. 계정은 왼쪽 띠에 두어 본문을 짧게 했어요.",
  flow: "예전 앱: 로그인할 때 ‘계정 승인 대기 중입니다. 관리자에게 문의하세요.’ 오류로만. 지금 앱: ‘승인 대기’ 꼬리표, 같은 제목 · 설명, 단추 없음, 맨 아래 ‘접속한 계정’. 역할 이름만 책임자로(#43).",
};

/* ---------- AC-03 사용 중지 ---------- */
SCR["AC-03"] = {
  name: "사용 중지된 계정", path: "모든 주소", who: "사용 중지된 계정", enter: "책임자가 사용 중지한 계정으로 들어올 때",
  html: () => door(head(tag("사용 중지", "r"), "사용이 중지된 계정이에요", { mkTag: 1 })
    + text(["다시 쓰려면 책임자에게 사용 재개를 요청하세요."], 2)
    + acts(retry(), 3), { who: WHO.minjae }),
  extra: () => alt("다시 확인을 누른 뒤 아직 그대로일 때: 단추가 잠깐 돌고 같은 화면", door(head(tag("사용 중지", "r"), "사용이 중지된 계정이에요") + text(["다시 쓰려면 책임자에게 사용 재개를 요청하세요."]) + acts(retry({ busy: 1 })), { who: WHO.minjae })),
  items: [
    ["상태 꼬리표", "빨간 ‘사용 중지’."],
    ["설명", "누구에게 무엇을 요청하면 되는지 한 줄."],
    ["다시 확인", "처음 커서가 여기에 있어 Enter로 바로 눌려요. 누르는 동안 돌기."],
  ],
  states: [
    "책임자가 다시 쓰게 하면: 다시 확인을 누르거나 다음 저절로 확인할 때 앱 안쪽으로.",
    "다시 확인했는데 그대로면 화면이 바뀌지 않아요(따로 알림 없음).",
  ],
  why: "막힌 화면은 모두 같은 틀이에요. 꼬리표 색만으로 무거운 정도를 알 수 있게, 기다리면 되는 건 노랑, 누군가 손을 써야 하는 건 빨강으로 나눴어요.",
  flow: "예전 앱: 없음(사용 중지가 없었어요). 지금 앱: ‘사용 중지’ 꼬리표, ‘사용이 중지된 계정이에요’, 사용 재개 요청 안내 + ‘다시 확인’. 그대로 따랐어요.",
};

/* ---------- AC-04 기기 수 초과 ---------- */
const limitBody = (o = {}) => head(tag("기기 수 초과", "y"), "이 기기는 아직 등록되지 않았어요", { mkTag: o.m ? 1 : null })
  + text([`한 계정에 기기를 ${n("3")}대까지 등록할 수 있는데 이미 ${n("3")}대가 등록돼 있어요.`, "등록된 다른 기기에서 내 정보 → 계정·기기로 가서 쓰지 않는 기기를 해제하거나, 책임자에게 해제를 요청하세요. 해제한 뒤 다시 확인을 누르세요."], o.m ? 2 : null)
  + acts(retry({ busy: o.busy }), o.m ? 3 : null);
SCR["AC-04"] = {
  name: "기기 수 초과", path: "모든 주소", who: "승인된 계정", enter: "기기를 이미 3대 등록한 계정으로 새 기기에서 들어올 때",
  html: () => door(limitBody({ m: 1 }), { who: WHO.suaNew, mkWho: 4 }),
  items: [
    ["상태 꼬리표", "노란 ‘기기 수 초과’."],
    ["설명", "몇 대까지인지와 지금 몇 대인지(숫자는 굵게), 자리를 비우는 두 가지 길. 내 정보 탭 이름은 4판대로 ‘계정·기기’."],
    ["다시 확인", "해제한 뒤 누르면 이 기기가 등록돼요. 처음 커서, Enter."],
    ["이 기기", "새로 들어온 기기 이름. 어느 기기가 막혔는지 알 수 있게."],
  ],
  states: [
    "지금 몇 대인지 서버가 주지 않으면 ‘한 계정에 기기를 3대까지 등록할 수 있어요.’까지만 적어요.",
    "해제한 뒤 다시 확인: 자리가 있으면 이 기기를 등록하고 앱 안쪽으로.",
    "기기 수(3대)는 서버 설정이라 바뀌면 숫자도 따라 바뀌어요.",
  ],
  why: "문 앞 화면 가운데 직원이 혼자서 풀 수 있는 경우는 이것뿐이라, 어디로 가서 무엇을 하면 되는지를 길 그대로 적었어요(ME-04 · ME-06으로 이어져요).",
  flow: "예전 앱: 없음(기기 제한이 없었어요). 지금 앱: ‘기기 수 초과’, ‘이 기기는 아직 등록되지 않았어요’, {N}대까지 · 이미 {M}대, 내 정보 → 기기 목록 안내 + ‘다시 확인’. 메뉴 이름만 4판(계정·기기)으로.",
};

/* ---------- AC-05 다른 계정의 기기 ---------- */
SCR["AC-05"] = {
  name: "다른 계정의 기기", path: "모든 주소", who: "승인된 계정", enter: "다른 계정에 등록된 기기에 이 계정으로 로그인해 들어올 때",
  html: () => door(head(tag("다른 계정의 기기", "r"), "이 기기는 다른 계정에 등록돼 있어요", { mkTag: 1 })
    + text(["같은 기기를 두 계정이 함께 쓸 수 없어요. 책임자에게 이전 계정에서 이 기기를 해제해 달라고 요청하세요."], 2)
    + acts(retry(), 3), { who: WHO.hajun }),
  items: [
    ["상태 꼬리표", "빨간 ‘다른 계정의 기기’."],
    ["설명", "왜 안 되는지와 누구에게 무엇을 요청할지. 이전 계정 이름은 보여 주지 않아요(다른 사람의 계정이라)."],
    ["다시 확인", "처음 커서, Enter."],
  ],
  states: [
    "책임자가 이전 계정에서 이 기기를 해제하면: 다시 확인으로 이 계정에 등록되고 앱 안쪽으로.",
    "여러 직원이 한 기기를 함께 써야 하면 그 기기의 계정을 공용 계정으로 정해요(관리 → 사용자 관리, AD-11).",
  ],
  why: "다른 직원이 쓰던 태블릿을 물려받을 때 자주 만나요. 무엇이 문제인지보다 누가 풀 수 있는지를 먼저 알 수 있게 짧게 적었어요.",
  flow: "예전 앱: 없음. 지금 앱: ‘다른 계정의 기기’, ‘이 기기는 다른 계정에 등록돼 있어요’, 같은 설명 + ‘다시 확인’. 그대로 따랐어요.",
};

/* ---------- AC-06 막힌 기기 ---------- */
SCR["AC-06"] = {
  name: "막힌 기기", path: "모든 주소", who: "승인된 계정", enter: "책임자가 해제해 막아 둔 기기로 들어올 때",
  html: () => door(head(tag("막힌 기기", "r"), "책임자가 해제한 기기예요", { mkTag: 1 })
    + text(["잃어버린 기기 등을 막으려고 해제된 기기예요. 다시 쓰려면 책임자에게 이 기기를 다시 허용해 달라고 요청하세요."], 2)
    + acts(retry(), 3), { who: WHO.suaOld }),
  items: [
    ["상태 꼬리표", "빨간 ‘막힌 기기’."],
    ["설명", "왜 막혔는지와 푸는 길. 책임자는 관리 → 사용자 관리에서 그 사람의 기기 목록 ‘다시 허용’으로 풀어요."],
    ["다시 확인", "처음 커서, Enter."],
  ],
  states: [
    "책임자가 다시 허용하면: 다시 확인으로 자리가 있을 때 등록되고 앱 안쪽으로. 자리가 없으면 AC-04.",
    "직원이 내 정보에서 스스로 해제한 기기는 막히지 않아요. 다시 들어오면 자리가 있을 때 다시 등록돼요.",
  ],
  why: "잃어버린 기기를 누가 주워 열었을 때도 이 화면이 떠요. 그래서 계정 안의 어떤 정보도 보이지 않고, 푸는 길도 책임자만 알 수 있게 했어요.",
  flow: "예전 앱: 없음(‘다른 기기 로그아웃’만). 지금 앱: ‘막힌 기기’, ‘관리직이 해제한 기기예요’, 같은 설명 + ‘다시 확인’. 역할 이름만 책임자로(#43).",
};

/* ---------- AC-07 접속 안 됨 ---------- */
const errBody = (title, msg, extra, o = {}) => head(tag("접속 안 됨", "r"), title, { mkTag: o.m ? 1 : null, mkTitle: o.m ? 2 : null })
  + text([msg, ...(extra ? [extra] : [])], o.m ? 3 : null) + acts(retry({ t: "다시 시도", busy: o.busy }), o.m ? 4 : null);
SCR["AC-07"] = {
  name: "접속 안 됨", path: "모든 주소", who: "모두", enter: "서버에 닿지 못했거나, 서버 오류가 났거나, 이 기기로는 누구인지 알 수 없을 때",
  html: () => door(errBody("서버에 연결하지 못했어요", "서버에 연결하지 못했어요. 메인 PC와 Tailscale이 켜져 있는지 확인하세요.", "", { m: 1 })),
  extra: () => alt("서버에서 문제가 났을 때", door(errBody("서버에서 문제가 생겼어요", "요청을 처리하지 못했어요.", "잠시 뒤 다시 시도하세요. 계속되면 책임자에게 알려 주세요.")))
    + alt("누구인지 알 수 없는 기기일 때(서버가 준 문구 그대로)", door(errBody("이 기기로는 접속할 수 없어요", "Tailscale 계정으로 로그인한 기기에서 접속하세요.", ""))),
  items: [
    ["상태 꼬리표", "빨간 ‘접속 안 됨’. 세 경우 모두 같아요."],
    ["제목", "연결 못 함 · 서버 오류 · 이 기기로는 안 됨, 셋 중 하나."],
    ["설명", "서버가 준 문구를 그대로. 서버 오류일 때만 ‘잠시 뒤 다시 시도하세요. 계속되면 책임자에게 알려 주세요.’를 더해요."],
    ["다시 시도", "처음 커서, Enter. 누르는 동안 돌기."],
  ],
  states: [
    "연결 못 함: ‘서버에 연결하지 못했어요. 메인 PC와 Tailscale이 켜져 있는지 확인하세요.’",
    "이 기기로는 안 됨(서버 문구 예): ‘Tailscale 계정으로 로그인한 기기에서 접속하세요.’ ‘Tailscale로 접속한 기기만 쓸 수 있어요.’ ‘태그가 붙은 기기에서는 쓸 수 없어요. 개인 계정으로 로그인한 기기에서 접속하세요.’ ‘로그인 계정과 기기 주인이 달라요.’",
    "누구인지 모르므로 왼쪽 띠에 계정 · 기기를 적지 않아요.",
    "앱 안에서 쓰는 중에 연결이 잠깐 끊긴 것은 이 화면으로 바꾸지 않아요(AC-01).",
  ],
  why: "메인 PC가 꺼졌을 때 모든 직원이 이 화면을 봐요. 서버 문구에 무엇을 확인할지가 이미 들어 있어서 그대로 보여 주고, 다시 시도만 크게 두었어요.",
  flow: "예전 앱: 없음(Firebase라 서버를 따로 두지 않았어요). 지금 앱: ‘접속 안 됨’, 세 제목, 서버 문구, 5xx일 때 한 줄 더, ‘다시 시도’. 그대로 따랐어요.",
};

/* ---------- AC-08 메인 PC: 누가 쓰나요 ---------- */
const STAFF = [
  { name: "박지원", role: "책임자" },
  { name: "김하준", role: "책임자" },
  { name: "이수아", role: "담당자" },
  { name: "최도윤", role: "담당자", locked: 1 },
  { name: "정다솜", role: "담당자" },
];
const roleTag = (s) => (s.locked ? tag("잠김", "r") : tag(s.role, s.role === "책임자" ? "y" : ""));
const tile = (s, o = {}) => `<span class="dst${s.locked ? " lk" : ""}${o.fo ? " fo" : ""}"><span class="dav">${s.name[0]}</span><b>${s.name}</b>${roleTag(s)}</span>`;
const pickHead = (o = {}) => head(tag("메인 PC", "g"), "누가 쓰나요?", { mkTag: o.m ? 1 : null });
const pickHint = `<p class="dhint">${kb("Tab")}으로 옮기고 ${kb("Enter")}로 골라요. 잠긴 직원은 고를 수 없어요.</p>`;
const pickBody = (o = {}) => pickHead(o)
  + `<div class="dstaff" style="position:relative">${o.m ? mk(2, "left:-38px;top:28px") : ""}${STAFF.map((s, k) => tile(s, { fo: k === (o.fo ?? 0) })).join("")}</div>`
  + `<div style="position:relative">${o.m ? mk(3, "left:-38px;top:12px") : ""}${pickHint}</div>`;
SCR["AC-08"] = {
  name: "메인 PC: 누가 쓰나요", path: "모든 주소", who: "메인 PC(공용 계정의 기기)", enter: "메인 PC에서 앱을 열 때, 잠금을 누른 뒤, 한동안 손대지 않아 저절로 잠긴 뒤",
  html: () => door(pickBody({ m: 1 }), { wide: 1, who: WHO.mpc, mkWho: 4, sideNote: MPC_NOTE }),
  extra: () => alt("직원 목록을 불러오는 중", door(pickHead() + `<div class="dwait in"><span class="spin dsp"></span><span>직원 목록을 불러오는 중…</span></div>`, { wide: 1, who: WHO.mpc, sideNote: MPC_NOTE }))
    + alt("직원 목록을 불러오지 못했을 때", door(pickHead() + text(["직원 목록을 불러오지 못했어요."]) + acts(btn("다시 불러오기", "p", { kb: ["Enter"], fo: 1, lg: 1 })), { wide: 1, who: WHO.mpc, sideNote: MPC_NOTE }))
    + alt("아직 PIN을 받은 직원이 없을 때", door(pickHead() + `<div class="dnone">${giftbox(40, true)}<div><b>아직 PIN을 받은 직원이 없어요</b><p>책임자가 자기 기기에서 관리 → 사용자 관리로 가서 직원에게 임시 PIN을 주세요.</p></div></div>`, { wide: 1, who: WHO.mpc, sideNote: MPC_NOTE })),
  items: [
    ["상태 꼬리표", "초록 ‘메인 PC’. 막힌 것이 아니라 고르는 화면이라는 뜻."],
    ["직원 카드", "책임자에게 PIN을 받은 사용 중 계정만, 세 줄로. 이름 첫 글자 · 이름 · 역할 꼬리표. 잠긴 직원은 빨간 ‘잠김’에 흐리게, 눌리지 않아요. 처음 커서는 첫 카드, 고르면 AC-09."],
    ["손버릇", "Tab으로 옮기고 Enter로 골라요."],
    ["계정 · 기기 · 안내", "왼쪽 띠 아래. 공용 계정 이름과 기기, 다 쓰면 잠그라는 안내."],
  ],
  states: [
    "불러오는 중: ‘직원 목록을 불러오는 중…’. 못 불러옴: 서버 문구(없으면 ‘직원 목록을 불러오지 못했어요.’) + ‘다시 불러오기’.",
    "아무도 없음: ‘아직 PIN을 받은 직원이 없어요. 책임자가 자기 기기에서 관리 → 사용자 관리로 가서 직원에게 임시 PIN을 주세요.’",
    "저절로 잠김: 고른 직원으로 쓰는 동안 손대지 않으면 이 화면으로 돌아와요(담당자 10분, 책임자 5분). 마우스를 움직여도 쓰는 중으로 봐요. 같은 브라우저의 탭끼리 시간을 함께 세요.",
    "잠금을 누르면 서버에 묻기 전에 먼저 화면을 가려서, 앞 직원의 화면이 다시 보이지 않아요.",
    "공용 계정이 해제되면 다음 확인 때 보통 계정 화면(앱 안쪽 또는 AC-02~AC-06)으로 바뀌어요.",
  ],
  why: "선 채로 쓰는 메인 PC라 카드를 크게, 한 화면에 다 보이게 했어요. 직원이 열 명 남짓이라 찾기 칸은 두지 않았어요. 이름 첫 글자를 둔 것은 옆 줄 아래 내 이름 표시와 같은 모양이라, 들어간 뒤에도 누구로 쓰는지 같은 자리에서 확인할 수 있게 하려는 것이에요.",
  flow: "예전 앱: 없음(사람마다 로그인). 지금 앱: ‘메인 PC’, ‘누가 쓰나요?’, 2열 카드(이름 + 역할 · 잠김), 불러오는 중 · 실패 · 아무도 없음 문구, 아래 공용 기기 안내 + 기기 이름. 카드를 세 줄로 넓히고 안내는 왼쪽 띠로 옮겼어요.",
};

/* ---------- AC-09 PIN 넣기 ---------- */
/* 한 칸짜리 PIN 입력을 여섯 자리로 나눠 보여 줘요 */
const pinBox = (filled, o = {}) => `<span class="dpin${o.bad ? " bad" : ""}">${[0, 1, 2, 3, 4, 5].map((k) => `<i class="${k < filled ? "on" : ""}${k === filled && o.fo ? " cur" : ""}">${k < filled ? "●" : ""}</i>`).join("")}</span>`;
const picked = (s, m) => `<div class="dpick" style="position:relative">${m ? mk(m, "left:-38px;top:12px") : ""}<span class="dav">${s.name[0]}</span><b>${s.name}</b>${roleTag(s)}</div>`;
const pinBody = (o = {}) => {
  const s = o.s || STAFF[2];
  const msg = o.err ? `<p class="der">${i("alert", 16)}${o.err}</p>` : o.wait ? `<p class="dwt"><span class="spin"></span>앞 화면을 잠그는 중이에요. 끝나면 들어가요.</p>` : "";
  return head(tag("메인 PC", "g"), `${s.name}님, PIN을 넣으세요`, { mkTitle: o.m ? 1 : null })
    + picked(s, o.m ? 2 : null)
    + `<div class="dpf" style="position:relative">${o.m ? mk(3, "left:-38px;top:30px") : ""}<label>PIN</label>${pinBox(o.filled ?? 3, { fo: !o.err, bad: !!o.err })}${msg}</div>`
    + acts(btn("들어가기", "p", { kb: ["Enter"], lg: 1, busy: o.busy }) + btn("다른 직원 고르기", "s", { kb: ["Esc"], lg: 1, off: o.busy }), o.m ? 4 : null, "PIN을 잊었거나 잠겼으면 책임자에게 임시 PIN을 달라고 하세요.");
};
SCR["AC-09"] = {
  name: "메인 PC: PIN 넣기", path: "모든 주소", who: "메인 PC(공용 계정의 기기)", enter: "AC-08에서 직원 카드를 고를 때",
  html: () => door(pinBody({ m: 1 }), { who: WHO.mpc, sideNote: MPC_NOTE }),
  extra: () => alt("PIN이 6자리가 아닐 때", door(pinBody({ filled: 4, err: "PIN은 숫자 6자리예요." }), { who: WHO.mpc, sideNote: MPC_NOTE }))
    + alt("PIN이 틀렸을 때: 칸을 비우고 남은 횟수", door(pinBody({ filled: 0, err: "PIN이 맞지 않아요. 3번 더 틀리면 잠겨요." }), { who: WHO.mpc, sideNote: MPC_NOTE }))
    + alt("다섯 번 틀려 잠겼을 때", door(pinBody({ filled: 0, err: "PIN을 여러 번 틀려 잠겼어요. 책임자에게 풀어 달라고 하세요." }), { who: WHO.mpc, sideNote: MPC_NOTE }))
    + alt("앞 직원의 잠금이 아직 끝나지 않았을 때", door(pinBody({ filled: 6, wait: 1, busy: 1 }), { who: WHO.mpc, sideNote: MPC_NOTE })),
  items: [
    ["제목", "‘{이름}님, PIN을 넣으세요’. 고른 사람이 맞는지 제목에서 바로."],
    ["고른 직원", "AC-08의 카드와 같은 모양으로 한 번 더."],
    ["PIN 칸", "한 칸짜리 입력을 여섯 자리로 나눠 보여 줘요. 숫자만, 가려서, 6자리까지. 붙여 넣기 · 지우기는 한 칸처럼 돼요. 고르자마자 커서가 여기로 와요."],
    ["단추", "‘들어가기’(Enter), ‘다른 직원 고르기’(Esc, AC-08로). 들어가는 중에는 다른 직원으로 바꿀 수 없어요."],
  ],
  states: [
    "6자리가 아님: ‘PIN은 숫자 6자리예요.’",
    "틀림: 칸을 비우고 ‘PIN이 맞지 않아요. {N}번 더 틀리면 잠겨요.’",
    "다섯 번 틀림: ‘PIN을 여러 번 틀려 잠겼어요. 책임자에게 풀어 달라고 하세요.’ 그 직원은 책임자가 풀 때까지 잠겨요(관리 → 사용자 관리 ‘PIN 잠금 풀기’). 목록을 새로 불러와요.",
    "고를 수 없게 된 직원(그사이 사용 중지 등): ‘고를 수 없는 직원이에요. 목록을 새로 고치세요.’ 목록을 새로 불러와요.",
    "앞 직원의 잠금 요청이 아직 가는 중: ‘앞 화면을 잠그는 중이에요. 끝나면 들어가요.’ 끝난 뒤 들어가요.",
    "그 밖의 실패: ‘들어가지 못했어요. 잠시 뒤 다시 해 보세요.’",
    "임시 PIN이면 들어간 뒤 AC-10, 아니면 앱 안쪽(오늘 화면).",
  ],
  why: "PIN은 매일 몇 번씩 넣는 것이라, 여섯 자리가 몇 개 찼는지 눈으로 바로 보이게 나눴어요. 오류는 칸 바로 아래 한 줄이라 시선이 움직이지 않아요.",
  flow: "예전 앱: 없음. 지금 앱: 제목 ‘{이름}님, PIN을 넣으세요’, PIN 칸 하나, ‘들어가기’ · ‘다른 직원 고르기’, 아래 임시 PIN 안내, 6자리 · 틀림 · 잠김 · 잠그는 중 문구. 칸을 여섯 자리로 보여 주는 것만 바꿨어요. 역할 이름은 책임자로(#43).",
};

/* ---------- AC-10 임시 PIN 바꾸기 ---------- */
const dots = "••••••";
const tempBody = (o = {}) => head(tag("임시 PIN", "y"), "정다솜님, 내 PIN을 정하세요", { mkTag: o.m ? 1 : null })
  + text(["책임자가 준 임시 PIN으로 들어왔어요. 나만 아는 숫자 6자리로 바꿔야 쓸 수 있어요."], o.m ? 2 : null)
  + `<div class="dform" style="position:relative">${o.m ? mk(3, "left:-38px;top:30px") : ""}${fld("받은 임시 PIN", o.cur ?? dots, { ph: "숫자 6자리", err: o.errCur, fo: o.foCur })}${fld("새 PIN", o.n1 ?? "", { ph: "숫자 6자리", err: o.err1, fo: o.fo1 ?? (!o.errCur && !o.err2 && o.n1 == null) })}${fld("새 PIN 한 번 더", o.n2 ?? "", { ph: "숫자 6자리", err: o.err2, fo: o.fo2 })}<small class="rhint">같은 숫자만 쓰거나 123456처럼 이어지는 숫자는 쓸 수 없어요.</small></div>`
  + acts(btn("PIN 바꾸기", "p", { kb: ["Enter"], lg: 1 }) + btn("잠금(다른 직원 고르기)", "s", { lg: 1 }), o.m ? 4 : null);
SCR["AC-10"] = {
  name: "임시 PIN 바꾸기", path: "모든 주소", who: "메인 PC에서 임시 PIN으로 들어온 직원", enter: "AC-09에서 임시 PIN으로 들어왔을 때. 바꾸기 전에는 앱 안쪽이 열리지 않아요",
  html: () => door(tempBody({ m: 1 }), { who: [["고른 직원", "정다솜", "메인 PC 전용"], ["이 기기", "사무실-메인PC"]], sideNote: MPC_NOTE }),
  extra: () => alt("받은 임시 PIN이 틀렸을 때", door(tempBody({ cur: "", n1: dots, n2: dots, errCur: "지금 PIN이 맞지 않아요. 4번 더 틀리면 잠겨요.", foCur: 1 }), { who: [["고른 직원", "정다솜", "메인 PC 전용"], ["이 기기", "사무실-메인PC"]], sideNote: MPC_NOTE }))
    + alt("새 PIN이 규칙에 맞지 않을 때", door(tempBody({ n1: dots, n2: dots, err1: "123456처럼 이어지는 숫자는 쓸 수 없어요.", fo1: 1 }), { who: [["고른 직원", "정다솜", "메인 PC 전용"], ["이 기기", "사무실-메인PC"]], sideNote: MPC_NOTE }))
    + alt("새 PIN 두 칸이 서로 다를 때", door(tempBody({ n1: dots, n2: dots, err2: "새 PIN이 서로 달라요. 다시 넣어 주세요.", fo2: 1 }), { who: [["고른 직원", "정다솜", "메인 PC 전용"], ["이 기기", "사무실-메인PC"]], sideNote: MPC_NOTE })),
  items: [
    ["상태 꼬리표", "노란 ‘임시 PIN’."],
    ["설명", "왜 바꿔야 하는지, 바꾸기 전에는 쓸 수 없다는 것."],
    ["세 칸", "받은 임시 PIN · 새 PIN · 새 PIN 한 번 더. 칸 모양과 규칙 문구는 내 정보의 PIN 바꾸기(ME-05)와 같아요. 오류는 그 칸 아래, 커서는 첫 틀린 칸으로."],
    ["단추", "‘PIN 바꾸기’(Enter), ‘잠금(다른 직원 고르기)’는 바꾸지 않고 AC-08로."],
  ],
  states: [
    "받은 임시 PIN이 6자리가 아님: ‘책임자에게 받은 임시 PIN을 넣으세요.’ 틀림: ‘지금 PIN이 맞지 않아요. {N}번 더 틀리면 잠겨요.’(PIN 넣기와 함께 세요, 5번이면 잠김)",
    "새 PIN 규칙: ‘같은 숫자만 쓴 PIN은 쓸 수 없어요.’ ‘123456처럼 이어지는 숫자는 쓸 수 없어요.’ ‘지금 PIN과 다른 숫자로 정하세요.’ ‘새 PIN이 서로 달라요. 다시 넣어 주세요.’",
    "바꿈: 위 알림 ‘PIN을 바꿨어요.’ 그리고 앱 안쪽(오늘 화면).",
    "잠김: 위 빨간 알림 ‘PIN을 여러 번 틀려 잠겼어요. 책임자에게 풀어 달라고 하세요.’ AC-08로.",
  ],
  why: "처음 한 번만 보는 화면이라 해야 할 일 하나만 남겼어요. 누구로 들어왔는지는 제목과 왼쪽 띠에 함께 있어, 남의 임시 PIN으로 잘못 들어왔을 때 바로 알 수 있어요.",
  flow: "예전 앱: 없음. 지금 앱: ‘임시 PIN’, ‘{이름}님, 내 PIN을 정하세요’, 같은 설명, 세 칸 + 규칙 + ‘PIN 바꾸기’, 아래 ‘잠금(다른 직원 고르기)’. 그대로 따랐고 역할 이름만 책임자로(#43).",
};

/* ---------- 앱 안의 막힘 화면 ---------- */
const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.map(([ic, t]) => `<span class="rl">${i(ic, 22)}${t}${t === "관리" ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av">박</span></nav>`;
const inApp = (title, body) => `<div class="k4 scr"><div class="shellx" style="height:950px;position:relative">${rail}<div class="pmain"><div class="phd"><h2>${title}</h2></div><div class="tfill"><div class="tw scard">${body}</div></div></div></div></div>`;
SCR["AC-11"] = {
  name: "없는 화면", path: "없는 주소", who: "모두", enter: "주소를 잘못 적었거나 예전 주소로 들어올 때",
  html: () => inApp("없는 화면", `<div style="position:relative">${mk(1, "left:calc(50% - 200px);top:30px")}${empty("없는 화면이에요", "주소가 바뀌었거나 잘못 입력됐어요.", btn("오늘 화면으로", "p", { kb: ["Enter"], fo: 1 }))}</div>`),
  items: [
    ["빈 화면", "다른 탭의 빈 상태와 같은 모양. 단추 하나로 오늘 화면으로 가요. 옆 줄은 그대로라 다른 메뉴로도 갈 수 있어요."],
  ],
  states: [
    "담당자가 관리 주소로 들어오면 이 화면이 아니라 관리 탭의 막힘 화면이에요(AD-01의 다른 모습).",
  ],
  why: "앱 안에서 일어나는 일이라 문 앞 화면이 아니라 앱 틀 안에 두었어요. 빈 상태와 같은 말투로, 무엇을 하면 되는지만.",
  flow: "예전 앱: 없음(없는 파일은 서버 기본 화면). 지금 앱: ‘없는 화면이에요’, ‘주소가 바뀌었거나 잘못 입력됐어요.’, ‘대시보드로 가기’. 4판에서 대시보드 이름이 ‘오늘’이라 단추를 ‘오늘 화면으로’로 바꿨어요.",
};
SCR["AC-12"] = {
  name: "화면 오류", path: "모든 주소", who: "모두", enter: "화면을 그리다 예상하지 못한 문제가 났을 때",
  html: () => door(head(tag("화면 오류", "r"), "화면을 그리다 문제가 생겼어요", { mkTag: 1 })
    + text(["새로 고치면 대부분 해결돼요. 계속되면 책임자에게 어떤 화면에서 무엇을 눌렀는지 알려 주세요."], 2)
    + acts(btn("새로 고침", "p", { kb: ["F5"], fo: 1, lg: 1 }), 3)),
  items: [
    ["상태 꼬리표", "빨간 ‘화면 오류’. 다른 문 앞 화면과 같은 자리에."],
    ["설명", "먼저 해 볼 것(새로 고침)과, 계속될 때 누구에게 무엇을 알릴지."],
    ["새로 고침", "처음 커서. Enter나 F5로 다시 불러와요."],
  ],
  states: [
    "자세한 오류 내용은 화면에 보이지 않고 개발자 도구 콘솔에만 남아요.",
  ],
  why: "앱이 그리던 화면이 깨진 상태라 옆 줄도 믿을 수 없어요. 그래서 문 앞 화면 틀로 바꿔 깨끗한 화면에서 한 가지만 하게 했어요.",
  flow: "예전 앱: 없음. 지금 앱: 꼬리표 없이 ‘화면을 그리다 문제가 생겼어요’, 같은 설명, ‘새로 고침’. 다른 문 앞 화면과 맞춰 꼬리표만 더했어요.",
};

const ORDER = ["AC-01", "AC-02", "AC-03", "AC-04", "AC-05", "AC-06", "AC-07", "AC-08", "AC-09", "AC-10", "AC-11", "AC-12"];
function page(id) {
  const s = SCR[id];
  const k = ORDER.indexOf(id);
  const nav = `<div class="snav">${k > 0 ? `<a href="${ORDER[k - 1]}.html">← ${ORDER[k - 1]} ${SCR[ORDER[k - 1]].name}</a>` : `<a href="adm.html">← 관리 목차</a>`}<a href="acc.html">접속·PIN 목차</a>${k < ORDER.length - 1 ? `<a href="${ORDER[k + 1]}.html">${ORDER[k + 1]} ${SCR[ORDER[k + 1]].name} →</a>` : `<span></span>`}</div>`;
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
  return `<div class="spec4"><div class="snav"><a href="adm.html">← 관리 목차</a><span></span><span></span></div><div class="k4 smeta"><div><span class="sid">접속·PIN</span><h1>접속 · PIN 화면 · 4판</h1></div><dl><div><dt>크기</dt><dd>FHD 1920×1080 모니터에서 크롬을 최대화했을 때 앱이 쓰는 1920×950</dd></div><div><dt>흐름</dt><dd>로그인 없이 Tailscale 계정과 기기로 알아봐요. 쓸 수 없으면 AC-02~AC-07, 메인 PC는 AC-08 → AC-09(→ AC-10). 문 앞 화면은 모두 왼쪽 숲색 띠 + 오른쪽 안내 한 틀</dd></div><div><dt>예시</dt><dd>사람 · 기기 · 주소는 모두 지어낸 값</dd></div></dl></div>
<div class="k4 sidx">${ORDER.map((id) => `<a href="${id}.html"><span class="sid">${id}</span><b>${SCR[id].name}</b><small>${SCR[id].enter}</small></a>`).join("")}</div></div>`;
}

const CSS = `
.k4 .dside{position:relative;flex:none;width:520px;background:var(--forest);color:var(--on);display:flex;flex-direction:column;padding:56px 56px 52px;overflow:hidden}
.k4 .dmo{position:absolute;right:-150px;top:280px;fill:none;stroke:var(--on-line);stroke-width:.22;opacity:.32}
.k4 .dbrand{position:relative;display:flex;align-items:center;gap:14px;font-size:22px;font-weight:800;letter-spacing:-.02em}
.k4 .dwho{position:relative;margin:auto 0 0;display:flex;flex-direction:column;gap:16px}
.k4 .dwho dt{font-size:13px;color:var(--on-soft)}.k4 .dwho dd{margin:3px 0 0;font-size:18px;font-weight:700}.k4 .dwho dd small{font-size:14px;font-weight:500;color:var(--on-soft);margin-left:4px}
.k4 .dsn{margin:6px 0 0;padding-top:16px;border-top:1px solid var(--on-line);font-size:14.5px;line-height:1.6;color:var(--on-soft);max-width:380px}
.k4 .dmain{position:relative;flex:1;display:flex;align-items:center;padding:0 140px}
.k4 .dbody{width:640px;display:flex;flex-direction:column}.k4 .dbody.wide{width:1000px}
.k4 .dbody .tg{font-size:14px;height:28px;padding:0 11px}
.k4 .dbody h1{margin:16px 0 0;font-size:38px;line-height:1.32;font-weight:800;letter-spacing:-.03em;color:var(--forest);text-wrap:balance}
.k4 .dtext{margin-top:18px;display:flex;flex-direction:column;gap:10px;font-size:18px;line-height:1.65;color:var(--ink2);text-wrap:pretty}.k4 .dtext p{margin:0}
.k4 .dn{font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums}
.k4 .dact{margin-top:32px;display:flex;gap:10px;align-items:center}
.k4 .dnote{margin:16px 0 0;font-size:14.5px;color:var(--mut)}
.k4 .dlive{margin:26px 0 0;display:flex;align-items:center;gap:10px;font-size:15px;color:var(--mut)}
.k4 .ddot{width:9px;height:9px;border-radius:50%;background:var(--leaf);box-shadow:0 0 0 5px var(--mint)}
.k4 .dwait{display:flex;align-items:center;gap:14px;font-size:19px;color:var(--mut)}.k4 .dwait.in{margin-top:34px;font-size:17px}
.k4 .dsp{width:22px;height:22px;border-width:2.5px;color:var(--pine)}
.k4 .dstaff{margin-top:30px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.k4 .dst{display:flex;align-items:center;gap:14px;height:88px;padding:0 22px;border-radius:16px;background:var(--surface);box-shadow:0 1px 2px var(--shadow);font-size:20px}
.k4 .dst b{flex:1;font-weight:700;color:var(--ink)}
.k4 .dst.fo{box-shadow:0 0 0 2.5px var(--pine),0 0 0 6px var(--glow)}
.k4 .dst.lk{background:var(--surface3);box-shadow:inset 0 0 0 1px var(--line2)}.k4 .dst.lk b{color:var(--dis)}.k4 .dst.lk .dav{background:var(--chip);color:var(--dis)}
.k4 .dav{flex:none;width:44px;height:44px;border-radius:50%;background:var(--mint);color:var(--forest);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800}
.k4 .dhint{margin:20px 0 0;display:flex;align-items:center;gap:6px;font-size:14.5px;color:var(--mut)}
.k4 .dnone{margin-top:30px;display:flex;gap:18px;align-items:flex-start;padding:24px 26px;border-radius:16px;background:var(--surface);box-shadow:0 1px 2px var(--shadow);max-width:720px}.k4 .dnone b{font-size:18px;color:var(--forest)}.k4 .dnone p{margin:6px 0 0;font-size:16px;line-height:1.6;color:var(--mut)}
.k4 .dpick{margin-top:22px;display:flex;align-items:center;gap:14px;align-self:flex-start;padding:10px 20px 10px 10px;border-radius:999px;background:var(--surface);box-shadow:0 1px 2px var(--shadow);font-size:18px}.k4 .dpick b{font-weight:700}
.k4 .dpf{margin-top:28px;display:flex;flex-direction:column;gap:10px}.k4 .dpf label{font-size:14px;font-weight:700;color:var(--ink2)}
.k4 .dpin{display:flex;gap:12px}.k4 .dpin i{width:64px;height:76px;border-radius:14px;background:var(--fillh);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:22px;color:var(--forest)}
.k4 .dpin i.cur{background:var(--surface);box-shadow:0 0 0 2.5px var(--forest),0 0 0 6px var(--glow)}
.k4 .dpin.bad i{background:var(--redbg2);box-shadow:inset 0 0 0 1.5px var(--red)}
.k4 .der{margin:2px 0 0;display:flex;align-items:center;gap:7px;font-size:15.5px;font-weight:600;color:var(--red)}
.k4 .dwt{margin:2px 0 0;display:flex;align-items:center;gap:9px;font-size:15.5px;color:var(--mut)}.k4 .dwt .spin{color:var(--pine)}
.k4 .dform{margin-top:26px;display:flex;flex-direction:column;gap:14px;width:420px}.k4 .dform .f{flex:none!important}
.k4 .dtt{top:24px}
`;
return { SCR, ORDER, page, index, CSS };
})();
