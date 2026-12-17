// Hình dạng từng loại cây: lá rộng, lá kim, bụi, bạch dương, liễu…
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function Ev(e, t, n = 7, r = 9) {
  let i = new CatmullRomCurve3(e),
    a = [],
    o = [],
    s = [],
    c = new Vector3(),
    l = new Vector3(),
    u = new Vector3(1, 0, 0.3).normalize(),
    d = new Vector3(),
    f = new Vector3();
  for (let e = 0; e <= r; e++) {
    let s = e / r;
    (i.getPoint(s, c),
      i.getTangent(s, l),
      d.crossVectors(l, u).normalize(),
      f.crossVectors(d, l).normalize());
    let p = s * (t.length - 1),
      m = Math.min(t.length - 2, Math.floor(p)),
      h = t[m] + (t[m + 1] - t[m]) * (p - m);
    for (let e = 0; e < n; e++) {
      let t = (e / n) * Math.PI * 2,
        r = Math.cos(t),
        i = Math.sin(t),
        s = f.x * r + d.x * i,
        l = f.y * r + d.y * i,
        u = f.z * r + d.z * i;
      (a.push(c.x + s * h, c.y + l * h, c.z + u * h), o.push(s, l, u));
    }
  }
  for (let e = 0; e < r; e++)
    for (let t = 0; t < n; t++) {
      let r = e * n + t,
        i = e * n + ((t + 1) % n),
        a = r + n,
        o = i + n;
      s.push(r, i, a, i, o, a);
    }
  let p = new BufferGeometry();
  return (
    p.setAttribute(`position`, new Uint8ClampedBufferAttribute(a, 3)),
    p.setAttribute(`normal`, new Uint8ClampedBufferAttribute(o, 3)),
    p.setIndex(s),
    p
  );
}
function Dv(e, { x: t, z: n, scale: r = 1, species: i, lowDetail: a = !1 }) {
  let o = e.rng,
    s = Lf(t, n),
    c = (4.6 + o() * 1.5) * r,
    l = (o() - 0.5) * 1.6 * r,
    u = (o() - 0.5) * 1.6 * r,
    d = (e, t, n) => new Vector3(e, t, n),
    f = d(t + l, s + c, n + u);
  e.addWood(
    t,
    n,
    Ev(
      [
        d(t, s - 0.4, n),
        d(t + l * 0.2, s + c * 0.34, n + u * 0.2),
        d(t + l * 0.65, s + c * 0.7, n + u * 0.65),
        f,
      ],
      [0.46 * r, 0.3 * r, 0.24 * r, 0.17 * r],
      a ? 5 : 8,
      a ? 4 : 9,
    ),
  );
  let p = d(f.x, f.y + 0.9 * r, f.z),
    m = { lowDetail: a };
  e.addBlob(p.x, p.y + 0.7 * r, p.z, 2.3 * r, p, i, m);
  let h = a ? 3 : 5 + Math.floor(o() * 2),
    g = o() * 6.28;
  for (let f = 0; f < h; f++) {
    let _ = g + (f / h) * Math.PI * 2 + (o() - 0.5) * 0.5,
      v = (1.9 + o() * 0.6) * r,
      y = p.x + Math.cos(_) * v,
      b = p.y + (o() - 0.62) * 1.3 * r,
      x = p.z + Math.sin(_) * v;
    if ((e.addBlob(y, b, x, (1.45 + o() * 0.6) * r, p, i, m), !a && f < 2)) {
      let i = d(t + l * 0.5, s + c * 0.6, n + u * 0.5);
      e.addWood(
        t,
        n,
        Ev(
          [i, d((i.x + y) / 2, (i.y + b) / 2 - 0.2 * r, (i.z + x) / 2), d(y, b, x)],
          [0.15 * r, 0.11 * r, 0.07 * r],
          5,
          4,
        ),
      );
    }
  }
  (a || e.addBlob(p.x + (o() - 0.5) * r, p.y + 2 * r, p.z + (o() - 0.5) * r, 1.4 * r, p, i, m),
    e.stems.push({ x: t, z: n, r: 0.6 * r }));
}
function Ov(e, { x: t, z: n, scale: r = 1, species: i }) {
  let a = e.rng,
    o = Lf(t, n),
    s = (9 + a() * 4) * r,
    c = (e, t, n) => new Vector3(e, t, n);
  e.addWood(
    t,
    n,
    Ev([c(t, o - 0.3, n), c(t, o + s * 0.5, n), c(t, o + s * 0.9, n)], [0.3 * r, 0.2 * r, 0.08 * r], 5, 3),
  );
  let l = c(t, o + s * 0.5, n);
  for (let a = 0; a < 4; a++) {
    let c = a / 3,
      u = (2.3 - 1.5 * c) * r,
      d = o + s * (0.3 + 0.62 * c);
    e.addBlob(t, d, n, u, l, i, { lowDetail: !0, density: 0.9, cardSize: u * 1.5 });
  }
  e.stems.push({ x: t, z: n, r: 0.4 * r });
}
function kv(e, { x: t, z: n, scale: r = 1, species: i = `bush`, blooms: a = null }) {
  let o = e.rng,
    s = Lf(t, n),
    c = 2 + Math.floor(o() * 3),
    l = new Vector3(t, s + 0.2 * r, n);
  for (let u = 0; u < c; u++) {
    let c = o() * 6.28,
      d = (u ? 0.35 + o() * 0.4 : 0) * r,
      f = (0.55 + o() * 0.3) * r,
      p = t + Math.cos(c) * d,
      m = n + Math.sin(c) * d,
      h = s + f * 0.55;
    if ((e.addBlob(p, h, m, f, l, i, { lowDetail: !0, density: 1.5, cardSize: f * 1.35, bottom: -0.2 }), a)) {
      let t = 12 + Math.floor(o() * 5);
      for (let n = 0; n < t; n++) {
        let t = o() * 6.28,
          n = 0.1 + Math.sqrt(o()) * 0.95,
          i = Math.sqrt(1 - n * n * 0.8),
          s = Math.cos(t) * n,
          c = Math.sin(t) * n;
        e.addCard(
          p + s * f * 1.02,
          h + i * f * 0.98,
          m + c * f * 1.02,
          s * 0.5,
          0.7 + i * 0.3,
          c * 0.5,
          (0.42 + o() * 0.2) * r,
          a[o() < 0.65 ? 0 : 1],
        );
      }
    }
  }
}
function Av(e, { x: t, z: n, scale: r = 1, species: i, lowDetail: a = !1 }) {
  let o = e.rng,
    s = Lf(t, n),
    c = (10.5 + o() * 3) * r,
    [l, u] = [(o() - 0.5) * 0.7 * r, (o() - 0.5) * 0.7 * r],
    d = (e) => new Vector3(t + l * e, s + c * e, n + u * e);
  e.addWood(t, n, Ev([d(-0.03), d(0.3), d(0.85)], [0.3 * r, 0.2 * r, 0.06 * r], a ? 5 : 7, 4));
  let f = d(0.55),
    p = a ? 5 : 7;
  for (let t = 0; t < p; t++) {
    let n = t / (p - 1),
      s = (0.75 + 0.62 * Math.sin(Math.PI * (0.16 + n * 0.74))) * r,
      c = d(0.2 + 0.74 * n);
    e.addBlob(c.x + (o() - 0.5) * 0.4 * r, c.y, c.z + (o() - 0.5) * 0.4 * r, s, f, i, {
      lowDetail: !0,
      density: a ? 1 : 1.7,
      cardSize: s * 1.15,
    });
  }
  e.stems.push({ x: t, z: n, r: 0.45 * r });
}
function jv(e, { x: t, z: n, scale: r = 1, species: i }) {
  let a = e.rng,
    o = Lf(t, n),
    s = (3.9 + a() * 0.7) * r,
    [c, l] = [(a() - 0.5) * 1.8 * r, (a() - 0.5) * 1.8 * r],
    u = (e, t, n) => new Vector3(e, t, n);
  e.addWood(
    t,
    n,
    Ev(
      [u(t, o - 0.4, n), u(t + c * 0.1, o + s * 0.4, n + l * 0.1), u(t + c, o + s, n + l)],
      [0.5 * r, 0.34 * r, 0.2 * r],
      8,
      8,
    ),
  );
  let d = u(t + c, o + s + 0.5 * r, n + l);
  e.addBlob(d.x, d.y + 0.5 * r, d.z, 1.9 * r, d, i);
  let f = a() * 6.28;
  for (let t = 0; t < 8; t++) {
    let n = f + (t / 8) * Math.PI * 2 + (a() - 0.5) * 0.4,
      s = (1.8 + a() * 0.7) * r,
      [c, l, u] = [d.x + Math.cos(n) * s, d.y + (a() - 0.1) * 0.7 * r, d.z + Math.sin(n) * s];
    e.addBlob(c, l, u, (0.95 + a() * 0.3) * r, d, i, { lowDetail: !0, density: 1.4 });
    for (let t = 0; t < 5; t++) {
      let t = n + (a() - 0.5) * 0.95,
        c = s + (0.35 + a() * 0.75) * r,
        u = (2 + a() * 1.7) * r;
      for (let n = 0; n < 6; n++) {
        let a = n / 5,
          s = (0.95 - 0.42 * a) * r;
        e.addCard(
          d.x + Math.cos(t) * (c + 0.25 * a * r),
          Math.max(o + 0.35, l + 0.2 * r - u * a),
          d.z + Math.sin(t) * (c + 0.25 * a * r),
          Math.cos(t) * 0.8,
          0.55 - 0.7 * a,
          Math.sin(t) * 0.8,
          s,
          i,
        );
      }
    }
  }
  e.stems.push({ x: t, z: n, r: 0.65 * r });
}
function Mv(e, { x: t, z: n, scale: r = 1, species: i }) {
  let a = e.rng,
    o = Lf(t, n),
    s = 15 + Math.floor(a() * 6);
  new Vector3(t, o + 5 * r, n);
  for (let c = 0; c < s; c++) {
    let l = c * 2.4 + a(),
      u = +Math.sqrt(c / s) * r,
      d = (6.4 + a() * 2.8) * r,
      f = (0.9 + a() * 1.6) * r * (0.4 + u),
      p = (e) =>
        new Vector3(
          t + Math.cos(l) * (u + f * e * e),
          o - 0.2 + d * e * (1 - 0.08 * e),
          n + Math.sin(l) * (u + f * e * e),
        );
    e.addWood(
      t,
      n,
      Ev([p(0), p(0.35), p(0.7), p(1)], [0.075 * r, 0.07 * r, 0.05 * r, 0.015 * r], 5, 7),
      `green`,
    );
    for (let t = 0; t < 9; t++) {
      let n = 0.38 + (t / 8) * 0.64,
        o = p(n),
        s = l + (a() - 0.5) * 2.6,
        c = (0.25 + a() * 0.5) * r;
      e.addCard(
        o.x + Math.cos(s) * c,
        o.y - 0.1 * r,
        o.z + Math.sin(s) * c,
        Math.cos(s) * 0.6,
        0.35 + n * 0.4,
        Math.sin(s) * 0.6,
        (0.95 + a() * 0.5) * r,
        i,
      );
    }
  }
  e.stems.push({ x: t, z: n, r: 1.25 * r });
}
var Nv = { broadleaf: Dv, conifer: Ov, bush: kv, poplar: Av, willow: jv, bamboo: Mv };
