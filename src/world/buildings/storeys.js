// Khung toà nhà nhiều tầng: tầng, cửa, ẩn mái khi vào trong.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var z0 = 3;
var B0 = class {
  group = new Group();
  sections = [];
  doors = [];
  storey = null;
  before = 0;
  constructor(e, { storeyOf: t, solidAt: n, ivy: r = null }) {
    (Object.assign(this, { place: e, storeyOf: t, solidAt: n, ivy: r }),
      this.group.position.set(e.x, e.y, e.z),
      (this.group.rotation.y = e.rotation),
      (this.group.userData.update = (e, t) => this.update(e, t)),
      (this.group.userData.hides = (e) => this.hides(e)));
  }
  add({ level: e, normal: t = null }, n) {
    let r = { value: 0 },
      i = new Group().add(...[n(r)].flat());
    this.group.add(i);
    let a = { level: e, normal: t, gone: r, group: i, away: !1, shade: !0 };
    return (this.sections.push(a), (i.userData.section = a), i);
  }
  addDoor(e, { x: t, y: n, z: r, swing: i = 1.75 }) {
    this.doors.push({ leaf: e, x: t, y: n, z: r, swing: i, open: 0 });
  }
  between(e, t, n, r) {
    let i = 1 / 0,
      a = !1,
      o = Math.hypot(r.x - e, r.y - t, r.z - n);
    for (let s = 1; s <= 40; s++) {
      let c = s / 40,
        l = this.solidAt(e + (r.x - e) * c, t + (r.y - t) * c, n + (r.z - n) * c);
      l !== null && ((i = Math.min(i, l)), (a ||= (1 - c) * o < z0));
    }
    return { lowest: i, close: a };
  }
  update(e, { hero: t, camera: n, walkers: r }) {
    let { place: i } = this,
      a = H(e - this.before, 0, 0.1);
    this.before = e;
    let [o, s] = Jd(i, t.x, t.z),
      c = (t.ground ?? i.y) - i.y,
      [l, u] = Jd(i, n.position.x, n.position.z);
    this.storey = this.storeyOf(o, c, s, this.storey);
    let d = this.storey !== null,
      f = d ? null : this.between(o, c + 0.9, s, { x: l, y: n.position.y - i.y, z: u }),
      p = d ? this.storey + 1 : f.lowest,
      m = Math.hypot(l - o, u - s) || 1,
      h = 0;
    for (let e of this.sections) {
      let t = e.level >= p;
      if (d && e.level === this.storey && e.normal) {
        let [n, r] = typeof e.normal == `function` ? e.normal(o, s) : e.normal;
        t = (n * (l - o) + r * (u - s)) / m > (e.away ? 0.16 : 0.26);
      }
      e.away = t;
      let n = t ? (d || f.close ? 1 : L0) : 0;
      ((e.gone.value += H(n - e.gone.value, -a / I0, a / I0)),
        e.level > 0 && (h = Math.max(h, e.gone.value)));
      let r = !(d && t);
      (r !== e.shade && ((e.shade = r), e.group.traverse((e) => e.isMesh && (e.castShadow = r))),
        (e.group.visible = e.gone.value < 1 || r));
    }
    this.liftIvy(h);
    for (let e of this.doors) {
      let t = r.some((t) => {
        let [n, r] = Jd(i, t.x, t.z);
        return Math.hypot(n - e.x, r - e.z) < R0 && Math.abs((t.ground ?? i.y) - i.y - e.y) < 1;
      });
      ((e.open += (+!!t - e.open) * (1 - Math.exp(-6 * a))), (e.leaf.rotation.y = e.open * e.swing));
    }
  }
  liftIvy(e) {
    let { ivy: t, place: n } = this;
    if (!t || (!e && q.uLifted.value.owner !== this)) return;
    let [r, i] = [Math.cos(n.rotation), Math.sin(n.rotation)];
    ((q.uLifted.value.set(n.x + t.x * r + t.z * i, n.z - t.x * i + t.z * r, t.r, n.y + t.y).owner = this),
      (q.uLift.value = e));
  }
  hides({ x: e, z: t, ground: n }) {
    let [r, i] = Jd(this.place, e, t),
      a = this.storeyOf(r, (n ?? this.place.y) - this.place.y, i, null);
    return a !== null && this.sections.some((e) => !e.normal && e.level === a && e.gone.value > 0.5);
  }
};
