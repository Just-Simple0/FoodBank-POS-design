// Firebase 설정 (영구 캐시 + 멀티탭)
import { initializeApp } from "/FoodBank-POS-design/old/fakefb/firebase-app.js";
import { getAuth } from "/FoodBank-POS-design/old/fakefb/firebase-auth.js";
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  memoryLocalCache,
} from "/FoodBank-POS-design/old/fakefb/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "fake",
  authDomain: "fake.example.com",
  projectId: "demo-fake",
  storageBucket: "fake.example.com",
  messagingSenderId: "fake",
  appId: "fake",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// Firestore 오프라인 캐시 + 멀티탭 매니저
let db;
try {
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
      // cacheSizeBytes: 50 * 1024 * 1024, // 필요 시 용량 조절
    }),
  });
} catch (e) {
  // Safari 시크릿 모드 등 IndexedDB 불가 환경 → 메모리 캐시로 폴백
  console.warn(
    "[Firestore] persistent cache unavailable; fallback to memory:",
    e?.message || e
  );
  db = initializeFirestore(app, { localCache: memoryLocalCache() });
}

export { app, auth, db };

// (선택) 전역도 열어두고 싶다면:
window.app = app;
window.auth = auth;
window.db = db;
