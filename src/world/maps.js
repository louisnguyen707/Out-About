// Dữ liệu bản đồ: Đồng Cỏ (meadow) và Vách Mây Chiều (cliff), hồ, đường ray, khu vực, lộ trình phim.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Rd = 18;
function zd(e, t) {
  let n = [],
    r = e.length;
  return (
    e.forEach((i, a) => {
      let [o, s, c] = [e[(a + r - 1) % r], e[(a + 1) % r], e[(a + 2) % r]],
        l = Math.max(2, Math.round(Math.hypot(s[0] - i[0], s[1] - i[1]) / t));
      for (let e = 0; e < l; e++) {
        let t = e / l,
          r = (e) =>
            0.5 *
            (2 * i[e] +
              (s[e] - o[e]) * t +
              (2 * o[e] - 5 * i[e] + 4 * s[e] - c[e]) * t * t +
              (3 * i[e] - o[e] - 3 * s[e] + c[e]) * t ** 3);
        n.push([r(0), r(1)]);
      }
    }),
    n
  );
}
function Bd({ edge: e, top: t }) {
  let n = zd(e, 1),
    r = new Map();
  n.forEach((e, t) => {
    let n = `${Math.floor(e[0] / Rd)},${Math.floor(e[1] / Rd)}`;
    (r.has(n) || r.set(n, []), r.get(n).push(t));
  });
  let i = (e, t) => {
      let r = !1;
      for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
        let [o, s] = n[i],
          [c, l] = n[a];
        s > t != l > t && e < ((c - o) * (t - s)) / (l - s) + o && (r = !r);
      }
      return r;
    },
    a = (e, t) => {
      let a = 324,
        [o, s] = [Math.floor(e / Rd), Math.floor(t / Rd)];
      for (let i = -1; i <= 1; i++)
        for (let c = -1; c <= 1; c++)
          for (let l of r.get(`${o + c},${s + i}`) ?? []) {
            let [r, i] = n[l],
              [o, s] = n[(l + 1) % n.length],
              [c, u] = [o - r, s - i],
              d = Math.min(1, Math.max(0, ((e - r) * c + (t - i) * u) / (c * c + u * u || 1)));
            a = Math.min(a, (e - r - c * d) ** 2 + (t - i - u * d) ** 2);
          }
      return Math.sqrt(a) * (i(e, t) ? 1 : -1);
    };
  return {
    line: n,
    top: t,
    distance: a,
    height(e, n) {
      let r = a(e, n);
      return r > -0.9 ? t(e, n) : U(t(e, n), -150, zu(0.9, 4.1, -r));
    },
    outline: (e) =>
      n.map(([t, r], i) => {
        let [a, o] = n[(i + n.length - 1) % n.length],
          [s, c] = n[(i + 1) % n.length],
          l = Math.hypot(s - a, c - o) || 1;
        return [t - ((c - o) / l) * e, r + ((s - a) / l) * e];
      }),
  };
}
var Vd = (e, t) =>
  3.6 * Math.exp(-(((t - 15) / 13) ** 2)) * (1 - zu(50, 110, Math.abs(e))) +
  1.9 * zu(-12, -44, t) +
  (Ru(e / 20 + 2.2, t / 20 + 7.1, 2) - 0.5) * 0.8 +
  26 * zu(56, 175, t) ** 1.3 * (0.6 + 0.8 * Ru(e / 70 + 4, t / 70, 3)) +
  7 * zu(60, 150, Math.abs(e));
