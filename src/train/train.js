// Đoàn tàu: đường ray, đầu máy, toa, đèn, người lái và chuyển động trên đường ray.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var J2 = 0.5;
var Y2 = 18;
var [X2, Z2] = [0.6, 0.75];
var Q2 = 0.3;
var $2 = 1.36;
var e4 = 42;
var t4 = {
  gravel: [`#c9bfb0`, `#8f879b`],
  sleeper: [`#8e6b53`, `#5c4950`],
  rail: [`#a9aab4`, `#636681`],
  plank: [`#b8946e`, `#7a6160`],
  white: [`#fbf4e8`, `#b9b0c8`],
  coral: [`#c96f5c`, `#83485a`],
  iron: [`#54555d`, `#2c2c3b`],
  steel: [`#b4b7bf`, `#666a82`],
  wheel: [`#a2594a`, `#5e3442`],
  green: [`#4d7a64`, `#274a50`],
  brass: [`#d9ae5e`, `#8d6446`],
  coal: [`#44434b`, `#23222f`],
  cream: [`#f1e3c4`, `#a7958f`],
  coach: [`#4f8068`, `#2b5354`],
  coachDark: [`#2c463f`, `#1c3036`],
  ivory: [`#f0e0bd`, `#a8938c`],
  gilt: [`#dcb668`, `#94704e`],
  roof: [`#8f8781`, `#57506a`],
  wood: [`#a5744e`, `#654541`],
  blind: [`#e9d3a4`, `#a3877c`],
  pane: [`#86aebb`, `#466a88`],
  skin: [`#f9d9bf`, `#cf9484`],
  brown: [`#8a5a40`, `#50353b`],
  black: [`#4c4048`, `#2e2635`],
  fair: [`#cfa668`, `#8f6a55`],
  bead: [`#33262c`, `#271d27`],
  blush: [`#f0a697`, `#c27f88`],
  coat1: [`#c7785f`, `#7f4a58`],
  coat2: [`#7fa8b8`, `#4b6c8c`],
  coat3: [`#dcb265`, `#97704f`],
  coat4: [`#8f86b5`, `#574f7c`],
  coat5: [`#e9e0cc`, `#a69cab`],
  lamp: [`#fff0c0`, `#ffdf9a`, { glow: !0 }],
  tail: [`#e8705c`, `#e8705c`, { glow: !0 }],
};
var n4 = (e, t, n, r, i, a, o = 22) =>
  Y(new CylinderGeometry(e, t, n, o).rotateX(Math.PI / 2).translate(r, i, a));
var r4 = (e, t, n, r, i, a = 18) =>
  Y(new CylinderGeometry(e, e, t, a).rotateZ(Math.PI / 2).translate(n, r, i));
