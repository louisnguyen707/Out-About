// Bắn cung: đường bay mũi tên, trúng đích, rơi xuống nước.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var u1 = [
  [`Head`, 0.31, 0.25],
  [`Torso`, 0.2, 0.15],
];
var d1 = new Raycaster();
var f1 = new Vector3();
var p1 = new Vector3();
var m1 = new Vector3();
var h1 = new Vector3(0, 0, 1);
function g1(e, t, n, r) {
  m1.copy(e).sub(n);
  let [i, a, o] = [t.lengthSq(), m1.dot(t), m1.lengthSq() - r * r];
  if (o < 0) return 0;
  let s = a * a - i * o;
  if (s < 0) return 1 / 0;
  let c = (-a - Math.sqrt(s)) / i;
  return c >= 0 && c <= 1 ? c : 1 / 0;
}
function _1({ scene: e, camera: t, solid: n, people: r, send: i, onSound: a }) {
  let o = [];
  for (let e of n) e.traverse((e) => e.isMesh && !e.isInstancedMesh && o.push(e));
  let s = [],
    c = 0,
    l = (e) => e_[e].jacket;
  function u(t, n, r) {
    let i = Qm(l(r));
    e.add(i);
    let a = {
      mesh: i,
      seat: t,
      n,
      flying: !0,
      waiting: 0,
      tired: !1,
      age: 0,
      lasts: r1,
      p: new Vector3(),
      v: new Vector3(),
      on: null,
    };
    return (s.push(a), s.length > o1 && d(s[0]), a);
  }
  function d(e) {
    (e.mesh.removeFromParent(), s.splice(s.indexOf(e), 1));
  }
  let f = (e, t) => e.mesh.quaternion.setFromUnitVectors(h1, m1.copy(t).normalize());
  function p(e, t, n) {
    ((e.flying = !1),
      (e.age = 0),
      e.mesh.position.copy(n).addScaledVector(m1.copy(e.v).normalize(), c1),
      f(e, e.v),
      e.mesh.updateMatrixWorld(),
      t.attach(e.mesh));
    for (let n = t; n; n = n.parent) n.userData.section && (e.section = n.userData.section);
    a(`thunk`, n);
  }
  function m(e, t, n, r, i) {
    let o = t.actor.joints[u1[n][0]];
    ((e.flying = !1),
      (e.age = 0),
      (e.lasts = i1),
      (e.on = t.actor),
      o.add(e.mesh),
      e.mesh.position.set(...r),
      e.mesh.quaternion.setFromUnitVectors(h1, m1.set(...i).normalize()),
      e.mesh.scale.setScalar(1 / t.actor.size));
    let c = s.filter((e) => e.on === t.actor);
    (c.length > s1 && d(c[0]), (t.actor.hop += 0.13), a(`ouch`, t.actor.root.position));
  }
  let h = (e, t) => s.findLast((n) => n.seat === e && n.n === t);
  function g(e, t) {
    let n = null;
    for (let i of r())
      i.seat !== e.seat &&
        i.actor.root.visible &&
        (Math.hypot(i.actor.x - e.p.x, i.actor.z - e.p.z) > 4 ||
          u1.forEach(([r, a, o], s) => {
            let c = i.actor.joints[r];
            c.getWorldPosition(p1).y += o;
            let l = g1(e.p, t, p1, a);
            l < (n?.t ?? 1 / 0) && (n = { t: l, person: i, part: s, joint: c });
          }));
    return n;
  }
  let _ = new Vector3();
  function v(t, n) {
    ((t.v.y -= t1 * n), _.copy(t.v).multiplyScalar(n));
    let r = _.length();
    (d1.set(t.p, f1.copy(_).normalize()), (d1.far = r));
    let s = d1.intersectObjects(o, !1)[0],
      c = t.tired ? null : g(t, _);
    if (c && c.t * r < (s?.distance ?? 1 / 0)) {
      if ((t.p.addScaledVector(_, c.t), !t.mine)) {
        ((t.waiting = l1), t.mesh.position.copy(t.p).addScaledVector(f1, c1));
        return;
      }
      let e = f1.copy(_).normalize(),
        n = c.joint.worldToLocal(p1.copy(t.p).addScaledVector(e, c1 * 1.3)).toArray(),
        r = c.joint
          .worldToLocal(p1.copy(t.p).addScaledVector(e, 1.117))
          .sub(m1.set(...n))
          .normalize()
          .toArray();
      (m(t, c.person, c.part, n, r), i.stick({ n: t.n, on: c.person.seat, part: c.part, at: n, to: r }));
      return;
    }
    if (s) return p(t, s.object, s.point);
    t.p.add(_);
    let l = Lf(t.p.x, t.p.z);
    if (t.p.y < cp(t.p.x, t.p.z)) return (a(`plop`, t.p), d(t));
    if (t.p.y < l) return ((t.p.y = l), p(t, e, t.p));
    if (t.p.y < -300 || t.age > 12) return d(t);
    (t.mesh.position.copy(t.p), f(t, t.v));
  }
  let y = ({ object: e }) => {
      for (let t = e; t; t = t.parent) if (t.userData.section) return t.userData.section.gone.value < 0.5;
      return !0;
    },
    b = new Raycaster();
  function x(e, n, i) {
    b.setFromCamera({ x: n[0], y: n[1] }, t);
    let { origin: a, direction: s } = b.ray;
    ((b.near = i), (b.far = n1));
    let c = b.intersectObjects(o, !1).find(y)?.distance ?? n1;
    for (let { actor: t } of r())
      if (t !== e && t.root.visible)
        for (let [e, n, r] of u1)
          ((t.joints[e].getWorldPosition(p1).y += r),
            (c = Math.min(c, g1(a, m1.copy(s).multiplyScalar(n1).clone(), p1, n) * n1)));
    for (let e = 1; e < c; e += 0.5 + e * 0.02)
      (p1.copy(a).addScaledVector(s, e), p1.y < Math.max(Lf(p1.x, p1.z), cp(p1.x, p1.z)) && (c = e));
    return a.clone().addScaledVector(s, c);
  }
  return {
    arrows: s,
    mark: x,
    along(e, n, r) {
      return (b.setFromCamera({ x: e[0], y: e[1] }, t), b.ray.at(n, r));
    },
    shoot({ actor: e, seat: t, look: n }, r, o) {
      let s = e.archer.muzzle(new Vector3()),
        l = e1[0] + (e1[1] - e1[0]) * o,
        d = s.distanceTo(r) / l;
      r.y += 0.5 * t1 * d * d;
      let f = u(t, (c = (c + 1) % 250), n);
      ((f.mine = !0),
        f.p.copy(s),
        f.v.copy(r).sub(s).normalize().multiplyScalar(l),
        i.shoot({ n: f.n, p: f.p.toArray(), v: f.v.toArray() }),
        a(`twang`, s));
    },
    seen({ actor: e, seat: t, look: n }, { n: r, p: i, v: o }) {
      let s = u(t, r, n);
      (s.p.set(...i),
        s.v.set(...o),
        e && Object.assign(e, { draw: 0, tilt: Math.atan2(o[1], Math.hypot(o[0], o[2])) }),
        a(`twang`, s.p));
    },
    told({ seat: e, look: t }, { n, on: i, part: a, at: o, to: s }) {
      let c = r().find((e) => e.seat === i);
      if (!c?.actor) return;
      let l = h(e, n) ?? u(e, n, t);
      ((l.waiting = 0), m(l, c, a, o, s));
    },
    gone(e) {
      for (let t of s.filter((t) => t.on === e)) d(t);
    },
    update(e) {
      for (let t of [...s])
        if (((t.age += e), t.waiting > 0)) ((t.waiting -= e), t.waiting <= 0 && (t.tired = !0));
        else if (t.flying) v(t, e);
        else {
          let e = t.lasts - t.age;
          (e < 0 ? d(t) : e < a1 && t.mesh.scale.setScalar(e / a1 / (t.on?.size ?? 1) + 1e-4),
            t.section && (t.mesh.visible = t.section.gone.value < 0.5));
        }
    },
  };
}
var v1 = [4.3, 3.7, 3.1, 2.5, 1.9];
var y1 = 0.3;
var b1 = 2.6;
