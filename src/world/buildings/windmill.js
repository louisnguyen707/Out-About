// Nhà Cối Xay Gió và các nhà khác: tường, mái rạ, cửa, cánh quạt.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var ty = 0.5;
var ny = {
  wall: Vp(`#fbf1db`, `y`, 0.5, 0.035),
  stone: J(`#c4b8a8`),
  timber: J(`#93694a`),
  trim: J(`#fff8ea`),
  glass: new MeshStandardMaterial({
    color: `#5f97b8`,
    roughness: 0.2,
    metalness: 0.15,
    emissive: `#2f5d7c`,
    emissiveIntensity: 0.45,
  }),
  cap: Vp(`#7398c0`, `y`, 0.3, 0.16),
  thatch: Vp(`#e0bb74`, `x`, 0.16, 0.12),
  ridge: Vp(`#cda35d`, `x`, 0.16, 0.14),
  door: J(`#6fa3a0`),
  gold: J(`#ffd05e`),
  bloom: J(`#f7a592`),
  bloomB: J(`#fff0c2`),
  leaf: J(`#79ad55`),
  clay: J(`#cf8a63`),
};
var ry = (e, t) => new $p(Object.fromEntries(Object.entries(e).map(([e, n]) => [e, Up(n, t)])));
var iy = (e, t) =>
  Y(
    new LatheGeometry(
      e.map(([e, t]) => new Vector2(e, t)),
      t,
    ),
  );
var ay = (e, t, n = new Shape()) => (
  n.moveTo(-e / 2, 0),
  n.lineTo(e / 2, 0),
  n.lineTo(e / 2, t - e / 2),
  n.absarc(0, t - e / 2, e / 2, 0, Math.PI, !1),
  n
);
var oy = (e, t, n, r) =>
  Y(new ExtrudeGeometry(ay(e, t), { depth: n, bevelEnabled: !1, curveSegments: 14 }).translate(0, 0, r));
var sy = (e, t, n, r, i) => {
  let a = ay(e, t);
  return (
    a.holes.push(ay(n.w, n.h, new Path())),
    Y(new ExtrudeGeometry(a, { depth: r, bevelEnabled: !1, curveSegments: 14 }).translate(0, 0, i))
  );
};
var cy = Math.PI / 4;
var ly = [[0], [3], [4, 5], [6, 7]];
var { x: uy, tall: dy } = Sd;
var fy = (e, t, n, r, i) =>
  Y(new CylinderGeometry(t, n, i - r, 1, 1, !0, e * cy, cy).translate(uy, (r + i) / 2, 0));
var py = (e) => {
  let [t, n] = [e.getAttribute(`position`), e.getAttribute(`normal`)];
  for (let e = 0; e < t.count; e += 3)
    for (let r of [t, n]) {
      let t = [r.getX(e), r.getY(e), r.getZ(e)];
      (r.setXYZ(e, r.getX(e + 1), r.getY(e + 1), r.getZ(e + 1)), r.setXYZ(e + 1, ...t));
    }
  for (let e = 0; e < n.count; e++) n.setXYZ(e, -n.getX(e), -n.getY(e), -n.getZ(e));
  return e;
};
var my = (e, t, n, r) =>
  Y(new RingGeometry(t, n, 1, 1, e * cy - Math.PI / 2, cy).rotateX(-Math.PI / 2).translate(uy, r, 0));
