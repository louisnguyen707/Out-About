// Cây cung và mũi tên: model và tư thế giương cung.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Bm = {
  wood: [`#b98355`, `#7a5450`],
  grip: [`#f3b7b4`, `#ad7c91`],
  tip: [`#fff3d0`, `#c7b49c`],
  string: [`#fff8ea`, `#cfc3d0`],
};
var Vm = { shaft: [`#e6c69a`, `#a3847c`], head: [`#8d93a6`, `#565b74`] };
var Hm = 0.47;
var Um = 0.16;
var Wm = 0.95;
var Gm = 0.66;
var Km = [
  [-0.06, -0.02, 0.27],
  [-0.125, -0.012, 0.325],
];
var qm = [0.75, 1.42];
var Jm = 0.45;
var Ym = null;
function Xm() {
  if (!Ym) {
    let e = new Xp(Bm),
      t = new CatmullRomCurve3(
        [
          [0, -0.47, -0.035],
          [0, -0.47 * 0.86, -0.005],
          [0, -0.235, Um * 0.72],
          [0, 0, Um],
          [0, Hm * 0.5, Um * 0.72],
          [0, Hm * 0.86, -0.005],
          [0, Hm, -0.035],
        ].map((e) => new Vector3(...e)),
      );
    (e.add(`wood`, Y(new TubeGeometry(t, 30, 0.017, 7))), e.add(`grip`, Z(0.026, 0.026, 0.13, 0, 0, Um, 10)));
    for (let t of [-1, 1]) e.add(`tip`, Y(new SphereGeometry(0.026, 9, 7).translate(0, t * Hm, -0.035)));
    Ym = e.build();
  }
  let e = new Group().add(Ym.clone()),
    t = new Xp(Bm).add(`string`, Z(0.0045, 0.0045, 1, 0, 0.5, 0, 5)).build({ cast: !1 });
  return {
    bow: e,
    strings: [-1, 1].map((n) => {
      let r = t.clone();
      return (r.position.set(0, n * Hm, -0.035), e.add(r), r);
    }),
  };
}
var Zm = new Map();
function Qm(e) {
  let t = e.join();
  if (!Zm.has(t)) {
    let n = new Xp({ ...Vm, feather: e });
    (n.add(
      `shaft`,
      Y(
        new CylinderGeometry(0.016, 0.016, 0.6000000000000001, 7).rotateX(Math.PI / 2).translate(0, 0, -0.36),
      ),
    ),
      n.add(`head`, Y(new ConeGeometry(0.038, 0.1, 8).rotateX(Math.PI / 2).translate(0, 0, -0.04))));
    for (let e = 0; e < 3; e++) {
      let t = new Shape(
        [
          [0, 0],
          [0.2, 0],
          [0.15, 0.085],
          [0.02, 0.085],
        ].map((e) => new Vector2(...e)),
      );
      n.add(
        `feather`,
        Y(
          new ExtrudeGeometry(t, { depth: 0.012, bevelEnabled: !1 })
            .rotateY(-Math.PI / 2)
            .translate(0.006, 0.01, -0.655)
            .rotateZ((e / 3) * Math.PI * 2),
        ),
      );
    }
    Zm.set(t, n.build());
  }
  return Zm.get(t).clone();
}
var $m = new Vector3(0, 1, 0);
var eh = new Vector3(1, 0, 0);
var th = new Vector3();
var nh = new Vector3();
var rh = new Quaternion();
var ih = class {
  raised = 0;
  drawn = 0;
  constructor(e, t) {
    Object.assign(this, { actor: e, joints: t, arms: new ym(t) });
  }
  colour(e) {
    ((this.feathers = e), this.arrow?.removeFromParent(), (this.arrow = null));
  }
  update(e) {
    let { actor: t, arms: n, joints: r } = this;
    ((this.raised = Bu(this.raised, +!!t.aiming, t.aiming ? 15 : 9, e)),
      (this.drawn = Bu(this.drawn, t.aiming ? t.draw : 0, t.draw ? 18 : 40, e)));
    let { raised: i, drawn: a } = this;
    if (i < 0.02) {
      this.bow && (this.bow.visible = !1);
      return;
    }
    this.bow || (Object.assign(this, Xm()), t.root.add(this.bow));
    let { tilt: o } = t,
      s = U(...qm, a) * i,
      c = Jm * i * (1 - H(t.speed, 0, 1));
    ((r.Hips.rotation.y -= c),
      (r.Torso.rotation.y -= s - c),
      (r.Torso.rotation.x -= o * 0.2 * i),
      r.Head.quaternion
        .premultiply(rh.setFromAxisAngle(eh, -o * 0.6 * i))
        .premultiply(rh.setFromAxisAngle($m, s)),
      n.settle());
    let [l, u, d] = Km[0].map((e, t) => U(e, Km[1][t], a)),
      [f, p] = [Math.sin(o), Math.cos(o)];
    n.reach(`L`, n.chest(nh).add(th.set(l, u * p + d * f, d * p - u * f)), [0.3, -1, 0], i);
    let { bow: m, strings: h } = this;
    ((m.visible = !0),
      m.scale.setScalar(0.35 + 0.65 * i),
      m.rotation.set(-o, 0, Wm, `YXZ`),
      m.position.copy(n.fist(`L`, nh)).sub(th.set(0, 0, Um * m.scale.x).applyEuler(m.rotation)));
    let g = -0.25 * a - 0.035;
    (h.forEach((e, t) => {
      (th.set(0, t ? -0.47 : Hm, g + 0.035),
        (e.scale.y = th.length()),
        e.quaternion.setFromUnitVectors($m, th.normalize()));
    }),
      this.arrow || ((this.arrow = Qm(this.feathers ?? Bm.grip)), m.add(this.arrow)),
      (this.arrow.visible = a > 0.04),
      this.arrow.position.set(-0.02, 0.03, g + Gm - 0.02),
      m.updateMatrix(),
      n.reach(`R`, nh.set(0, 0, g - 0.012).applyMatrix4(m.matrix), [-0.5, 0.25, -1], i));
  }
  muzzle(e) {
    return this.bow
      ? this.bow.localToWorld(e.set(-0.02, 0.03, 0.26))
      : e.copy(this.actor.root.position).setY(this.actor.root.position.y + 0.75);
  }
};
