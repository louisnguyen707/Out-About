// Phim mở đầu: camera bay theo lộ trình phía sau màn hình tiêu đề (Xem phim, Tự chơi).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Ig = K.film;
var Lg = xp.getLength();
function Rg(e) {
  let t = H(e / Lg, 0, 1),
    n = xp.getPointAt(t),
    r = xp.getTangentAt(t),
    i = Math.hypot(r.x, r.z) || 1;
  return { x: n.x, z: n.z, tx: r.x / i, tz: r.z / i };
}
function zg(e) {
  for (let t = 0; t <= Lg; t += 0.1) if (Rg(t).z <= e) return t;
  return Lg;
}
var Bg = Hu(
  Ig.walk.map(([e, t]) => [e, zg(t)]),
  1,
);
var [Vg, Hg, Ug, Wg, Gg, Kg] = [1, 2, 3, 4, 5, 6].map((e) => Hu(Ig.camera, e));
var qg = (e) => ({ sx: Vg(e), sy: Hg(e), yaw: Ug(e), pitch: Wg(e), dist: Gg(e), fov: Kg(e) });
var Jg = new PerspectiveCamera(32, 16 / 9);
var Yg = Array.from({ length: Ig.length * 4 + 1 }, (e, t) => {
  let n = t / 4,
    { x: r, z: i } = Rg(Bg(n)),
    a = new Vector3(r, Jf(r, i) + 0.7, i);
  vg(Jg, a, qg(n));
  let o = Jg.position.clone();
  return { hero: a, eye: o, low: o.y - Jf(o.x, o.z) < 4.5 };
});
function Xg(e, t) {
  let n = 1 / 0;
  for (let { hero: r, eye: i, low: a } of Yg) {
    let [o, s] = [r.x - i.x, r.z - i.z],
      c = H(((e - i.x) * o + (t - i.z) * s) / (o * o + s * s || 1), 0, 0.82);
    n = Math.min(
      n,
      Math.hypot(i.x + o * c - e, i.z + s * c - t),
      a ? Math.hypot(i.x - e, i.z - t) - 7 : 1 / 0,
    );
  }
  return n;
}
function Zg({ map: e, hero: t, companions: n }) {
  let r = e.film,
    [i, a] = [Hu(r.dog, 1), Hu(r.dog, 2)],
    o = (e) => {
      let t = Rg(Math.max(0, Bg(e) - i(e)));
      return { x: t.x - t.tz * a(e), z: t.z + t.tx * a(e) };
    };
  return {
    name: `film`,
    length: r.length,
    time: 0,
    paused: !1,
    get done() {
      return this.time >= r.length;
    },
    enter() {
      this.time = 0;
    },
    update(e) {
      this.paused || (this.time += e);
      let i = this.time,
        a = Rg(Bg(i));
      Object.assign(t, {
        x: a.x,
        z: a.z,
        yaw: Math.atan2(a.tx, a.tz),
        speed: (Bg(i + 0.05) - Bg(i - 0.05)) / 0.1,
        seated: i >= (r.sit ?? 1 / 0),
      });
      let [s, ...c] = n;
      if (!s) return;
      let l = o(i),
        u = o(i - 0.08),
        d = (l.x - u.x) / 0.08,
        f = (l.z - u.z) / 0.08,
        p = Math.hypot(d, f);
      (Object.assign(s, l, { speed: p, seated: t.seated && p < 0.2 }),
        p > 0.25 && (s.yaw = Math.atan2(d, f)),
        c.reduce((t, n) => (n.followLeader(t, e, () => !1), n), s));
    },
    frame(e, t) {
      let n = qg(this.time);
      vg(e, t, { ...n, sx: _g(n.sx, e.aspect), fov: gg(n.fov, e.aspect) });
    },
    get logo() {
      return this.time < r.logoUntil;
    },
    get card() {
      let t = r.cards.find(([e, t]) => this.time >= e && this.time < t);
      return t ? e.areas.find((e) => e.id === t[2]) : null;
    },
  };
}
