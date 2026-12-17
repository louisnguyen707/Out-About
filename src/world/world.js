// Thế giới: lưới độ cao địa hình, mặt nước, sàn gỗ, va chạm, bản đồ mặt nạ (đường, cỏ, hoa).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var mf = t({
  GRID: () => xf,
  HALF: () => Sf,
  WATER_Y: () => Cf,
  WORLD: () => bf,
  aloft: () => Yf,
  areaAt: () => bp,
  buildingGap: () => gp,
  buildings: () => Af,
  clearMask: () => ap,
  cleared: () => _p,
  curve: () => wf,
  deckAt: () => Bf,
  filmRoute: () => xp,
  groundAt: () => Jf,
  heightAt: () => Lf,
  heightTex: () => Xf,
  heights: () => Nf,
  houseAt: () => qf,
  inBuilding: () => vp,
  lanes: () => Df,
  maskTex: () => np,
  onDeck: () => Vf,
  outOfReach: () => pp,
  pathDistance: () => hp,
  pathMask: () => ip,
  rides: () => Gf,
  sandMask: () => op,
  shoreDistance: () => sp,
  standable: () => yp,
  track: () => Ff,
  trackDistance: () => fp,
  waterDistance: () => dp,
  waterLevel: () => cp,
  waters: () => yf,
  wet: () => lp,
});
var { lake: hf, island: gf, land: _f } = K;
var vf = K.ponds ?? [];
var yf = [hf, ...vf].filter(Boolean);
var bf = K.size;
var xf = K.size;
var Sf = bf / 2;
var Cf = K.water;
var wf = (e) => {
  let t = new CatmullRomCurve3(
    e.map(([e, t]) => new Vector3(e, 0, t)),
    !1,
    `catmullrom`,
    0.5,
  );
  return ((t.arcLengthDivisions = 600), t);
};
var Tf = K.paths.map((e) => ({ width: e.width, quiet: e.quiet, curve: wf(e.points) }));
var Ef = wf(K.film.route);
var Df = Tf.map(({ width: e, curve: t }) => ({
  width: e,
  points: t.getSpacedPoints(Math.ceil(t.getLength() / 2)).map((e) => [e.x, e.z]),
}));
function Of(e, t) {
  let n = (Ru(e / 90 + 3.7, t / 90 + 1.3, 3) - 0.5) * 4;
  n += (Ru(e / 22 + 9.1, t / 22 + 4.4, 2) - 0.5) * 0.6;
  for (let r of K.hills)
    n += r.height * Math.exp(-((e - r.x) ** 2 + (t - r.z) ** 2) / (2 * r.radius * r.radius));
  let r = zu(K.rim.from, K.rim.to, Math.hypot(e, t));
  return n + r * r * (K.rim.height + K.rim.rough * Ru(e / 60 + 20, t / 60 + 20, 3));
}
var kf = _f?.height ?? Of;
var Af = K.buildings.map((e) => ({ ...e, spec: Ld[e.type], y: kf(e.x, e.z) }));
function jf(e, t) {
  let n = kf(e, t);
  for (let r of Af) r.spec.level && (n = U(n, r.y, 1 - zu(...r.spec.level, Math.hypot(e - r.x, t - r.z))));
  for (let { level: r, distance: i } of vf) {
    let a = i(e, t);
    a < 6 && (n = U(n, a > 0 ? r + 0.22 * a : Math.max(r + 0.4 * a, r - 1.5), 1 - zu(1.2, 6, a)));
  }
  if (!hf) return n;
  let r = hf.distance(e, t),
    i = r > 0 ? Cf + 0.2 * r : Math.max(Cf + 0.25 * r, Cf - 3.2);
  n = U(n, i, 1 - zu(3, 16, r));
  let a = Math.hypot(e - gf.x, (t - gf.z) * 1.3) / gf.r;
  return a < 1.6 ? Math.max(n, Cf + 0.95 * (1 - a * a)) : n;
}
var Mf = xf + 1;
var Nf = new Float32Array(Mf * Mf);
for (let e = 0; e < Mf; e++) for (let t = 0; t < Mf; t++) Nf[e * Mf + t] = jf(-Sf + t, -Sf + e);
var Pf = new Float32Array(Nf.length).fill(1 / 0);
var Ff = K.rail ? Yd(K.rail.points, (e, t) => Math.max(jf(e, t), Cf + 0.75)) : null;
if (Ff) {
  let e = new Float32Array(Nf.length);
  for (let t = 0; t < Ff.length; t += 0.5) {
    let n = Ff.at(t);
    for (let t = Math.floor(n.z + Sf) - 9; t <= n.z + Sf + 9; t++)
      for (let r = Math.floor(n.x + Sf) - 9; r <= n.x + Sf + 9; r++) {
        let i = Math.hypot(r - Sf - n.x, t - Sf - n.z),
          a = t * Mf + r;
        i < Pf[a] && ([Pf[a], e[a]] = [i, n.y]);
      }
  }
  for (let t = 0; t < Nf.length; t++) Pf[t] < 9 && (Nf[t] = U(e[t], Nf[t], zu(2.9, 9, Pf[t])));
}
for (let e of Af) e.spec.beside === `track` && (e.y = Ff.at(Ff.nearest(e.x, e.z)).y);
function If(e, t, n) {
  let r = H(t + Sf, 0, bf - 0.001),
    i = H(n + Sf, 0, bf - 0.001),
    a = Math.floor(r),
    o = Math.floor(i),
    s = r - a,
    c = i - o,
    l = o * Mf + a,
    u = e[l],
    d = e[l + 1],
    f = e[l + Mf],
    p = e[l + Mf + 1];
  return u + (d - u) * s + (f - u) * c + (u - d - f + p) * s * c;
}
var Lf = (e, t) => If(Nf, e, t);
var Rf = ({ x: e, z: t, r: n, width: r, depth: i, y: a }, o) => ({
  x: e,
  z: t,
  r: n,
  width: r,
  z0: t + i / 2,
  z1: t - i / 2,
  y: a,
  open: o,
});
var zf = [
  ...(K.decks ?? []).map((e) => Rf(e, !1)),
  ...(K.jetty ?? []).map((e) => Rf(e, !0)),
  ...(K.terrace ? [Rf(K.terrace, !0)] : []),
];
var Bf = (e, t) =>
  zf.find((n) =>
    n.r ? Math.hypot(e - n.x, t - n.z) < n.r : Math.abs(e - n.x) < n.width / 2 && t < n.z0 && t > n.z1,
  );
