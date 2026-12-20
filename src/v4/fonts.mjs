import fs from "node:fs";
const out = process.argv[2];
const F = [
  { id: "suit", img: "suit", name: "SUIT", fam: '"SUIT Variable"', css: "fonts/suit/index.css", note: "지금 앱 글꼴 · OFL · 가변 100–900", src: "지금 앱" },
  { id: "pre", img: "pretendard", name: "Pretendard", fam: '"Pretendard Variable"', css: "fonts/pretendard/index.css", note: "OFL · 가변 45–920 · 글 1번", src: "고딕 1번" },
  { id: "wan", img: "wanted", name: "원티드 산스", fam: '"Wanted Sans Variable"', css: "fonts/wanted-sans/index.css", note: "OFL · 가변 400–1000 · 글 8번", src: "고딕 8번" },
  { id: "ast", img: "asta", name: "아스타 산스", fam: '"Asta Sans Variable"', css: "fonts/asta-sans/index.css", note: "OFL · 가변 300–800 · 글 2번", src: "고딕 2번" },
];
const card = (f) => `<section class="c"><header><h2>${f.name}</h2><span>${f.note}</span></header><img src="fonts/img/${f.img}.png" width="560" height="400" alt="${f.name}로 그린 창구 화면 조각"></section>`;
const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=1340"><meta name="robots" content="noindex"><title>글꼴 비교 · FoodBank POS 시안 4판</title>
<style>
body{margin:0;background:#D9E2D3;font-family:system-ui,"Malgun Gothic",sans-serif;color:#1B1F1A}
.wrap{width:1280px;margin:24px auto;background:#F3F6EE;border-radius:18px;padding:32px 36px 40px;box-sizing:border-box}
h1{margin:0;font-size:28px;color:#163D20}.lead{margin:6px 0 20px;color:#5F625C;max-width:900px;line-height:1.6}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.c img{display:block;width:100%;height:auto}
.c{background:#fff;border-radius:16px;padding:18px 20px 16px;box-shadow:0 1px 2px rgba(20,40,20,.06);font-feature-settings:"tnum";word-break:keep-all}
.c header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #163D20;padding-bottom:8px;margin-bottom:12px}
.c h2{margin:0;font-size:22px;font-weight:800;color:#163D20}.c header span{font-size:12.5px;color:#5F625C}
.bar{display:flex;align-items:center;gap:14px;margin-bottom:10px}.bar .t{font-size:24px;font-weight:800;letter-spacing:-.02em;color:#163D20;margin-right:auto}
.tab{font-size:14px;font-weight:600;color:#5F625C;padding:5px 10px;border-radius:8px}.tab.on{background:#E7F4E5;color:#163D20;font-weight:800}
.scan{display:flex;align-items:center;gap:12px;height:52px;padding:0 16px;border-radius:13px;background:#fff;box-shadow:inset 0 -3px 0 #163D20,0 0 0 3px rgba(64,173,73,.22);font-size:22px;font-weight:600;letter-spacing:.02em}
.scan .ic{color:#163D20;font-weight:800;letter-spacing:-2px}
table{width:100%;border-collapse:collapse;margin:12px 0 8px;font-size:15px}th{font-size:12.5px;color:#5F625C;font-weight:700;text-align:left;padding:7px 8px;background:#F4F7F1}td{padding:9px 8px;border-top:1px solid #EDF1E9}.n{text-align:right}
td i{display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--c);margin-right:6px}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:6px}
.sc b{font-size:44px;font-weight:800;letter-spacing:-.04em;color:#163D20;line-height:1}.sc small{font-size:16px;color:#5F625C;font-weight:600}.sc em{font-style:normal;font-size:12.5px;font-weight:700;background:#E7F4E5;color:#237A33;padding:4px 8px;border-radius:7px;margin-left:10px;vertical-align:6px}
.btn{height:46px;display:inline-flex;align-items:center;padding:0 18px;border-radius:12px;background:#163D20;color:#fff;font-weight:700;font-size:16px}
.who{margin:12px 0 0;font-size:13.5px;color:#30362E}.who b{font-size:15px}.tiny{margin:6px 0 0;font-size:12.5px;color:#5F625C}
.out{margin-top:22px;background:#fff;border-radius:14px;padding:14px 18px;font-size:14px;line-height:1.7}.out b{color:#163D20}.out ul{margin:6px 0 0;padding-left:20px}
</style></head><body><div class="wrap">
<h1>글꼴 후보 비교</h1>
<p class="lead">보내 주신 스레드 글(무료 한글 고딕 10, 명조 5, 영문 5)에서 POS 화면에 쓸 수 있는 것만 골라 같은 창구 화면 조각으로 나란히 그렸어요. 각 그림은 그 글꼴 파일(본문 400·강조 600·제목 800)로 직접 그린 거라, 보시는 기기에 글꼴이 없어도 똑같이 보여요. 조건은 한글·숫자가 또렷할 것, 굵기가 3단계 이상일 것, 프로그램 안에 넣어 인터넷 없이 쓸 수 있는 무료 라이선스(OFL)일 것이에요. 이름·번호는 모두 지어낸 예시예요.</p>
<div class="grid">${F.map(card).join("")}</div>
<div class="out"><b>뺀 글꼴과 까닭</b><ul>
<li>프록시마 노바 한글, 둥켈산스, 옵티크 디스플레이, 둥켈세리프, AG 최정호 스크린, 영문 글 대부분: 어도비 구독자 전용이라 프로그램에 넣을 수 없어요.</li>
<li>고운돋움: 굵기가 하나뿐이라 제목·강조를 나눌 수 없어요. 느림보고딕: 자막·포인트용 장식 글꼴이에요.</li>
<li>나눔스퀘어 네오: OFL이라 쓸 수는 있지만, 글꼴 파일을 네이버 공식 페이지에서만 받을 수 있어서 이번 그림에는 못 넣었어요. 원하시면 파일을 받아 프로그램에 넣는 쪽으로 따로 그려 볼게요.</li>
<li>해피니스 산스: OFL이지만 굵기가 셋이고, 글에서도 자간을 일일이 봐야 한다고 했어요. 210 옴니고딕: 라이선스를 아직 확인하지 못했어요.</li>
<li>명조 다섯(서강체·고운바탕 등)과 영문 다섯: 오래 읽는 표·숫자 화면엔 맞지 않아 이번 비교에선 뺐어요. Paper Mono는 영문·숫자 전용이라 한글을 못 써요.</li>
</ul></div>
</div></body></html>`;
fs.mkdirSync(out + "/v4", { recursive: true });
fs.writeFileSync(out + "/v4/fonts.html", html);
console.log("fonts page built");
