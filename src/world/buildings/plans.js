// Kích thước và bố cục các toà nhà: nhà trên đồi, cối xay gió, nhà ga, bàn ghế, cầu thang.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Gu = 4.6;
var Ku = 3.4;
var qu = 5.3;
var Ju = 0.2;
var Yu = 0.34;
var Xu = 3.3;
var Zu = 5.85;
var Qu = 0.2;
var $u = { foot: 1.2, head: -3, z0: -3.1999999999999997, z1: -2, steps: 15 };
var ed = (e) => Yu + (2.96 * ($u.foot - e)) / ($u.foot - $u.head);
var td = -0.25;
var nd = [
  {
    front: [
      { at: 1.6, w: 1.3, h: 2.2, sill: 0, door: !0 },
      { at: -2.3, w: 1.9, h: 1.35, sill: 0.8, box: !0 },
      { at: 3.6, w: 0.9, h: 1.35, sill: 0.8, box: !0 },
    ],
    back: [{ at: 3.5, w: 1.1, h: 1, sill: 1.2 }],
    left: [
      { at: -1.5, w: 0.8, h: 1.2, sill: 0.95 },
      { at: 2.35, w: 0.9, h: 1.3, sill: 0.8 },
    ],
    right: [
      { at: -1.2, w: 1.1, h: 1.3, sill: 0.85 },
      { at: 1.5, w: 1.1, h: 1.3, sill: 0.85 },
    ],
  },
  {
    front: [
      { at: 0.5, w: 1.3, h: 2.1, sill: 0, door: !0 },
      { at: -2.6, w: 1.3, h: 1.25, sill: 0.75 },
      { at: 3.1, w: 1.3, h: 1.25, sill: 0.75 },
    ],
    back: [
      { at: -1.6, w: 1, h: 1.1, sill: 0.95 },
      { at: 3.5, w: 1.1, h: 1.1, sill: 0.95 },
    ],
    left: [
      { at: -2.55, w: 0.8, h: 1.1, sill: 0.95 },
      { at: 2.3, w: 1.1, h: 1.2, sill: 0.95, box: !0 },
    ],
    right: [
      { at: -1.3, w: 1.1, h: 1.2, sill: 0.85, box: !0 },
      { at: 1.4, w: 1.1, h: 1.2, sill: 0.85, box: !0 },
    ],
  },
];
var rd = [
  {
    counter: [2.6, -3.2, 4.4, -2.55, 0.92],
    table: [2.85, 0.15, 4.05, 1.35, 0.74],
    stoolA: [3.25, -0.4, 3.65, 0, 0.46],
    stoolB: [3.25, 1.55, 3.65, 1.95, 0.46],
    fireplace: [-4.4, -0.45, -3.85, 1.25, 1.3],
    sofa: [-3.5, 2.3, -1.3, 3.15, 0.8],
    plant: [3.95, 2.6, 4.35, 3, 1.1],
    basket: [-4.25, -1.75, -3.45, -0.95, 0.5],
  },
  {
    bed: [-4.35, -0.75, -2.15, 0.85, 0.75],
    drawers: [-4.35, 1.95, -3.7, 3.1, 0.9],
    wardrobe: [0.7, -3.15, 2.1, -2.55, 1.95],
    desk: [2.75, -3.15, 4.4, -2.45, 0.76],
    stool: [3.35, -2.2, 3.8, -1.75, 0.46],
    chest: [3.75, 0.5, 4.35, 1.75, 0.55],
    teaTable: [2.9, 4.2, 3.6, 4.9, 0.6],
    telescope: [-3.1, 4.3, -2.5, 4.9, 1.2],
  },
];
var id = 5.22;
var ad = [
  [
    [-4.52, Ku, -4.52, id],
    [4.52, Ku, 4.52, id],
    [-4.52, id, 0.75, id],
    [2.45, id, 4.52, id],
  ],
  [
    [-4.52, Ku, -4.52, id],
    [4.52, Ku, 4.52, id],
    [-4.52, id, 4.52, id],
    [$u.head, $u.z1, td, $u.z1],
    [td, $u.z0, td, $u.z1],
  ],
];
var od = 0.2;
var sd = [Yu, Xu];
var cd = ([e, t, n, r], i, a) => [e - od, t - od, n + od, r + od, i, a];
var ld = sd.flatMap((e, t) => {
  let [n, r] = t ? [3.1999999999999997, 9] : [-1, 3.1999999999999997],
    i = (e, n) => {
      let r = nd[t][e].filter((e) => e.door).sort((e, t) => e.at - t.at),
        i = [-n, ...r.flatMap((e) => [e.at - e.w / 2, e.at + e.w / 2]), n];
      return Array.from({ length: i.length / 2 }, (e, t) => [i[t * 2], i[t * 2 + 1]]);
    };
  return [
    ...i(`front`, Gu).map(([e, t]) => [e, 3.1999999999999997, t, Ku]),
    ...i(`back`, Gu).map(([e, t]) => [e, -3.4, t, -3.1999999999999997]),
    ...i(`left`, Ku).map(([e, t]) => [-4.6, e, -4.3999999999999995, t]),
    ...i(`right`, Ku).map(([e, t]) => [4.3999999999999995, e, Gu, t]),
  ].map((e) => cd(e, n, r));
});
var ud = {
  level: [9, 17],
  clearing: 15,
  noGrass: [
    [-4.8, -3.6],
    [4.8, -3.6],
    [4.8, 5.3999999999999995],
    [2.5, 5.8999999999999995],
    [0.7, 5.8999999999999995],
    [-4.8, 5.3999999999999995],
  ],
  inside: [[-4.6, -3.4, Gu, qu]],
  solid: [
    ...ld,
    ...ad.flatMap((e, t) => e.map((e) => cd(e, sd[t] - 0.2, sd[t] + 1))),
    ...rd.flatMap((e, t) =>
      Object.values(e).map(([e, n, r, i, a]) => cd([e, n, r, i], sd[t] - 0.1, sd[t] + a)),
    ),
    cd([$u.head, $u.z1, $u.foot - 0.75, $u.z1], -1, 3.1999999999999997),
  ],
  floors: [
    { on: [0.75, qu, 2.45, 5.7], y: Yu / 2 },
    { on: [-4.6, -3.4, Gu, qu], y: Yu },
    { on: [-4.6, $u.z1, Gu, qu], y: Xu },
    { on: [-4.6, -3.4, $u.head, $u.z1], y: Xu },
    { on: [td, -3.4, Gu, $u.z1], y: Xu },
  ],
  welcome: { x: 3.4, z: 6.6, turn: 0.43 },
  stairs: { box: [$u.head, $u.z0, $u.foot, $u.z1], y: ed },
};
var dd = 6.4;
var [fd, pd] = [-1.35, 1.35];
var md = 0.98;
var hd = 0.36;
1.45 + pd;
var gd = {
  bench: [-2.1, -1.15, -0.3, -0.65, 0.5],
  bench2: [0.5, -1.15, 2.3, -0.65, 0.5],
  trunks: [3.4, -1.15, 4.5, -0.55, 0.8],
  tub: [-4.6, -1.15, -4, -0.6, 0.6],
  tub2: [5.3, -1.15, 5.9, -0.6, 0.6],
};
var _d = [-2.7, 0.1, 2.9];
var vd = 0.2;
var yd = ([e, t, n, r], i, a) => [e - vd, t - vd, n + vd, r + vd, i, a];
var bd = [-1, 1].flatMap((e) =>
  Array.from({ length: 2 }, (t, n) => {
    let [r, i] = [dd + n * hd, dd + (n + 1) * hd];
    return { on: e > 0 ? [r, fd, i, pd] : [-i, fd, -r, pd], y: (md * (2 - n)) / 3 };
  }),
);
var xd = {
  beside: `track`,
  open: !0,
  clearing: 9,
  noGrass: [
    [-7.4, fd - 0.1],
    [7.4, fd - 0.1],
    [7.4, pd + 0.4],
    [-7.4, pd + 0.4],
  ],
  inside: [[-8, fd - 0.6, 8, pd + 0.6]],
  solid: [
    [-6.4, fd - vd, dd, pd, -2, 0.88],
    yd([-6.4, fd, dd, fd + 0.05], 0.78, 1.98),
    yd([-6.4, pd, dd, pd], 0.78, 1.98),
    ...Object.values(gd).map((e) => yd(e, 0.88, md + e[4])),
  ],
  floors: [{ on: [-6.4, fd, dd, pd], y: md }, ...bd],
};
var Sd = { x: -3.5, foot: 3.15, top: 2.15, tall: 8 };
var Cd = (e) => Sd.foot + (Sd.top - Sd.foot) * (e / Sd.tall);
var wd = 2.9;
var [Td, Ed] = [-1.4, 7.1];
var W = 2.65;
var Dd = 2.75;
var Od = 5.35;
var kd = 0.2;
var G = 0.34;
var Ad = { at: 4.8, w: 1.22, h: 2.1, sill: 0.3 };
var jd = { w: 1.4, h: 2.15 };
var Md = { at: 2.4, y: 1.72, r: 0.7 };
var Nd = {
  oven: [5.2, -2.45, 6.9, -1, 2],
  table: [1.9, -1.55, 4.1, -0.65, 0.76],
  stoolA: [2.2, -0.45, 2.6, -0.05, 0.46],
  stoolB: [3.4, -0.45, 3.8, -0.05, 0.46],
  shelves: [0, -2.45, 1.5, -2.08, 1.75],
  seat: [1.5, 1.9, 3.3, 2.45, 0.5],
  sacks: [-1.15, 1.6, -0.3, 2.45, 0.7],
  baskets: [6.05, 1.55, 6.85, 2.4, 0.8],
};
var Pd = {
  stones: { x: Sd.x, z: 0, r: 0.98, high: 0.95 },
  flour: { x: -5.35, z: -0.85, r: 0.5, high: 0.8 },
  bin: { x: -4.25, z: 2, r: 0.36, high: 0.7 },
};
var Fd = 0.2;
var Id = ([e, t, n, r], i) => [e - Fd, t - Fd, n + Fd, r + Fd, -1, i];
var Ld = {
  cottage: { solid: [[-3.3, -4.3, 3.3, 4.3]] },
  house: ud,
  windmill: {
    level: [10, 22],
    treeGap: 20,
    noGrass: [
      [-6.7, -1.3],
      [-4.9, -3.2],
      [-2, -3.2],
      [-1.2, -2.8],
      [7.2, -2.8],
      [7.2, 2.9],
      [-1, 2.9],
      [-2, 3.2],
      [-4.9, 3.2],
      [-6.7, 1.3],
    ],
    inside: [[Td, -2.65, Ed, W], { x: Sd.x, z: 0, r: 2.75 }],
    solid: [
      Id([Td, 2.4499999999999997, Ad.at - Ad.w / 2 - 0.04, W], 9),
      Id([Ad.at + Ad.w / 2 + 0.04, 2.4499999999999997, Ed, W], 9),
      Id([Td, -2.65, Ed, -2.4499999999999997], 9),
      Id([Ed - kd, -2.65, Ed, W], 9),
      Id([Td, -2.65, Td + kd, -jd.w / 2], 9),
      Id([Td, jd.w / 2, Td + kd, W], 9),
      ...Object.values(Nd).map((e) => Id(e, G + e[4])),
      Id([6.1, 2.9499999999999997, 6.6, 3.45], 1.5),
      Id([5.7, 3.3499999999999996, 6.2, 3.8499999999999996], 1.5),
    ],
    round: [
      { x: Sd.x, z: 0, from: 2.23, to: Sd.foot + 0.25 + Fd, until: Td },
      ...Object.values(Pd).map(({ x: e, z: t, r: n, high: r }) => ({ x: e, z: t, to: n + Fd, high: G + r })),
    ],
    floors: [
      { on: { x: Ad.at, z: 3.9, r: 0.75 }, y: 0.12 },
      { on: { x: Ad.at, z: 3.2, r: 1 }, y: 0.26 },
      { on: [Td - 0.2, -2.65, Ed, W], y: G },
      { on: { x: Sd.x, z: 0, r: 2.8 }, y: G },
    ],
    welcome: { x: 6.5, z: 5.6, turn: 0.78 },
  },
  station: xd,
};