function hy(e, t, n) {
  let [r, i] = [Math.sin(e * cy), Math.cos(e * cy)],
    [a, o] = [new Vector3(r * Cd(t), t, i * Cd(t)), new Vector3(r * Cd(n), n, i * Cd(n))],
    s = new CylinderGeometry(0.07, 0.07, a.distanceTo(o), 5);
  return (
    s.applyQuaternion(
      new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), o.clone().sub(a).normalize()),
    ),
    Y(s.translate(uy + (a.x + o.x) / 2, (t + n) / 2, (a.z + o.z) / 2))
  );
}
var gy = [-0.225, 1.125];
var _y = (e) => Sd.foot + 0.22 + ((Cd(1.1) + 0.1 - Sd.foot - 0.22) * (e - gy[0])) / (gy[1] - gy[0]);
var vy = G + 0.16;
function yy(e, t) {
  for (let n of t)
    (e.add(`stone`, fy(n, _y(gy[1]), _y(vy), vy, gy[1]), my(n, Cd(1.1) - 0.3, _y(gy[1]), gy[1])),
      e.add(`wall`, fy(n, Cd(wd), Cd(1.1), 1.1, wd)),
      e.add(
        `timber`,
        fy(n, Cd(1.15) + 0.09, Cd(1.15) + 0.11, 1.05, 1.25),
        my(n, Cd(1.15) - 0.1, Cd(1.15) + 0.09, 1.25),
      ),
      n !== 3 && e.add(`timber`, hy(n, 1.1, wd)));
}
function by(e) {
  e.add(`wall`, Y(new CylinderGeometry(Sd.top, Cd(wd), dy - wd, 8, 1, !0).translate(uy, (dy + wd) / 2, 0)));
  for (let t of [4.35, dy - 0.05]) e.add(`timber`, Z(Cd(t) + 0.09, Cd(t) + 0.11, 0.2, uy, t, 0, 8));
  for (let t = 0; t < 8; t++) e.add(`timber`, hy(t, wd, dy));
  let t = Math.atan2(Sd.foot - Sd.top, dy),
    n = (n, r, i, a) => {
      let o = Cd(n) * Math.cos(Math.PI / 8),
        s = new Matrix4()
          .makeRotationY(r)
          .multiply(new Matrix4().makeTranslation(0, n, o))
          .multiply(new Matrix4().makeRotationX(-t))
          .premultiply(new Matrix4().makeTranslation(uy, 0, 0)),
        c = (t, n) => e.add(t, n.applyMatrix4(s));
      (c(`trim`, oy(i + 0.26, a + 0.16, 0.12, -0.02)),
        c(`glass`, oy(i, a, 0.06, 0.08)),
        c(`trim`, X(0.06, a, 0.05, 0, a / 2, 0.15)),
        c(`trim`, X(i, 0.06, 0.05, 0, a * 0.48, 0.15)),
        c(`timber`, X(i + 0.42, 0.11, 0.3, 0, -0.05, 0.1)));
      for (let e = 0; e < 5; e++)
        c(e % 2 ? `bloom` : `bloomB`, Q(0.1, (e - 2) * (i / 4.4), 0.06, 0.2, 1, 0.9, 1, 7));
    };
  (n(2.15, 0, 0.95, 1.45), n(5, 0, 0.75, 1.15));
  for (let e of [-Math.PI / 2, Math.PI * 0.75, Math.PI]) n(4.9, e, 0.75, 1.15);
  (n(2.15, -Math.PI / 4, 0.8, 1.25),
    e.add(
      `cap`,
      iy(
        [
          [0, dy + 3.35],
          [0.22, dy + 3.1],
          [0.62, dy + 2.45],
          [1.25, dy + 1.45],
          [1.95, dy + 0.6],
          [2.62, dy + 0.1],
          [2.72, dy - 0.06],
          [2.5, dy - 0.1],
          [0, dy - 0.1],
        ].reverse(),
        26,
      ).translate(uy, 0, 0),
    ),
    e.add(`timber`, Z(0.04, 0.04, 1, uy, dy + 3.7, 0, 6)),
    e.add(`gold`, Q(0.12, uy, dy + 3.4, 0)),
    e.add(
      `bloom`,
      Zp(
        [
          [0, 0],
          [0.95, 0.2],
          [0, 0.42],
        ],
        -0.015,
        0.015,
      )
        .rotateY(-0.5)
        .translate(uy, dy + 3.72, 0),
    ),
    e.add(
      `timber`,
      Y(new CylinderGeometry(0.2, 0.24, 1.6, 10).rotateX(Math.PI / 2).translate(uy, ey.y, ey.z - 0.75)),
    ));
}
var xy = (e, t, n, r = 14) =>
  Array.from({ length: r + 1 }, (i, a) => {
    let o = (a / r) * 2 - 1;
    return [o * e, t + (n - t) * (1 - Math.abs(o) ** 2.1) ** 0.82];
  });
