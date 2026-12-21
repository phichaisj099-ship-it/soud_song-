const C = window.SONGQ, demo = !C.url;
const db = demo ? null : supabase.createClient(C.url, C.key);
const $ = id => document.getElementById(id);
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const check = r => { if (r.error) throw r.error; return r.data; };
const STATUS = { waiting: "รอคิว", playing: "กำลังเล่น", done: "เล่นแล้ว", skipped: "ขอข้าม" };
const store = {
  async list() {
    if (demo) return read("sq_req");
    const since = new Date(Date.now() - 12 * 3600e3).toISOString();
    return check(await db.from("requests").select("*").gte("created_at", since).order("created_at"));
  },
  async add(r) {
    if (!demo) return check(await db.from("requests").insert(r));
    const all = read("sq_req");
    if (all.filter(x => x.table_no === r.table_no && x.status === "waiting").length >= 3)
      throw new Error("โต๊ะนี้มีเพลงรอคิวครบ 3 เพลงแล้ว");
    write("sq_req", [...all, { ...r, id: Date.now(), status: "waiting" }]);
  },
  async setStatus(id, status) {
    if (!demo) return check(await db.from("requests").update({ status }).eq("id", id));
    write("sq_req", read("sq_req").map(x => x.id === id ? { ...x, status } : x));
  },
  async songs() { return demo ? read("sq_songs") : check(await db.from("songs").select("*")); },
  async saveSong(title, sheet) {
    if (!demo) return check(await db.from("songs").upsert({ title, sheet }));
    write("sq_songs", [...read("sq_songs").filter(s => s.title !== title), { title, sheet }]);
  }
};
function el(tag, text, props = {}) {
  return Object.assign(document.createElement(tag), { textContent: text, ...props });
}
function watch(fn) {
  const run = () => fn().catch(e => console.error(e));
  run(); setInterval(run, 4000); addEventListener("storage", run);
}