function i4() {
  let e = new Group(),
    t = Math.round(Ff.length / e4);
  for (let n = 0; n < t; n++) {
    let r = new Xp(t4),
      [i, a] = [(n / t) * Ff.length, ((n + 1) / t) * Ff.length],
      o = Math.round((a - i) / 1.2),
      s = (e, t) => {
        let n = [],
          s = (e) => {
            let n = Ff.at(e);
            return t.map(([e, t]) => [n.x - n.tz * e, n.y + t, n.z + n.tx * e]);
          },
          c = s(i);
        for (let e = 1; e <= o; e++) {
          let r = s(i + ((a - i) * e) / o);
          for (let e = 0; e + 1 < t.length; e++)
            n.push(...c[e], ...c[e + 1], ...r[e], ...r[e], ...c[e + 1], ...r[e + 1]);
          c = r;
        }
        let l = new BufferGeometry();
        (l.setAttribute(`position`, new Uint8ClampedBufferAttribute(n, 3)),
          l.computeVertexNormals(),
          r.add(e, l));
      };
    s(`gravel`, [
      [-2.3, -0.14],
      [-1.45, 0.13],
      [1.45, 0.13],
      [2.3, -0.14],
    ]);
    for (let e of [-0.5, J2])
      s(`rail`, [
        [e - 0.075, 0.215],
        [e - 0.02, 0.235],
        [e - 0.036, Q2],
        [e + 0.036, Q2],
        [e + 0.02, 0.235],
        [e + 0.075, 0.215],
      ]);
    let c = Math.round((a - i) / 0.68);
    for (let e = 0; e < c; e++) {
      let t = Ff.at(i + ((e + 0.5) / c) * (a - i)),
        n = Math.atan2(t.tx, t.tz),
        o = (e, r) => Y(e.rotateY(n).translate(t.x, t.y + r, t.z));
      if ((r.add(`sleeper`, o(new BoxGeometry(1.95, 0.13, 0.23), 0.155)), ip(t.x, t.z) > 0.18)) {
        r.add(`plank`, o(new BoxGeometry(J2 * 2 - 0.16, 0.09, 0.62), 0.245));
        for (let e of [-1, 1])
          r.add(`plank`, o(new BoxGeometry(0.72, 0.09, 0.62).translate(e * 0.9299999999999999, 0, 0), 0.245));
      }
    }
    let l = r.build({ cast: !1 });
    (l.layers.set(1), e.add(l));
  }
  return e;
}
function a4() {
  let e = new Xp(t4, c4);
  (m4(e, 2.95), m4(e, -2.95), e.add(`iron`, $(2.1, 0.2, 9, 0, 0.92, 0)));
  for (let t of [-1, 1])
    e.add(
      `iron`,
      l4(t * 0.8, 0.82, 1.9, t * 0.8, 0.46, 0.7, 0.022, 6),
      l4(t * 0.8, 0.46, 0.7, t * 0.8, 0.46, -0.7, 0.022, 6),
      l4(t * 0.8, 0.46, -0.7, t * 0.8, 0.82, -1.9, 0.022, 6),
    );
  for (let t = 0; t < 30; t++)
    e.add(t % 2 ? `wood` : `plank`, $(2.24, 0.06, 0.29, 0, 1.03, -4.36 + (t + 0.5) * 0.291));
  let t = 0.7,
    n = (t, n, r) => {
      let i = Math.round((r - n) / 0.25),
        a = (r - n) / i;
      for (let r = 0; r < i; r++) e.add(`coach`, $(0.05, 0.5, a - 0.014, t * 1.12, 1.32, n + (r + 0.5) * a));
      (e
        .add(`gilt`, $(0.07, 0.03, r - n, t * 1.12, 1.585, (n + r) / 2))
        .add(`wood`, $(0.11, 0.06, r - n, t * 1.12, 1.93, (n + r) / 2)),
        e
          .add(`ivory`, $(0.44, 0.06, r - n - 0.1, t * 0.86, 1.46, (n + r) / 2))
          .add(`wood`, $(0.06, 0.34, r - n - 0.1, t * 0.7, 1.26, (n + r) / 2)));
      for (let i = n + 0.35; i < r - 0.2; i += 0.72)
        e.add(
          Math.round(i * 10) % 2 ? `coat4` : `coat3`,
          Y(new BoxGeometry(0.38, 0.07, 0.6).translate(t * 0.87, 1.52, i)),
        );
    };
  (n(-1, -4.3, 4.3), n(1, -4.3, -0.7), n(1, t, 4.3));
  let r = [-4.3, -2.2, -0.7, t, 2.2, 4.3].flatMap((e) => [
    [-1.12, e],
    [1.12, e],
  ]);
  for (let [t, n] of r) e.add(`iron`, Z(0.035, 0.035, 0.98, t, 1.49, n, 9)).add(`gilt`, Q(0.05, t, 1.99, n));
  for (let t of [-1, 1]) {
    for (let n of [1.3, 1.6, 1.93])
      e.add(n > 1.9 ? `wood` : `iron`, $(2.2, n > 1.9 ? 0.06 : 0.03, n > 1.9 ? 0.1 : 0.03, 0, n, t * 4.36));
    for (let n of [-0.75, -0.38, 0, 0.38, 0.75]) e.add(`iron`, Z(0.016, 0.016, 0.88, n, 1.49, t * 4.36, 6));
  }
  e.add(
    `brass`,
    Y(new TorusGeometry(0.19, 0.022, 7, 20).rotateX(Math.PI / 2).translate(0.7, 2.02, -4.1)),
    Z(0.02, 0.02, 1, 0.7, 1.52, -4.1, 7),
    $(0.36, 0.02, 0.03, 0.7, 2.02, -4.1),
    $(0.03, 0.02, 0.36, 0.7, 2.02, -4.1),
  );
  for (let t of [-1, 1])
    e.add(`iron`, Z(0.08, 0.08, 0.2, t * 0.95, 2.2, -4.42, 12)).add(
      `tail`,
      n4(0.06, 0.06, 0.03, t * 0.95, 2.2, -4.54, 12),
    );
  for (let t of [0.42, 0.74]) e.add(`iron`, $(0.3, 0.04, 1.1, 1.05, t, 0));
  h4(e, [-4.5, 4.5]);
  let i = e.build(),
    a = { value: 0 },
    o = new Xp({ ...t4, mint: [`#a9d3bd`, `#6f958f`] }, { material: qp(a) });
  for (let e = 0; e < 20; e++) {
    let [t, n] = [-4.6 + (e / 20) * 9.2, -4.6 + ((e + 1) / 20) * 9.2],
      r = e % 2 ? `mint` : `cream`;
    o.add(r, f4(1.3, 0.36, 2.92, t, n));
    for (let e of [-1, 1])
      o.add(
        r,
        Zp(
          [
            [t, 2.96],
            [n, 2.96],
            [n, 2.8],
            [(t + n) / 2, 2.72],
            [t, 2.8],
          ],
          -0.012,
          0.012,
        )
          .rotateY(-Math.PI / 2)
          .translate(e * 1.29, 0, 0),
      );
  }
  for (let e of [-1, 1])
    o.add(
      `cream`,
      Zp(
        [
          [-1.28, 2.9],
          [1.28, 2.9],
          [0.8, 3.14],
          [0, 3.27],
          [-0.8, 3.14],
        ],
        e * 4.58 - 0.015,
        e * 4.58 + 0.015,
      ),
    );
  for (let [e, t] of r) o.add(`iron`, Z(0.033, 0.033, 0.98, e, 2.46, t, 9));
  let s = o.build();
  i.add(s);
  let c = new Xp(t4, c4);
  for (let e = 0; e < 5; e++) c.add(`coach`, $(0.05, 0.5, t * 0.4 - 0.014, 0, 1.32, (e + 0.5) * t * 0.4));
  c.add(`gilt`, $(0.07, 0.03, t * 2, 0, 1.585, t))
    .add(`iron`, $(0.04, 0.04, t * 2, 0, 1.9, t))
    .add(`iron`, $(0.03, 0.34, 0.03, 0, 1.74, 0.05), $(0.03, 0.34, 0.03, 0, 1.74, t * 2 - 0.05));
  let l = c.build();
  return (l.position.set(1.12, 0, -0.7), i.add(l), { mesh: i, gate: l, canopy: { mesh: s, gone: a } });
}
function o4(e, t, n) {
  let r = Ff.at(t),
    i = new Group(),
    a = new Xp(t4, c4);
  a.add(`white`, Z(0.06, 0.07, 1.5, 0, 0.72, 0, 12))
    .add(
      `iron`,
      X(0.34, 0.2, 0.34, 0, 0.02, 0),
      X(0.24, 0.3, 0.22, 0, 1.08, 0),
      Z(0.1, 0.14, 0.06, 0, 1.76, 0, 12),
      Z(0.04, 0.08, 0.14, 0, 1.5, 0, 12),
    )
    .add(`lamp`, Q(0.085, 0, 1.64, 0));
  let o = new Xp(t4, c4);
  for (let e = 0; e < 7; e++) o.add(e % 2 ? `coral` : `white`, X(0.4, 0.1, 0.035, 0.3 + e * 0.4, 0, 0));
  o.add(`iron`, X(0.5, 0.2, 0.1, -0.3, 0, 0));
  let s = o.build();
  return (
    (s.position.y = 1.08),
    i.add(a.build(), s),
    i.position.set(r.x - r.tz * 2.9 * n - r.tx * 1.6 * n, r.y - 0.02, r.z + r.tx * 2.9 * n - r.tz * 1.6 * n),
    (i.rotation.y = Math.atan2(-r.tz, r.tx) + (n < 0 ? Math.PI : 0)),
    e.add(i),
    (e) => (s.rotation.z = (1 - e) * 1.38)
  );
}
function s4(e, t, n, r, [i, a], o, s = null) {
  let [c, l] = [`coat${1 + Math.floor(o() * 5)}`, [`brown`, `black`, `fair`][Math.floor(o() * 3)]],
    u = 0.2 + o() * 0.035,
    d = n + 0.2 + u;
  (e.add(c, Q(0.2, t, n + 0.04, r, 1, 1.1, 1, 9)).add(`skin`, Q(u, t, d, r, 1.04, 0.96, 1.04, 14)),
    e.add(l, Q(u * 1.07, t - i * u * 0.2, d + u * 0.2, r - a * u * 0.2, 1.04, 0.92, 1.04, 14)));
  for (let n of [-1, 1]) {
    let o = (e, o, s, c, l) =>
      Q(c, t + i * u * e - a * o * n * u, d + s * u, r + a * u * e + i * o * n * u, 1, l, 1, 7);
    e.add(`bead`, o(0.97, 0.34, -0.12, 0.024, 1.5)).add(`blush`, o(0.88, 0.56, -0.38, 0.034, 0.6));
  }
  s &&
    e.add(
      s,
      Z(u * 0.95, u * 1.06, 0.13, t, d + u * 0.95, r, 20),
      Y(
        new CylinderGeometry(u * 0.62, u * 0.62, 0.03, 18).translate(
          t + i * u * 0.85,
          d + u * 0.72,
          r + a * u * 0.85,
        ),
      ),
    );
}
var c4 = { material: Kp };
var l4 = (e, t, n, r, i, a, o, s = 8) => {
  let [c, l] = [new Vector3(e, t, n), new Vector3(r, i, a)],
    u = new CylinderGeometry(o, o, c.distanceTo(l), s);
  return (
    u.applyQuaternion(
      new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), l.clone().sub(c).normalize()),
    ),
    Y(u.translate(...c.add(l).multiplyScalar(0.5)))
  );
};
var u4 = (e, t) =>
  Y(new TubeGeometry(new CatmullRomCurve3(e.map((e) => new Vector3(...e))), e.length * 6, t, 8));
