// Cần câu, phao và dây câu: model và chuyển động (giương, quăng, thu).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var bm = [0.5, 0.95];
var xm = [0.5, 1.15];
var Sm = 1.2;
var Cm = 0.92;
var wm = 14;
var Tm = 0.0045;
var Em = {
  cork: [`#e9c58f`, `#ad8168`],
  wood: [`#b5774d`, `#75504c`],
  tip: [`#f2dcae`, `#b79a84`],
  reel: [`#f08f7c`, `#b35f72`],
  ring: [`#ffd277`, `#b5874f`],
};
var Dm = { red: [`#f4745c`, `#b84a58`], white: [`#fffaf0`, `#cdc0d4`], stem: [`#ffd277`, `#b5874f`] };
var Om = null;
var km = null;
function Am() {
  if (!Om) {
    let e = new Xp(Em),
      t = (e, t) => Y(e.rotateX(Math.PI / 2).translate(0, 0, t));
    (e.add(`cork`, t(new CylinderGeometry(0.024, 0.026, 0.3, 10), 0.15)),
      e.add(`wood`, t(new CylinderGeometry(0.0085, 0.017, Sm * 0.62, 8, 9), 0.6519999999999999)),
      e.add(`tip`, t(new CylinderGeometry(0.004, 0.0085, Sm * 0.16, 7, 4), Sm * 0.92)));
    for (let n of [0.31, 0.62, 0.9, 1.18])
      e.add(`ring`, t(new CylinderGeometry(0.02 - n * 0.009, 0.02 - n * 0.009, 0.022, 9), n));
    (e.add(
      `reel`,
      Y(new CylinderGeometry(0.045, 0.045, 0.05, 14).rotateZ(Math.PI / 2).translate(0, -0.06, 0.27)),
    ),
      e.add(
        `ring`,
        Y(new CylinderGeometry(0.01, 0.01, 0.1, 7).rotateZ(Math.PI / 2).translate(0.06, -0.06, 0.27)),
        Y(new SphereGeometry(0.017, 9, 7).translate(0.11, -0.06, 0.27)),
      ),
      (Om = e.build()));
  }
  let e = Om.clone();
  return ((e.geometry = e.geometry.clone()), (e.frustumCulled = !1), e);
}
function jm() {
  if (!km) {
    let e = new Xp(Dm),
      t = (e) => Y(new SphereGeometry(0.062, 16, 8, 0, Math.PI * 2, e, Math.PI / 2));
    (e
      .add(`red`, t(0))
      .add(`white`, t(Math.PI / 2))
      .add(
        `stem`,
        Z(0.011, 0.011, 0.1, 0, 0.095, 0, 8),
        Y(new SphereGeometry(0.02, 10, 8).translate(0, 0.15, 0)),
      ),
      (km = e.build()));
  }
  return km.clone();
}
function Mm() {
  let e = new BufferGeometry();
  e.setAttribute(`position`, new BufferAttribute(new Float32Array(135), 3));
  let t = [];
  for (let e = 0; e < wm; e++)
    for (let n = 0; n < 3; n++) {
      let [r, i] = [e * 3 + n, e * 3 + ((n + 1) % 3)];
      t.push(r, i, r + 3, i, i + 3, r + 3);
    }
  e.setIndex(t);
  let n = new Mesh(e, new MeshBasicMaterial({ color: `#fffdf2`, side: 2 }));
  return ((n.frustumCulled = !1), n.layers.set(1), n);
}
var Nm = new Vector3();
var Pm = new Vector3();
var Fm = new Vector3();
var Im = new Quaternion();
var Lm = new Vector3(0, 1, 0);
new Vector3(1, 0, 0);
var Rm = new Vector3(0, 0, 1);
var zm = class {
  held = 0;
  shown = 0;
  up = Cm;
  aside = 0;
  bend = 0;
  tip = new Vector3();
  bob = new Vector3();
  constructor(e, t) {
    Object.assign(this, { actor: e, joints: t, arms: new ym(t) });
  }
  get things() {
    return [this.float, this.line, this.fish].filter(Boolean);
  }
  remove() {
    this.rod?.removeFromParent();
    for (let e of this.things) e.removeFromParent();
    Object.assign(this, { rod: null, float: null, line: null, fish: null, held: 0, shown: 0 });
  }
  update(e) {
    let { actor: t, arms: n, joints: r } = this,
      { fishing: i } = t,
      a = i?.phase,
      o = i?.t ?? 0,
      s = i && a !== `show` && a !== `stow`;
    ((this.held = Bu(this.held, +!!s, s ? 14 : 13, e)),
      (this.shown = Bu(this.shown, +(a === `show` || (a === `pull` && o > xm[1] - 0.2)), 13, e)));
    let { held: c, shown: l } = this;
    if (c < 0.02 && l < 0.02) {
      this.rod && this.remove();
      return;
    }
    this.rod ||
      (Object.assign(this, { rod: Am(), float: jm(), line: Mm() }),
      t.root.add(this.rod),
      t.root.parent.add(this.float, this.line));
    let u = a === `cast` ? zu(0, 0.34, o) * (1 - zu(0.4, 0.56, o)) : 0,
      d = a === `cast` ? zu(0.4, 0.56, o) * (1 - zu(0.75, 1.2, o)) : 0,
      f = a === `pull` ? zu(0, 0.22, o) : 0,
      p = +(a === `bite`),
      m = p * Math.sin(o * 34) * 0.05 + f * Math.sin(o * 40) * 0.035 * (o < xm[0]),
      h = U(U(U(Cm, 2.25, u), 0.12, d), 1.5, f) - p * 0.22 + m;
    if (
      ((this.up = Bu(this.up, h, a === `cast` ? 26 : 12, e)),
      (this.aside = Bu(this.aside, u, 18, e)),
      (this.bend = Bu(this.bend, p * 0.3 + f * (o < xm[0] ? 0.5 : 0.1) - d * 0.16 + u * 0.12 + 0.04, 16, e)),
      (r.Torso.rotation.x += (-0.2 * f - 0.12 * u + 0.16 * d + 0.06 * p) * c),
      (r.Torso.rotation.y += -0.45 * this.aside * c),
      (r.Head.rotation.x += (0.1 + 0.08 * p - 0.12 * f) * c),
      l > 0.02)
    ) {
      let e = Math.abs(Math.sin(o * 5.2)) * l * (1 - zu(1.2, 2, o));
      ((r.Hips.position.y += e * 0.05),
        (r.Head.rotation.z += Math.sin(o * 5.2) * 0.09 * l),
        (r.Head.rotation.x -= 0.1 * l));
    }
    n.settle();
    let { rod: g } = this,
      _ = -0.62 * this.aside,
      v = Fm.set(
        Math.sin(_) * Math.abs(Math.cos(this.up)) - 0.35 * this.aside,
        Math.sin(this.up),
        Math.cos(this.up),
      ).normalize(),
      y = n
        .chest(Pm)
        .add(
          Nm.set(
            U(-0.035, -0.235, this.aside),
            U(-0.075, 0.03, this.aside) + 0.05 * f,
            U(0.215, 0.06, this.aside) - 0.05 * f,
          ),
        );
    if (c > 0.02) {
      let e = y.clone();
      (n.reach(`R`, e, [-0.7, -0.8, -0.2], c * (1 - l)),
        n.reach(
          `L`,
          Nm.copy(e).addScaledVector(v, -0.085),
          [0.8, -0.6, -0.2],
          c * (1 - this.aside) * (1 - l),
        ),
        g.position.copy(n.fist(`R`, Nm)).addScaledVector(v, -0.2),
        g.quaternion.setFromUnitVectors(Rm, v),
        g.scale.setScalar(Math.max(0.001, c)),
        this.flex(g.geometry));
    }
    ((g.visible = c > 0.02),
      t.root.updateMatrixWorld(!0),
      g.localToWorld(this.tip.set(0, -this.bend * Sm, Sm * (1 - this.bend * this.bend * 0.4))));
    let { float: b, line: x, bob: S, tip: C } = this,
      w = i?.spot,
      T = Nm.copy(C).setY(C.y - 0.28),
      E = 0;
    if (!w || a === `stow` || a === `show`) S.lerp(T, 1 - Math.exp(-16 * e));
    else if (a === `cast`) {
      if (o < bm[0]) S.copy(T);
      else {
        let e = H((o - bm[0]) / (bm[1] - bm[0]), 0, 1);
        ((this.from ||= S.clone()),
          S.lerpVectors(this.from, w, e),
          (S.y += Math.sin(e * Math.PI) * 0.75),
          (E = 0.1 * e));
      }
    } else if (a === `pull`) {
      let e = zu(xm[0], xm[1], o);
      (S.copy(w).lerp(this.hands(Nm), e), (S.y += Math.sin(e * Math.PI) * 1.5 - (1 - e) * 0.08));
    } else {
      let e = i.dip ?? 0;
      (S.copy(w),
        (S.y += Math.sin(this.wave) * 0.012 - e * 0.16),
        (S.x += Math.sin(o * 31) * 0.02 * e),
        (E = 0.16 * (1 - e)));
    }
    if (
      (a !== `cast` && (this.from = null),
      (this.wave = (this.wave ?? 0) + e * 2.2),
      (b.visible = x.visible = c > 0.12 && !(a === `pull` && o > xm[1] - 0.05)),
      b.position.copy(S),
      b.scale.setScalar(Math.min(1, c * 1.15)),
      b.rotation.set(Math.sin(this.wave * 0.7) * 0.14, 0, Math.cos(this.wave * 0.9) * 0.14),
      x.visible && this.thread(x.geometry, C, Nm.copy(S).setY(S.y + 0.13), E),
      i?.kind !== void 0 &&
        ((a === `pull` && o > xm[0]) || a === `show`) &&
        !this.fish &&
        ((this.fish = um(i.kind)), this.fish.scale.setScalar(rm(i)), t.root.parent.add(this.fish)),
      this.fish)
    ) {
      if (a === `pull`) {
        let e = zu(xm[0], xm[1], o);
        (this.fish.position.copy(S),
          this.fish.quaternion
            .copy(this.across(Im))
            .multiply(new Quaternion().setFromAxisAngle(Rm, (1 - e) * (1.5 + Math.sin(o * 30) * 0.3))));
      } else
        (this.hands(this.fish.position),
          this.fish.quaternion
            .copy(this.across(Im))
            .multiply(
              new Quaternion().setFromAxisAngle(Rm, Math.sin(o * 17) * 0.13 * Math.max(0, 1 - o * 0.5)),
            ),
          a !== `show` &&
            (this.fish.scale.multiplyScalar(Math.exp(-14 * e)),
            l < 0.05 && (this.fish = void this.fish.removeFromParent())));
    }
    if (l > 0.02) {
      let e = H(((this.fish ? this.fish.scale.x : 0.3) * 0.27) / t.size, 0.07, 0.14);
      for (let [t, r] of [
        [`L`, 1],
        [`R`, -1],
      ])
        n.reach(t, n.chest(Pm).add(Nm.set(r * e, -0.065, 0.215)), [r * 0.9, -0.6, -0.2], l);
    }
  }
  hands(e) {
    return (
      this.arms.chest(e).add(Rm.clone().multiplyScalar(0.285)),
      (e.y -= 0.035),
      this.actor.root.localToWorld(e)
    );
  }
  across(e) {
    return e.setFromAxisAngle(Lm, this.actor.root.rotation.y);
  }
  flex(e) {
    let t = e.getAttribute(`position`);
    this.straight ??= t.array.slice();
    for (let e = 0; e < t.count; e++) {
      let n = this.straight[e * 3 + 2],
        r = H((n - 0.3) / 0.8999999999999999, 0, 1.02);
      t.setXYZ(
        e,
        this.straight[e * 3],
        this.straight[e * 3 + 1] - this.bend * Sm * r * r,
        n - this.bend * this.bend * 0.4 * Sm * r * r,
      );
    }
    t.needsUpdate = !0;
  }
  thread(e, t, n, r) {
    let i = e.getAttribute(`position`),
      a = t.distanceTo(n) * r;
    for (let e = 0; e <= wm; e++) {
      let r = e / wm,
        [o, s, c] = [U(t.x, n.x, r), U(t.y, n.y, r) - 4 * r * (1 - r) * a, U(t.z, n.z, r)];
      (i.setXYZ(e * 3, o, s + Tm, c),
        i.setXYZ(e * 3 + 1, o + Tm, s - Tm * 0.6, c + Tm),
        i.setXYZ(e * 3 + 2, o - Tm, s - Tm * 0.6, c - Tm));
    }
    i.needsUpdate = !0;
  }
};