var Sy = (e, t, n) => Zp(e, t, n).rotateY(Math.PI / 2);
function Cy(e) {
  let t = [
    [-W, Dd],
    [W, Dd],
    ...xy(W, Dd, Od - 0.25)
      .reverse()
      .slice(1, -1),
  ];
  e.add(`wall`, Sy(t, Td, Td + kd), Sy(t, Ed - kd, Ed));
  let n = (t, n, r, i, a, o, s) => {
    let c = xy(t, n, r),
      l = xy(t - i * 0.75, n, r - i);
    e.add(s, Sy([...c, ...l.reverse()], a, o));
  };
  (n(W + 0.72, Dd - 0.42, Od + 0.42, 0.5, Td - 0.1, Ed + 0.6, `thatch`),
    n(W * 0.5, Od - 0.34, Od + 0.62, 0.4, Td - 0.1, Ed + 0.72, `ridge`),
    e.add(`stone`, X(0.95, 3.1, 0.95, 6.1, 5.1, -0.8), X(1.15, 0.2, 1.15, 6.1, 6.7, -0.8)),
    e.add(`clay`, Z(0.2, 0.25, 0.4, 6.1, 6.98, -0.8, 10)));
}
function wy(e) {
  let t = new Shape(
      [
        [Td, G],
        [Ed, G],
        [Ed, Dd],
        [Td, Dd],
      ].map((e) => new Vector2(...e)),
    ),
    n = new Path(),
    [r, i, a] = [Ad.at - Ad.w / 2 - 0.02, Ad.at + Ad.w / 2 + 0.02, Ad.sill + Ad.h - Ad.w / 2];
  (n.moveTo(r, G + 0.001),
    n.lineTo(i, G + 0.001),
    n.lineTo(i, a),
    n.absarc(Ad.at, a, Ad.w / 2 + 0.02, 0, Math.PI, !1),
    t.holes.push(n),
    e.add(
      `wall`,
      Y(new ExtrudeGeometry(t, { depth: kd, bevelEnabled: !1, curveSegments: 14 }).translate(0, 0, W - kd)),
    ));
  for (let t of [-0.2, 1.05, 3.75, 5.9, 6.95])
    e.add(`timber`, X(0.15, Dd - 0.4, 0.1, t, (Dd + 0.4) / 2, W + 0.03));
  e.add(
    `timber`,
    X(Ed - Td, 0.16, 0.1, (Td + Ed) / 2, Dd - 0.12, W + 0.03),
    Qp([5.95, 0.5], [6.9, Dd - 0.3], 0.12, 0.08, W + 0.03),
  );
  let { at: o, y: s, r: c } = Md,
    l = (e, t, n) => Y(new CylinderGeometry(e, e, t, 26).rotateX(Math.PI / 2).translate(o, s, W + n));
  (e.add(`trim`, l(0.86, 0.12, 0.05)),
    e.add(`glass`, l(c, 0.1, 0.09)),
    e.add(`trim`, X(1.4, 0.07, 0.05, o, s, W + 0.17), X(0.07, 1.4, 0.05, o, s, W + 0.17)),
    e.add(`timber`, X(1.7, 0.26, 0.34, o, 0.74, W + 0.2)));
  for (let t = 0; t < 9; t++)
    e.add(
      [`bloom`, `bloomB`, `leaf`][t % 3],
      Q(0.14, 1.72 + t * 0.17, 0.96 + (t % 2) * 0.06, W + 0.24, 1, 0.9, 1, 8),
    );
  e.add(
    `trim`,
    sy(1.5, 2.28, { w: Ad.w + 0.02, h: Ad.h + 0.01 }, kd + 0.14, W - kd).translate(Ad.at, Ad.sill, 0),
  );
}
function Ty(e) {
  let t = ry(ny, e),
    n = Ad.w / 2;
  t.add(`door`, oy(Ad.w - 0.02, Ad.h - 0.05, 0.1, -0.05).translate(n, 0.05, 0));
  for (let e of [-0.3, 0, 0.3])
    for (let r of [-1, 1]) t.add(`timber`, X(0.03, 1.7, 0.03, n + e, 0.9, r * 0.06));
  for (let e of [-1, 1])
    (t.add(
      `glass`,
      Y(new CylinderGeometry(0.2, 0.2, 0.05, 16).rotateX(Math.PI / 2).translate(n, 1.52, e * 0.06)),
    ),
      t.add(`gold`, Q(0.06, n + 0.4, 0.95, e * 0.1)));
  return t.build();
}
function Ey(e) {
  (e.add(`wall`, X(Ed - Td, Dd - G, kd, (Td + Ed) / 2, (Dd + G) / 2, -W + kd / 2)),
    e.add(`trim`, X(1.25, 1.15, 0.1, 3, 1.84, -W - 0.03)),
    e.add(`glass`, X(1.05, 0.95, 0.1, 3, 1.84, -W - 0.07)),
    e.add(`trim`, X(1.05, 0.06, 0.06, 3, 1.84, -W - 0.12), X(0.06, 0.95, 0.06, 3, 1.84, -W - 0.12)));
  for (let t of [-1, 1]) e.add(`door`, X(0.4, 1.1, 0.08, 3 + t * 0.82, 1.84, -W - 0.06));
  for (let t of [-0.2, 1.4, 4.6, 6.95]) e.add(`timber`, X(0.15, Dd - 0.4, 0.1, t, (Dd + 0.4) / 2, -W - 0.03));
}
function Dy(e) {
  (e.add(`wall`, X(kd, Dd - G, W * 2, Ed - kd / 2, (Dd + G) / 2, 0)),
    e.add(`trim`, X(0.1, 1.35, 1.25, Ed + 0.03, 1.75, 0.2)),
    e.add(`glass`, X(0.1, 1.15, 1.05, Ed + 0.07, 1.75, 0.2)),
    e.add(`trim`, X(0.06, 0.06, 1.05, Ed + 0.12, 1.75, 0.2), X(0.06, 1.15, 0.06, Ed + 0.12, 1.75, 0.2)));
  for (let t of [-0.62, 1.02]) e.add(`door`, X(0.08, 1.3, 0.42, Ed + 0.06, 1.75, t));
}
function Oy(e) {
  for (let t of [-1, 1]) {
    let n =
      t > 0
        ? [
            [Td - 0.1, Ad.at - Ad.w / 2],
            [Ad.at + Ad.w / 2, Ed + 0.1],
          ]
        : [[Td - 0.1, Ed + 0.1]];
    for (let [r, i] of n) e.add(`stone`, X(i - r, 0.5, 0.3, (r + i) / 2, 0.15, t * (W - 0.05)));
  }
  e.add(`stone`, X(0.3, 0.5, W * 2, Ed - 0.05, 0.15, 0), X(Ad.w, 0.42, 0.3, Ad.at, 0.11, W - 0.05));
  for (let t of ly.flat())
    e.add(
      `stone`,
      fy(t, _y(vy), _y(gy[0]), gy[0], vy),
      my(t, 2.4, _y(vy), vy),
      py(fy(t, 2.41, 2.41, G - 0.1, vy)),
    );
  (e.add(
    `stone`,
    Z(0.95, 1.05, 0.16, Ad.at, 0.2, W + 0.55, 14),
    Z(0.7, 0.78, 0.12, Ad.at, 0.06, W + 1.25, 14),
  ),
    e.add(`timber`, Z(0.3, 0.27, 0.75, 6.35, 0.5, W + 0.55, 12)));
  for (let t of [0.3, 0.7]) e.add(`trim`, Z(0.315, 0.315, 0.05, 6.35, t, W + 0.55, 12));
  e.add(`wall`, Q(0.3, 5.95, 0.4, W + 0.95, 1, 1.15, 0.9, 10));
}
function ky(e) {
  let t = ry(
    {
      wood: J(`#8b6446`),
      lath: J(`#b58a62`),
      cloth: J(`#fffaf0`, { side: 2 }),
      stripe: J(`#f3b8ad`, { side: 2 }),
      hub: J(`#6d4c38`),
    },
    e,
  );
  for (let e = 0; e < 4; e++) {
    let n = (t) => Y(t.rotateZ((e / 4) * Math.PI * 2));
    t.add(`wood`, n(X(0.17, 5.15, 0.15, 0, 2.6, 0)));
    for (let e = 0; e < 11; e++) t.add(`lath`, n(X(1.16, 0.05, 0.05, 0.56, 1.1 + e * 0.385, 0.03)));
    for (let e of [0.6, 1.12]) t.add(`lath`, n(X(0.05, 3.95, 0.05, e, 3.03, 0.03)));
    for (let [e, r, i] of [
      [1.1, 2, `cloth`],
      [2, 2.45, `stripe`],
      [2.45, 3.4, `cloth`],
      [3.4, 3.85, `stripe`],
      [3.85, 4.95, `cloth`],
    ]) {
      let a = new PlaneGeometry(1.02, r - e, 5, 1),
        o = a.getAttribute(`position`);
      for (let e = 0; e < o.count; e++) o.setZ(e, 0.1 + 0.09 * Math.cos((o.getX(e) / 1.02) * Math.PI));
      (a.computeVertexNormals(), t.add(i, n(a.translate(0.6, (e + r) / 2, 0))));
    }
  }
  return (
    t.add(
      `hub`,
      Y(new CylinderGeometry(0.36, 0.42, 0.42, 12).rotateX(Math.PI / 2)),
      Q(0.22, 0, 0, 0.26, 1, 1, 0.8, 12),
    ),
    t.build()
  );
}
function Ay(e, t) {
  let n = Fu(77),
    r = new $p({
      stem: J(`#6ea24a`),
      leaf: J(`#7fb656`, { side: 2 }),
      petal: J(`#ffcf4d`, { side: 2 }),
      petalB: J(`#f9b93c`, { side: 2 }),
      heart: J(`#8a5b36`),
      seed: J(`#b27a44`),
    });
  for (let [i, a, o] of t) {
    let [t, s] = qd(e, i + (n() - 0.5) * 0.3, a + (n() - 0.5) * 0.3),
      c = Lf(t, s),
      l = (1.25 + n() * 0.55) * o,
      u = new Matrix4()
        .makeRotationY(-2.3 + (n() - 0.5) * 0.7)
        .multiply(new Matrix4().makeRotationX(-0.28 + n() * 0.25)),
      d = (e) => Y(e.applyMatrix4(u).translate(t, c + l, s));
    r.add(`stem`, Z(0.026, 0.036, l, t, c + l / 2, s, 6));
    for (let e = 0; e < 4; e++) {
      let i = new CircleGeometry(0.2 * o, 7)
        .scale(0.72, 1.25, 1)
        .translate(0, 0.2 * o, 0)
        .rotateX(-0.95)
        .rotateY(e * 1.7 + n());
      r.add(`leaf`, Y(i.translate(t, c + l * (0.25 + e * 0.15), s)));
    }
    let f = (e, t, n, i, a, o) => {
      let s = Array.from({ length: e }, (r, o) =>
        new CircleGeometry(n, 6)
          .scale(0.42, 1, 1)
          .translate(0, t, a)
          .rotateZ(((o + i) / e) * Math.PI * 2),
      );
      r.add(o, d(mergeGeometries(s)));
    };
    (f(14, 0.21 * o, 0.13 * o, 0, 0, `petalB`),
      f(14, 0.19 * o, 0.125 * o, 0.5, 0.02, `petal`),
      r.add(`heart`, d(new SphereGeometry(0.145 * o, 12, 8).scale(1, 1, 0.42).translate(0, 0, 0.02))),
      r.add(`seed`, d(new SphereGeometry(0.08 * o, 10, 6).scale(1, 1, 0.5).translate(0, 0, 0.055))));
  }
  return r.build();
}
function jy(e, t) {
  let n = (e) => Dd + (Od + 0.6 - Dd) * Math.sqrt(Math.max(0, 1 - (e / (W + 0.75)) ** 2)),
    r = new B0(e, {
      storeyOf: (e, t, n) =>
        t < 2.9 && ((e > Td && e < Ed && Math.abs(n) < 2.65) || Math.hypot(e - uy, n) < 2.75) ? 0 : null,
      solidAt(e, t, r) {
        return Math.hypot(e - uy, r) < Sd.foot + 0.2 && t < dy + 3.5
          ? t < 2.9
            ? 0
            : 1
          : e > Td && e < Ed + 0.6 && Math.abs(r) < 3.4 && t < n(r)
            ? t < 2.75
              ? 0
              : 1
            : null;
      },
      ivy: { x: uy, z: 0, r: 4.2, y: wd },
    }),
    i = $v(),
    a = (e, t, n) =>
      r.add(e, (e) => {
        let r = ry(ny, e);
        return (t(r), [r.build(), ...(n ? [i[n](e)].flat() : [])]);
      });
  a({ level: 0 }, Oy, `floor`);
  for (let e of ly) {
    let t = ((e[0] + e.at(-1) + 1) / 2) * cy;
    a({ level: 0, normal: [Math.sin(t), Math.cos(t)] }, (t) => yy(t, e), `tower${e.join(``)}`);
  }
  let o = a({ level: 0, normal: [0, 1] }, wy, `front`);
  (a({ level: 0, normal: [0, -1] }, Ey, `back`),
    a({ level: 0, normal: [1, 0] }, Dy, `end`),
    a(
      { level: 0, normal: (e) => [e < Td ? 1 : -1, 0] },
      (e) => {
        for (let t of [-1, 1]) e.add(`wall`, X(kd, Dd - G, 0.5, Td + kd / 2, (Dd + G) / 2, t * (W - 0.25)));
      },
      `between`,
    ),
    a({ level: 1 }, Cy));
  let s;
  r.add({ level: 1 }, (e) => {
    let t = ry(ny, e);
    return (by(t), (s = ky(e)), s.position.set(uy, ey.y, ey.z), (s.rotation.x = -0.06), [t.build(), s]);
  });
  let c = Ty(r.sections.find((e) => e.group === o).gone);
  (c.position.set(Ad.at - Ad.w / 2, Ad.sill, W - 0.02), o.add(c), r.addDoor(c, { x: Ad.at, y: G, z: W }));
  let l = (n, r, i) => {
    let [a, o] = qd(e, n, r);
    Nv.bush(t, { x: a, z: o, scale: i, species: `green` });
  };
  [
    [-6.9, 1.4, 0.8],
    [-6.4, 3, 0.75],
    [0.3, 3.4, 0.6],
    [3.55, 3.35, 0.55],
    [7.7, 2.2, 0.8],
    [8, 0.2, 0.75],
    [7.8, -1.9, 0.8],
  ].forEach((e) => l(...e));
  for (let n = 0; n < 54; n++) {
    let r = n / 54,
      i = -0.95 + (t.rng() - 0.5) * 0.75 * (1 - r * 0.5),
      a = Sd.foot + (Sd.top - Sd.foot) * ((0.4 + r * 5.2) / Sd.tall) + 0.1,
      [o, s] = qd(e, Sd.x + Math.sin(i) * a, Math.cos(i) * a),
      [c, l] = [o - qd(e, Sd.x, 0)[0], s - qd(e, Sd.x, 0)[1]];
    t.addCard(o, e.y + 0.4 + r * 5.2, s, c / a, 0.4, l / a, 0.55 + t.rng() * 0.35, n % 4 ? `green` : `sunny`);
  }
  let u = [],
    d = Fu(12);
  for (let e = 0; e < 15; e++) u.push([-6.6 + e * 0.44 + d() * 0.2, 3.9 + d() * 1.3, 0.85 + d() * 0.3]);
  for (let e = 0; e < 9; e++) u.push([0.6 + e * 0.32, 3.75 + d() * 0.9, 0.7 + d() * 0.25]);
  for (let e = 0; e < 10; e++) u.push([6.9 + d() * 2.2, 3.2 + d() * 1.9, 0.85 + d() * 0.3]);
  let f = new $p({ stone: J(`#d3cab7`) });
  for (let t = 0; t < 5; t++) {
    let [n, r] = qd(e, 4.8 + (t % 2 ? 0.2 : -0.16), 4.7 + t * 0.95);
    f.add(
      `stone`,
      Y(new CylinderGeometry(0.44, 0.5, 0.12, 9).scale(1.15, 1, 0.85).translate(n, Lf(n, r) + 0.04, r)),
    );
  }
  let p = new Group();
  return (
    p.add(r.group, f.build({ cast: !1 }), Ay(e, u)),
    (p.userData.update = (e, t) => {
      let n = e * ty + 0.12 * Math.sin(e * 0.4);
      ((s.rotation.z = -n), i.turn(n), r.update(e, t));
    }),
    (p.userData.hides = (e) => r.hides(e)),
    p
  );
}