var Vf = (e, t) => !!Bf(e, t);
var Hf = 0.45;
var Uf = 1.3;
var Wf = Af.filter((e) => e.spec.floors);
var Gf = [];
var Kf = (e, t, n) =>
  e.r ? Math.hypot(t - e.x, n - e.z) <= e.r : t >= e[0] && t <= e[2] && n >= e[1] && n <= e[3];
var qf = (e, t) =>
  Wf.find((n) => {
    let [r, i] = Jd(n, e, t);
    return n.spec.inside.some((e) => Kf(e, r, i));
  });
function Jf(e, t, n = -1 / 0) {
  let r = Lf(e, t),
    i = Bf(e, t),
    a = i ? Math.max(r, i.y) : Ff && If(Pf, e, t) < 1.3 ? r + 0.22 : r;
  for (let r of Wf) {
    let [i, o] = Jd(r, e, t);
    if (Math.hypot(i, o) > 9) continue;
    let { floors: s, stairs: c } = r.spec,
      l = s.filter(({ on: e }) => Kf(e, i, o)).map(({ y: e }) => e);
    c && Kf(c.box, i, o) && l.push(c.y(i));
    for (let e of l) r.y + e > a && r.y + e <= n + Hf && (a = r.y + e);
  }
  for (let r of Gf) {
    let i = r.surface(e, t);
    i !== null && i > a && i <= n + Hf && (a = i);
  }
  return a;
}
var Yf = ({ x: e, z: t, ground: n, swimming: r }) => Vf(e, t) || (!r && n - Lf(e, t) > 0.25);
var Xf = new DataTexture(Uint16Array.from(Nf, DataUtils.toHalfFloat), Mf, Mf, RedFormat, HalfFloatType);
((Xf.magFilter = Xf.minFilter = LinearFilter), (Xf.needsUpdate = !0));
var Zf = 1024;
var Qf = document.createElement(`canvas`);
Qf.width = Qf.height = Zf;
function $f(e) {
  let t = Zf / bf,
    n = (e, t) => [(e / bf + 0.5) * Zf, (t / bf + 0.5) * Zf],
    r = (t) => {
      (e.beginPath(), t.forEach(([t, r], i) => (i ? e.lineTo(...n(t, r)) : e.moveTo(...n(t, r)))));
    },
    i = (e, t) =>
      Array.from({ length: 181 }, (n, r) => {
        let i = (r / 180) * Math.PI * 2,
          a = e.radius(i) + t;
        return [e.x + Math.cos(i) * a, e.z + Math.sin(i) * a];
      }),
    a = (t, n, i) => {
      ((e.filter = `blur(${i}px)`), (e.fillStyle = n), r(t), e.closePath(), e.fill(), (e.filter = `none`));
    },
    o = (r) => {
      ((e.globalCompositeOperation = `source-over`),
        (e.filter = `blur(2px)`),
        (e.fillStyle = `#000`),
        e.beginPath(),
        e.ellipse(...n(gf.x, gf.z), (gf.r - r) * t, ((gf.r - r) / 1.3) * t, 0, 0, Math.PI * 2),
        e.fill(),
        (e.filter = `none`),
        (e.globalCompositeOperation = `lighter`));
    };
  ((e.fillStyle = `#000`),
    e.fillRect(0, 0, Zf, Zf),
    (e.globalCompositeOperation = `lighter`),
    (e.lineCap = e.lineJoin = `round`));
  for (let { curve: n, width: i } of Tf) {
    let a = Math.ceil(n.getLength()),
      o = Array.from({ length: a + 1 }, (e, t) => n.getPointAt(t / a)).map((e) => [e.x, e.z]);
    for (let [n, a] of [
      [1.9, 0.14],
      [1.5, 0.2],
      [1.15, 0.3],
      [0.8, 0.45],
      [0.45, 0.5],
    ])
      ((e.strokeStyle = `rgba(255,0,0,${a})`), (e.lineWidth = i * n * t), r(o), e.stroke());
  }
  hf && (a(i(hf, 0.5), `rgb(0,255,0)`, 2), o(0.7));
  for (let e of vf) a(i(e, 0.3), `rgb(0,255,0)`, 1.5);
  for (let e of Af)
    e.spec.noGrass &&
      a(
        e.spec.noGrass.map(([t, n]) => qd(e, t, n)),
        `rgb(0,255,0)`,
        2,
      );
  hf && (a(i(hf, 2.4), `rgb(0,0,255)`, 4), o(0.9));
  for (let e of vf) a(i(e, 0.75), `rgb(0,0,255)`, 2);
  for (let { x: r, z: i, radius: a } of K.lawns ?? []) {
    let o = e.createRadialGradient(...n(r, i), 0, ...n(r, i), a * t);
    (o.addColorStop(0.45, `rgb(0,82,0)`),
      o.addColorStop(1, `rgb(0,0,0)`),
      (e.fillStyle = o),
      e.fillRect(...n(r - a, i - a), a * 2 * t, a * 2 * t));
  }
  Ff &&
    ((e.strokeStyle = `rgb(0,255,0)`),
    (e.lineWidth = 3.4 * t),
    r([...Ff.samples, Ff.samples[0]].map((e) => [e.x, e.z])),
    e.stroke());
  for (let { x: r, z: i, clear: a } of K.props)
    a && ((e.fillStyle = `rgb(0,255,0)`), e.beginPath(), e.arc(...n(r, i), a * t, 0, Math.PI * 2), e.fill());
  if (
    (K.stream &&
      ((e.strokeStyle = `rgb(0,255,0)`),
      (e.lineWidth = (K.stream.width + 0.5) * t),
      r(
        wf(K.stream.points)
          .getSpacedPoints(120)
          .map((e) => [e.x, e.z]),
      ),
      e.stroke()),
    _f)
  ) {
    e.globalCompositeOperation = `source-over`;
    let t = new Path2D();
    t.rect(0, 0, Zf, Zf);
    let r = new Path2D();
    (_f.outline(-0.8).forEach(([e, t], i) => (i ? r.lineTo(...n(e, t)) : r.moveTo(...n(e, t)))),
      r.closePath(),
      t.addPath(r),
      (e.fillStyle = `rgb(0,255,0)`),
      e.fill(t, `evenodd`));
  }
}
var ep = Qf.getContext(`2d`, { willReadFrequently: !0 });
$f(ep);
var tp = ep.getImageData(0, 0, Zf, Zf).data;
var np = new CanvasTexture(Qf);
((np.flipY = !1),
  (np.colorSpace = ``),
  (np.generateMipmaps = !1),
  (np.minFilter = np.magFilter = LinearFilter));
