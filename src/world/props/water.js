// Đồ trên mặt nước: cầu tre, thuyền thúng, Đình Giữa Hồ, lau sậy, vịt.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function E4({ decks: e, rails: t = !0 }) {
  let n = Fu(5),
    r = new $p({
      a: J(`#c8b493`),
      b: J(`#b9a382`),
      c: J(`#d3c1a1`),
      beam: J(`#8d7558`),
      bamboo: J(`#c6bd6b`),
      joint: J(`#9c9350`),
      tie: J(`#e9d7ab`),
    }),
    i = [`a`, `b`, `c`];
  for (let { x: a, z: o, width: s, depth: c, y: l } of e) {
    let e = c > s,
      [u, d] = e ? [c, s] : [s, c],
      f = Math.round(u / 0.3);
    for (let t = 0; t < f; t++) {
      let s = -u / 2 + (t + 0.5) * (u / f),
        c = d + (n() - 0.5) * 0.1,
        p = u / f - 0.03,
        m = l - 0.045 + (n() - 0.5) * 0.012;
      r.add(i[Math.floor(n() * 3)], e ? X(c, 0.07, p, a, m, o + s) : X(p, 0.07, c, a + s, m, o));
    }
    for (let t of [-1, 1])
      r.add(
        `beam`,
        e
          ? X(0.12, 0.14, c, a + t * (s / 2 - 0.2), l - 0.15, o)
          : X(s, 0.14, 0.12, a, l - 0.15, o + t * (c / 2 - 0.2)),
      );
    let p = 0.62;
    for (let [e, n] of [
      [
        [-1, -1],
        [1, -1],
      ],
      [
        [1, -1],
        [1, 1],
      ],
      [
        [1, 1],
        [-1, 1],
      ],
      [
        [-1, 1],
        [-1, -1],
      ],
    ]) {
      let i = [a + (e[0] * s) / 2, o + (e[1] * c) / 2],
        u = [a + (n[0] * s) / 2, o + (n[1] * c) / 2],
        d = Math.hypot(u[0] - i[0], u[1] - i[1]),
        [f, m] = [(u[0] - i[0]) / d, (u[1] - i[1]) / d],
        [h, g] = [m, -f],
        _ = Math.max(1, Math.round(d / 1.15)),
        v = (e) => [i[0] + (d * e * f) / _, i[1] + (d * e * m) / _],
        y = (e) => {
          let [t, n] = v(e + 0.5);
          return (
            Vf(t + h * 0.2, n + g * 0.2) || Lf(t + h * 0.4, n + g * 0.4) > cp(t + h * 0.4, n + g * 0.4) + 0.1
          );
        };
      for (let e = 0; e < _; e++) {
        if (y(e)) continue;
        let [n, i] = [v(e), v(e + 1)];
        if (t) {
          for (let e of [p, p * 0.52])
            r.add(`bamboo`, T4([n[0], l + e, n[1]], [i[0], l + e, i[1]], e === p ? 0.034 : 0.024));
          for (let e of [n, i]) {
            let t = Math.max(Lf(e[0], e[1]), Cf - 2) - 0.3;
            (r.add(`bamboo`, T4([e[0], t, e[1]], [e[0], l + p + 0.1, e[1]], 0.045)),
              r.add(`joint`, Z(0.05, 0.05, 0.025, e[0], l + 0.28, e[1], 8)),
              r.add(`tie`, Z(0.056, 0.056, 0.07, e[0], l + p, e[1], 8)));
          }
        } else
          for (let [t, a] of [
            [e, n],
            [e + 1, i],
          ]) {
            let e = t === 0 || t === _,
              n = l + (e ? 0.34 : 0.03);
            (r.add(`beam`, T4([a[0], Lf(a[0], a[1]) - 0.3, a[1]], [a[0], n, a[1]], e ? 0.07 : 0.055, 9)),
              e &&
                r.add(
                  `tie`,
                  Z(0.083, 0.083, 0.07, a[0], n - 0.13, a[1], 10),
                  Z(0.078, 0.07, 0.03, a[0], n, a[1], 10),
                ));
          }
      }
    }
  }
  return r.build();
}
function D4({ x: e, z: t }) {
  let n = 1.02,
    r = new $p({
      weave: Vp(`#c79a5f`, `y`, 0.09, 0.22),
      inside: J(`#e0bd86`, { side: 2 }),
      rim: J(`#a87643`),
      bind: J(`#f0dcae`),
      seat: J(`#b98552`),
      oar: J(`#cfa873`),
    }),
    i = (e, t) =>
      Y(
        new LatheGeometry(
          t.map(([t, n]) => new Vector2(t * e, n)),
          30,
        ),
      );
  (r.add(
    `weave`,
    i(n, [
      [0, 0],
      [0.42, 0.02],
      [0.74, 0.11],
      [0.93, 0.3],
      [1, 0.52],
    ]),
  ),
    r.add(
      `inside`,
      i(0.97, [
        [0, 0.23],
        [0.8, 0.23],
        [0.95, 0.34],
        [1, 0.53],
      ]),
    ),
    r.add(`rim`, Y(new TorusGeometry(n, 0.05, 7, 34).rotateX(Math.PI / 2).translate(0, 0.53, 0))));
  for (let e = 0; e < 12; e++)
    r.add(
      `bind`,
      Y(
        new TorusGeometry(0.062, 0.02, 5, 8)
          .rotateY(-(e / 12) * Math.PI * 2 + Math.PI / 2)
          .rotateY(Math.PI / 2)
          .translate(Math.cos((e / 12) * 6.283) * n, 0.53, Math.sin((e / 12) * 6.283) * n),
      ),
    );
  (r.add(`seat`, X(n * 1.72, 0.05, 0.26, 0, 0.34, 0)),
    r.add(
      `oar`,
      T4([-0.5, 0.4, -0.75], [0.85, 0.72, 0.95], 0.026),
      Y(new SphereGeometry(0.2, 10, 6).scale(0.75, 0.16, 1.5).rotateY(-0.87).translate(1.02, 0.76, 1.15)),
    ));
  let a = r.build();
  return (
    a.position.set(e, Cf - 0.14, t),
    (a.userData.solids = [{ x: e, z: t, r: n }]),
    (a.userData.update = (e) => {
      ((a.position.y = Cf - 0.14 + Math.sin(e * 1.1) * 0.02),
        a.rotation.set(Math.sin(e * 0.8) * 0.03, Math.sin(e * 0.13) * 0.5, Math.cos(e * 0.7) * 0.03));
    }),
    a
  );
}
function O4({ x: e, z: t, rotation: n = 0 }) {
  let r = new $p({
      stone: J(`#c9bfae`),
      floor: J(`#c9a679`),
      post: J(`#a5694a`),
      rail: J(`#b97c56`),
      thatch: Vp(`#dcb56c`, `y`, 0.16, 0.16),
      under: J(`#9a7346`),
      lantern: new MeshToonMaterial({ color: `#ffb9a0`, emissive: `#ff9a72`, emissiveIntensity: 0.25 }),
      cap: J(`#7c4f3c`),
    }),
    i = (e, t) => [Math.cos((t / 6) * Math.PI * 2) * e, Math.sin((t / 6) * Math.PI * 2) * e];
  (r.add(`stone`, Z(2.75, 2.95, 0.5, 0, 0.05, 0, 6), Z(1.1, 1.2, 0.22, 2.9, 0, 0, 8)),
    r.add(`floor`, Z(2.6, 2.6, 0.1, 0, 0.34, 0, 6)));
  for (let e = 0; e < 6; e++) {
    let [t, n] = i(2.25, e),
      [a, o] = i(2.25, e + 1);
    (r.add(`post`, Z(0.09, 0.11, 2.5, t, 1.6, n, 8)),
      e !== 0 &&
        e !== 5 &&
        (r.add(`rail`, T4([t, 0.95, n], [a, 0.95, o], 0.045), T4([t, 0.62, n], [a, 0.62, o], 0.03)),
        r.add(
          `floor`,
          Y(
            new BoxGeometry(2.1, 0.06, 0.36)
              .rotateY(-Math.atan2(o - n, a - t))
              .translate(((t + a) / 2) * 0.9, 0.72, ((n + o) / 2) * 0.9),
          ),
        )));
    let [s, c] = i(2.75, e + 0.5);
    (r.add(`lantern`, Q(0.17, s, 2.45, c, 1, 1.15, 1, 10)),
      r.add(
        `cap`,
        Z(0.07, 0.07, 0.04, s, 2.66, c, 8),
        Z(0.07, 0.07, 0.04, s, 2.25, c, 8),
        Z(0.008, 0.008, 0.25, s, 2.78, c, 4),
      ));
  }
  let a = (e, t, n, i, a) => {
    let o = [],
      s = (r, a) => {
        let o = (r / 36) * Math.PI * 2,
          s = Math.abs(Math.cos(o * 3)) ** 6,
          c = a / 6,
          l = e + (t - e) * c;
        return [
          Math.cos(o) * l * (1 + 0.07 * s * (1 - c)),
          n + (i - n) * c ** 1.35 + 0.16 * s * (1 - c) ** 3,
          Math.sin(o) * l * (1 + 0.07 * s * (1 - c)),
        ];
      };
    for (let e = 0; e < 36; e++)
      for (let t = 0; t < 6; t++)
        o.push(
          ...s(e, t),
          ...s(e, t + 1),
          ...s(e + 1, t + 1),
          ...s(e, t),
          ...s(e + 1, t + 1),
          ...s(e + 1, t),
        );
    let c = new BufferGeometry();
    (c.setAttribute(`position`, new Uint8ClampedBufferAttribute(o, 3)),
      c.computeVertexNormals(),
      r.add(a, c));
  };
  (a(3.35, 1.15, 2.72, 3.85, `thatch`),
    r.add(`under`, Z(3.1, 3.2, 0.1, 0, 2.74, 0, 36), Z(1, 1, 0.4, 0, 3.9, 0, 12)),
    a(1.75, 0.05, 3.98, 5.15, `thatch`),
    r.add(`under`, Z(1.6, 1.65, 0.07, 0, 4, 0, 36)),
    r.add(`cap`, Q(0.16, 0, 5.22, 0, 1, 1.2, 1, 10)));
  let o = r.build();
  (o.position.set(e, Lf(e, t) - 0.05, t), (o.rotation.y = n));
  let s = (r, i, a) => ({
    x: e + r * Math.cos(n) + i * Math.sin(n),
    z: t - r * Math.sin(n) + i * Math.cos(n),
    r: a,
  });
  o.userData.solids = [0, 1, 2, 3, 4, 5].flatMap((e) => {
    let [[t, n], [r, a]] = [i(2.25, e), i(2.25, e + 1)],
      o = e !== 0 && e !== 5 ? [0.2, 0.4, 0.6, 0.8].map((e) => s(t + (r - t) * e, n + (a - n) * e, 0.2)) : [];
    return [s(t, n, 0.1), ...o];
  });
  let c = { value: 0 },
    l = o.children.filter((e) => [`thatch`, `under`, `lantern`, `cap`].includes(e.name));
  for (let e of l) e.material = Up(e.material, c);
  let u = 0;
  return (
    (o.userData.update = (n, [r], i) => {
      let a =
        (r && Math.hypot(r.x - e, r.z - t) < 2.5) ||
        (i && Math.hypot(i.x - e, i.z - t) < 4.6 && i.y < o.position.y + 6.4);
      ((c.value = H(c.value + ((a ? 1 : -1) * H(n - u, 0, 0.05)) / 0.35, 0, 1)), (u = n));
      for (let e of l) [e.visible, e.castShadow] = [c.value < 1, c.value < 0.5];
    }),
    o
  );
}
function k4({ water: e = K.lake, clumps: t, keepOff: [n, r, i] }) {
  let a = Fu(88),
    o = new $p({ reed: J(`#6aa650`, { side: 2 }), plume: J(`#e6d3a2`) });
  for (let s = 0; s < t; s++) {
    let t = a() * Math.PI * 2;
    for (let s = 0; s < 9; s++) {
      let s = t + (a() - 0.5) * 0.06,
        c = e.radius(s) - 1 + a() * 1.5,
        [l, u] = [e.x + Math.cos(s) * c, e.z + Math.sin(s) * c];
      if (Math.hypot(l - n, u - r) < i) continue;
      let d = Math.min(Jf(l, u), e.level),
        f = 1.2 + a() * 1,
        p = (a() - 0.5) * 0.3;
      (o.add(`reed`, T4([l, d, u], [l + p * 0.5, d + f, u + p * 0.2], 0.014, 4)),
        a() < 0.6 &&
          o.add(
            `plume`,
            Y(
              new SphereGeometry(0.07, 7, 6)
                .scale(0.8, 3, 0.8)
                .rotateZ(-0.3)
                .translate(l + p * 0.5 + 0.04, d + f + 0.12, u + p * 0.2),
            ),
          ));
      for (let e = 0; e < 3; e++)
        o.add(
          `reed`,
          Y(
            new PlaneGeometry(0.07, f * 0.85)
              .translate(0, f * 0.42, 0)
              .rotateZ((a() - 0.5) * 0.8)
              .rotateY(a() * 6.28)
              .translate(l, d, u),
          ),
        );
    }
  }
  return o.build({ cast: !1 });
}
function A4({ x: e, z: t, radius: n, ducklings: r }) {
  let i = new Group(),
    a = (e, t, n, r) => {
      let a = new $p({ body: J(t), wing: J(n), head: J(r), beak: J(`#f2a13c`), eye: J(`#3a2c28`) });
      a.add(`body`, Q(0.2, 0, 0.1, 0, 0.9, 0.72, 1.35), Q(0.1, 0, 0.19, -0.26, 0.8, 0.7, 1.1));
      for (let e of [-1, 1]) a.add(`wing`, Q(0.13, e * 0.15, 0.15, -0.03, 0.4, 0.7, 1.35, 12));
      (a.add(`head`, Q(0.115, 0, 0.37, 0.21), Z(0.06, 0.09, 0.2, 0, 0.25, 0.19, 10)),
        a.add(`beak`, Q(0.05, 0, 0.355, 0.335, 1.05, 0.45, 1.3, 8)));
      for (let e of [-1, 1]) a.add(`eye`, Q(0.017, e * 0.075, 0.4, 0.285, 1, 1, 1, 6));
      let o = a.build();
      return (o.scale.setScalar(e), i.add(o), o);
    },
    o = [
      a(1.5, `#fdf8ee`, `#eadfce`, `#fdf8ee`),
      ...Array.from({ length: r }, (e, t) => a(0.72 - (t % 2) * 0.06, `#ffe07a`, `#f3c95a`, `#ffe48c`)),
    ];
  return (
    (i.userData.update = (r) => {
      o.forEach((i, a) => {
        let o = r * 0.16 - (a ? 0.2 + a * 0.15 : 0),
          s = (r) => [
            e + Math.cos(r) * n * (1 + 0.16 * Math.sin(r * 3)),
            t + Math.sin(r) * n * 0.72 * (1 + 0.12 * Math.cos(r * 2)),
          ],
          [c, l] = s(o),
          [u, d] = s(o + 0.02);
        (i.position.set(c, Cf - 0.03 + Math.sin(r * 2.4 + a * 1.7) * 0.012, l),
          i.rotation.set(
            Math.sin(r * 2.4 + a) * 0.03,
            Math.atan2(u - c, d - l) + Math.sin(r * 1.3 + a * 2) * 0.08,
            Math.sin(r * 3.1 + a) * 0.04,
          ));
      });
    }),
    i
  );
}
