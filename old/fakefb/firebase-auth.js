// 가짜 Firebase 인증: 시험 관리직으로 로그인된 상태를 흉내 냄. 네트워크 없음.
const KEY = "fakefb:signedOut";
if (new URLSearchParams(location.search).has("signedout")) sessionStorage.setItem(KEY, "1");
const user = {
  uid: "demoManager", email: "manager.demo@example.com", displayName: "시험 관리직", emailVerified: true,
  providerData: [{ providerId: "password" }], metadata: { creationTime: "2026-07-01", lastSignInTime: new Date().toISOString() },
  async getIdTokenResult() { return { claims: { role: "admin" }, token: "fake" }; },
  async getIdToken() { return "fake"; }, async reload() {}, async delete() {},
};
const auth = { get currentUser() { return sessionStorage.getItem(KEY) ? null : user; }, languageCode: "ko" };
const listeners = new Set();
const fire = () => listeners.forEach((cb) => setTimeout(() => cb(auth.currentUser), 0));
export function getAuth() { return auth; }
export function onAuthStateChanged(_a, cb) { listeners.add(cb); setTimeout(() => cb(auth.currentUser), 0); return () => listeners.delete(cb); }
async function signIn() { sessionStorage.removeItem(KEY); fire(); return { user }; }
export const signInWithEmailAndPassword = signIn, signInWithCustomToken = signIn, createUserWithEmailAndPassword = signIn;
export async function signOut() { sessionStorage.setItem(KEY, "1"); fire(); }
export async function getRedirectResult() { return null; }
export async function setPersistence() {}
export const browserLocalPersistence = {}, browserSessionPersistence = {};
export const EmailAuthProvider = { credential: () => ({}) };
const ok = async () => {};
export const applyActionCode = ok, confirmPasswordReset = ok, reauthenticateWithCredential = ok, sendEmailVerification = ok,
  sendPasswordResetEmail = ok, updateEmail = ok, updateProfile = ok;
export async function checkActionCode() { return { operation: "VERIFY_EMAIL", data: { email: user.email } }; }
