// Nhà Trên Đồi: tường, cửa sổ, cầu thang, mái ngói, ban công.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var ev = {
  ...V0,
  plaster: [`#fdf3df`, `#c3b3bd`],
  boardA: [`#cfe0d6`, `#8ea6ae`],
  boardB: [`#c8dbd0`, `#899fa9`],
  boardC: [`#d6e5db`, `#94abb2`],
  stone: [`#cfc3b2`, `#8f8793`],
  stoneB: [`#bfb3a6`, `#857d8b`],
  timber: [`#a5785a`, `#6d4f58`],
  trim: [`#fffaf0`, `#c9bdca`],
  tileA: [`#dc9d84`, `#9a6670`],
  tileB: [`#d39078`, `#915f6a`],
  tileC: [`#e4ab90`, `#a06d74`],
  ridge: [`#c98570`, `#875864`],
  shutter: [`#7fb0a8`, `#547a83`],
  door: [`#6fa5a8`, `#4b7080`],
  brass: [`#ffd277`, `#b5874f`],
  pink: [`#f9b7c0`, `#b57f99`],
  cream: [`#fff3d0`, `#c7b49c`],
  leaf: [`#86b862`, `#4c8262`],
  lining: [`#fff4e0`, `#cdbfc0`],
  liningUp: [`#f7ebf0`, `#c3b4c8`],
  panel: [`#d3e0c6`, `#9aa8a0`],
  curtain: [`#fff6ea`, `#d5c8d2`],
  under: [`#c9a27c`, `#8a6a68`],
};
var tv = {
  front: { turn: 0, out: Ku, half: Gu, along: (e) => e, normal: [0, 1] },
  back: { turn: Math.PI, out: Ku, half: Gu, along: (e) => -e, normal: [0, -1] },
  right: { turn: Math.PI / 2, out: Gu, half: Ku - Ju, along: (e) => -e, normal: [1, 0] },
  left: { turn: -Math.PI / 2, out: Gu, half: Ku - Ju, along: (e) => e, normal: [-1, 0] },
};
function nv(e, t, n, r, i) {
  let a = [],
    o = t;
  for (let t of [...e].sort((e, t) => e.u - t.u)) {
    let [e, n] = [t.u - t.w / 2, t.u + t.w / 2];
    t.low >= i || t.high <= r || (a.push([o, e, r, i]), a.push([e, n, r, t.low], [e, n, t.high, i]), (o = n));
  }
  return (a.push([o, n, r, i]), a.filter(([e, t, n, r]) => t - e > 0.001 && r - n > 0.001));
}
function rv(e, t, n, r) {
  let { turn: i, out: a, half: o, along: s } = tv[n],
    c = [Yu, Xu][t],
    [l, u] = t ? [Xu - Qu, Zu] : [0, Xu - Qu],
    d = nd[t][n].map((e) => ({ ...e, u: s(e.at), low: c + e.sill, high: c + e.sill + e.h })),
    f = (t, ...n) => e.add(t, ...n.map((e) => Y(e.translate(0, 0, a).rotateY(i)))),
    p = (e, [t, n, r, i], a, o) => f(e, X(n - t, i - r, o - a, (t + n) / 2, (r + i) / 2, (a + o) / 2));
  if (t) {
    let e = (u - l) / 12;
    for (let t = 0; t < 12; t++)
      for (let n of nv(d, -o, o, l + t * e, l + (t + 1) * e)) {
        p([`boardA`, `boardB`, `boardC`][Math.floor(r() * 3)], n, -0.1, 0);
        let [t, i, a] = n;
        n[3] - a > e * 0.9 && p(`boardB`, [t, i, a, a + 0.035], 0, 0.02);
      }
  } else {
    for (let e of nv(d, -o, o, l, u)) p(`plaster`, e, -0.1, 0);
    for (let e = -o; e < o - 0.05;) {
      let t = Math.min(0.3 + r() * 0.35, o - e);
      (d.some((n) => n.door && e + t > n.u - n.w / 2 && e < n.u + n.w / 2) ||
        f(r() < 0.5 ? `stone` : `stoneB`, X(t - 0.025, 0.34 + r() * 0.16, 0.12, e + t / 2, 0.2, 0.02)),
        (e += t));
    }
  }
  for (let e of nv(d, -o, o, c, u)) p(t ? `liningUp` : `lining`, e, -Ju, -0.1);
  for (let e of nv(d, -o, o, c, c + 0.85)) p(t ? `lining` : `panel`, e, -Ju - 0.03, -Ju);
  for (let e of nv(
    d.filter((e) => e.low < c + 0.8),
    -o,
    o,
    c + 0.83,
    c + 0.89,
  ))
    p(`trim`, e, -Ju - 0.05, -Ju);
  for (let e of [-1, 1])
    f(`trim`, X(0.16, u - l, 0.14, e * (a === 3.4 ? o - 0.06 : o + 0.08), (l + u) / 2, 0));
  t || f(`timber`, X(o * 2, 0.16, 0.08, 0, u - 0.06, 0.03));
  for (let { u: e, w: t, low: n, high: i, door: a, box: s } of d) {
    let [c, l] = [(n + i) / 2, i - n];
    for (let n of [-1, 1]) f(`trim`, X(0.1, l + 0.1, Ju + 0.1, e + n * (t / 2 + 0.02), c, -Ju / 2));
    if ((f(`trim`, X(t + 0.3, 0.14, Ju + 0.14, e, i + 0.05, -Ju / 2)), !a)) {
      if (
        (f(`trim`, X(t + 0.26, 0.07, Ju + 0.24, e, n - 0.02, -Ju / 2)),
        f(`trim`, X(0.045, l, 0.05, e, c, -0.06), X(t, 0.045, 0.05, e, n + l * 0.62, -0.06)),
        t > 1.6 && f(`trim`, X(0.045, l, 0.05, e - t / 4, c, -0.06), X(0.045, l, 0.05, e + t / 4, c, -0.06)),
        t < 1.7)
      )
        for (let r of [-1, 1]) {
          let i = e + r * (t / 2 + 0.28);
          if (!(Math.abs(i) > o - 0.2)) {
            f(`shutter`, X(0.4, l + 0.06, 0.05, i, c, 0.05));
            for (let e = 0; e < 6; e++) f(`shutter`, X(0.3, 0.05, 0.03, i, n + (l * (e + 0.6)) / 6.2, 0.085));
          }
        }
      for (let n of [-1, 1])
        for (let r = 0; r < 3; r++)
          f(`curtain`, Z(0.05, 0.065, l + 0.12, e + n * (t / 2 - 0.02 - r * 0.075), c, -Ju - 0.09, 7));
      if (
        (f(
          `timber`,
          Y(
            new CylinderGeometry(0.02, 0.02, t + 0.4, 6)
              .rotateZ(Math.PI / 2)
              .translate(e, i + 0.1, -Ju - 0.1),
          ),
        ),
        s)
      ) {
        f(`timber`, X(t + 0.1, 0.2, 0.26, e, n - 0.16, 0.2));
        for (let i = 0, a = Math.round(t / 0.15); i < a; i++)
          f(
            [`leaf`, `pink`, `leaf`, `cream`][i % 4],
            Q(
              0.095 + r() * 0.035,
              e - t / 2 + (i + 0.5) * (t / a),
              n + (i % 2) * 0.07,
              0.2 + (r() - 0.5) * 0.12,
              1,
              0.9,
              1,
              7,
            ),
          );
      }
    }
  }
}
function iv(e, [t, n, r, i], a, o = `trim`) {
  let s = Math.hypot(r - t, i - n),
    c = Math.atan2(-(i - n), r - t),
    l = (s) => e.add(o, Y(s.rotateY(c).translate((t + r) / 2, a, (n + i) / 2)));
  (l(X(s + 0.08, 0.07, 0.11, 0, 0.94, 0)), l(X(s, 0.05, 0.06, 0, 0.16, 0)));
  let u = Math.max(1, Math.round(s / 0.22));
  for (let e = 0; e <= u; e++)
    l(
      X(
        e % 5 ? 0.045 : 0.085,
        e % 5 ? 0.8 : 1,
        e % 5 ? 0.045 : 0.085,
        (e / u - 0.5) * s,
        e % 5 ? 0.54 : 0.5,
        0,
      ),
    );
}
function av(e, t) {
  let n = [Yu, Xu][t];
  for (let [r, { turn: i, out: a, half: o, along: s }] of Object.entries(tv)) {
    let c = nd[t][r].filter((e) => e.door).map((e) => ({ u: s(e.at), w: e.w, low: n, high: n + 1 }));
    for (let [t, r] of nv(c, -o, o, n, n + 0.16))
      e.add(`trim`, Y(X(r - t, 0.16, Ju + 0.01, (t + r) / 2, n + 0.08, a - Ju / 2).rotateY(i)));
  }
}
function ov(e) {
  let { foot: t, head: n, z0: r, z1: i, steps: a } = $u,
    o = (t - n) / a,
    s = (Xu - Yu) / a,
    [c, l] = [(r + i) / 2, i - r];
  for (let n = 0; n < a; n++) {
    let r = t - (n + 0.5) * o,
      i = Yu + (n + 1) * s;
    (e.add(n % 2 ? `floorA` : `floorC`, X(o + 0.05, 0.06, l, r, i - 0.03, c)),
      e.add(`trim`, X(0.03, s, l - 0.06, r + o / 2 - 0.02, i - s / 2 - 0.03, c)));
  }
  e.add(
    `panel`,
    Zp(
      [
        [t, Yu],
        [n, Yu],
        [n, Xu - 0.1],
        [t - o, Yu + s],
      ],
      i - 0.09,
      i - 0.05,
    ),
  );
  let u = [`pink`, `shutter`, `cream`, `tileC`, `boardC`, `brass`];
  for (let [t, n] of [
    [-2.45, 4],
    [-1.55, 3],
    [-0.65, 2],
  ]) {
    let r = n * 0.52;
    e.add(`timber`, X(0.8, r + 0.08, 0.03, t, Yu + 0.1 + r / 2, i - 0.04));
    for (let r = 0; r <= n; r++) e.add(`trim`, X(0.84, 0.04, 0.1, t, Yu + 0.1 + r * 0.52, i - 0.01));
    for (let n of [-1, 1]) e.add(`trim`, X(0.04, r, 0.1, t + n * 0.41, Yu + 0.1 + r / 2, i - 0.01));
    for (let r = 0; r < n; r++)
      for (let n = 0; n < 8; n++) {
        let a = 0.25 + ((n * 7 + r * 5) % 5) * 0.035;
        (n + r * 3) % 7 &&
          e.add(
            u[(n * 5 + r * 2) % u.length],
            X(0.075, a, 0.06, t - 0.32 + n * 0.09, Yu + 0.12 + r * 0.52 + a / 2, i + 0.005),
          );
      }
  }
  for (let n = 1; n < a; n += 2) {
    let r = t - (n + 0.5) * o;
    if (r < -0.35) break;
    e.add(`trim`, X(0.05, 0.85, 0.05, r, ed(r) + 0.45, i - 0.05));
  }
  (e.add(`trim`, X(0.12, 1.15, 0.12, t - 0.1, Yu + 0.57, i - 0.05)),
    e.add(`brass`, Q(0.085, t - 0.1, Yu + 1.2, i - 0.05)));
  let [d, f] = [t - 0.1, td],
    p = new BoxGeometry(Math.hypot(d - f, ed(f) - ed(d)) + 0.05, 0.07, 0.1);
  e.add(
    `timber`,
    Y(
      p
        .rotateZ(-Math.atan2(ed(f) - ed(d), d - f))
        .translate((d + f) / 2, (ed(d) + ed(f)) / 2 + 0.9, i - 0.05),
    ),
  );
}
function sv(e, t) {
  let [n, r] = [Ku + 0.65, Gu + 0.55],
    i = 0.68,
    a = Zu + Ku * i + 0.18,
    o = Math.atan(i),
    s = Math.hypot(n, n * i),
    c = (e, n, r) => {
      for (let i = 0; i < n; i++)
        for (let n = 0; n < e; n++) r(i, n, [`tileA`, `tileA`, `tileB`, `tileC`][Math.floor(t() * 4)]);
    },
    [l, u] = [34, 14],
    [d, f] = [(r * 2) / l, s / u];
  for (let n of [-1, 1]) {
    (c(l, u, (i, s, c) => {
      let l = new BoxGeometry(d - 0.018, 0.07, f + 0.09)
        .rotateX(0.1)
        .translate(-r + (s + 0.5) * d, (t() - 0.5) * 0.018, (i + 0.5) * f);
      e.add(
        c,
        Y(
          l
            .rotateX(o)
            .translate(0, a, 0)
            .rotateY(n > 0 ? 0 : Math.PI),
        ),
      );
    }),
      e.add(
        `under`,
        Y(
          new BoxGeometry(r * 2 - 0.1, 0.08, s)
            .translate(0, -0.09, s / 2)
            .rotateX(o)
            .translate(0, a, 0)
            .rotateY(n > 0 ? 0 : Math.PI),
        ),
      ));
    for (let t of [-1, 1])
      e.add(
        `trim`,
        Y(
          new BoxGeometry(0.1, 0.22, s + 0.1)
            .translate(t * r, -0.04, s / 2)
            .rotateX(o)
            .translate(0, a, 0)
            .rotateY(n > 0 ? 0 : Math.PI),
        ),
      );
  }
  for (let t = 0; t < 24; t++)
    e.add(
      `ridge`,
      Y(
        new CylinderGeometry(0.13, 0.15, (r * 2) / 24 + 0.04, 8)
          .rotateZ(Math.PI / 2)
          .translate(-r + (t + 0.5) * ((r * 2) / 24), a + 0.03, 0),
      ),
    );
  for (let t of [-1, 1]) {
    for (let n = 0; n < 9; n++) {
      let [r, a] = [(n / 9) * Ku * i, ((n + 1) / 9) * Ku * i],
        o = (e) => Ku - e / i;
      e.add(
        [`boardA`, `boardB`, `boardC`][n % 3],
        Zp(
          [
            [-o(r), Zu + r],
            [o(r), Zu + r],
            [o(a), Zu + a],
            [-o(a), Zu + a],
          ],
          -0.09,
          0,
        )
          .rotateY(Math.PI / 2)
          .translate(t > 0 ? Gu : -Gu + 0.09, 0, 0),
      );
    }
    let n = (n, r, i, a) =>
      e.add(
        i,
        Y(new CylinderGeometry(n, n, r, 22).rotateZ(Math.PI / 2).translate(t * (Gu + a), Zu + 0.95, 0)),
      );
    (n(0.46, 0.08, `trim`, 0.03),
      n(0.36, 0.06, `door`, 0.06),
      e.add(
        `trim`,
        X(0.06, 0.72, 0.05, t * (Gu + 0.09), Zu + 0.95, 0),
        X(0.06, 0.05, 0.72, t * (Gu + 0.09), Zu + 0.95, 0),
      ));
  }
  let p = { x: 0.5, half: 1.35, out: n + 0.35, rise: 1.25, base: Zu - 0.32 },
    m = Math.atan2(p.rise, p.half),
    h = 1.1;
  (e.add(
    `boardC`,
    Zp(
      [
        [p.x - p.half + 0.12, p.base],
        [p.x + p.half - 0.12, p.base],
        [p.x, p.base + p.rise - 0.12],
      ],
      p.out - 0.25,
      p.out - 0.17,
    ),
  ),
    e.add(
      `trim`,
      Y(
        new CylinderGeometry(0.24, 0.24, 0.07, 18)
          .rotateX(Math.PI / 2)
          .translate(p.x, p.base + 0.5, p.out - 0.15),
      ),
    ),
    e.add(
      `door`,
      Y(
        new CylinderGeometry(0.17, 0.17, 0.09, 18)
          .rotateX(Math.PI / 2)
          .translate(p.x, p.base + 0.5, p.out - 0.14),
      ),
    ));
  let g = Math.hypot(p.half, p.rise) + 0.18;
  for (let n of [-1, 1]) {
    for (let r = 0; r < 5; r++)
      for (let i = 0; i < 10; i++) {
        let a = (p.out - h) / 10,
          o = new BoxGeometry(g / 5 + 0.07, 0.065, a - 0.018)
            .rotateZ(0.12)
            .translate(-(r + 0.5) * (g / 5), 0, h + (i + 0.5) * a);
        e.add(
          [`tileA`, `tileB`, `tileC`][Math.floor(t() * 3)],
          Y(
            (n > 0
              ? o.rotateZ(m)
              : o
                  .rotateY(Math.PI)
                  .rotateZ(-m)
                  .translate(0, 0, h + p.out)
            ).translate(p.x, p.base + p.rise + 0.06, 0),
          ),
        );
      }
    e.add(
      `trim`,
      Y(
        new BoxGeometry(g, 0.17, 0.08)
          .translate(-g / 2, -0.06, 0)
          .rotateZ(m)
          .scale(n, 1, 1)
          .translate(p.x, p.base + p.rise + 0.06, p.out + 0.02),
      ),
    );
  }
}
var cv = (e, t, n) => {
  let [r, i] = [-Gu - 0.28, 0.4];
  for (let a = t, o = 0; a < n - 0.01; a += 0.2, o++)
    e.add(o % 3 ? `stone` : `stoneB`, X(0.62 + (o % 2) * 0.03, 0.19, 1.15 + (o % 2) * 0.03, r, a + 0.1, i));
  return [r, i];
};
function lv({ w: e, h: t }, n, r) {
  let i = new Xp(ev, { material: r }),
    a = e - 0.08;
  if ((i.add(`door`, X(a, t - 0.04, 0.07, a / 2, t / 2, 0)), n))
    for (let [e, n] of [
      [0.3, 0.72],
      [0.7, 0.72],
      [0.3, 0.42],
      [0.7, 0.42],
    ])
      i.add(`lining`, X(a * 0.3, t * 0.24, 0.085, a * e, t * n, 0));
  else {
    for (let e of [0.25, 0.5, 0.75]) i.add(`shutter`, X(0.025, t - 0.2, 0.085, a * e, t / 2, 0));
    i.add(
      `trim`,
      Y(new CylinderGeometry(0.17, 0.17, 0.1, 16).rotateX(Math.PI / 2).translate(a / 2, t * 0.74, 0)),
    );
  }
  return (i.add(`brass`, Q(0.05, a - 0.12, t * 0.47, 0.07), Q(0.05, a - 0.12, t * 0.47, -0.07)), i.build());
}
var uv = 0.12;
function dv(e, t) {
  let n = Fu(58),
    r = (e) => Zu + Math.max(0, (Ku + 0.65 - Math.abs(e)) * 0.68),
    i = new B0(e, {
      storeyOf: (e, t, n, r) =>
        Math.abs(e) > 4.6 + 0.1 || n < -3.5 || n > 5.3 + 0.1 || t > 5.85
          ? null
          : +(t > (0.34 + 3.3) / 2 + (r === 1 ? -0.12 : r === 0 ? uv : 0)),
      solidAt: (e, t, n) =>
        Math.abs(e) > 5.1 || Math.abs(n) > (n > 0 ? 5.3 : 4) || t > r(n)
          ? null
          : t < 3.3
            ? 0
            : t < 5.85
              ? 1
              : 2,
      ivy: { x: -Gu, z: Ku + 1, r: 2, y: Xu },
    }),
    a = (e, t, n = () => {}) => {
      let r;
      n(
        i.add(e, (e) => {
          r = e;
          let n = new Xp(ev, { material: qp(e) });
          return (t(n), n.build({ receive: !0 }));
        }),
        r,
      );
    };
  (a({ level: 0 }, (e) => {
    (e.add(`stone`, X(Gu * 2 - 0.1, Yu - 0.06, Ku * 2 - 0.1, 0, (Yu - 0.06) / 2 - 0.1, 0)),
      e.add(
        `timber`,
        X(Gu * 2, 0.14, 0.1, 0, Yu - 0.1, qu - 0.05),
        X(0.1, 0.14, qu - Ku, -Gu + 0.05, Yu - 0.1, (qu + Ku) / 2),
        X(0.1, 0.14, qu - Ku, Gu - 0.05, Yu - 0.1, (qu + Ku) / 2),
      ),
      X0(e, Yu, [[-Gu, -Ku, Gu, qu]], n),
      e.add(`stoneB`, X(1.9, Yu / 2 + 0.1, 0.46, 1.6, Yu / 4 - 0.05, qu + 0.2)));
    for (let t of ad[0]) iv(e, t, Yu);
    (av(e, 0), ov(e), $0(e, 0));
  }),
    a({ level: 1 }, (e) => {
      let t = [
        [-Gu, $u.z1, Gu, qu],
        [-Gu, -Ku, $u.head, $u.z1],
        [td, -Ku, Gu, $u.z1],
      ];
      for (let [n, r, i, a] of t)
        e.add(`under`, X(i - n, Qu - 0.05, a - r, (n + i) / 2, Xu - 0.05 - (Qu - 0.05) / 2, (r + a) / 2));
      (X0(e, Xu, t, n),
        e.add(
          `trim`,
          X(Gu * 2 + 0.1, 0.24, 0.08, 0, Xu - 0.1, qu),
          X(0.08, 0.24, qu - Ku, -Gu, Xu - 0.1, (qu + Ku) / 2),
          X(0.08, 0.24, qu - Ku, Gu, Xu - 0.1, (qu + Ku) / 2),
        ));
      for (let t of ad[1]) iv(e, t, Xu);
      for (let t of [-3.4, -1.1, 2.3]) {
        e.add(`timber`, X(1.3, 0.2, 0.24, t, Xu + 0.86, qu + 0.08));
        for (let r = 0; r < 10; r++)
          e.add(
            [`leaf`, `pink`, `leaf`, `cream`, `leaf`][r % 5],
            Q(0.1 + n() * 0.04, t - 0.58 + r * 0.129, Xu + 1 + (r % 2) * 0.06, qu + 0.1, 1, 0.9, 1, 7),
          );
      }
      (av(e, 1), $0(e, 1));
    }));
  for (let e of [0, 1])
    for (let t of Object.keys(tv))
      a(
        { level: e, normal: tv[t].normal },
        (r) => {
          if ((rv(r, e, t, n), t === `front` && !e)) {
            for (let e of [-Gu + 0.1, -1.6, 0.65, 2.55, Gu - 0.1]) {
              r.add(
                `trim`,
                X(0.15, Xu - Qu - Yu, 0.15, e, (Xu - Qu + Yu) / 2, qu - 0.1),
                X(0.22, 0.12, 0.22, e, Yu + 0.06, qu - 0.1),
              );
              for (let t of [-1, 1])
                Math.abs(e + t * 0.3) < 4.6 &&
                  r.add(
                    `trim`,
                    Y(
                      new BoxGeometry(0.5, 0.07, 0.08)
                        .rotateZ(t * 0.8)
                        .translate(e + t * 0.2, Xu - Qu - 0.24, qu - 0.1),
                    ),
                  );
            }
            (r.add(`timber`, X(0.05, 0.05, 0.3, 0.55, Yu + 2.25, Ku + 0.12)),
              r.add(`brass`, X(0.17, 0.24, 0.17, 0.55, Yu + 2.05, Ku + 0.26)));
          }
          t === `left` && cv(r, e ? Xu - Qu : 0, e ? Zu : Xu - Qu);
        },
        (n, r) => {
          for (let a of nd[e][t]) {
            if (!a.door) continue;
            let t = lv(a, e === 1, qp(r)),
              o = [Yu, Xu][e];
            (t.position.set(a.at - a.w / 2 + 0.04, o, Ku - Ju / 2),
              n.add(t),
              i.addDoor(t, { x: a.at, y: o, z: Ku }));
          }
        },
      );
  a({ level: 2 }, (e) => {
    sv(e, n);
    let [t, r] = cv(e, Zu, Zu + 3.1);
    e.add(`trim`, X(0.82, 0.12, 1.35, t, Zu + 3.1, r));
    for (let n of [-1, 1]) e.add(`tileB`, Z(0.14, 0.17, 0.36, t, Zu + 3.32, r + n * 0.3, 10));
  });
  for (let [n, r, i] of [
    [-Gu, qu, 2.9],
    [-Gu - 0.05, Ku, 5.2],
  ])
    for (let a = 0; a < 26; a++) {
      let o = a / 26,
        s = t.rng() * Math.PI * 2,
        c = Math.cos(e.rotation),
        l = Math.sin(e.rotation),
        [u, d] = [n + Math.cos(s) * 0.16, r + Math.sin(s) * 0.16];
      t.addCard(
        e.x + u * c + d * l,
        e.y + 0.2 + o * i,
        e.z - u * l + d * c,
        Math.cos(s),
        0.4,
        Math.sin(s),
        0.34 + t.rng() * 0.26,
        a % 4 ? `green` : `sunny`,
      );
    }
  return i.group;
}
