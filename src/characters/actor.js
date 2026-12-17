// Nhân vật trong thế giới: người chơi, bạn đồng hành, NPC; vuốt ve thú cưng.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Mh = class {
  near = 0;
  constructor(e, t, { root: n, joints: r }, i) {
    (Object.assign(this, {
      x: t.x,
      z: t.z,
      yaw: t.yaw ?? 0,
      size: e.size,
      turns: t.turns ?? e.turns,
      root: n,
    }),
      (this.facing = this.yaw),
      n.position.set(t.x, i, t.z),
      (n.rotation.y = this.yaw),
      (this.pose = e.rig(r, n)),
      n.traverse((e) => {
        e.isMesh &&
          (e.geometry.computeBoundingSphere(),
          (e.geometry.boundingSphere.radius += 0.3),
          (e.frustumCulled = !0));
      }));
  }
  update(e, t, n) {
    let [r, i] = [n.x - this.x, n.z - this.z],
      a = Math.hypot(r, i);
    if (((this.near = Bu(this.near, +(a < 3.6), 4, e)), this.turns)) {
      let t = a < 7 ? Math.atan2(r, i) : this.yaw,
        n = Math.atan2(Math.sin(t - this.facing), Math.cos(t - this.facing));
      ((this.facing += H(n, -1.6 * e, 1.6 * e)), (this.root.rotation.y = this.facing));
    }
    this.pose(e, t, this.near);
  }
};
var Nh = 1.36;
var Ph = 0.1;
var Fh = new Quaternion();
var Ih = new Vector3();
var Lh = new Vector3();
var Rh = new Vector3(1, 0, 0);
var zh = class {
  much = 0;
  lying = 0;
  stroke = 0;
  constructor(e, t, n) {
    (Object.assign(this, { actor: e, joints: t, arms: n ? new ym(t) : null }),
      (this.neck = t.Torso.userData.rest.y + t.Head.userData.rest.y));
  }
  update(e, t) {
    let { actor: n, joints: r, arms: i } = this;
    this.much = Bu(this.much, n.swimming && n.fall === null ? 1 : 0, n.swimming ? 8 : 12, e);
    let { much: a } = this,
      { rest: o } = r.Hips.userData;
    if (((r.Hips.position.z = o.z), a < 0.01)) return;
    let s = H(n.speed / 1.5, 0, 1);
    ((this.lying = Bu(this.lying, s, 4.5, e)),
      (this.stroke += e * (2.6 + 3.4 * s + Math.max(0, n.speed - 2.2) * 2.6)));
    let { lying: c, stroke: l } = this,
      u = (e, t, n, r) => e.rotation.set(U(e.rotation.x, t, a), U(e.rotation.y, n, a), U(e.rotation.z, r, a)),
      d = U(Ph, Nh, c) * a,
      f = Math.sin(l) * 0.022 * c,
      p = Math.sin(t * 1.7) * 0.018 * (1 - c) + f;
    (u(r.Hips, d, 0, Math.sin(l * 0.5) * 0.05 * c),
      (r.Hips.position.y = U(r.Hips.position.y, o.y + this.neck * (1 - Math.cos(d)) + p, a)),
      (r.Hips.position.z = o.z - this.neck * Math.sin(d)),
      u(r.Torso, 0, Math.sin(l * 0.5) * 0.05, 0),
      r.Head.quaternion.premultiply(Fh.setFromAxisAngle(Rh, -d * 0.94 - 0.1 * c * a)));
    for (let [e, t] of [
      [`L`, 1],
      [`R`, -1],
    ]) {
      let n = Math.sin(l * 1.5 + (t > 0 ? 0 : Math.PI)),
        i = Math.cos(l * 1.5 + (t > 0 ? 0 : Math.PI));
      (u(r[`Leg${e}`], U(-0.5 + 0.4 * n, 0.16 + 0.46 * n, c), t * 0.1, t * U(0.22, 0.05, c)),
        u(r[`Knee${e}`], U(0.9 + 0.4 * i, 0.3 + 0.28 * i, c), 0, 0),
        u(r[`Foot${e}`], 0.55, 0, 0));
    }
    if (i) {
      i.settle();
      let [e, n] = [Math.cos(l), Math.sin(l - 0.4)];
      for (let [r, o] of [
        [`L`, 1],
        [`R`, -1],
      ]) {
        let s = Math.sin(t * 2.6 + o) * 0.05;
        (Ih.set(
          o * U(0.31 + s, 0.235 + 0.115 * n, c),
          U(-0.03, 0 - 0.045 * n, c),
          U(0.1 + s, 0.12 + 0.15 * e, c),
        ),
          i.reach(r, i.chest(Lh).add(Ih), [o, -0.35, -0.4], a));
      }
    } else
      for (let [e, t] of [
        [`L`, 1],
        [`R`, -1],
      ]) {
        let n = l * 1.25 + (t > 0 ? 0 : Math.PI);
        (u(r[`Arm${e}`], U(-0.9, -1.5 - d * 0.25, c) + Math.sin(n) * 0.6, t * 0.2, t * 0.15),
          u(r[`Elbow${e}`], -0.45 + Math.cos(n) * 0.4, 0, 0));
      }
  }
};
var Bh = { child: gh, mushroom: Ah, corgi: vh };
var Vh = 25;
var Hh = 0.25;
var Uh = 120;
var Wh = class {
  x = 0;
  z = 0;
  yaw = Math.PI;
  speed = 0;
  seated = !1;
  ground = null;
  hop = 0;
  aiming = !1;
  draw = 0;
  tilt = 0;
  fishing = null;
  swimming = !1;
  depth = 0;
  fall = null;
  plunge = 0;
  aboard = !1;
  berth = null;
  trail = [];
  mark = null;
  constructor(e, { root: t, joints: n, dye: r }) {
    (Object.assign(this, {
      follow: e.follow,
      brush: e.brush,
      petals: e.petals,
      size: e.size ?? 1,
      draught: e.draught ?? 0.5,
      root: t,
      dye: r,
    }),
      t.scale.setScalar(this.size),
      (this.joints = n),
      (this.pose = e.rig(n, t)),
      (this.swimmer = new zh(this, n, e.hands)),
      e.hands && Object.assign(this, { archer: new ih(this, n), angler: new zm(this, n) }));
  }
  update(e, t, n = !1) {
    let r = Jf(this.x, this.z, this.ground ?? void 0),
      i = cp(this.x, this.z),
      a = Math.max(r, i - this.draught);
    this.swimming = i - r > this.draught + (this.swimming ? -0.02 : 0.04);
    let o = a - (this.ground ?? a);
    ((this.ground = a),
      !n && o < -0.5 && o > -4 && i > r
        ? ((this.hop -= o), (this.fall = 2.1))
        : !n && Math.abs(o) > 0.12 && Math.abs(o) < 1.1 && (this.hop -= o),
      n
        ? ([this.hop, this.fall] = [0, null])
        : this.fall === null
          ? (this.hop = Bu(this.hop, 0, this.swimming ? 4.5 : 11, e))
          : ((this.fall -= 9.8 * e),
            (this.hop += this.fall * e),
            this.hop <= 0.1 &&
              this.fall < 0 &&
              ([this.plunge, this.hop, this.fall] = [-this.fall, -0.16, null])),
      this.root.position.set(this.x, a + this.hop, this.z),
      (this.depth = Math.max(0, i - this.root.position.y)),
      this.leaveTrail(),
      (this.root.rotation.y = n ? this.yaw : Vu(this.root.rotation.y, this.yaw, 9, e)),
      this.pose(e, t, this.speed, this.seated),
      this.swimmer.update(e, t),
      this.archer?.update(e),
      this.angler?.update(e));
  }
  leaveTrail() {
    let e = this.trail.at(-1),
      t = e ? Math.hypot(this.x - e.x, this.z - e.z) : 0;
    if (t > 2) this.trail = [];
    else if (e && t < Hh) return;
    (this.trail.push({ x: this.x, z: this.z, y: this.ground, s: (this.trail.at(-1)?.s ?? 0) + t }),
      this.trail.length > Uh && this.trail.shift());
  }
  retrace(e, t) {
    let { behind: n, eager: r, top: i } = this.follow,
      { trail: a } = e;
    if (a.length < 2) return;
    let o = (e) => Math.hypot(e.x - this.x, e.z - this.z) + Math.abs(e.y - this.ground) * 4;
    (this.mark === null || this.mark < a[0].s) && (this.mark = a.reduce((e, t) => (o(t) <= o(e) ? t : e)).s);
    let s = a.at(-1).s + Math.hypot(e.x - a.at(-1).x, e.z - a.at(-1).z),
      c = s - n * 0.8 - this.mark;
    if (
      ((this.speed = Bu(
        this.speed,
        c > (this.speed > 0.3 ? 0.1 : 0.5) ? MathUtils.clamp(c * r, 0.8, i) : 0,
        9,
        t,
      )),
      this.speed < 0.1)
    )
      return;
    let l = Math.max(
        1,
        a.findIndex((e) => e.s >= this.mark),
      ),
      [u, d] = [a[l - 1], a[l]],
      f = MathUtils.clamp((this.mark - u.s) / (d.s - u.s), 0, 1),
      [p, m] = [u.x + (d.x - u.x) * f - this.x, u.z + (d.z - u.z) * f - this.z],
      h = Math.hypot(p, m),
      g = this.speed * t;
    if ((h < 0.4 && (this.mark = Math.min(this.mark + g, s)), h > 0.01)) {
      let e = Math.min(1, Math.max(g, h * 8 * t) / h);
      ((this.x += p * e), (this.z += m * e));
    }
    h > 0.04 && (this.yaw = Vu(this.yaw, Math.atan2(p, m), 10, t));
  }
  followLeader(e, t, n) {
    let { eager: r, top: i } = this.follow,
      { behind: a, side: o, rest: s } = e.aiming ? { behind: 0, side: 1.5, rest: 0.4 } : this.follow,
      c = (t, r) => n(t, r, this.ground ?? void 0) || (!e.depth && !this.depth && lp(t, r));
    if ((qf(e.x, e.z) || qf(this.x, this.z)) && Math.hypot(e.x - this.x, e.z - this.z) < Vh)
      return this.retrace(e, t);
    this.mark = null;
    let [l, u] = [Math.sin(e.yaw), Math.cos(e.yaw)],
      d = (t) => [e.x - l * a + u * t, e.z - u * a - l * t],
      [f, p] = d(o);
    (c(f, p) && ([f, p] = d(0)),
      !e.depth &&
        lp(f, p) &&
        ([f, p] = [
          [a * 0.6, 0],
          [0, o],
          [0, -o],
          [-a * 0.7, 0],
        ]
          .map(([t, n]) => [e.x - l * t + u * n, e.z - u * t - l * n])
          .find(([e, t]) => !lp(e, t)) ?? [e.x, e.z]));
    let m = this.depth > 0 && !e.depth;
    m && Math.hypot(f - this.x, p - this.z) < 1 && ([f, p] = [e.x, e.z]);
    let [h, g] = [f - this.x, p - this.z],
      _ = Math.hypot(h, g);
    if (_ > Vh) {
      Object.assign(this, { x: this.x + h, z: this.z + g, yaw: e.yaw, speed: e.speed, ground: e.ground });
      return;
    }
    let v = _ > (m ? 0.04 : this.speed > 0.3 ? 0.25 : s) ? MathUtils.clamp(_ * r, m ? 1.2 : 0, i) : 0;
    if (((this.speed = Bu(this.speed, v, 9, t)), this.speed < 0.1 || _ < 0.01)) return;
    let y = Math.min(_, this.speed * t),
      b = this.x + (h / _) * y,
      x = this.z + (g / _) * y;
    (!c(b, x) || c(this.x, this.z)
      ? ([this.x, this.z] = [b, x])
      : c(b, this.z)
        ? c(this.x, x) || (this.z = x)
        : (this.x = b),
      (this.yaw = Vu(this.yaw, Math.atan2(h, g), 10, t)));
  }
};
async function Gh(e) {
  return new Wh(Bh[e], await Oh(Bh[e].model));
}
async function Kh(e) {
  let t = jh[e.type];
  return new Mh(t, e, await Oh(t.model), Jf(e.x, e.z));
}
