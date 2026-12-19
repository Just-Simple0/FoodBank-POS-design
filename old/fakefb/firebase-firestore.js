// 가짜 Firestore: 메모리 속 가짜 데이터만 다룸(시안 비교용). 실제 프로젝트·네트워크에 연결하지 않음.
import SEED from "./seed.js";

export class Timestamp {
  constructor(seconds, nanoseconds = 0) { this.seconds = seconds; this.nanoseconds = nanoseconds; }
  static fromDate(d) { const ms = d.getTime(); return new Timestamp(Math.floor(ms / 1000), (ms % 1000) * 1e6); }
  static fromMillis(ms) { return Timestamp.fromDate(new Date(ms)); }
  static now() { return Timestamp.fromDate(new Date()); }
  toDate() { return new Date(this.toMillis()); }
  toMillis() { return this.seconds * 1000 + Math.floor(this.nanoseconds / 1e6); }
  isEqual(o) { return o instanceof Timestamp && o.toMillis() === this.toMillis(); }
  valueOf() { return String(this.toMillis()).padStart(16, "0"); }
}

const revive = (v) => {
  if (Array.isArray(v)) return v.map(revive);
  if (v && typeof v === "object") {
    if (typeof v.__ts === "string") return Timestamp.fromDate(new Date(v.__ts));
    const o = {}; for (const k in v) o[k] = revive(v[k]); return o;
  }
  return v;
};
const clone = (v) => {
  if (v instanceof Timestamp) return new Timestamp(v.seconds, v.nanoseconds);
  if (Array.isArray(v)) return v.map(clone);
  if (v && typeof v === "object" && !(v instanceof Sentinel)) { const o = {}; for (const k in v) o[k] = clone(v[k]); return o; }
  return v;
};

// 경로("col/id" 또는 "col/id/sub/id") → 데이터
const store = new Map();
for (const [p, d] of Object.entries(SEED)) store.set(p, revive(d));

class Sentinel { constructor(kind, arg) { this.kind = kind; this.arg = arg; } }
export const serverTimestamp = () => new Sentinel("ts");
export const increment = (n) => new Sentinel("inc", n);
export const arrayUnion = (...a) => new Sentinel("union", a);
export const arrayRemove = (...a) => new Sentinel("remove", a);
export const deleteField = () => new Sentinel("del");
const DOC_ID = "__name__";
export const documentId = () => DOC_ID;

const db = { type: "firestore", _fake: true };
export function initializeFirestore() { return db; }
export function getFirestore() { return db; }
export const persistentLocalCache = () => ({}), persistentMultipleTabManager = () => ({}), memoryLocalCache = () => ({});

let autoN = 0;
const autoId = () => "fake" + Date.now().toString(36) + (autoN++).toString(36);
class CollRef { constructor(path) { this.type = "collection"; this.path = path; this.id = path.split("/").pop(); this._q = []; } }
class DocRef {
  constructor(path) { this.type = "document"; this.path = path; this.id = path.split("/").pop(); }
  get parent() { return new CollRef(this.path.split("/").slice(0, -1).join("/")); }
}
class Query { constructor(coll, cons) { this.type = "query"; this._coll = coll; this._q = cons; this.path = coll.path; } }

const segs = (base, rest) => [...(base && base.path ? base.path.split("/") : []), ...rest.flatMap((s) => String(s).split("/"))].filter(Boolean);
export function collection(base, ...rest) { return new CollRef(segs(base === db ? null : base, rest).join("/")); }
export function doc(base, ...rest) {
  if (base instanceof CollRef && rest.length === 0) return new DocRef(base.path + "/" + autoId());
  return new DocRef(segs(base === db ? null : base, rest).join("/"));
}

const getPath = (o, f) => f === DOC_ID ? o.__id : f.split(".").reduce((a, k) => (a == null ? undefined : a[k]), o);
class DocSnap {
  constructor(path, data) { this.ref = new DocRef(path); this.id = this.ref.id; this._d = data; this.metadata = { fromCache: false, hasPendingWrites: false }; }
  exists() { return this._d !== undefined; }
  data() { return this._d === undefined ? undefined : clone(this._d); }
  get(f) { return this._d === undefined ? undefined : clone(getPath(this._d, f)); }
}
class QuerySnap {
  constructor(docs) { this.docs = docs; this.size = docs.length; this.empty = docs.length === 0; this.metadata = { fromCache: false }; }
  forEach(cb) { this.docs.forEach(cb); }
  docChanges() { return this.docs.map((d, i) => ({ type: "added", doc: d, newIndex: i, oldIndex: -1 })); }
}

