// Toán tiện ích: số ngẫu nhiên có hạt giống, hash, noise, clamp, lerp, smoothstep, damp.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function Fu(e) {
  let t = e >>> 0;
  return function () {
    t = (t + 0x6d2b79f5) >>> 0;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function Iu(e, t) {
  let n = Math.imul(e, 374761393) + Math.imul(t, 668265263);
  return ((n = Math.imul(n ^ (n >>> 13), 0x4bf19f61)), ((n ^ (n >>> 16)) >>> 0) / 0xffffffff);
}
function Lu(e, t) {
  let n = Math.floor(e),
    r = Math.floor(t),
    i = e - n,
    a = t - r,
    o = i * i * (3 - 2 * i),
    s = a * a * (3 - 2 * a),
    c = Iu(n, r),
    l = Iu(n + 1, r),
    u = Iu(n, r + 1),
    d = Iu(n + 1, r + 1);
  return c + (l - c) * o + (u - c) * s + (c - l - u + d) * o * s;
}
function Ru(e, t, n = 4) {
  let r = 0,
    i = 0.5,
    a = 1,
    o = 0;
  for (let s = 0; s < n; s++) ((r += i * Lu(e * a, t * a)), (o += i), (i *= 0.5), (a *= 2.03));
  return r / o;
}
var H = (e, t, n) => Math.min(n, Math.max(t, e));
var U = (e, t, n) => e + (t - e) * n;
var zu = (e, t, n) => {
  let r = H((n - e) / (t - e), 0, 1);
  return r * r * (3 - 2 * r);
};
var Bu = (e, t, n, r) => U(e, t, 1 - Math.exp(-n * r));
function Vu(e, t, n, r) {
  return e + Math.atan2(Math.sin(t - e), Math.cos(t - e)) * (1 - Math.exp(-n * r));
}
function Hu(e, t) {
  let n = e.length,
    r = e.map((e) => e[0]),
    i = e.map((e) => e[t]),
    a = i.slice(1).map((e, t) => (e - i[t]) / (r[t + 1] - r[t])),
    o = i.map((e, t) => {
      if (t === 0 || t === n - 1 || a[t - 1] * a[t] <= 0) return 0;
      let i = 2 * (r[t + 1] - r[t]) + (r[t] - r[t - 1]),
        o = r[t + 1] - r[t] + 2 * (r[t] - r[t - 1]);
      return (i + o) / (i / a[t - 1] + o / a[t]);
    });
  return (e) => {
    if (e <= r[0]) return i[0];
    if (e >= r[n - 1]) return i[n - 1];
    let t = 0;
    for (; e > r[t + 1];) t++;
    let a = r[t + 1] - r[t],
      s = (e - r[t]) / a,
      c = s * s,
      l = c * s;
    return (
      (2 * l - 3 * c + 1) * i[t] +
      (l - 2 * c + s) * a * o[t] +
      (-2 * l + 3 * c) * i[t + 1] +
      (l - c) * a * o[t + 1]
    );
  };
}
function Uu(e, t) {
  let n = Math.floor(e),
    r = Math.floor(t),
    i = e - n,
    a = t - r,
    o = (e, t) => {
      let o = Iu(n + e, r + t) * Math.PI * 2;
      return Math.cos(o) * (i - e) + Math.sin(o) * (a - t);
    },
    s = i * i * i * (i * (i * 6 - 15) + 10),
    c = a * a * a * (a * (a * 6 - 15) + 10);
  return 1.5 * U(U(o(0, 0), o(1, 0), s), U(o(0, 1), o(1, 1), s), c);
}
function Wu(e, t, n = 5) {
  let r = 0,
    i = 0.55,
    a = 1;
  for (let o = 0; o < n; o++) {
    let n = (1 - Math.abs(Uu(e, t))) ** 2;
    ((r += n * i * a), (a = n), (i *= 0.5), (e = e * 2.07 + 11.3), (t = t * 2.07 + 4.7));
  }
  return r;
}