var Hd = Bd({
  top: Vd,
  edge: [
    [-158, 30],
    [-132, 14],
    [-104, 18],
    [-72, 2],
    [-52, 6],
    [-33, -2],
    [-18, -3],
    [-11, -20],
    [-7.5, -38],
    [-4, -47],
    [1, -49.5],
    [6, -47],
    [9.5, -37],
    [13, -19],
    [21, -4],
    [40, 3],
    [66, -9],
    [98, 6],
    [132, 2],
    [156, 24],
    [166, 66],
    [158, 110],
    [142, 152],
    [98, 172],
    [46, 164],
    [0, 176],
    [-52, 166],
    [-104, 174],
    [-146, 146],
    [-164, 104],
    [-170, 62],
  ],
});
var Ud = { x: 1, z: -46.9, width: 2.7, depth: 0.6, height: 0.4 };
var Wd = { x: Ud.x - 0.55, z: Ud.z - 0.16 };
var Gd = {
  environment: `dusk`,
  size: 400,
  limit: 170,
  chart: { x: 0, z: 28, width: 150, depth: 170, size: 280 },
  water: -500,
  far: 9e3,
  view: { yaw: -6, pitch: 4, dist: 9 },
  crisp: !0,
  land: Hd,
  clouds: { level: -44 },
  giants: {
    arches: [{ x: -268, z: -905, span: 225, height: 560, thick: 84 }],
    pillars: [
      [590, -400, 235, 760],
      [350, -250, 62, 330],
      [-330, -215, 40, 205],
      [-455, -395, 74, 430],
      [-700, -640, 118, 640],
      [-222, -470, 20, 122],
      [155, -640, 34, 235],
      [330, -1050, 84, 520],
      [-1060, -1400, 190, 820],
      [95, -1700, 120, 600],
      [760, -1750, 230, 980],
      [-1500, -2700, 240, 980],
      [380, -2900, 300, 1200],
      [-2200, -2e3, 340, 1150],
      [520, 330, 150, 560],
      [-520, 250, 160, 620],
      [-260, 640, 130, 470],
      [230, 760, 190, 700],
    ],
    falls: [
      [0, 148, 34],
      [0, 168, 15],
      [0, 128, 22],
      [0, 186, 26],
      [3, 62, 15],
      [4, 40, 20],
      [7, 100, 18],
      [1, 120, 9],
      [14, 220, 22],
      [15, 330, 24],
    ],
    pagodas: [
      [2, 34],
      [5, 24],
      [6, 30],
      [3, 46],
      [7, 58],
    ],
  },
  paths: [
    {
      width: 1.5,
      points: [
        [6, 120],
        [3, 92],
        [5, 70],
        [2, 52],
        [-1, 36],
        [1, 20],
        [0, 6],
        [1.5, -8],
        [0.2, -20],
        [1.2, -29],
        [1.3, -35],
      ],
    },
  ],
  stream: {
    width: 2.2,
    points: [
      [-92, 96],
      [-80, 74],
      [-70, 56],
      [-66, 40],
      [-61, 24],
      [-62, 12],
      [-62, 3.4],
    ],
  },
  decks: [{ ...Ud, y: Vd(Ud.x, Ud.z) + Ud.height }],
  lawns: [{ x: Ud.x, z: Ud.z - 0.3, radius: 2.5 }],
  buildings: [],
  props: [
    { type: `longBench`, ...Ud },
    { type: `tent`, x: -15, z: 13, rotation: 0.95, clear: 1.5 },
    { type: `campfire`, x: -10.4, z: 9.4, clear: 0.9 },
    { type: `milestone`, x: 3.4, z: 29, rotation: -0.35 },
    { type: `bench`, x: 8.4, z: 6.5, rotation: 3 },
    {
      type: `rocks`,
      scattered: 0,
      clusters: [
        [-6.4, -17, 0.7],
        [8.4, -24, 0.65],
        [-4.6, -36, 0.5],
        [5.6, -40, 0.5],
        [18, 8, 0.9],
        [-24, 10, 0.9],
        [-30, 22, 0.7],
        [7, 44, 0.8],
        [-8, 52, 0.7],
        [34, 12, 1],
        [-44, 14, 0.9],
      ],
    },
  ],
  trees: [
    [`blossom`, 17.5, 4.5, 1.15],
    [`sunny`, -36, 47, 1.15],
    [`green`, 26, 24, 1.2],
    [`deep`, -54, 42, 1.15],
    [`sunny`, 40, 20, 1.1],
    [`green`, -70, 38, 1.2],
    [`blossom`, -25, 53, 1],
    [`deep`, 18, 47, 1.1],
    [`sunny`, -14, 62, 1.1],
    [`green`, 30, 60, 1.2],
    [`conifer`, 47, 10, 0.9],
    [`conifer`, 51, 16, 1.1],
    [`conifer`, 56, 9, 0.8],
    [`conifer`, -88, 34, 1],
    [`conifer`, -94, 42, 1.2],
    [`conifer`, -100, 36, 0.8],
  ],
  scatter: [
    {
      species: [
        [`conifer`, 0.4],
        [`green`, 0.3],
        [`deep`, 0.3],
      ],
      count: 190,
      tries: 4e3,
      gap: 6,
      scale: [0.95, 0.5],
      detail: `low`,
      at: (e) => [(e() - 0.5) * 320, 44 + e() * 128],
      ok: (e, t, n) => n.pathDistance(e, t) >= 16 && Hd.distance(e, t) > 7 && n.clearMask(e, t) < 0.05,
    },
    {
      species: `bush`,
      count: 46,
      tries: 900,
      scale: [0.7, 0.7],
      at: (e) => [(e() - 0.5) * 130, -10 + e() * 90],
      ok: (e, t, n) =>
        !(e < 0 && t < 40) && n.pathDistance(e, t) >= 11 && Hd.distance(e, t) > 3 && n.clearMask(e, t) < 0.05,
    },
  ],
  flowers: [
    [-6, 50, 7, 900, `violet cream`],
    [8, 46, 7, 900, `cream daisy`],
    [-7, 36, 6, 800, `pink cream`],
    [8, 32, 6, 800, `violet blue`],
    [-6, 20, 6, 900, `cream daisy pink`],
    [8, 16, 6, 1e3, `violet violet pink`],
    [-18, 4, 7, 900, `violet blue cream`],
    [20, 6, 7, 800, `pink cream`],
    [-5, -8, 5, 700, `pink cream`],
    [6.5, -9, 5, 700, `violet cream`],
    [-4, -24, 5, 600, `violet blue`],
    [6, -27, 5, 600, `pink cream daisy`],
    [-2.4, -40, 4, 520, `cream pink`],
    [4.6, -40, 4, 520, `violet cream`],
    [-2.6, -45.5, 2.2, 260, `pink cream violet`],
    [4.8, -45.5, 2.2, 260, `cream violet pink`],
    [-36, 14, 10, 900, `cream violet`],
    [40, 16, 10, 900, `pink cream`],
  ],
  wildClumps: 170,
  fluff: `#ffe0a8`,
  birds: { x: -120, z: -250, radius: 70, height: 26 },
  hero: `child`,
  companions: [`corgi`],
  areas: [
    {
      id: `cliff`,
      at: [1, -30],
      bloom: { shade: `rgba(52, 48, 92, .5)`, flowers: [`pink`, `violet`, `cream`] },
      contains: (e, t) => t < 14 && Math.abs(e) < 40,
    },
  ],
  shots: {
    bench: {
      length: 14,
      hold: 1,
      settle: 1.2,
      from: {
        sx: 0.4,
        sy: 0.6,
        yaw: 30,
        pitch: -1.5,
        dist: 4.3,
        fov: 36,
        range: 24,
        blur: 8,
        tall: { sx: 0.36, sy: 0.66, yaw: 26, dist: 5.4, fov: 50 },
      },
      to: {
        sx: 0.5,
        sy: 0.83,
        yaw: -6,
        pitch: -4.5,
        dist: 31,
        fov: 51,
        range: 150,
        blur: 3,
        tall: { sx: 0.54, sy: 0.83, yaw: -13, pitch: -8, dist: 27, fov: 66 },
      },
    },
  },
  film: {
    length: 72,
    logoUntil: 0,
    cards: [[18.2, 22.6, `cliff`]],
    route: [
      [1.6, 58],
      [1.4, 46],
      [-0.4, 34],
      [0.6, 22],
      [0.2, 10],
      [1.2, -4],
      [0.6, -18],
      [0.8, -32],
      [0.7, -42],
      [Wd.x, Wd.z],
    ],
    walk: [
      [0, 57],
      [1.2, 56.4],
      [8, 35],
      [14, 17],
      [17, 9],
      [20, 2],
      [25, -12],
      [31, -32],
      [34.2, -43.4],
      [36.4, Wd.z + 0.01],
      [72, Wd.z],
    ],
    sit: 36.5,
    dog: [
      [0, 2.1, -0.8],
      [34, 2.1, -0.8],
      [38.2, 0.02, 1.02],
      [72, 0.02, 1.02],
    ],
    camera: [
      [0, 0.5, 0.78, 2, -9, 7.5, 40],
      [5, 0.47, 0.78, -5, -10, 7.2, 42],
      [10, 0.46, 0.8, -10, -10, 7.4, 44],
      [14, 0.46, 0.82, -12, -8, 8.5, 48],
      [18, 0.46, 0.84, -10, -6, 13, 52],
      [22, 0.48, 0.84, -4, -3, 19, 52],
      [26.5, 0.5, 0.74, 28, 8, 36, 50],
      [31, 0.44, 0.72, 57, 4, 62, 50],
      [37.5, 0.5, 0.72, 8, 1, 14, 46],
      [42, 0.52, 0.74, -12, -2, 6.4, 46],
      [45, 0.52, 0.74, -26, -2, 7, 47],
      [50, 0.5, 0.72, -105, 3, 9, 50],
      [54.5, 0.5, 0.74, -180, 2, 8.5, 52],
      [59, 0.5, 0.72, -258, 3, 9.5, 50],
      [63.5, 0.52, 0.76, -358, -3, 8, 49],
      [66, 0.52, 0.8, -372, -4.5, 10, 51],
      [72, 0.52, 0.86, -374, -6, 19, 54],
    ],
  },
};
function Kd({ x: e, z: t, r: n, level: r, waves: i, colours: a }) {
  let o = (e) => n * i.reduce((t, [n, r, i]) => t + i * Math.sin(n * e + r), 1),
    s = (n, r) => Math.hypot(n - e, r - t) - o(Math.atan2(r - t, n - e));
  return {
    x: e,
    z: t,
    r: n,
    level: r,
    colours: a,
    radius: o,
    distance: s,
    southShore: (e) => {
      let r = t,
        i = t + n * 3;
      for (let t = 0; t < 48; t++) {
        let t = (r + i) / 2;
        s(e, t) < 0 ? (r = t) : (i = t);
      }
      return (r + i) / 2;
    },
  };
}
function qd({ x: e, z: t, rotation: n }, r, i) {
  let a = Math.cos(n),
    o = Math.sin(n);
  return [e + r * a + i * o, t - r * o + i * a];
}
function Jd({ x: e, z: t, rotation: n }, r, i) {
  let a = Math.cos(n),
    o = Math.sin(n);
  return [(r - e) * a - (i - t) * o, (r - e) * o + (i - t) * a];
}
function Yd(e, t) {
  let n = new CatmullRomCurve3(
    e.map(([e, t]) => new Vector3(e, 0, t)),
    !0,
    `catmullrom`,
    0.5,
  );
  n.arcLengthDivisions = 2e3;
  let r = n.getLength(),
    i = Math.round(r),
    a = Array.from({ length: i }, (e, t) => n.getPointAt(t / i)),
    o = a.map((e) => t(e.x, e.z));
  for (let e = 0; e < 3; e++)
    o = o.map((e, t) => {
      let n = 0;
      for (let e = -12; e <= 12; e++) n += o[(t + e + i) % i];
      return n / 25;
    });
  return (
    a.forEach((e, t) => (e.y = o[t])),
    {
      length: r,
      samples: a,
      at(e) {
        let t = (((e / r) % 1) + 1) % 1,
          a = t * i,
          s = Math.floor(a) % i,
          c = n.getPointAt(t);
        c.y = o[s] + (o[(s + 1) % i] - o[s]) * (a - Math.floor(a));
        let l = n.getTangentAt(t);
        return { x: c.x, y: c.y, z: c.z, tx: l.x, tz: l.z };
      },
      distance: (e, t) => a.reduce((n, r) => Math.min(n, Math.hypot(r.x - e, r.z - t)), 1 / 0),
      nearest(e, t) {
        let n = 0;
        return (
          a.forEach((r, i) => Math.hypot(r.x - e, r.z - t) < Math.hypot(a[n].x - e, a[n].z - t) && (n = i)),
          (n / i) * r
        );
      },
    }
  );
}
var Xd = -0.6;
var Zd = Kd({
  x: 5,
  z: -70.5,
  r: 39,
  level: Xd,
  waves: [
    [2, 2.5, 0.17],
    [3, 0.4, 0.1],
    [4, 3.6, 0.07],
  ],
  colours: [`#b5dba0`, `#4fa78c`, `#1d6b69`],
});
var Qd = Zd.southShore(0);
var $d = { type: `windmill`, x: 17, z: 22, rotation: -Math.PI / 2 };
var ef = { x: 11, z: -71, r: 6.5 };
var tf = { type: `house`, x: 20.5, z: 80, rotation: -1.22 };
var nf = Kd({
  x: -12.4,
  z: 79.2,
  r: 6.5,
  level: 1.2,
  waves: [
    [2, 1.2, 0.1],
    [3, 2.6, 0.07],
    [5, 0.5, 0.025],
  ],
  colours: [`#c3e2a4`, `#63b795`, `#2a8079`],
});
var rf = [
  [-6.75, 79.2, 4.7, 1.5],
  [-10.1, 79.2, 2.1, 2.9],
].map(([e, t, n, r]) => ({ x: e, z: t, width: n, depth: r, y: 1.6199999999999999 }));
var af = Qd - 15.2;
var of = [
  [0, Qd - 1.3, 1.7, 7.2],
  [2, Qd - 5.75, 5.7, 1.7],
  [4, Qd - 8.2, 1.7, 3.2],
  [2, Qd - 10.65, 5.7, 1.7],
  [0, af + 2.55, 1.7, 2.4],
  [0, af - 0.75, 4.4, 4.2],
].map(([e, t, n, r]) => ({ x: e, z: t, width: n, depth: r, y: -0.09999999999999998 }));
var sf = [
  [
    [46, 114],
    [30, 108],
    [16, 102],
    [6.5, 95],
    [1.2, 87],
    [0.6, 79],
    [3.4, 70],
    [4.6, 60],
    [2.2, 50],
    [0.6, 43],
    [2.8, 36],
    qd($d, 4.8, 9.6),
    qd($d, 4.8, 4.6),
  ],
  [
    [0.6, 41.5],
    [10, 39.5],
    [22, 39.5],
    [32, 33],
    [34, 20],
    [27, 5],
    [15, -1],
    [7, -8],
    [3, -19],
    [0, Qd + 7],
    [0, Qd + 2],
  ],
];
var cf = { type: `station`, x: 23.6, z: 40.7, rotation: 0.366 };
var lf = [[1, 84.6], [5, 84.6], [8.6, 83.2], qd(tf, 1.6, 7.6), qd(tf, 1.6, 5.6)];
var uf = [
  [0.7, 77.6],
  [-1.8, 78.3],
  [-4.5, 79.2],
];
var df = {
  meadow: {
    environment: `morning`,
    size: 400,
    limit: 150,
    chart: { x: 0, z: -4, width: 176, depth: 250, size: 320 },
    water: Xd,
    lake: Zd,
    island: ef,
    decks: of,
    terrace: { x: ef.x, z: ef.z, r: 2.6, y: 0.64 },
    ponds: [nf],
    jetty: rf,
    hills: [{ x: 0, z: 96, height: 2.6, radius: 38 }],
    rim: { from: 128, to: 198, height: 14, rough: 14 },
    paths: [
      ...sf.map((e) => ({ width: 1.05, points: e })),
      { width: 0.95, points: lf, quiet: !0 },
      { width: 0.75, points: uf, quiet: !0 },
    ],
    rail: {
      points: [
        [0, 47],
        [21, 44.5],
        [38, 35],
        [49, 17],
        [54, -10],
        [57.5, -41],
        [56.5, -72],
        [47, -98],
        [27, -115],
        [1, -121],
        [-25, -115],
        [-44, -98],
        [-53, -72],
        [-55, -42],
        [-56, -10],
        [-53, 18],
        [-42, 37],
        [-22, 46],
      ],
    },
    buildings: [
      $d,
      tf,
      cf,
      { type: `cottage`, x: -32, z: 30, rotation: 1.75 },
      { type: `cottage`, x: -26, z: -10, rotation: 1.2 },
    ],
    props: [
      { type: `walkway`, decks: of },
      { type: `walkway`, decks: rf, rails: !1 },
      { type: `tackle`, y: 1.6199999999999999, pail: [-9.42, 80.28], stool: [-9.4, 78.12] },
      { type: `board`, id: `pond`, x: -3.5, z: 77.2, rotation: 0.45 },
      { type: `shoal`, water: nf, fish: 7 },
      { type: `basketBoat`, x: 3.7, z: af + 0.4 },
      { type: `pavilion`, x: ef.x, z: ef.z, rotation: 0.4, clear: 3.1 },
      {
        type: `lotus`,
        beds: [
          [-4, Qd - 5, 5, 900],
          [1.9, Qd - 8.2, 2.4, 380],
          [8.5, Qd - 6, 5, 900],
          [-5, Qd - 13, 5, 800],
          [9, Qd - 13, 4.5, 560],
          [-13, Qd - 9, 7, 900],
          [17, Qd - 10, 7, 900],
          [ef.x - 8, ef.z + 4, 5, 420],
          [ef.x + 9, ef.z - 2, 6, 520],
          [-14, -78, 8, 700],
          [22, -84, 8, 700],
          [0, -96, 10, 700],
        ],
        clear: [
          [3.7, af + 0.4, 1.7],
          [-6.5, af - 3.5, 4.4],
          [1, af - 6.5, 4.5],
          [ef.x, ef.z, 5],
        ],
      },
      { type: `ducks`, x: -6.5, z: af - 3.5, radius: 3.2, ducklings: 4 },
      { type: `reeds`, clumps: 26, keepOff: [0, Qd, 13] },
      { type: `reeds`, water: nf, clumps: 7, keepOff: [-6, 79.2, 5] },
      {
        type: `lotus`,
        water: nf,
        afloat: !0,
        beds: [
          [-16.4, 82.4, 2.6, 170],
          [-15.6, 75.6, 2.4, 130],
          [-10.4, 84.2, 1.6, 60],
        ],
      },
      { type: `railway`, speed: 7.5, crossing: [1.3, 47], arrives: 14, station: [24.6, 43.3] },
      { type: `flagstones`, paths: [...sf, lf, uf] },
      { type: `milestone`, x: -1.5, z: 80, rotation: 0.35 },
      { type: `milestone`, x: 3.3, z: 41.6, rotation: -0.4, colour: `mint` },
      { type: `milestone`, x: 1.9, z: Qd + 8, rotation: 0.3, colour: `lilac` },
      {
        type: `kites`,
        kites: [
          {
            shape: `sao`,
            at: [-11, 50],
            height: 18.5,
            from: [-4.6, 86.5],
            colours: [`#f7a892`, `#ffe0a0`, `#b9a8e8`],
            size: 1.9,
          },
          {
            shape: `diamond`,
            at: [13, 60],
            height: 17.5,
            from: [9, 84],
            colours: [`#9ed6e0`, `#fff3da`, `#f9b8c6`],
            size: 1.35,
          },
          {
            shape: `diamond`,
            at: [1, 30],
            height: 25,
            from: [-17, 44],
            colours: [`#ffe0a0`, `#f7a892`, `#fff3da`],
            size: 1.5,
          },
          {
            shape: `sao`,
            at: [36, 34],
            height: 20,
            from: [29, 30],
            colours: [`#b9a8e8`, `#fff3da`, `#f9b8c6`],
            size: 1.7,
          },
          {
            shape: `sao`,
            at: [-6, -108],
            height: 23,
            from: [-12, -126],
            colours: [`#f9b8c6`, `#fff3da`, `#9ed6e0`],
            size: 2.3,
          },
        ],
      },
      { type: `bench`, x: 10.8, z: 78.2, rotation: -1.2 },
      { type: `bench`, x: -5.5, z: -33, rotation: 2.6 },
      { type: `fence`, from: [24, 66], to: [40, 60] },
      { type: `fence`, from: [-34, 70], to: [-20, 72] },
      // đồ vật đồng quê (props/farm.js)
      { type: `windpump`, x: -40, z: 66, rotation: 0.6, clear: 2.4, treeGap: 5 },
      { type: `windpump`, x: 42, z: 71, rotation: -0.9, clear: 2.4, treeGap: 5 },
      { type: `haystack`, x: -24, z: 23, scale: 1, rotation: 0.3, clear: 2.2, treeGap: 4 },
      { type: `haystack`, x: -20.5, z: 26.5, scale: 0.8, rotation: 1.4, clear: 1.8, treeGap: 4 },
      { type: `haystack`, x: -27, z: 19, scale: 0.7, rotation: 2.2, clear: 1.6, treeGap: 4 },
      { type: `scarecrow`, x: -16.5, z: 19, rotation: 0.4 },
      { type: `well`, x: -19, z: -5, rotation: 1.2, clear: 1.6, treeGap: 4 },
      { type: `balloon`, x: 5, z: -60, height: 34, radius: 30, speed: 0.012, phase: 0.6 },
      {
        type: `balloon`,
        x: -10,
        z: 30,
        height: 44,
        radius: 45,
        speed: -0.009,
        phase: 2.8,
        scale: 0.85,
        colours: [`#7ec4a4`, `#ffe08a`],
      },
      {
        type: `rocks`,
        scattered: 46,
        clusters: [
          [-7.5, 88, 0.8],
          [8.6, 79, 0.6],
          [5.6, 56, 0.6],
          [9.5, 1.5, 0.6],
          [-3.2, -5, 0.7],
          [10, -14, 0.75],
          [-7.5, -27, 0.6],
          [6.8, -31, 0.5],
        ],
      },
    ],
    trees: [
      [`sunny`, -24, 60, 1.1],
      [`green`, 25, 60, 1.15],
      [`deep`, -15, 70, 0.95],
      [`sunny`, 16, 66, 0.9],
      [`bamboo`, 35, 76, 0.85],
      [`green`, -22, 36, 0.9],
      [`sunny`, -18, 60, 1],
      [`deep`, 34, 93, 1.2],
      [`bamboo`, -21, 82, 1],
      ...[
        [-38, 55],
        [-31, 56.5],
        [-24, 57],
        [28, 51],
        [34.5, 47.5],
        [40, 43],
      ].map(([e, t], n) => [`poplar`, e, t, 0.82 + (n % 3) * 0.09]),
      [`green`, 30, 25, 1.1],
      [`bamboo`, 29, 13, 1.1],
      [`deep`, 19.5, 8, 1.2],
      [`bamboo`, 25, 34, 0.9],
      [`deep`, -11, 9, 1.1],
      [`green`, 36, 18, 1.2],
      [`sunny`, -9, -1, 1.05],
      [`green`, -17, -13, 1.05],
      [`bamboo`, 19, -15, 1],
      [`willow`, -15, Qd + 5, 1.15],
      [`willow`, 19, Qd + 6.5, 1.2],
      [`sunny`, -27, -22, 1.1],
      [`willow`, -34, Qd - 4, 1.2],
      [`bamboo`, -24, -31, 1.05],
      [`sunny`, -38, 12, 1.25],
      [`green`, -64, 34, 1.25],
      [`sunny`, 44, 58, 1.3],
      [`green`, 62, 4, 1.3],
      [`deep`, -62, -2, 1.3],
      [`willow`, 46, -46, 1.2],
      [`willow`, -14, -112, 1.2],
    ],
    scatter: [
      {
        species: [
          [`sunny`, 0.36],
          [`green`, 0.3],
          [`deep`, 0.18],
          [`poplar`, 0.08],
          [`bamboo`, 0.08],
        ],
        count: 44,
        tries: 900,
        gap: 13,
        scale: [0.78, 0.3],
        at: (e) => [(e() - 0.5) * 230, -45 + e() * 175],
        ok: (e, t, n) =>
          n.pathDistance(e, t) >= (t < 12 ? 13 : 16) &&
          n.buildingGap(e, t) >= 0 &&
          Zd.distance(e, t) >= 8 &&
          nf.distance(e, t) >= 5 &&
          !(t > 80 && e > -20 && e < 24),
      },
      {
        species: [
          [`sunny`, 0.4],
          [`green`, 0.32],
          [`deep`, 0.2],
          [`poplar`, 0.08],
        ],
        count: 330,
        tries: 6e3,
        gap: 5.5,
        detail: `low`,
        scale: (e, t) => [t < -95 ? 0.8 : 1, 0.5],
        at: (e) => {
          let t = e() * Math.PI * 2,
            n = 96 + 100 * e() ** 0.8;
          return [Math.cos(t) * n, Math.sin(t) * n];
        },
        ok: (e, t) => Zd.distance(e, t) >= 7,
        skip: (e, t) => (t < -95 ? 0.62 : 0),
      },
      ...[
        [-27, -129, 10],
        [19, -130, 8],
        [33, -126, 9],
        [-46, -118, 7],
        [56, -108, 8],
      ].map(([e, t, n]) => ({
        species: `conifer`,
        count: n,
        tries: 80,
        gap: 1.8,
        scale: [0.55, 0.3],
        at: (n) => [e + (n() - 0.5) * 15, t + (n() - 0.5) * 11],
        ok: (e, t) => Zd.distance(e, t) >= 3.5,
      })),
      { species: `willow`, fixed: [[ef.x + 4.2, ef.z - 1.4, 0.72]] },
      {
        species: `bush`,
        fixed: [
          [ef.x - 3.9, ef.z - 1.2, 0.8],
          [ef.x + 3.6, ef.z + 1.4, 0.7],
          [ef.x - 2.6, ef.z + 2.6, 0.55],
        ],
      },
      {
        species: `bush`,
        fixed: [
          [-20.4, 88.5, 1.1],
          [18.5, 90, 1.1],
          [1.2, 2.5, 1.5],
          [-1.8, -12, 1.2],
          [7.4, -13.5, 1.1],
          [-5.5, -24, 1],
          [14, 42.5, 1],
        ],
      },
      {
        species: `bush`,
        count: 70,
        tries: 1500,
        scale: [0.8, 0.8],
        at: (e) => [(e() - 0.5) * 220, -55 + e() * 180],
        ok: (e, t, n) =>
          n.pathDistance(e, t) >= 5 &&
          !(e > -22 && e < 8 && t > 8 && t < 46) &&
          n.clearMask(e, t) <= 0.05 &&
          Zd.distance(e, t) >= 3 &&
          nf.distance(e, t) >= 2.5 &&
          n.heightAt(e, t) >= -0.19999999999999996,
      },
    ],
    flowers: [
      [-10, 92, 7, 1500, `violet violet pink`],
      [-17, 86, 8, 1500, `pink cream`],
      [-20, 96, 8, 1200, `cream`],
      [10, 92, 7, 1300, `cream cream pink`],
      [17, 88, 7, 1100, `violet`],
      [6, 100, 5, 420, `pink`],
      [-5, 106, 7, 300, `cream violet`],
      [-10, 76, 6, 1e3, `cream cream butter`],
      [-8, 67, 7, 1300, `violet`],
      [12, 72, 7, 1200, `pink pink cream`],
      [14, 60, 8, 1500, `violet violet cream`],
      [-9, 55, 6, 800, `pink cream`],
      [10, 52, 5, 500, `cream`],
      [24, 53, 8, 1200, `pink`],
      [-8, 43, 6, 900, `cream daisy`],
      [-12, 50, 6, 900, `pink cream`],
      [13, 43.5, 4, 620, `violet cream`],
      [1, 26, 8, 470, `violet violet cream`],
      [-3, 19, 8, 380, `cream butter`],
      [7, 33, 4, 900, `pink pink cream`],
      [13, 34, 4, 620, `daisy`],
      [5, 16, 6, 330, `violet cream`],
      [11, 11, 6, 1500, `pink violet`],
      [-8, 30, 7, 260, `cream violet`],
      [3, 7, 5, 700, `cream butter`],
      [15, 3, 6, 1100, `violet`],
      [13, -11, 8, 2e3, `pink pink cream`],
      [-8, -10, 8, 1500, `violet cream`],
      [9, -19, 6, 1400, `cream daisy`],
      [12, -25, 5, 900, `violet`],
      [-9, Qd + 9, 7, 1300, `pink cream`],
      [7, Qd + 8, 5, 800, `cream`],
      [14, Qd + 9, 8, 1500, `violet pink cream`],
      [-19, Qd + 10, 7, 1e3, `violet`],
      [-27, Qd + 16, 10, 1500, `pink cream`],
    ],
    wildClumps: 520,
    hero: `child`,
    companions: [`corgi`],
    lawns: [
      { x: -4, z: 91.6, radius: 2.4 },
      { x: 4.8, z: 94.5, radius: 1.6 },
      { x: -2.2, z: 95, radius: 1.8 },
    ],
    // NPC đứng yên: type là reader, mochi hoặc mushroom (xem jh trong characters/models.js).
    // yaw: hướng nhìn khi không có ai gần. turns: quay mặt về phía người chơi khi cách dưới 7 m.
    // Người chơi bắt đầu quanh (1.4, 98) trên đỉnh đồi; nhớ thêm một lawn để cỏ không che NPC.
    residents: [
      { type: `reader`, x: -4.4, z: 90.5, yaw: 0.45, turns: !0 },
      { type: `mochi`, x: 4.8, z: 94.5, yaw: -0.77 },
      { type: `mushroom`, x: -2.2, z: 95, yaw: 0.88 },
    ],
    areas: [
      {
        id: `pond`,
        at: [-25, 70],
        bloom: { shade: `rgba(16, 92, 92, .5)`, flowers: [`lotus`, `daisy`, `butter`] },
        contains: (e, t) => nf.distance(e, t) < 2.4,
      },
      {
        id: `house`,
        at: [31, 69],
        bloom: { shade: `rgba(116, 62, 70, .5)`, flowers: [`pink`, `cream`, `violet`] },
        contains: (e, t) => Math.hypot(e - tf.x, t - tf.z) < 10.5,
      },
      {
        id: `station`,
        at: [36, 47],
        bloom: { shade: `rgba(40, 88, 84, .5)`, flowers: [`daisy`, `butter`, `cream`] },
        contains: (e, t) => Math.hypot(e - cf.x, t - cf.z) < 9,
      },
      {
        id: `home`,
        at: [19, 11],
        bloom: { shade: `rgba(120, 78, 24, .5)`, flowers: [`sunflower`, `cream`, `butter`] },
        contains: (e, t) => Math.hypot(e - $d.x, t - $d.z) < 19,
      },
      {
        id: `island`,
        bloom: { shade: `rgba(112, 66, 40, .5)`, flowers: [`lotus`, `butter`, `pink`] },
        contains: (e, t) => Math.hypot(e - ef.x, t - ef.z) < 5.4,
      },
      {
        id: `lake`,
        at: [3, -82],
        bloom: { shade: `rgba(14, 82, 74, .52)`, flowers: [`lotus`, `cream`, `pink`] },
        contains: (e, t) => Zd.distance(e, t) < 12,
      },
      {
        id: `hill`,
        at: [-20, 104],
        bloom: { shade: `rgba(30, 84, 120, .5)`, flowers: [`daisy`, `violet`, `butter`] },
        contains: (e, t) => t > 66,
      },
    ],
    film: {
      length: 60,
      logoUntil: 2.7,
      cards: [
        [3.7, 7.2, `hill`],
        [25.4, 28.9, `home`],
        [45.4, 49, `lake`],
      ],
      route: [
        [1.4, 98],
        [1.6, 91],
        [0.4, 83],
        [-0.2, 72],
        [0.6, 60],
        [1.5, 51],
        [1.2, 46],
        [0.9, 42],
        [2.4, 37.5],
        [5.2, 31],
        [5.8, 23],
        [5.2, 15],
        [4, 7],
        [4.4, -2],
        [4.8, -11],
        [2.8, -20],
        [0.3, Qd + 7],
        [0, Qd + 2],
        [0, Qd - 4.2],
        [0.9, Qd - 5.7],
        [3.1, Qd - 5.8],
        [4, Qd - 6.9],
        [4, Qd - 9.4],
        [3.1, Qd - 10.6],
        [0.9, Qd - 10.7],
        [0, Qd - 11.9],
        [0, af + 1],
        [0.2, af - 1.9],
      ],
      walk: [
        [0, 98],
        [2.5, 97.9],
        [4, 94.5],
        [8, 84],
        [12, 72.5],
        [16, 60.5],
        [20, 48.5],
        [22, 43],
        [24, 37.5],
        [26, 32.5],
        [28, 28.5],
        [30, 25],
        [32, 21.5],
        [34, 16],
        [36, 8.5],
        [38, 1.5],
        [40, -5.5],
        [43.5, -20],
        [45.4, Qd + 5.6],
        [46.6, Qd + 1.6],
        [53.2, af - 1.88],
        [60, af - 1.9],
      ],
      dog: [
        [0, 0.15, -1.5],
        [2.4, 0.15, -1.5],
        [4.4, 1.5, -1.15],
        [24, 1.5, -1.15],
        [26.5, 2.6, 0.1],
        [35, 2.6, 0.1],
        [37, 1.3, -1.2],
        [44.6, 1.3, -1.1],
        [46.2, 1.9, 0],
        [52.2, 1.9, 0],
        [54, 0.1, 0.95],
        [60, 0.1, 0.95],
      ],
      camera: [
        [0, 0.33, 0.62, 7, -2.6, 13.2, 32],
        [0.9, 0.33, 0.66, 7, -2.2, 12.8, 32],
        [2.2, 0.34, 0.74, 8, -0.6, 12.4, 32],
        [3.4, 0.38, 0.74, 11, 3, 13.5, 32],
        [5.2, 0.46, 0.64, 20, 17, 17, 32],
        [8, 0.49, 0.6, -10, 27, 19, 32],
        [11.5, 0.5, 0.6, -30, 25, 19, 32],
        [14.5, 0.5, 0.64, -16, 17, 18, 32],
        [17.5, 0.48, 0.68, 12, 10, 17, 33],
        [20.5, 0.5, 0.64, 30, 17, 17, 33],
        [23.2, 0.52, 0.66, 46, 13, 19, 32],
        [26, 0.5, 0.79, 62, -1.6, 18.4, 33],
        [28, 0.52, 0.82, 76, -2.6, 19.8, 33],
        [30, 0.58, 0.82, 88, -2.6, 21, 33],
        [32, 0.64, 0.825, 90, -2.4, 20.8, 33],
        [34, 0.6, 0.79, 70, -2, 17, 33],
        [36, 0.645, 0.69, 27, 5, 15.5, 33],
        [38, 0.52, 0.6, 6, 22, 19, 32],
        [40.5, 0.5, 0.6, -16, 27, 19, 32],
        [43.5, 0.5, 0.62, -10, 25, 19, 32],
        [46, 0.555, 0.605, 13, 30, 20, 32],
        [48, 0.515, 0.575, 1, 37, 20, 32],
        [50, 0.52, 0.56, 4, 44, 20, 32],
        [52, 0.5, 0.685, 9, 10, 14.6, 33],
        [54, 0.56, 0.71, -14, 3, 15, 33],
        [56, 0.66, 0.73, -104, 5, 14.5, 33],
        [58, 0.66, 0.73, -140, 3.4, 14.2, 33],
        [60, 0.66, 0.73, -158, 2.6, 14, 33],
      ],
    },
  },
  cliff: Gd,
};
var ff = new URLSearchParams(location.search).get(`map`);
var pf = Object.hasOwn(df, ff) ? ff : `meadow`;
var K = df[pf];
