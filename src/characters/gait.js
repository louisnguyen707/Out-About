// Dáng đi: đường cong hông, gối, cổ chân khi đi, chạy; bộ khung cử động chân.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var ah = {
  hip: [
    [0, 32],
    [0.15, 8],
    [0.33, -24],
    [0.45, -14],
    [0.65, 34],
    [0.82, 48],
  ],
  knee: [
    [0, 16],
    [0.14, 40],
    [0.33, 16],
    [0.48, 82],
    [0.63, 108],
    [0.82, 62],
  ],
  ankle: [
    [0, 6],
    [0.15, 20],
    [0.33, -30],
    [0.5, -22],
    [0.75, 2],
  ],
};
var oh = {
  hip: [
    [0, 25],
    [0.15, 15],
    [0.32, 0],
    [0.5, -15],
    [0.62, -7],
    [0.75, 14],
    [0.88, 26],
  ],
  knee: [
    [0, 4],
    [0.12, 15],
    [0.3, 6],
    [0.5, 12],
    [0.62, 42],
    [0.73, 58],
    [0.88, 22],
  ],
  ankle: [
    [0, 2],
    [0.08, -5],
    [0.3, 7],
    [0.48, 9],
    [0.62, -20],
    [0.76, 0],
  ],
};
var sh = 128;
function ch(e) {
  let t = e.length,
    n = (n) => [e[((n % t) + t) % t][0] + Math.floor(n / t), (e[((n % t) + t) % t][1] * Math.PI) / 180],
    r = (e) => (n(e + 1)[1] - n(e - 1)[1]) / (n(e + 1)[0] - n(e - 1)[0]),
    i = new Float32Array(sh);
  for (let e = 0; e < sh; e++) {
    let a = e / sh,
      o = t - 1;
    for (; o > 0 && n(o)[0] > a;) o--;
    let [s, c] = n(o),
      [l, u] = n(o + 1),
      d = l - s,
      f = (a - s) / d;
    i[e] =
      (2 * f ** 3 - 3 * f ** 2 + 1) * c +
      (f ** 3 - 2 * f ** 2 + f) * d * r(o) +
      (3 * f ** 2 - 2 * f ** 3) * u +
      (f ** 3 - f ** 2) * d * r(o + 1);
  }
  return i;
}
var lh = (e) => ({ hip: ch(e.hip), knee: ch(e.knee), ankle: ch(e.ankle) });
var uh = lh(ah);
var dh = lh(oh);
var fh = (e, t) => {
  let n = (t - Math.floor(t)) * sh,
    r = Math.floor(n) % sh;
  return U(e[r], e[(r + 1) % sh], n - Math.floor(n));
};
function ph(e, t = 0) {
  let n = 1.5 + t,
    r = 0;
  return (t) => {
    ((n -= t),
      n < 0 && ((r = 1), (n = 1.6 + Math.random() * 3.6)),
      (r = Math.max(0, r - t * 6.5)),
      (e.scale.y = 1 - 0.92 * Math.sin(Math.min(1, r) * Math.PI)));
  };
}
var mh = (e, t, n) => (r, i) => {
  let { hip: a, thigh: o, shin: s, sole: c, seat: l } = e,
    {
      cadence: u = 1,
      waddle: d = 0.035,
      bounce: f = 0.06,
      arms: p = [1, 1],
      elbows: m = [1, 1],
      splay: h = 0,
    } = t,
    g = (e, t, n) => {
      let r = e - t,
        i = r + n;
      return (
        -Math.cos(e) * o - Math.cos(r) * s + Math.min(...c.map(([e, t]) => e * Math.sin(i) + t * Math.cos(i)))
      );
    },
    [_, v, y, b, x, S, C, w] = [0, 0, 0, 0, 0, 0, 0, 0],
    T = null,
    E = ph(r.Eyes),
    D = n(r);
  return (e, t, n, o) => {
    let s = Math.max(e, 1e-4);
    ((C = Bu(C, H((n - S) / s, -8, 8) * 0.022, 6, e)),
      (S = n),
      (v = Bu(v, H(n / 0.9, 0, 1), 10, e)),
      (y = Bu(y, H((n - 1.2) / 1.1, 0, 1), 7, e)));
    let c = 1 - v;
    n > 0.05 && (_ = (_ + e * (1.15 + 0.4 * n) * u) % 1);
    let O = (e) => [`hip`, `knee`, `ankle`].map((t) => U(fh(dh[t], e), fh(uh[t], e), y) * v),
      k = O(_),
      ee = O(_ + 0.5);
    for (let [e, t, [n, i, a]] of [
      [`L`, 1, k],
      [`R`, -1, ee],
    ])
      (r[`Leg${e}`].rotation.set(-n, t * 0.12 * c, 0),
        (r[`Knee${e}`].rotation.x = i),
        (r[`Foot${e}`].rotation.x = -a));
    let A = (_ * 2) % 1,
      j = A > 0.64 ? Math.sin(((A - 0.64) / 0.36) * Math.PI) * f * y * v : 0;
    w = Bu(w, +!!o, 3.4, e);
    let te = w * w * (3 - 2 * w),
      ne = j - (a + Math.min(g(...k), g(...ee))),
      re = b;
    b = Bu(b, U(ne, l - a, te), 38, e);
    let ie = (b - re) / s;
    r.Hips.position.y = r.Hips.userData.rest.y + b;
    let ae = Math.cos((_ - 0.86) * Math.PI * 2) * v,
      oe = Math.sin((_ - 0.1) * Math.PI * 2) * v,
      se = Math.sin(t * 1.9),
      ce = T === null ? 0 : Math.atan2(Math.sin(i.rotation.y - T), Math.cos(i.rotation.y - T)) / s;
    ((T = i.rotation.y), (x = Bu(x, H(-ce * n * 0.022, -0.2, 0.2), 6, e)));
    let le = 0.05 * v + 0.11 * y * v + H(C, -0.16, 0.2),
      ue = U(0.1, 0.17, y);
    (r.Hips.rotation.set(0, -ae * ue * 0.8, oe * d + x + Math.sin(t * 0.6) * 0.014 * c),
      r.Torso.rotation.set(le, ae * ue * 2, -oe * d * 1.2 - x * 0.3));
    let de = 0.012 * se * c - H(ie * 0.03, -0.045, 0.045);
    (r.Torso.scale.set(1 - de * 0.5, 1 + de, 1 - de * 0.5),
      r.Head.rotation.set(
        -le * 0.8 + H(ie * 0.035, -0.05, 0.05) + 0.015 * se * c,
        -ae * ue * 1.1 + Math.sin(t * 0.47) * 0.24 * c,
        oe * d * 0.5 - x * 0.6 + Math.sin(t * 0.31) * 0.06 * c,
      ));
    let fe = U(0.4, 0.72, y);
    for (let [e, t, n] of [
      [0, `L`, 1],
      [1, `R`, -1],
    ]) {
      let i = (-ae * n * fe - 0.1 * y * v) * p[e];
      (r[`Arm${t}`].rotation.set(
        -i - 0.03 * c,
        -0.3 * n * y * v * p[e],
        n * (h + 0.1 * y * v + 0.018 * se * c),
      ),
        r[`Elbow${t}`].rotation.set(-(0.1 + (U(0.18, 1.3, y) * m[e] + i * U(0.25, 0.42, y)) * v), 0, 0));
    }
    if (te > 0.001) {
      let e = (e, t, n, r) =>
        e.rotation.set(U(e.rotation.x, t, te), U(e.rotation.y, n, te), U(e.rotation.z, r, te));
      for (let [n, i, a] of [
        [0, `L`, 1],
        [1, `R`, -1],
      ]) {
        let o = Math.sin(t * 1.5 + a * 0.9) * 0.2;
        (e(r[`Leg${i}`], -1.45, a * 0.1, 0),
          e(r[`Knee${i}`], 1.2 + o, 0, 0),
          e(r[`Foot${i}`], 0.16 - o * 0.4, 0, 0),
          e(r[`Arm${i}`], -0.34 * p[n], -0.42 * a * p[n], a * h),
          e(r[`Elbow${i}`], (-0.6 + 0.03 * se) * m[n], 0, 0));
      }
      (e(r.Torso, -0.08 + 0.015 * se, 0, 0),
        e(r.Head, 0.02 + 0.02 * se, Math.sin(t * 0.33) * 0.22, Math.sin(t * 0.27) * 0.06));
    }
    (E(e), D({ dt: e, t, speed: n, move: v, gait: y, vy: ie, w: ae, w2: oe, tilt: le, rest: te, turn: ce }));
  };
};
function hh(e) {
  let [t, n, r, i] = [0, 0, 0, 0];
  return ({ dt: a, t: o, move: s, vy: c, w: l, w2: u, turn: d, rest: f }) => {
    let p = Math.min(a, 0.033);
    ((n += (-c * 22 - t * 170 - n * 10) * p),
      (t = H(t + n * p, -0.4, 0.4)),
      e.Flicks.rotation.set(t * 0.5 + 0.1 * s, 0, -u * 0.06),
      e.Cowlick.rotation.set(
        -0.3 * s + t * 1.6 + Math.sin(o * 2.6) * 0.06,
        0,
        Math.sin(o * 1.9) * 0.1 - u * 0.25,
      ),
      (i += (-r * 70 - i * 4 + l * 7 + d * 0.6) * p),
      (r = H(r + i * p, -0.45, 0.45)),
      e.Bag.rotation.set(r, 0, -0.04 - Math.abs(r) * 0.25 + t * 0.2));
    let m = (1 - s) * (1 - f);
    ((e.Hips.position.y += Math.abs(Math.sin(o * 2.2)) * 0.012 * m),
      (e.Hips.rotation.z += Math.sin(o * 2.2) * 0.03 * m),
      (e.Head.rotation.z += Math.sin(o * 2.2 + 0.4) * 0.06 * m));
  };
}
