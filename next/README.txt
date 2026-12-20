FoodBank-POS feat/54-side-and-find(열린 옆 줄 · 전체 찾기) 화면의 시안 비교용 빌드. API 대신 시험용 합성 데이터로 미리 받아 둔 응답(current/fakeapi.js를 고친 fakeapi.js)만 씁니다. 실제 서버·고객 데이터 없음.

다시 만들기(앱 저장소 브랜치를 바꾼 뒤):
  cd <FoodBank-POS>/web
  npx vite build --base=/FoodBank-POS-design/next/ --outDir /tmp/pos-next-build --emptyOutDir
  cd <FoodBank-POS-design>
  node next/make-next.mjs /tmp/pos-next-build

역할 보기:
  .../next/?role=manager  책임자(기본)
  .../next/?role=staff    담당자(관리 메뉴 없음)
  .../next/?pin=1         메인 PC에서 고른 직원(옆 줄 잠금 단추). ?pin=0으로 끔
  고른 값은 탭을 닫을 때까지 기억해요.