const mk = (type, a) => ({ type, ...a });
export const where = (f, op, v) => mk("where", { f: typeof f === "string" ? f : DOC_ID, op, v });
export const orderBy = (f, dir = "asc") => mk("orderBy", { f: typeof f === "string" ? f : DOC_ID, dir });
export const limit = (n) => mk("limit", { n });
export const limitToLast = (n) => mk("limitToLast", { n });
export const startAt = (...v) => mk("startAt", { v });
export const startAfter = (...v) => mk("startAfter", { v });
export const endAt = (...v) => mk("endAt", { v });
export const endBefore = (...v) => mk("endBefore", { v });
export function query(base, ...cons) {
  const coll = base instanceof Query ? base._coll : base;
  const prev = base instanceof Query ? base._q : [];
  return new Query(coll, [...prev, ...cons.filter(Boolean)]);
}

const norm = (v) => (v instanceof Timestamp ? v.toMillis() : v instanceof Date ? v.getTime() : v instanceof DocRef ? v.id : v);
function cmp(a, b) {
  a = norm(a); b = norm(b);
  if (a === b) return 0;
  if (a === undefined || a === null) return -1;
  if (b === undefined || b === null) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a) < String(b) ? -1 : 1;
}
function test(o, { f, op, v }) {
  const x = getPath(o, f);
  const vv = f === DOC_ID && v instanceof DocRef ? v.id : v;
  switch (op) {
    case "==": return cmp(x, vv) === 0 && x !== undefined;
    case "!=": return x !== undefined && cmp(x, vv) !== 0;
    case "<": return x !== undefined && cmp(x, vv) < 0;
    case "<=": return x !== undefined && cmp(x, vv) <= 0;
    case ">": return x !== undefined && cmp(x, vv) > 0;
    case ">=": return x !== undefined && cmp(x, vv) >= 0;
    case "in": return (vv || []).some((y) => cmp(x, f === DOC_ID && y instanceof DocRef ? y.id : y) === 0);
    case "not-in": return x !== undefined && !(vv || []).some((y) => cmp(x, y) === 0);
    case "array-contains": return Array.isArray(x) && x.some((y) => cmp(y, vv) === 0);
    case "array-contains-any": return Array.isArray(x) && x.some((y) => (vv || []).some((z) => cmp(y, z) === 0));
    default: return true;
  }
}
function cursorVals(c, orders, o) { return orders.map((ob) => getPath(o, ob.f)); }
function cmpCursor(o, c, orders) {
  let vals = c.v;
  if (vals.length === 1 && vals[0] instanceof DocSnap) { const d = vals[0]; vals = orders.map((ob) => (ob.f === DOC_ID ? d.id : getPath({ ...d._d, __id: d.id }, ob.f))); }
  const mine = cursorVals(c, orders, o);
  for (let i = 0; i < Math.min(vals.length, orders.length); i++) {
    const r = cmp(mine[i], vals[i]) * (orders[i].dir === "desc" ? -1 : 1);
    if (r !== 0) return r;
  }
  return 0;
}
function run(q) {
  const coll = q instanceof Query ? q._coll : q;
  const cons = q._q || [];
  const depth = coll.path.split("/").length + 1;
  let rows = [];
  for (const [p, d] of store) {
    if (p.startsWith(coll.path + "/") && p.split("/").length === depth) rows.push({ ...d, __id: p.split("/").pop(), __p: p });
  }
  for (const c of cons) if (c.type === "where") rows = rows.filter((o) => test(o, c));
  const orders = cons.filter((c) => c.type === "orderBy");
  if (orders.length) rows.sort((a, b) => { for (const ob of orders) { const r = cmp(getPath(a, ob.f), getPath(b, ob.f)) * (ob.dir === "desc" ? -1 : 1); if (r) return r; } return 0; });
  else rows.sort((a, b) => cmp(a.__id, b.__id));
  for (const c of cons) {
    if (c.type === "startAt") rows = rows.filter((o) => cmpCursor(o, c, orders) >= 0);
    if (c.type === "startAfter") rows = rows.filter((o) => cmpCursor(o, c, orders) > 0);
    if (c.type === "endAt") rows = rows.filter((o) => cmpCursor(o, c, orders) <= 0);
    if (c.type === "endBefore") rows = rows.filter((o) => cmpCursor(o, c, orders) < 0);
  }
  const lim = cons.find((c) => c.type === "limit"), last = cons.find((c) => c.type === "limitToLast");
  if (lim) rows = rows.slice(0, lim.n);
  if (last) rows = rows.slice(-last.n);
  return new QuerySnap(rows.map((o) => { const { __id, __p, ...d } = o; return new DocSnap(__p, d); }));
}

const wait = () => new Promise((r) => setTimeout(r, 30));
export async function getDocs(q) { await wait(); return run(q); }
export const getDocsFromServer = getDocs, getDocsFromCache = getDocs;
export async function getDoc(ref) { await wait(); return new DocSnap(ref.path, store.get(ref.path)); }
export async function getCountFromServer(q) { await wait(); const n = run(q).size; return { data: () => ({ count: n }) }; }

