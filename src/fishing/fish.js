// Các loài cá (và chiếc ủng, vịt cao su): tỉ lệ gặp, kích thước, màu, cách dựng model.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var em = [
  {
    id: `perch`,
    share: 20,
    size: [10, 22],
    long: 0.92,
    tall: 1.05,
    tail: `fork`,
    marks: `bars`,
    colours: [
      [`#a9b86a`, `#66805c`],
      [`#f6eec0`, `#c9b69a`],
      [`#e9a25f`, `#a9655a`],
      [`#7d8f55`, `#4f6650`],
    ],
  },
  {
    id: `carp`,
    share: 13,
    size: [25, 60],
    long: 1.04,
    tall: 1.12,
    tail: `fork`,
    marks: `scales`,
    colours: [
      [`#dba653`, `#9a6a52`],
      [`#fbe6b0`, `#cfae8f`],
      [`#e58b52`, `#a35a52`],
      [`#b98340`, `#7d5646`],
    ],
  },
  {
    id: `catfish`,
    share: 9,
    size: [20, 50],
    long: 1.2,
    tall: 0.78,
    tail: `round`,
    whiskers: !0,
    colours: [
      [`#7f8aa0`, `#4d546f`],
      [`#e9e4dd`, `#aaa3b5`],
      [`#6a7590`, `#434a66`],
      [`#5f6a84`, `#3d4560`],
    ],
  },
  {
    id: `goldfish`,
    share: 14,
    size: [6, 16],
    long: 0.8,
    tall: 1.15,
    tail: `fan`,
    colours: [
      [`#ff9d4d`, `#c9624c`],
      [`#ffd79a`, `#d99f78`],
      [`#ffb877`, `#d27c5c`],
      [`#ff9d4d`, `#c9624c`],
    ],
  },
  {
    id: `koi`,
    share: 5,
    size: [30, 70],
    long: 1.1,
    tall: 0.95,
    tail: `fork`,
    marks: `patches`,
    whiskers: !0,
    colours: [
      [`#fffaf2`, `#cdc0d2`],
      [`#fffdf8`, `#d5cadb`],
      [`#ffe7da`, `#d2aebb`],
      [`#f4745c`, `#b84a58`],
    ],
  },
  {
    id: `snakehead`,
    share: 8,
    size: [25, 65],
    long: 1.3,
    tall: 0.72,
    tail: `round`,
    marks: `spots`,
    colours: [
      [`#8f7b5e`, `#5c4d4e`],
      [`#f0e2c2`, `#baa393`],
      [`#a08a67`, `#675655`],
      [`#57493f`, `#3d343a`],
    ],
  },
  {
    id: `gourami`,
    share: 14,
    size: [8, 18],
    long: 0.82,
    tall: 1.25,
    tail: `fan`,
    marks: `bars`,
    colours: [
      [`#7cc4c6`, `#4a8398`],
      [`#d8f1e6`, `#9cbcc0`],
      [`#c6aff2`, `#8a78b8`],
      [`#5a9fb4`, `#3b7089`],
    ],
  },
  {
    id: `tilapia`,
    share: 11,
    size: [18, 38],
    long: 0.96,
    tall: 1.22,
    tail: `round`,
    colours: [
      [`#f8a59a`, `#bb6a7a`],
      [`#ffe6dc`, `#d6b0b6`],
      [`#f48b86`, `#b25a6e`],
      [`#f8a59a`, `#bb6a7a`],
    ],
  },
  {
    id: `moonfish`,
    share: 1.5,
    size: [20, 40],
    long: 0.85,
    tall: 1.35,
    tail: `fan`,
    marks: `spots`,
    glow: !0,
    colours: [
      [`#fff1b8`, `#ffe08a`],
      [`#fffbe2`, `#fff0b4`],
      [`#bfe3ff`, `#93bdf0`],
      [`#ffd777`, `#f0b85c`],
    ],
  },
  { id: `boot`, share: 3.5 },
  { id: `duck`, share: 2 },
];
var tm = em.filter((e) => e.size).length;
function nm(e = Math.random) {
  let t = e() * em.reduce((e, t) => e + t.share, 0),
    n = Math.max(
      0,
      em.findIndex((e) => (t -= e.share) < 0),
    ),
    { size: r } = em[n];
  return { kind: n, size: r ? Math.round(r[0] + (r[1] - r[0]) * e() ** 1.7) : 0 };
}
var rm = ({ kind: e, size: t }) => (em[e].size ? 0.3 + 0.0062 * t : 0.56);
var im = (e, t, n, r, i, a, o, s = 0) =>
  Y(new SphereGeometry(e, 14, 10).scale(i, a, o).rotateZ(s).translate(t, n, r));