var rp = (e, t, n) => {
  let r = H(Math.floor((e / bf + 0.5) * Zf), 0, 1023);
  return tp[(H(Math.floor((t / bf + 0.5) * Zf), 0, 1023) * Zf + r) * 4 + n] / 255;
};
var ip = (e, t) => rp(e, t, 0);
var ap = (e, t) => rp(e, t, 1);
var op = (e, t) => rp(e, t, 2);
var sp = (e, t) => yf.reduce((n, r) => Math.min(n, r.distance(e, t)), 1 / 0);
var cp = (e, t) => yf.find((n) => n.distance(e, t) < 2 && Lf(e, t) < n.level)?.level ?? -1 / 0;
var lp = (e, t) => !Bf(e, t) && cp(e, t) - Lf(e, t) > 0.12;
var up = K.stream?.points.at(-1);
var dp = (e, t) =>
  Math.min(
    hf?.distance(e, t) ?? 1 / 0,
    ...vf.map((n) => n.distance(e, t) + 17),
    up ? Math.hypot(e - up[0], t - up[1]) - 14 : 1 / 0,
  );
var fp = Ff?.distance ?? (() => 1 / 0);
var pp = (e, t) => Math.hypot(e, t) > K.limit || (_f?.distance(e, t) ?? 1) < 0.35;
var mp = [Ef, ...Tf.filter((e) => !e.quiet).map((e) => e.curve)].flatMap((e) =>
  Array.from({ length: 81 }, (t, n) => e.getPointAt(n / 80)),
);
function hp(e, t) {
  let n = 1 / 0;
  for (let r of mp) n = Math.min(n, Math.hypot(r.x - e, r.z - t));
  return n;
}
var gp = (e, t) => Math.min(...Af.map((n) => Math.hypot(e - n.x, t - n.z) - (n.spec.treeGap ?? 0)));
var _p = (e, t) => Af.some((n) => Math.hypot(e - n.x, t - n.z) < (n.spec.clearing ?? 0));
var vp = (e, t, n) =>
  Af.some((r) => {
    let [i, a] = Jd(r, e, t);
    if (Math.hypot(i, a) > 12) return !1;
    let o = n === void 0 ? 0 : n - r.y,
      { solid: s, round: c = [], stairs: l } = r.spec;
    return (l && Kf(l.box, i, a) && o + Hf < l.y(i)) ||
      c.some(({ x: e, z: t, from: n = 0, to: r, until: s = 1 / 0, high: c = 1 / 0 }) => {
        let l = Math.hypot(i - e, a - t);
        return l > n && l < r && i < s && o + Hf < c;
      })
      ? !0
      : s.some(
          ([e, t, n, r, s = -1 / 0, c = 1 / 0]) =>
            i > e && i < n && a > t && a < r && o + Uf > s && o + Hf < c,
        );
  });
var yp = (e, t, n) => Vf(e, t) || !(pp(e, t) || vp(e, t, n));
var bp = (e, t) => K.areas.find((n) => n.contains(e, t)) ?? null;
var xp = Ef;