var d4 = (e, t, n, r, i) => Y(new TorusGeometry(e, t, 6, 22).rotateY(Math.PI / 2).translate(n, r, i));
var $ = (e, t, n, r, i, a) => X(e, t, n, r, i, a);
var f4 = (e, t, n, r, i) => {
  let a = (e, n) => Array.from({ length: 17 }, (r, i) => [(i / 8 - 1) * e, n + t * (1 - (i / 8 - 1) ** 2)]);
  return Zp([...a(e, n), ...a(e - 0.03, n - 0.06).reverse()], r, i);
};
function p4(e, t, { spokes: n = 0, y: r = 0, z: i = 0 } = {}) {
  e.add(`steel`, r4(0.055, J2 * 2, 0, r, i, 10));
  for (let a of [-1, 1]) {
    let o = a * 0.53;
    if ((e.add(`steel`, d4(t - 0.035, 0.045, o, r, i), r4(t - 0.01, 0.03, o - a * 0.055, r, i, 22)), !n)) {
      e.add(`iron`, r4(t * 0.9, 0.05, o, r, i, 18)).add(`steel`, r4(t * 0.26, 0.14, o + a * 0.02, r, i, 10));
      continue;
    }
    e.add(`wheel`, d4(t - 0.1, 0.035, o, r, i), r4(t * 0.2, 0.13, o, r, i, 16));
    for (let a = 0; a < n; a++) {
      let s = (a / n) * Math.PI * 2;
      e.add(`wheel`, l4(o, r, i, o, r + Math.cos(s) * (t - 0.08), i + Math.sin(s) * (t - 0.08), 0.022, 6));
    }
    let s = new CylinderGeometry(t - 0.09, t - 0.09, 0.05, 14, 1, !1, Math.PI * 0.72, Math.PI * 0.56).rotateZ(
      Math.PI / 2,
    );
    e.add(`wheel`, Y(s.rotateX(a > 0 ? 0 : Math.PI / 2).translate(o, r, i)));
  }
}
function m4(e, t, n = 0.38, r = 0.72) {
  for (let i of [-1, 1]) p4(e, n, { y: n, z: t + i * r });
  for (let i of [-1, 1]) {
    e.add(
      `iron`,
      $(0.09, 0.16, r * 2 + 0.5, i * 0.68, n + 0.06, t),
      $(0.12, 0.3, 0.34, i * 0.7, n + 0.02, t),
    );
    for (let a of [-1, 1]) e.add(`iron`, $(0.14, 0.26, 0.24, i * 0.7, n, t + a * r));
    for (let r of [-0.1, 0.1]) e.add(`steel`, Z(0.05, 0.05, 0.24, i * 0.72, n + 0.06, t + r, 6));
  }
  e.add(`iron`, $(1.3, 0.14, 0.4, 0, n + 0.18, t));
}
var h4 = (e, t) => {
  for (let n of t) {
    let t = Math.sign(n);
    e.add(`iron`, $(0.2, 0.2, 0.34, 0, 0.62, n + t * 0.12), $(0.28, 0.26, 0.1, 0, 0.62, n + t * 0.3));
    for (let r of [-1, 1])
      e.add(
        `iron`,
        n4(0.06, 0.06, 0.24, r * 0.72, 0.72, n + t * 0.1, 10),
        n4(0.17, 0.17, 0.035, r * 0.72, 0.72, n + t * 0.24, 18),
      );
  }
};
var g4 = 0.56;
var _4 = 0.2;
var v4 = [1.3, 0.05, -1.2];
function y4() {
  let e = new Xp(t4, c4);
  (e.add(`iron`, $(0.82, 0.42, 7, 0, 0.86, 0.1)),
    p4(e, 0.36, { y: 0.36, z: 2.75 }),
    e.add(`iron`, $(1, 0.14, 0.7, 0, 0.5, 2.75)),
    e.add(`wheel`, $(2.1, 0.34, 0.12, 0, 0.8, 3.62)).add(`cream`, $(2.12, 0.03, 0.13, 0, 0.96, 3.62)),
    h4(e, [3.6]));
  for (let t = -4; t <= 4; t++)
    e.add(`iron`, l4(t * 0.2, 0.62, 3.68, t * 0.24, 0.14, 3.98 - Math.abs(t) * 0.05, 0.028, 6));
  e.add(`iron`, l4(-1, 0.14, 3.8, 0, 0.14, 4.02, 0.03), l4(1, 0.14, 3.8, 0, 0.14, 4.02, 0.03));
  for (let t of [-1, 1]) {
    (e.add(
      `iron`,
      n4(0.29, 0.29, 0.9, t * 0.92, 0.72, 2.35, 24),
      $(0.4, 0.34, 0.84, t * 0.86, 1.05, 2.35),
      n4(0.1, 0.1, 1.06, t * 0.92, 1.12, 2.35, 12),
    ),
      e.add(
        `steel`,
        n4(0.3, 0.3, 0.05, t * 0.92, 0.72, 2.81, 24),
        n4(0.3, 0.3, 0.05, t * 0.92, 0.72, 1.9, 24),
      ),
      e.add(`iron`, $(0.1, 0.06, 1, t * 0.92, 0.86, 1.45), $(0.08, 0.06, 1, t * 0.92, 0.58, 1.45)),
      e.add(
        `iron`,
        u4(
          [
            [t * 0.5, 1.9, 2.75],
            [t * 0.78, 1.65, 2.7],
            [t * 0.88, 1.3, 2.5],
          ],
          0.09,
        ),
      ),
      e
        .add(`iron`, $(0.62, 0.05, 5.1, t * 0.92, 1.36, 0.95))
        .add(`wheel`, $(0.03, 0.12, 5.1, t * 1.225, 1.33, 0.95)));
    for (let n of [0.45, 0.85]) e.add(`iron`, $(0.3, 0.04, 0.34, t * 1.1, n, -1.95));
    (e.add(`iron`, $(0.04, 0.9, 0.04, t * 1.22, 0.86, -1.8), $(0.04, 0.9, 0.04, t * 1.22, 0.86, -2.1)),
      e.add(`steel`, l4(t * 0.78, 2.42, 2.9, t * 0.82, 2.46, -1.3, 0.018, 6)));
    for (let n of [2.7, 1.4, 0.1, -1.1]) e.add(`steel`, l4(t * 0.6, 2.36, n, t * 0.8, 2.43, n, 0.014, 5));
    e.add(
      `iron`,
      u4(
        [
          [t * 0.2, 2.9, 0.1],
          [t * 0.6, 2.6, 0.15],
          [t * 0.74, 2, 0.3],
          [t * 0.66, 1.35, 0.4],
        ],
        0.028,
      ),
      u4(
        [
          [t * 0.68, 1.75, 2.4],
          [t * 0.78, 1.72, 0.6],
          [t * 0.78, 1.74, -1.4],
        ],
        0.04,
      ),
    );
  }
  (e.add(
    `iron`,
    n4(0.17, 0.17, 1.3, 0.96, 1.1, -0.3, 16),
    Z(0.15, 0.15, 0.62, -0.98, 1.72, 1.5, 14),
    Z(0.18, 0.18, 0.08, -0.98, 2.05, 1.5, 14),
  ),
    e
      .add(`green`, n4(0.64, 0.71, 4.1, 0, 2.06, 0.5, 34))
      .add(`iron`, n4(0.665, 0.665, 0.95, 0, 2.06, 2.95, 34)));
  for (let [t, n] of [
    [2.46, 0.66],
    [1.5, 0.668],
    [0.5, 0.684],
    [-0.5, 0.7],
    [-1.5, 0.716],
  ])
    e.add(`brass`, n4(n, n, 0.045, 0, 2.06, t, 34));
  e.add(`steel`, n4(0.675, 0.675, 0.05, 0, 2.06, 3.42, 34));
  for (let t = 0; t < 26; t++)
    e.add(
      `iron`,
      Q(0.018, Math.cos((t / 26) * 6.283) * 0.6, 2.06 + Math.sin((t / 26) * 6.283) * 0.6, 3.45, 1, 1, 0.7, 6),
    );
  (e.add(`iron`, $(1.25, 0.5, 0.9, 0, 1.42, 2.95)),
    e.add(
      `iron`,
      Y(
        new SphereGeometry(0.52, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2)
          .scale(1, 0.2, 1)
          .rotateX(Math.PI / 2)
          .translate(0, 2.06, 3.43),
      ),
    ));
  for (let t of [1.9, 2.22]) e.add(`steel`, $(0.86, 0.045, 0.03, 0.06, t, 3.52));
  (e.add(
    `steel`,
    n4(0.05, 0.05, 0.1, 0, 2.06, 3.56, 12),
    l4(0, 2.06, 3.62, 0.13, 1.95, 3.62, 0.014),
    l4(0, 2.06, 3.6, -0.13, 1.95, 3.6, 0.014),
  ),
    e.add(`wheel`, $(0.46, 0.15, 0.03, 0, 1.7, 3.5)).add(`brass`, $(0.5, 0.19, 0.02, 0, 1.7, 3.49)));
  for (let t of [-0.13, -0.045, 0.045, 0.13]) e.add(`cream`, $(0.045, 0.085, 0.02, t, 1.7, 3.515));
  (e
    .add(`iron`, n4(0.19, 0.16, 0.3, 0, 2.86, 3.3, 20), $(0.2, 0.16, 0.2, 0, 2.7, 3.28))
    .add(`brass`, n4(0.2, 0.2, 0.04, 0, 2.86, 3.45, 20))
    .add(`lamp`, n4(0.165, 0.165, 0.02, 0, 2.86, 3.475, 20)),
    e.add(
      `iron`,
      Z(0.2, 0.25, 0.75, 0, 2.98, 2.82, 22),
      Z(0.27, 0.2, 0.1, 0, 3.38, 2.82, 22),
      Z(0.27, 0.27, 0.05, 0, 3.45, 2.82, 22),
      Z(0.28, 0.36, 0.12, 0, 2.7, 2.82, 22),
    ),
    e
      .add(`green`, Z(0.28, 0.31, 0.34, 0, 2.82, 1.35, 22), Q(0.28, 0, 2.99, 1.35, 1, 0.5, 1, 18))
      .add(`green`, Z(0.3, 0.34, 0.42, 0, 2.86, -0.1, 22))
      .add(`brass`, Q(0.3, 0, 3.07, -0.1, 1, 0.62, 1, 20), Z(0.315, 0.315, 0.04, 0, 3.05, -0.1, 22)));
  for (let t of [-0.12, 0.12]) e.add(`brass`, Z(0.045, 0.055, 0.3, t, 2.9, -1.05, 10));
  (e.add(`brass`, Z(0.035, 0.035, 0.26, 0.3, 2.86, -1.35, 8), Z(0.055, 0.055, 0.12, 0.3, 3.02, -1.35, 10)),
    e.add(`green`, $(1.36, 1.1, 1.2, 0, 1.75, -1.35)));
  let [t, n] = [-1.75, -3.35],
    r = (t + n) / 2;
  for (let i of [-1, 1]) {
    e.add(`green`, $(0.06, 0.86, t - n, i * 1.12, 1.6, r), $(0.06, 0.2, t - n, i * 1.12, 2.92, r));
    for (let a of [t - 0.05, r, n + 0.05]) e.add(`green`, $(0.07, 0.85, 0.11, i * 1.12, 2.42, a));
    (e
      .add(
        `brass`,
        $(0.02, 0.025, t - n - 0.1, i * 1.155, 1.98, r),
        $(0.02, 0.025, t - n - 0.1, i * 1.155, 1.28, r),
      )
      .add(`wood`, $(0.14, 0.05, t - n - 0.1, i * 1.14, 2.05, r)),
      e
        .add(`pane`, n4(0.2, 0.2, 0.03, i * 0.78, 2.6, t + 0.03, 20))
        .add(`brass`, Y(new TorusGeometry(0.2, 0.025, 8, 24).translate(i * 0.78, 2.6, t + 0.04))));
  }
  (e.add(
    `green`,
    $(2.24, 0.5, 0.06, 0, 1.45, t),
    $(0.62, 1.3, 0.06, -0.8, 2.3, t - 0.02),
    $(0.62, 1.3, 0.06, 0.8, 2.3, t - 0.02),
    $(2.2, 0.3, 0.06, 0, 2.9, t),
  ),
    e.add(`iron`, $(2.2, 0.08, 1.6, 0, 1.2, r), $(1.1, 1.2, 0.1, 0, 2, t - 0.06)));
  for (let [n, r] of [
    [-0.25, 2.3],
    [0.2, 2.42],
    [0, 2.15],
    [0.32, 2.1],
  ])
    e.add(`brass`, n4(0.07, 0.07, 0.05, n, r, t - 0.14, 12));
  e.add(`roof`, f4(1.24, 0.34, 2.98, n - 0.25, t + 0.12), $(0.6, 0.08, 0.6, 0, 3.34, r));
  for (let r of [t, n + 0.04])
    e.add(
      `green`,
      Zp(
        [
          [-1.12, 2.95],
          [1.12, 2.95],
          [0.7, 3.16],
          [0, 3.26],
          [-0.7, 3.16],
        ],
        r - 0.04,
        r,
      ),
    );
  return (h4(e, [-3.5]), s4(e, 0.86, 2.06, -2.45, [0.35, 0.94], Fu(4), `iron`), e.build());
}
function b4() {
  let e = new Group(),
    t = v4.map((t) => {
      let n = new Xp(t4, c4);
      p4(n, g4, { spokes: 13 });
      let r = n.build();
      return (r.position.set(0, g4, t), e.add(r), r);
    }),
    n = [-1, 1].map((t) => {
      let n = t * 0.6799999999999999,
        r = new Xp(t4, c4);
      r.add(`steel`, $(0.05, 0.1, v4[0] - v4[2], n, 0, (v4[0] + v4[2]) / 2));
      for (let e of v4)
        r.add(`steel`, r4(0.1, 0.08, n, 0, e, 14)).add(`brass`, r4(0.05, 0.1, n + t * 0.01, 0, e, 10));
      let i = r.build(),
        a = new Xp(t4, c4)
          .add(
            `steel`,
            $(0.05, 0.09, 1.5, 0, 0, 0.75),
            r4(0.11, 0.08, 0, 0, 0, 14),
            $(0.12, 0.26, 0.2, 0, 0, 1.5),
          )
          .build();
      return (e.add(i, a), { s: t, x: n + t * 0.08, coupling: i, main: a });
    });
  return {
    group: e,
    turn(e) {
      for (let n of t) n.rotation.x = e;
      for (let { s: t, x: r, coupling: i, main: a } of n) {
        let n = e + (t > 0 ? 0 : Math.PI / 2),
          [o, s] = [Math.cos(n) * _4, Math.sin(n) * _4];
        (i.position.set(0, g4 + o, s),
          a.position.set(r, g4 + o, v4[1] + s),
          (a.rotation.x = -Math.asin((0.15999999999999992 - o) / 1.5)));
      }
    },
  };
}
function x4() {
  let e = new Xp(t4, c4);
  (m4(e, 1.15, 0.36, 0.5),
    m4(e, -1.15, 0.36, 0.5),
    e.add(`iron`, $(1.9, 0.2, 4, 0, 0.86, 0)),
    e
      .add(`green`, $(2.14, 1.15, 3.8, 0, 1.52, 0))
      .add(`brass`, $(2.17, 0.03, 3.83, 0, 1.98, 0), $(2.17, 0.03, 3.83, 0, 1.08, 0)));
  for (let t of [-1, 1])
    e.add(`green`, Y(new BoxGeometry(0.05, 0.42, 3.8).rotateZ(-t * 0.18).translate(t * 1.1, 2.26, 0)));
  e.add(`green`, $(2.14, 0.4, 0.06, 0, 2.26, -0.9));
  for (let t = 0; t < 13; t++)
    for (let n of [-1, 1])
      for (let r of [1.16, 1.9]) e.add(`green`, Q(0.018, n * 1.075, r, -1.75 + t * 0.29, 0.6, 1, 1, 5));
  let t = Fu(15);
  for (let n = 0; n < 74; n++) {
    let [n, r] = [(t() - 0.5) * 1.8, -0.75 + t() * 2.5];
    e.add(
      `coal`,
      Y(
        new IcosahedronGeometry(0.15 + t() * 0.13, 0)
          .rotateX(t() * 6)
          .rotateY(t() * 6)
          .translate(n, 2.12 + (1 - (n / 1.05) ** 2) * 0.42 * (1 - Math.abs(r - 0.5) / 2.2) + t() * 0.08, r),
      ),
    );
  }
  e.add(`iron`, Z(0.26, 0.26, 0.1, 0, 2.14, -1.4, 18));
  for (let t of [-1, 1]) e.add(`steel`, l4(t * 0.9, 0.5, -1.97, t * 0.9, 2.1, -1.97, 0.02, 6));
  return (h4(e, [-2]), e.build());
}
function S4(e) {
  let t = new Xp(t4, c4),
    n = Fu(e),
    [r, i, a] = [7.4, 3.7, 1.14];
  (m4(t, 2.95), m4(t, -2.95), t.add(`iron`, $(2.1, 0.2, 9, 0, 0.92, 0)));
  for (let e of [-1, 1]) {
    (t.add(
      `iron`,
      l4(e * 0.8, 0.82, 1.9, e * 0.8, 0.46, 0.7, 0.022, 6),
      l4(e * 0.8, 0.46, 0.7, e * 0.8, 0.46, -0.7, 0.022, 6),
      l4(e * 0.8, 0.46, -0.7, e * 0.8, 0.82, -1.9, 0.022, 6),
    ),
      t.add(`iron`, $(0.4, 0.34, 0.9, e * 0.72, 0.66, e * 0.4)));
    for (let n = 0; n < 30; n++)
      t.add(`coach`, $(0.05, 0.82, r / 30 - 0.018, e * a, 1.43, -i + (n + 0.5) * (r / 30)));
    (t
      .add(`coachDark`, $(0.03, 0.84, r, e * (a - 0.03), 1.43, 0))
      .add(`gilt`, $(0.02, 0.035, r, e * (a + 0.03), 1.78, 0), $(0.02, 0.025, r, e * (a + 0.03), 1.1, 0)),
      t.add(`wood`, $(0.13, 0.06, r, e * a, 1.87, 0)).add(`ivory`, $(0.07, 0.34, r, e * a, 2.85, 0)));
    for (let n = 0; n <= 8; n++)
      t.add(
        `ivory`,
        $(
          0.075,
          0.86,
          n % 8 ? 0.17 : 0.3,
          e * a,
          2.28,
          Math.min(i - 0.15, Math.max(0.15 - i, -i + (r / 8) * n)),
        ),
      );
    for (let o = 0; o < 8; o++) {
      let s = -i + (o + 0.5) * (r / 8),
        c = n() < 0.3 ? 0.16 + n() * 0.2 : 0.07;
      (t
        .add(`blind`, $(0.02, c, 0.76, e * (a - 0.03), 2.7 - c / 2, s))
        .add(`wood`, $(0.04, 0.03, 0.76, e * (a - 0.02), 2.7 - c, s)),
        n() < 0.5 && s4(t, e * 0.7, 1.78, s + (n() - 0.5) * 0.2, [e * 0.9, (n() - 0.5) * 0.8], n));
    }
  }
  t.add(`wood`, $(2.2, 0.06, r, 0, 1.05, 0));
  for (let e = 0; e < 8; e++)
    for (let n of [-1, 1]) t.add(`wood`, $(0.8, 0.95, 0.07, n * 0.62, 1.5, -i + (e + 0.02) * (r / 8)));
  for (let e of [-1, 1]) {
    let n = e * i;
    (t
      .add(`coach`, $(0.72, 0.84, 0.06, -0.78, 1.45, n), $(0.72, 0.84, 0.06, 0.78, 1.45, n))
      .add(
        `ivory`,
        $(0.72, 1.15, 0.06, -0.78, 2.44, n),
        $(0.72, 1.15, 0.06, 0.78, 2.44, n),
        $(2.28, 0.34, 0.06, 0, 2.86, n),
      ),
      t
        .add(`pane`, $(0.4, 0.6, 0.08, -0.76, 2.3, n), $(0.4, 0.6, 0.08, 0.76, 2.3, n))
        .add(`wood`, $(0.8, 1.66, 0.05, 0, 1.86, n))
        .add(`pane`, $(0.46, 0.62, 0.07, 0, 2.24, n)),
      t.add(`wood`, $(2.2, 0.06, 0.82, 0, 1.03, n + e * 0.42)));
    for (let r of [-1.04, -0.42, 0.42, 1.04])
      t.add(`iron`, l4(r, 1.05, n + e * 0.8, r, Math.abs(r) > 1 ? 2.95 : 1.8, n + e * 0.8, 0.028, 8));
    for (let r of [1.42, 1.8])
      for (let i of [-1, 1]) t.add(`iron`, l4(i * 0.42, r, n + e * 0.8, i * 1.04, r, n + e * 0.8, 0.022, 6));
    for (let r of [-1, 1])
      for (let i of [0.42, 0.74]) t.add(`iron`, $(0.3, 0.04, 0.5, r * 1.05, i, n + e * 0.46));
  }
  (t
    .add(`roof`, f4(1.26, 0.34, 2.99, -4.6, 4.6))
    .add(`wood`, $(0.05, 0.1, 9.2, 1.22, 2.93, 0), $(0.05, 0.1, 9.2, -1.22, 2.93, 0)),
    t.add(`ivory`, $(0.86, 0.2, 6.6, 0, 3.36, 0)).add(`roof`, f4(0.52, 0.1, 3.46, -3.42, 3.42)));
  for (let e of [-i, i])
    t.add(
      `ivory`,
      Zp(
        [
          [-1.14, 3],
          [1.14, 3],
          [0.7, 3.2],
          [0, 3.3],
          [-0.7, 3.2],
        ],
        e - 0.03,
        e + 0.03,
      ),
    );
  for (let e = 0; e < 9; e++)
    for (let n of [-1, 1]) t.add(`pane`, $(0.02, 0.12, 0.5, n * 0.44, 3.36, -2.96 + e * 0.74));
  for (let e of [-2.2, 0, 2.2])
    t.add(`iron`, Z(0.07, 0.07, 0.14, 0, 3.6, e, 10), Z(0.12, 0.14, 0.05, 0, 3.68, e, 12));
  return (h4(t, [4.5, -4.5]), t.build());
}
function C4() {
  let e = new InstancedMesh(
    mergeGeometries(
      [
        [0, 0, 0, 0.72],
        [0.55, 0.12, 0.1, 0.5],
        [-0.5, 0.05, 0.22, 0.52],
        [0.08, 0.48, -0.12, 0.5],
        [-0.1, -0.1, -0.55, 0.48],
        [0.2, -0.22, 0.5, 0.46],
      ].map(([e, t, n, r]) => Q(r, e, t, n, 1, 1, 1, 11)),
    ),
    new MeshLambertMaterial({ color: `#f2f1ee`, emissive: `#d3d8e0`, emissiveIntensity: 0.6 }),
    40,
  );
  ((e.frustumCulled = !1), (e.matrixAutoUpdate = !1));
  let t = Array.from({ length: 40 }, () => ({
      age: 9,
      life: 1,
      x: 0,
      y: 0,
      z: 0,
      size: 0,
      vx: 0,
      vz: 0,
      spin: 0,
    })),
    n = new Object3D(),
    r = 0;
  return {
    mesh: e,
    blow(e, n, i, a, o, s) {
      Object.assign(t[r++ % 40], {
        age: 0,
        life: 2.6 + Math.random() * 1.1,
        x: e,
        y: n,
        z: i,
        size: s,
        vx: a,
        vz: o,
        spin: Math.random() * 6,
      });
    },
    update(r) {
      (t.forEach((t, i) => {
        t.age += r;
        let a = Math.min(1, t.age / t.life),
          o = Math.exp(-r * 1.8);
        ((t.vx *= o),
          (t.vz *= o),
          (t.x += (t.vx + 0.9) * r),
          (t.z += (t.vz + 0.35) * r),
          (t.y += (2.1 - 1.2 * a) * r),
          n.position.set(t.x, t.y, t.z),
          n.rotation.set(t.spin, t.spin * 2, 0),
          n.scale.setScalar(Math.max(1e-4, t.size * (0.35 + 1.25 * Math.sqrt(a)) * (1 - zu(0.55, 1, a)))),
          n.updateMatrix(),
          e.setMatrixAt(i, n.matrix));
      }),
        (e.instanceMatrix.needsUpdate = !0));
    },
  };
}
function w4({ speed: e, crossing: t, arrives: n, station: r }) {
  let i = new Group();
  i.add(i4());
  let a = a4(),
    o = [
      [y4(), 1.9, 7.7],
      [x4(), 1.15, 4.5],
      [S4(7), 2.95, 9.7],
      [S4(19), 2.95, 9.7],
      [a.mesh, 2.95, 9.7],
    ],
    s = b4();
  (o[0][0].add(s.group), i.add(...o.map(([e]) => e)));
  let c = C4();
  i.add(c.mesh);
  let l = Ff.nearest(...t),
    u = [1, -1].map((e) => o4(i, l, e)),
    d = o.reduce((e, [, , t]) => e + t, 0),
    f = (e) => ((e % Ff.length) + Ff.length) % Ff.length,
    p = { time: e / X2, way: e ** 2 / (2 * X2) },
    m = { time: e / Z2, way: e ** 2 / (2 * Z2) },
    h = (Ff.length - p.way - m.way) / e,
    g = Y2 + p.time + h + m.time,
    _ = f(Ff.nearest(...r) + d - 4.85),
    v = (t) => {
      let n = ((t % g) + g) % g;
      if (n < Y2) return { at: _, pace: 0, leaves: Y2 - n, due: 0 };
      let r = Math.ceil(g - n),
        i = n - Y2;
      return i < p.time
        ? { at: f(_ + 0.5 * X2 * i * i), pace: X2 * i, leaves: 0, due: r }
        : ((i -= p.time),
          i < h
            ? { at: f(_ + p.way + e * i), pace: e, leaves: 0, due: r }
            : ((i = g - n), { at: f(_ - 0.5 * Z2 * i * i), pace: Z2 * i, leaves: 0, due: r }));
    },
    y = f(l - n * e),
    b = e,
    x = null,
    S = 0,
    C = 0,
    w = !1,
    T = !1,
    E = !1,
    D = new Vector3(),
    O = [],
    k = (t) => {
      let n = y;
      (o.forEach(([r, i, a], o) => {
        let [s, c] = [Ff.at(n - a / 2 + i), Ff.at(n - a / 2 - i)],
          l = Math.sin(t * 4.1 + o * 1.7) * 0.006 * (b / e);
        (r.position.set(
          (s.x + c.x) / 2,
          (s.y + c.y) / 2 + Q2 + Math.abs(Math.sin(t * 5.3 + o)) * 0.008 * (b / e),
          (s.z + c.z) / 2,
        ),
          r.rotation.set(
            Math.asin(H((c.y - s.y) / (2 * i), -1, 1)),
            Math.atan2(s.x - c.x, s.z - c.z),
            l,
            `YXZ`,
          ),
          (O[o] = [r.position.x, r.position.z, a / 2 + 0.2]),
          (n -= a));
      }),
        s.turn(y / g4));
      let { position: r, rotation: i } = a.mesh;
      Object.assign(ee, { x: r.x, z: r.z, heading: i.y, floor: r.y - Q2 + $2 });
    },
    ee = { x: 0, z: 0, heading: 0, floor: 0 },
    A = 0,
    j = {
      chuffed: !1,
      calling: !1,
      cars: o.map(([e]) => e),
      car: ee,
      canopy: a.canopy,
      halted: !1,
      leaves: 0,
      due: 0,
      position: o[0][0].position,
      cue(t) {
        ((y = f(l + (t - n) * e)), (b = e), (w = !0), (T = E = !1));
      },
      clock: Date.now,
      blocks: (e, t) =>
        O.some(([n, r, i], a) => {
          let s = o[a][0].rotation.y,
            [c, l] = [e - n, t - r];
          return (
            Math.abs(c * Math.cos(s) - l * Math.sin(s)) < 1.4 &&
            Math.abs(c * Math.sin(s) + l * Math.cos(s)) < i
          );
        }),
    };
  return (
    (i.userData.train = j),
    (i.userData.update = (t, n = []) => {
      let r = H(t - (x ?? t), 0, 0.1);
      if (((x = t), (j.calling = !1), w)) Object.assign(j, { halted: !1, leaves: 0, due: 0 });
      else {
        let t = n.some(({ x: e, z: t, ground: n }) => {
            if (Ff.distance(e, t) > 2.2) return !1;
            let r = Ff.nearest(e, t);
            return f(r - y) < 17 && (n ?? 0) - Ff.at(r).y < 0.6;
          }),
          i = v(j.clock() / 1e3);
        (T || ((y = i.at), (b = i.pace)), (T = !0));
        let a = f(i.at - y + Ff.length / 2) - Ff.length / 2;
        (t && !E && (j.calling = !0),
          (E = t),
          !t && Math.abs(a) < 0.5 && Math.abs(b - i.pace) < 1.2
            ? ((y = f(y + a)), (b = i.pace))
            : ((b = Bu(b, t ? 0 : H(i.pace + a * 0.3, 0, e * 1.5), t ? 2.6 : 1.4, r)), (y = f(y + b * r))),
          i.leaves && i.leaves < 1.6 && j.leaves >= 1.6 && (j.calling = !0),
          Object.assign(j, { leaves: i.leaves, due: i.due, halted: i.leaves > 0.8 && Math.abs(a) < 0.4 }));
      }
      ((A = Bu(A, +!!j.halted, 5, r)), (a.gate.rotation.y = A * 1.9), k(t));
      let i = f(l - y),
        s = i < 36 || i > Ff.length - d - 1;
      (s && C < 0.02 && r > 0 && (j.calling = !0),
        (C = H(C + (s ? r : -r) * 0.8, 0, 1)),
        u.forEach((e) => e(zu(0, 1, C))));
      let p = Math.floor(y / ((Math.PI * 2 * g4) / 4));
      if (((j.chuffed = p !== S && r > 0 && b > 0.4), j.chuffed && p % 2)) {
        let [e] = o[0];
        (e.updateWorldMatrix(!1, !1),
          D.set(0, 3.6, 2.82).applyMatrix4(e.matrixWorld),
          c.blow(
            ...D,
            Math.sin(e.rotation.y) * b * 0.55,
            Math.cos(e.rotation.y) * b * 0.55,
            0.95 + Math.random() * 0.4,
          ));
      }
      ((S = p), c.update(r), (w = !1));
    }),
    k(0),
    i
  );
}
function T4([e, t, n], [r, i, a], o, s = 7) {
  let [c, l] = [new Vector3(e, t, n), new Vector3(r, i, a)],
    u = new CylinderGeometry(o, o, c.distanceTo(l), s);
  return (
    u.applyQuaternion(
      new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), l.clone().sub(c).normalize()),
    ),
    Y(u.translate((e + r) / 2, (t + i) / 2, (n + a) / 2))
  );
}
