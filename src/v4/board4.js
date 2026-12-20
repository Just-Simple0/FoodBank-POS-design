/* 4판 공통 조각 보드 (예전 앱 모양을 가져오지 않고 새로 잡음, 글꼴 아스타 산스) */
const B4 = (() => {
const { ct, i, kb, btn, ib, tag, fld, dd, chk, sw, seg, CAT, giftbox, pointBox, scoreCard, tr, table, pager, empty, errBox, note, toast, dialog } = K4;
const sec = (title, why, flow, demo) => `<section class="sec"><div class="why"><h2>${title}</h2><dl><div><dt>고른 까닭</dt><dd class="new">${why}</dd></div>${flow ? `<div><dt>빠지지 않게 확인한 흐름</dt><dd>${flow}</dd></div>` : ""}</dl></div><div class="demo">${demo}</div></section>`;
const cap = (t) => `<p class="cap">${t}</p>`;
const railItems = [["home", "오늘"], ["scan", "창구"], ["user", "고객"], ["box", "상품"], ["chart", "기록"], ["gear", "관리"]];
const rail = (cur = "창구", badge = "관리") => `<nav class="rail">${giftbox(30)}<span style="height:10px"></span>${railItems.map(([ic, t]) => `<span class="rl${t === cur ? " on" : ""}">${i(ic, 22)}${t}${t === badge ? "<em>12</em>" : ""}</span>`).join("")}<span class="sp"></span><span class="rl">${i("lock", 20)}잠금</span><span class="av">박</span></nav>`;

function components() {
  const sw6 = [["숲", "var(--forest)", "주 단추·옆 줄·제목"], ["솔", "var(--pine)", "초점·선택·켜짐"], ["잎", "var(--leaf)", "옆 줄의 지금 메뉴 표시"], ["새싹", "var(--mint)", "고른 줄·좋은 상태"], ["당근", "var(--carrot)", "처리할 일 수·주의"], ["노른자", "var(--yolk)", "경고 띠(옅게)"]];
  const parts = [["곡물", 6, CAT.곡물], ["음료", 4, CAT.음료], ["통조림", 5, CAT.통조림], ["면", 3, CAT.면]];
  const overParts = [["곡물", 9, CAT.곡물], ["음료", 8, CAT.음료], ["통조림", 10, CAT.통조림], ["면", 5, CAT.면]];
  return `<div class="k4 board">
<div class="bh"><div><h1>공통 조각 · 4판</h1><p>생김새는 새로 잡았어요. 예전 앱은 흐름이 빠지지 않았는지 맞춰 보는 데만 썼고, 모양은 가져오지 않았어요. 각 조각 왼쪽에 고른 까닭과, 예전 앱에서 확인한 흐름을 적었어요. 글꼴은 아스타 산스예요.</p></div>${giftbox(40)}</div>

${sec("색과 글자", "색은 정하신 푸드뱅크 색 그대로예요. 글꼴은 고르신 아스타 산스로, 본문 400·강조 600·제목 800 세 굵기만 써요. 숫자는 모두 자리를 맞춰 표와 점수가 흔들리지 않게 했어요.", "",
`<div class="gs">${sw6.map(([n, c, u]) => `<div class="sw6"><i style="background:${c}"></i><div><b>${n}</b>${u}</div></div>`).join("")}</div>
<div class="rw c" style="gap:28px"><span style="font-size:30px;font-weight:800;color:var(--forest);letter-spacing:-.03em">물품 제공</span><span style="font-size:19px;font-weight:800">판 제목 19</span><span>본문 15 · 표 14.5</span><span class="muted" style="font-size:13px">보조 13</span><span style="font-size:22px;font-weight:600">0123456789</span></div>`)}

${sec("색 묶음(토큰)", "화면의 모든 색은 아래 이름으로만 써요. 단추 · 표 · 판 어디에도 색 값을 바로 적지 않아요. 나중에 다크 모드를 넣을 때는 같은 이름에 값만 다른 묶음을 하나 더 두면 되고, 화면 코드는 그대로예요(다크 모드는 나중 할 일, 이슈로 남김).", "예전 앱: 머리 줄 달·해 아이콘으로 다크 모드를 켜고 껐고, 저장값이 없으면 컴퓨터 설정을 따랐어요. 지금 앱: 빠짐. 4판은 색 묶음만 맞춰 두고 다크 모드는 나중에(#42).",
`<div class="tkg">${[...new Set(K4.TOKENS.map((t) => t[2]))].map((g) => `<div class="tkb"><h4>${g}</h4>${K4.TOKENS.filter((t) => t[2] === g).map(([n, v, , u]) => `<div class="tkr"><i style="background:var(--${n})"></i><code>--${n}</code><span class="muted">${v}</span><span>${u}</span></div>`).join("")}</div>`).join("")}</div>`)}

${sec("화면 틀", "메뉴를 왼쪽 좁은 줄로 뺐어요. 창구 화면은 담은 물품 표가 한 줄이라도 더 보이는 게 중요한데, 위에 메뉴를 두면 그만큼 세로가 줄어요. 메뉴가 여섯 개라 아이콘과 이름을 같이 둬도 줄이 좁게 끝나요. 페이지 안 나눔(물품 제공·교환)은 제목 옆 밑줄 탭으로 둬요.", "메뉴 여섯 개와 책임자만 보는 관리 메뉴, 처리할 일 수 표시, 메인 PC의 잠금 단추.",
`<div class="shellx">${rail()}<div class="pmain"><div class="phd"><h2>물품 제공</h2><div class="ut"><span class="on">물품 제공</span><span>물품 교환</span></div></div><div class="ghost" style="height:62px"></div><div class="rw" style="flex:1;gap:14px"><div class="ghost" style="flex:1;height:100%"></div><div class="ghost" style="width:300px;height:100%"></div></div></div></div>`)}

${sec("단추", "단추엔 테두리를 두지 않고 바탕색만 둬요. 테두리가 없어서 키보드로 옮겨 가면 초점 테두리 한 줄만 둘러져 어디에 있는지 또렷해요. 보조 단추는 옅은 회색, 지우기처럼 되돌릴 수 없는 일은 옅은 빨강, 주 단추만 숲색으로 채워 한 화면에 하나만 눈에 띄게 해요. 입력 칸의 옅은 초록과 색이 달라 적는 곳과 누르는 곳이 섞이지 않아요. 자주 쓰는 단추엔 단축키를 같이 적고, 누르는 중엔 글자를 그대로 두고 도는 표시만 붙여 폭이 안 바뀌어요.", "제공 기록(Ctrl+Enter), 대기에서 빼기, 지우기, 엑셀로 받기, 줄 고치기·빼기.",
`<div class="rw c">${btn("제공 기록", "p", { kb: ["Ctrl", "Enter"] })}${btn("취소", "s")}${btn("대기에서 빼기", "s", { icon: "x" })}${btn("지우기", "dd")}${btn("이 줄 빼기", "d", { sm: 1 })}${btn("엑셀로 받기", "q", { icon: "dl" })}</div>
<div class="rw c">${btn("취소", "s", { hov: 1 })}<span class="muted" style="font-size:12.5px">올렸을 때</span>${btn("취소", "s", { act: 1 })}<span class="muted" style="font-size:12.5px">누를 때</span>${btn("취소", "s", { fo: 1, kb: ["Esc"] })}${btn("제공 기록", "p", { fo: 1 })}<span class="muted" style="font-size:12.5px">키보드 초점</span>${btn("기록하는 중…", "p", { busy: 1 })}${btn("제공 기록", "off")}<span class="muted" style="font-size:12.5px">못 누름(까닭은 단추 옆에 글로)</span></div>
<div class="rw c">${btn("제공 기록 · 18점", "p", { lg: 1, kb: ["Ctrl", "Enter"] })}<span class="muted" style="font-size:12.5px">창구의 큰 단추</span>${ib("edit", "고치기")}${ib("trash", "빼기", "hov")}</div>`)}

${sec("입력 칸", "입력 칸은 옅은 초록 채움만 두고 선은 긋지 않았어요. 단추는 테두리 없이 회색 바탕이라 색으로 적는 곳과 누르는 곳이 갈리고, 입력 칸은 칸 위 이름과 왼쪽 정렬 글자로도 알아봐요. 커서가 들어가면 바탕이 흰색이 되고 칸 둘레에 솔색 테두리가 둘러져요. 오류면 칸 둘레에 빨간 테두리와 옅은 빨간 바탕을 두고 칸 바로 아래 빨간 글로 고칠 방법을 알리며, 저장을 누르면 첫 틀린 칸으로 커서를 옮겨요. 고칠 수 없는 칸은 채움도 선도 없이 글자만 둬서 단추와 헷갈리지 않아요.", "이름·전화·생년월일·행정구역, 제공 비고(비워도 됨), 생명사랑 체크, 기간 고르기.",
`<div class="card"><div class="rw">${fld("이름", "박구름")}${fld("전화번호", "010-0000-28", { fo: 1 })}${fld("생년월일", "1948-13-02", { err: "예: 1948-03-12처럼 적어 주세요" })}</div>
<div class="rw" style="margin-top:14px">${fld("이번 제공 비고", "", { ph: "예: 쌀은 다음 방문 때 드리기로 함", opt: 1 })}${dd("행정구역", "가나동")}${fld("제공일시", "2026. 12. 18. 10:12", { ro: 1, hint: "기록된 뒤엔 고칠 수 없어요" })}</div>
<div class="rw c" style="margin-top:16px;gap:24px">${chk(true, "생명사랑")}${chk(false, "지원 중단 포함")}${sw(true, "알림음 켜기")}${seg(["이번 달", "지난달", "직접 고르기"], 0)}</div></div>
${cap("상태: 이름은 기본, 전화번호는 커서가 들어간 칸, 생년월일은 오류, 이번 제공 비고는 빈 칸, 제공일시는 고칠 수 없는 칸")}
${cap("창구 바코드 칸: 같은 식구지만 크고, 창구에 있는 동안 늘 커서가 있는 칸")}
${fld("", "", { big: 1, lead: "scan", ph: "상품 검색하기", fo: 1 })}`)}

${sec("찾고 고르기", "고객을 찾으면 칸 바로 아래에 목록이 펼쳐지고, 오른쪽에 고른 사람의 주소·최근 방문·비고가 보여요. 이름이 같은 분을 잘못 고르지 않게 미리보기를 두었고, 화면을 덮지 않아 기다리는 고객 줄이 계속 보여요. 키보드만으로 옮기고 고르고 닫아요.", "이름으로 찾기, 같은 이름 구분(생년월일·전화), 이번 달 이미 받은 분 표시, 한 명이어도 확인하고 고르기.",
`<div style="width:760px">${fld("", "박구", { fo: 1, lead: "search" })}<div class="opts" style="margin-top:6px"><div class="ol"><div class="on"><span><mark>박구</mark>름 <small>1948-03-12 · 010-0000-2817</small></span>${tag("지원", "g")}</div><div><span><mark>박구</mark>슬 <small>1955-07-30 · 전화번호 없음</small></span>${tag("지원", "g")}</div><div><span><mark>박구</mark>영 <small>생년월일 없음 · 010-0000-5512</small></span>${tag("이번 달 받음", "y")}</div><div class="of"><span>${kb("↑")}${kb("↓")} 옮기기</span><span>${kb("Enter")} 대기에 넣기</span><span>${kb("Esc")} 닫기</span></div></div><div class="pv"><b>박구름</b><span>여 · 가나동 12-3</span><span class="muted">최근 방문 2026. 11. 14.</span><span>비고: 거동이 불편해 대신 수령 가능</span></div></div></div>`)}

${sec("판과 표", "판은 테두리 없이 흰 바탕에 아주 옅은 그림자만 둬요. 표는 말씀하셨던 방식대로 쪽 번호 단추와 전체 쪽 수를 보이고, 정렬한 열엔 ▲·▼를 붙여요. 숫자 칸은 오른쪽 정렬, 줄 끝 아이콘 단추엔 이름표를 달아요. 분류는 진열대 가격표처럼 색 띠가 달린 꼬리표로, 점수 상자의 분류 색과 같아요.", "정렬, 쪽 넘김, 줄 고치기·빼기, 불러오는 중 표시.",
table(["상품", "분류", ["수량", { num: 1 }], ["점수 ▼", { num: 1 }], ""], [
  tr(["백미 4kg", ct("곡물"), ["1", "num"], ["3", "num"], [`<span class="acts">${ib("edit", "고치기")}${ib("trash", "빼기")}</span>`, ""]]),
  tr(["두유 190ml", ct("음료"), ["3", "num"], ["1.5", "num"], [`<span class="acts">${ib("edit", "고치기")}${ib("trash", "빼기", "hov")}</span>`, ""]], "hov"),
  tr(["참치캔 150g", ct("통조림"), ["2", "num"], ["4", "num"], [`<span class="acts">${ib("edit", "고치기")}${ib("trash", "빼기")}</span>`, ""]], "sel"),
  tr([`<span class="skel" style="display:block;width:140px"></span>`, `<span class="skel" style="display:block;width:54px"></span>`, ["", "num"], ["", "num"], ""]),
], `<span class="muted">모두 312개 중 51–100 · 한 쪽에 50개</span>${pager(2, 7)}`))}

${sec("묻고 확인하기", "흐름 중에 생기는 질문(한도 넘음 등)은 그 자리 노란 띠로 물어서 바코드를 찍던 손이 멈추지 않게 해요. 되돌릴 수 없는 일(기록 지우기·정리, 담은 물품이 있는 고객을 대기에서 빼기)만 가운데 창으로 물어요. 창은 Esc로 닫히고, 지우기 창은 처음 커서가 취소에 있어요. 실행 단추는 읽는 끝인 오른쪽에 두고 Enter와 묶었어요.", "한도 넘음 경고(막지 않고 물음), 대기에서 빼기 확인, 기록 지우기 확인, 생명사랑 중복 경고.",
`<div class="bar">${i("alert", 20)}<span><b>음료가 한도보다 1개 많아요.</b> 두유 3개 · 한도 2개</span><span class="gap">${btn("한 개 빼기", "s", { sm: 1 })}${btn("이대로 기록", "p", { sm: 1, kb: ["Enter"] })}</span></div>
<div class="stage">${dialog("박구름님을 대기에서 뺄까요?", "<p>담아 둔 물품 4가지도 함께 지워져요. 다시 넣으면 처음부터 담아요.</p>", btn("취소", "s", { kb: ["Esc"] }) + btn("대기에서 빼기", "p", { kb: ["Enter"], fo: 1 }))}${dialog("이 제공 기록을 지울까요?", "<p>2026. 12. 18. 박구름님 18점 기록이 지워져요.</p>", btn("취소", "s", { fo: 1, kb: ["Esc"] }) + btn("지우기", "dd"), { d: 1 })}</div>`)}

${sec("짧은 알림", "알림은 화면 위쪽 제목 줄 가운데에 떠요. 창구는 서서 쓰는 자리라 아래쪽에 뜨면 잘 안 보인다는 현장 의견이 있었어요. 한 번에 3개까지 보이고 새 알림이 맨 위에 와요. 잘 됐다는 알림은 3초쯤 뒤 사라지고, 오류는 닫을 때까지 남아요. 4번째가 오면 가장 오래된 잘 됐다는 알림부터 빠져요. 칸에 관한 오류는 알림 대신 칸 아래 글로 알려요.", "기록 완료, 저장 실패, 서버 연결 끊김.",
`<div class="rw" style="gap:22px;align-items:center"><div class="mini"><span class="mr"></span><span class="mb"></span><span class="ma"></span><span class="ms"></span><span class="mt"></span><span class="mk"></span></div><div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start">${toast("박구름님 제공을 기록했어요(18점).")}${toast("서버에 연결할 수 없어 기록하지 못했어요. 다시 눌러 주세요.", "r", { close: 1 })}</div></div>`)}

${sec("비어 있을 때", "빈 곳엔 선으로 그린 선물 상자, 무엇이 비었는지 한 줄, 다음에 할 일을 둬요. 할 일이 있으면 단추 하나만.", "",
`<div class="rw" style="gap:18px"><div class="card" style="flex:1">${empty("담긴 물품이 없어요", "바코드를 찍거나 상품 이름을 치면 여기에 담겨요.")}</div><div class="card" style="flex:1">${empty("찾는 고객이 없어요", "이름 앞 두 글자로 다시 찾아보세요.", btn("새 고객 추가", "s", { sm: 1, icon: "plus" }))}</div></div>`)}

${sec("불러오지 못했을 때", "목록이나 판을 메인 PC에서 받아 오지 못하면, 빈 상태와 같은 자리에 빨간 네모 상자 하나를 둬요. 끊긴 플러그 아이콘, 무엇을 못 불러왔는지 한 줄, 다음에 할 일 한 줄, 그리고 상자 안의 「다시 불러오기」. 고객·상품·분류 정책뿐 아니라 아직 안 그린 기록·관리 탭의 목록도 모두 이 상자를 써요. 저장이나 기록처럼 누른 일이 실패한 건 상자 대신 위쪽 빨간 알림으로 알려요.", "예전 앱: 목록마다 문구와 모양이 제각각(빨간 글 한 줄, 알림창). 지금 앱: ‘불러오지 못했어요’ + 다시 불러오기 단추.",
`<div class="rw" style="gap:18px">${errBox("고객 목록을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh" }))}${errBox("분류 정책을 불러오지 못했어요", "메인 PC가 켜져 있는지 확인한 뒤 다시 불러와 주세요.", btn("다시 불러오기", "s", { icon: "refresh" }))}</div>`)}

${sec("점수 상자", "이 앱의 얼굴이에요. 30칸에 분류마다 제 색으로 칸이 차서, 숫자를 읽지 않아도 얼마나 남았는지와 무엇으로 찼는지가 보여요. 위에 큰 숫자, 아래에 분류별 몫. 30점을 넘으면 넘친 칸이 빨간 빗금이 되고 기록 단추가 막혀요. 대기 줄에선 한 줄짜리로 줄여요.", "30점 한도(넘으면 기록 못 함), 분류별 점수, 대기 고객마다 담은 점수.",
`<div class="rw" style="gap:28px;align-items:flex-start"><div class="card">${scoreCard(parts)}</div><div class="card">${scoreCard(overParts)}</div><div style="display:flex;flex-direction:column;gap:8px">${cap("대기 줄 한 칸")}<div class="qi"><div class="r1"><b>박구름</b>${tag("18점", "g")}</div>${pointBox(parts, 30, { line: 1 })}</div><div class="qi"><div class="r1"><b>최다온</b>${tag("3점", "g")}</div>${pointBox([["곡물", 3, CAT.곡물]], 30, { line: 1 })}</div></div></div>`)}

${sec("꼬리표와 띠", "분류(곡물·음료…)는 색 띠 가격표, 상태(지원·이번 달 받음…)는 옅은 바탕 꼬리표로 나눴어요. 분류 색은 점수 상자와 같은 뜻이고, 상태 색은 어디서든 같은 뜻이에요.", "생명사랑 받음, 이번 달 받음, 한도 넘음, 책임자 표시.",
`<div class="rw c">${ct("곡물")}${ct("음료")}${ct("통조림")}${ct("면")}${ct("신선")}${ct("생필품")}<span style="width:16px"></span>${tag("지원", "g")}${tag("중단")}${tag("생명사랑 받음", "g")}${tag("이번 달 받음", "y")}${tag("한도 넘음", "r")}${tag("책임자", "k")}</div>
${note("이 PC는 메인 PC예요. 자리를 비울 땐 잠금을 눌러 주세요.", "g")}${note("박구름님은 이번 분기에 이미 생명사랑을 받았어요. 그래도 함께 기록할 수 있어요.", "y", "alert")}${note("서버에 연결할 수 없어요. 메인 PC가 켜져 있는지 확인해 주세요.", "r", "alert")}`)}

${sec("알림음", "창구에서 직원은 화면보다 바코드와 손님을 보고 있어서, 막혔을 때만 짧은 두 음(낮→높, 0.3초)을 울려 귀로도 알게 해요. 울리는 곳은 넷: 잘못된 바코드(13자리 아님·검사 숫자 틀림), 처음 보는 바코드, 담다가 한도를 처음 넘을 때, 이번 달 이미 받은 고객을 골랐을 때. 기록 완료 같은 성공 소리는 없어요. PC마다 내 정보 ‘이 PC’에서 켜고 끄고, 크기는 PC 소리 크기를 따라요.", "예전 앱 · 지금 앱 모두 알림음 없음. 4판에서 새로 넣었어요(#40).",
`<div class="snd">${i("vol", 22)}<span class="wave">${[10, 16, 22, 14, 26, 28, 18].map((h) => `<i style="height:${h}px"></i>`).join("")}</span><span><b>막혔을 때 네 곳</b><br><span class="muted" style="font-size:13px">잘못된 바코드 · 처음 보는 바코드 · 한도 넘음 · 이번 달 이미 받은 고객 · 두 음 0.3초</span></span><span style="margin-left:auto">${sw(true, "막혔을 때 알림음")}</span></div>`)}
</div>`;
}

const NOTES = [
  "생김새는 예전 앱을 따르지 않고 새로 잡았어요. 예전 앱 문서는 흐름이 빠지지 않았는지 맞춰 보는 데만 썼고, 각 조각의 '빠지지 않게 확인한 흐름'에 적었어요.",
  "글꼴은 고르신 아스타 산스예요(OFL, 프로그램 안에 넣어 인터넷 없이 써요). 이 페이지는 글꼴 파일을 함께 올려 두어 보시는 기기에 글꼴이 없어도 아스타 산스로 보여요.",
  "예전 앱에 있던 다크 모드는 지금 앱에서 빠졌어요. 4판은 밝은 화면만 그리고 색을 모두 색 묶음(토큰)으로 맞춰 뒀어요. 다크 모드는 나중에 같은 이름의 묶음을 하나 더 두는 일로 남겼어요(#42).",
  "움직임(열고 닫힘, 눌림)은 정적 시안에서 빼고, 14번 구현 PR에서 가짜 데이터 앱으로 확인해요.",
];
return { components, NOTES };
})();
