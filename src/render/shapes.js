// Hàm dựng hình khối có tô màu theo phần (hộp, trụ, cầu, khối đùn) và bộ gom mesh theo vật liệu.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Jp = (e) => new Color(e).toArray();
function Yp(e, [t, n], { glow: r = !1, open: i = 1 } = {}) {
  let a = e.getAttribute(`position`),
    o = (e) =>
      new BufferAttribute(
        new Float32Array(a.count * e.length).map((t, n) => e[n % e.length]),
        e.length,
      );
  if (
    (e.setAttribute(`aLit`, o(Jp(t))),
    e.setAttribute(`aShade`, o(Jp(n))),
    e.setAttribute(`aGlow`, o([+!!r])),
    !e.hasAttribute(`aOpen`))
  ) {
    let t = typeof i == `number` ? () => i : i;
    e.setAttribute(
      `aOpen`,
      new BufferAttribute(
        Float32Array.from({ length: a.count }, (e, n) => t(a.getX(n), a.getY(n), a.getZ(n))),
        1,
      ),
    );
  }
  return e;
}
var Xp = class {
  parts = [];
  constructor(e, { material: t = Gp, ...n } = {}) {
    ((this.palette = e), (this.material = t), (this.options = n));
  }
  add(e, ...t) {
    let [n, r, i] = this.palette[e];
    for (let e of t) this.parts.push(Yp(e, [n, r], { ...this.options, ...i }));
    return this;
  }
  build({ cast: e = !0, receive: t = !1 } = {}) {
    let n = new Mesh(mergeGeometries(this.parts), this.material);
    return ((n.castShadow = e), (n.receiveShadow = t), n);
  }
};
function Y(e) {
  let t = e.index ? e.toNonIndexed() : e;
  for (let e of Object.keys(t.attributes)) e !== `position` && e !== `normal` && t.deleteAttribute(e);
  return t;
}
var X = (e, t, n, r = 0, i = 0, a = 0) => Y(new BoxGeometry(e, t, n).translate(r, i, a));
var Z = (e, t, n, r = 0, i = 0, a = 0, o = 10) => Y(new CylinderGeometry(e, t, n, o).translate(r, i, a));
var Q = (e, t = 0, n = 0, r = 0, i = 1, a = 1, o = 1, s = 16) =>
  Y(new SphereGeometry(e, s, Math.round(s * 0.7)).scale(i, a, o).translate(t, n, r));
function Zp(e, t, n) {
  return Y(
    new ExtrudeGeometry(new Shape(e.map(([e, t]) => new Vector2(e, t))), {
      depth: n - t,
      bevelEnabled: !1,
    }).translate(0, 0, t),
  );
}
function Qp([e, t], [n, r], i, a, o) {
  let s = new BoxGeometry(Math.hypot(n - e, r - t), i, a);
  return (s.rotateZ(Math.atan2(r - t, n - e)), s.translate((e + n) / 2, (t + r) / 2, o), Y(s));
}
var $p = class {
  constructor(e) {
    ((this.materials = e), (this.parts = {}));
  }
  add(e, ...t) {
    return ((this.parts[e] ||= []).push(...t), this);
  }
  build({ cast: e = !0, receive: t = !0 } = {}) {
    let n = new Group();
    for (let [r, i] of Object.entries(this.parts)) {
      let a = new Mesh(mergeGeometries(i), this.materials[r]);
      ((a.name = r), (a.castShadow = e), (a.receiveShadow = t), n.add(a));
    }
    return n;
  }
};