function am(e, t, n) {
  let r = e.getAttribute(`position`);
  [`aLit`, `aShade`].forEach((i, a) => {
    let [o, s] = [e.getAttribute(i), new Color(t[a])],
      c = new Color();
    for (let e = 0; e < r.count; e++)
      c.fromBufferAttribute(o, e)
        .lerp(s, zu(0.016, -0.016, r.getY(e) - n(r.getX(e))))
        .toArray(o.array, e * 3);
  });
}
function om({ long: e, tall: t, tail: n, marks: r, whiskers: i, glow: a, colours: [o, s, c, l] }) {
  let u = a ? [{ glow: !0 }] : [],
    d = new Xp({
      back: [...o, ...u],
      fin: [...c, ...u],
      mark: [...l, ...u],
      white: [`#ffffff`, `#d9d2e6`],
      ink: [`#3a2c36`, `#2a2130`],
      blush: [`#f9a9a0`, `#d08490`],
    }),
    [f, p, m] = [0.34 * e, 0.2 * t, 0.13],
    h = (e) => Math.sqrt(Math.max(0, 1 - (e / f) ** 2));
  (d.add(`back`, Q(1, 0, 0, 0, f, p, m, 40)),
    am(d.parts.at(-1), s, (e) => p * (-0.2 + 0.16 * (e / f) ** 2)),
    d.add(`back`, im(1, -f * 0.86, 0, 0, f * 0.34, p * 0.42, m * 0.5)));
  let g = -f * 1.04;
  if (n === `fan`)
    for (let [e, t] of [
      [0.75, 1],
      [0.25, 1.12],
      [-0.25, 1.12],
      [-0.75, 1],
    ])
      d.add(
        `fin`,
        Y(
          new SphereGeometry(1, 12, 8)
            .scale(0.145 * t, 0.062, 0.018)
            .translate(-0.12 * t, 0, 0)
            .rotateZ(-e)
            .translate(g, 0, 0),
        ),
      );
  else
    for (let e of [-1, 1])
      d.add(
        `fin`,
        Y(
          new SphereGeometry(1, 12, 8)
            .scale(0.12, 0.058, 0.02)
            .translate(-0.09, 0, 0)
            .rotateZ(-e * (n === `fork` ? 0.72 : 0.34))
            .translate(g, 0, 0),
        ),
      );
  d.add(
    `fin`,
    im(1, -f * 0.12, p * 0.95, 0, f * 0.5, p * 0.34, 0.018, -0.12),
    im(1, -f * 0.42, -p * 0.86, 0, f * 0.24, p * 0.28, 0.016, 0.4),
  );
  for (let e of [-1, 1]) {
    (d.add(
      `fin`,
      Y(
        new SphereGeometry(1, 12, 8)
          .scale(0.075, 0.042, 0.014)
          .translate(-0.06, 0, 0)
          .rotateZ(0.55)
          .rotateY(e * 0.5)
          .translate(f * 0.28, -p * 0.28, e * m * 0.88),
      ),
    ),
      d.add(`white`, Q(0.042, f * 0.62, p * 0.24, e * m * 0.66, 1, 1, 0.6, 14)),
      d.add(`ink`, Q(0.027, f * 0.65, p * 0.24, e * (m * 0.66 + 0.017), 1, 1, 0.5, 12)),
      d.add(`white`, Q(0.009, f * 0.65 + 0.009, p * 0.24 + 0.012, e * (m * 0.66 + 0.03), 1, 1, 0.5, 8)),
      d.add(`blush`, Q(0.026, f * 0.48, -p * 0.12, e * m * 0.83, 1.2, 0.8, 0.3, 10)));
    let t = (t, n, r, i, a = 0) => {
      let o = m * Math.sqrt(Math.max(0.02, 1 - (t / f) ** 2 - (n / p) ** 2));
      d.add(
        `mark`,
        Y(
          new SphereGeometry(1, 12, 8)
            .scale(r, i, 0.012)
            .rotateZ(a)
            .translate(t, n, e * (o - 0.002)),
        ),
      );
    };
    if (r === `bars`)
      for (let e of [0.28, -0.02, -0.32, -0.6]) t(f * e, p * 0.28 * h(f * e), 0.018, p * 0.48 * h(f * e));
    if (r === `spots`)
      for (let [e, n] of [
        [0.22, 0.35],
        [-0.08, 0.5],
        [-0.12, 0.05],
        [-0.4, 0.3],
        [-0.42, -0.1],
        [0.12, -0.1],
        [-0.66, 0.1],
      ])
        t(f * e, p * n, 0.026, 0.024);
    if (r === `patches`)
      for (let [e, n, r] of [
        [0.4, 0.52, 0.07],
        [-0.1, 0.42, 0.095],
        [-0.55, 0.12, 0.06],
      ])
        t(f * e, p * n, r * 1.2, r * 0.7, 0.15);
    if (r === `scales`)
      for (let [e, n] of [
        [0.22, 0.4],
        [0, 0.42],
        [-0.22, 0.36],
        [-0.44, 0.26],
        [0.12, 0.14],
        [-0.1, 0.14],
        [-0.32, 0.1],
        [-0.54, 0.04],
        [0.02, -0.14],
        [-0.2, -0.16],
      ])
        t(f * e, p * n, 0.011, 0.026, 0.1);
    i &&
      d.add(
        `mark`,
        Y(
          new CylinderGeometry(0.006, 0.003, 0.13, 5)
            .translate(0, -0.065, 0)
            .rotateZ(0.7)
            .rotateY(e * 0.5)
            .translate(f * 0.9, -p * 0.12, e * 0.05),
        ),
      );
  }
  return (d.add(`mark`, Q(0.02, f * 0.985, -p * 0.06, 0, 0.6, 0.55, 1.7, 10)), d.build());
}
function sm() {
  let e = new Xp({
    rubber: [`#8fbf7a`, `#55806a`],
    sole: [`#f3e7cb`, `#b7a496`],
    band: [`#f4c95f`, `#bf8a52`],
    dark: [`#4f6b58`, `#3b5050`],
    weed: [`#5fa562`, `#37745a`],
  });
  (e.add(
    `rubber`,
    Y(new CylinderGeometry(0.125, 0.115, 0.34, 18, 1, !0).translate(-0.1, 0.12, 0)),
    Q(0.125, -0.1, -0.06, 0, 1, 0.85, 1, 18),
    Q(0.13, 0.06, -0.1, 0, 1.35, 0.72, 0.92, 18),
  ),
    e.add(`dark`, Y(new CylinderGeometry(0.118, 0.118, 0.01, 18).translate(-0.1, 0.255, 0))),
    e.add(`band`, Y(new TorusGeometry(0.125, 0.018, 8, 22).rotateX(Math.PI / 2).translate(-0.1, 0.29, 0))),
    e.add(
      `sole`,
      Y(new SphereGeometry(1, 18, 10).scale(0.24, 0.035, 0.13).translate(0.01, -0.185, 0)),
      Q(0.055, -0.14, -0.2, 0, 1.2, 0.5, 1.3, 10),
    ));
  for (let [t, n, r] of [
    [-0.02, 0.1, 0.4],
    [-0.2, 0.05, -0.3],
    [-0.12, -0.12, 0.2],
  ])
    e.add(`weed`, Y(new SphereGeometry(1, 8, 8).scale(0.016, 0.12, 0.01).rotateZ(r).translate(t, 0.2, n)));
  return e.build();
}
function cm() {
  let e = new Xp({
    body: [`#ffdc62`, `#d99a55`],
    beak: [`#ff9a55`, `#c75f52`],
    ink: [`#3a2c36`, `#2a2130`],
    white: [`#ffffff`, `#e0d8ea`],
    blush: [`#ffb08c`, `#d98378`],
  });
  (e.add(
    `body`,
    Q(0.2, 0, -0.04, 0, 1.15, 0.8, 0.95, 22),
    Q(0.09, -0.2, 0.05, 0, 1.1, 0.8, 0.9, 14),
    Q(0.145, 0.11, 0.18, 0, 1, 0.96, 0.98, 20),
  ),
    e.add(`beak`, Q(0.055, 0.255, 0.16, 0, 1.1, 0.42, 1.15, 12)));
  for (let t of [-1, 1])
    (e.add(`body`, im(0.11, -0.03, -0.01, t * 0.17, 1.15, 0.72, 0.35, 0.25)),
      e.add(`ink`, Q(0.022, 0.2, 0.215, t * 0.085, 1, 1, 0.7, 10)),
      e.add(`white`, Q(0.008, 0.212, 0.224, t * 0.096, 1, 1, 0.7, 6)),
      e.add(`blush`, Q(0.026, 0.165, 0.165, t * 0.12, 1, 0.75, 0.4, 10)));
  return e.build();
}
var lm = new Map();
function um(e) {
  let t = em[e];
  return (lm.has(e) || lm.set(e, t.id === `boot` ? sm() : t.id === `duck` ? cm() : om(t)), lm.get(e).clone());
}