function applyVal(cur, v) {
  if (v instanceof Sentinel) {
    if (v.kind === "ts") return Timestamp.now();
    if (v.kind === "inc") return (Number(cur) || 0) + v.arg;
    if (v.kind === "union") { const a = Array.isArray(cur) ? [...cur] : []; v.arg.forEach((x) => { if (!a.some((y) => cmp(y, x) === 0)) a.push(x); }); return a; }
    if (v.kind === "remove") return (Array.isArray(cur) ? cur : []).filter((y) => !v.arg.some((x) => cmp(y, x) === 0));
  }
  if (v && typeof v === "object" && !(v instanceof Timestamp) && !Array.isArray(v) && !(v instanceof DocRef)) {
    const o = {}; for (const k in v) { const r = applyVal(undefined, v[k]); if (!(v[k] instanceof Sentinel && v[k].kind === "del")) o[k] = r; } return o;
  }
  return clone(v);
}
function setPath(o, path, v) {
  const ks = path.split("."); let t = o;
  for (let i = 0; i < ks.length - 1; i++) { if (!t[ks[i]] || typeof t[ks[i]] !== "object") t[ks[i]] = {}; t = t[ks[i]]; }
  const k = ks[ks.length - 1];
  if (v instanceof Sentinel && v.kind === "del") delete t[k]; else t[k] = applyVal(t[k], v);
}
function mergeDeep(t, src) {
  for (const k in src) {
    const v = src[k];
    if (v instanceof Sentinel) { if (v.kind === "del") delete t[k]; else t[k] = applyVal(t[k], v); }
    else if (v && typeof v === "object" && !Array.isArray(v) && !(v instanceof Timestamp) && !(v instanceof DocRef)) { if (!t[k] || typeof t[k] !== "object") t[k] = {}; mergeDeep(t[k], v); }
    else t[k] = clone(v);
  }
}
function wSet(ref, data, opt) {
  if (opt && (opt.merge || opt.mergeFields)) { const cur = clone(store.get(ref.path) || {}); mergeDeep(cur, data); store.set(ref.path, cur); }
  else store.set(ref.path, applyVal(undefined, data));
}
function wUpdate(ref, a, ...rest) {
  const cur = store.get(ref.path);
  if (!cur) throw Object.assign(new Error("No document to update: " + ref.path), { code: "not-found" });
  const c = clone(cur);
  if (typeof a === "string") { const pairs = [a, ...rest]; for (let i = 0; i < pairs.length; i += 2) setPath(c, pairs[i], pairs[i + 1]); }
  else for (const k in a) setPath(c, k, a[k]);
  store.set(ref.path, c);
}
function wDelete(ref) { store.delete(ref.path); }
const changed = () => setTimeout(() => subs.forEach((s) => s()), 0);

export async function setDoc(ref, data, opt) { await wait(); wSet(ref, data, opt); changed(); }
export async function updateDoc(ref, a, ...rest) { await wait(); wUpdate(ref, a, ...rest); changed(); }
export async function deleteDoc(ref) { await wait(); wDelete(ref); changed(); }
export async function addDoc(coll, data) { const ref = doc(coll); await setDoc(ref, data); return ref; }
export function writeBatch() {
  const ops = [];
  const b = { set: (r, d, o) => (ops.push(() => wSet(r, d, o)), b), update: (r, a, ...x) => (ops.push(() => wUpdate(r, a, ...x)), b), delete: (r) => (ops.push(() => wDelete(r)), b), async commit() { await wait(); ops.forEach((f) => f()); changed(); } };
  return b;
}
export async function runTransaction(_db, fn) {
  const ops = [];
  const tx = { async get(r) { return new DocSnap(r.path, store.get(r.path)); }, set: (r, d, o) => (ops.push(() => wSet(r, d, o)), tx), update: (r, a, ...x) => (ops.push(() => wUpdate(r, a, ...x)), tx), delete: (r) => (ops.push(() => wDelete(r)), tx) };
  const out = await fn(tx); ops.forEach((f) => f()); changed(); return out;
}
const subs = new Set();
export function onSnapshot(target, ...args) {
  const opts = typeof args[0] === "object" && args[0] && !("next" in args[0]) && typeof args[0] !== "function" ? args.shift() : null;
  let next = args[0], err = args[1];
  if (next && typeof next === "object") { err = next.error; next = next.next; }
  const fire = () => { try { next && next(target instanceof DocRef ? new DocSnap(target.path, store.get(target.path)) : run(target)); } catch (e) { err ? err(e) : console.error(e); } };
  setTimeout(fire, 30); subs.add(fire);
  return () => subs.delete(fire);
}
