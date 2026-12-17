// Nhạc nền: nhịp, hợp âm, giai điệu và bộ tổng hợp âm thanh.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var qh = 60 / 72;
var Jh = qh * 4;
var Yh = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
var Xh = (e) => {
  let [, t, n] = /^([A-G]#?)(\d)$/.exec(e);
  return 440 * 2 ** ((Yh[t] + 12 * (Number(n) + 1) - 69) / 12);
};
var Zh = {
  Dmaj9: [`D2`, [`D3`, `A3`, `C#4`, `F#4`, `E4`, `C#4`, `A3`, `F#3`], [`F#3`, `A3`, `C#4`, `E4`]],
  Bm7: [`B1`, [`B2`, `F#3`, `A3`, `D4`, `F#4`, `D4`, `A3`, `F#3`], [`D3`, `F#3`, `A3`, `B3`]],
  Gmaj7: [`G1`, [`G2`, `D3`, `F#3`, `B3`, `D4`, `B3`, `F#3`, `D3`], [`B2`, `D3`, `F#3`, `A3`]],
  A7sus: [`A1`, [`A2`, `E3`, `G3`, `D4`, `E4`, `D4`, `G3`, `E3`], [`D3`, `E3`, `G3`, `B3`]],
  Fsm7: [`F#1`, [`F#2`, `C#3`, `E3`, `A3`, `C#4`, `A3`, `E3`, `C#3`], [`C#3`, `E3`, `A3`, `C#4`]],
  Em9: [`E2`, [`E3`, `B3`, `D4`, `F#4`, `G4`, `F#4`, `D4`, `B3`], [`G3`, `B3`, `D4`, `F#4`]],
  A: [`A1`, [`A2`, `E3`, `A3`, `C#4`, `E4`, `C#4`, `A3`, `E3`], [`C#3`, `E3`, `A3`, `B3`]],
};
var Qh = [
  [`Dmaj9`, [0, `F#5`, 1.5], [1.5, `E5`, 0.5], [2, `D5`, 1], [3, `A4`, 1]],
  [`Bm7`, [0, `B4`, 1], [1, `D5`, 1], [2, `F#5`, 2]],
  [`Gmaj7`, [0, `G5`, 1.5], [1.5, `F#5`, 0.5], [2, `E5`, 1], [3, `D5`, 1]],
  [`A7sus`, [0, `E5`, 3]],
  [`Dmaj9`, [0, `F#5`, 1], [1, `A5`, 1.5], [2.5, `G5`, 0.5], [3, `F#5`, 1]],
  [`Fsm7`, [0, `E5`, 1], [1, `C#5`, 1], [2, `A4`, 2]],
  [`Gmaj7`, [0, `B4`, 1], [1, `D5`, 1], [2, `G5`, 1], [3, `F#5`, 1]],
  [`A7sus`, [0, `E5`, 2], [2.5, `D5`, 0.5], [3, `E5`, 1]],
  [`Em9`, [0, `G5`, 1.5], [1.5, `F#5`, 0.5], [2, `E5`, 1], [3, `B4`, 1]],
  [`A`, [0, `C#5`, 1], [1, `E5`, 1], [2, `A5`, 2]],
  [`Fsm7`, [0, `A5`, 1], [1, `E5`, 1], [2, `C#5`, 1], [3, `E5`, 1]],
  [`Bm7`, [0, `D5`, 3]],
  [`Gmaj7`, [0, `B4`, 0.5], [0.5, `D5`, 0.5], [1, `G5`, 1.5], [2.5, `F#5`, 0.5], [3, `D5`, 1]],
  [`A`, [0, `E5`, 1.5], [1.5, `F#5`, 0.5], [2, `E5`, 1], [3, `C#5`, 1]],
  [`Dmaj9`, [0, `D5`, 3]],
  [`Dmaj9`, [1, `A5`, 0.5], [1.5, `D6`, 0.5], [2, `F#6`, 1.5]],
];
var $h = 7;
var eg = () => ($h = ($h * 16807) % 0x7fffffff) / 0x7fffffff;
function tg(e) {
  let t = e.createGain(),
    n = e.createDynamicsCompressor();
  ((n.threshold.value = -16),
    (n.ratio.value = 2.5),
    (n.attack.value = 0.02),
    (n.release.value = 0.3),
    t.connect(n).connect(e.destination));
  let r = e.createGain(),
    i = e.createGain();
  ((i.gain.value = 0.34), r.connect(t));
  let a = Math.floor(e.sampleRate * 3.2),
    o = e.createBuffer(2, a, e.sampleRate);
  for (let e = 0; e < 2; e++) {
    let t = o.getChannelData(e),
      n = 0;
    for (let e = 0; e < a; e++) {
      let r = e / a;
      ((n += (eg() * 2 - 1 - n) * (0.55 - 0.45 * r)), (t[e] = n * (1 - r) ** 3));
    }
  }
  let s = e.createConvolver();
  ((s.buffer = o), i.connect(s).connect(t));
  let c = e.createBuffer(1, e.sampleRate * 4, e.sampleRate),
    l = c.getChannelData(0);
  for (let e = 0; e < l.length; e++) l[e] = eg() * 2 - 1;
  let u = (t = 0, n = 1) => {
      let a = e.createGain(),
        o = e.createStereoPanner();
      o.pan.value = t;
      let s = e.createGain();
      return ((s.gain.value = n), a.connect(o), o.connect(r), o.connect(s).connect(i), a);
    },
    d = u(-0.12, 0.9),
    f = u(0.1, 1.2),
    p = u(0, 1),
    m = u(0, 0.15),
    h = u(0.05, 0.35),
    g = (t, n, r, i, a) => {
      let o = e.createBiquadFilter();
      ((o.type = `lowpass`),
        o.frequency.setValueAtTime(700 + 3e3 * r, t),
        o.frequency.exponentialRampToValueAtTime(500, t + 1.6),
        o.connect(a));
      let s = Math.max(0.9, i + 1.1) * (n > 500 ? 0.9 : 1.15);
      [
        [1, 1],
        [2.001, 0.32],
        [3.004, 0.12],
        [4.01, 0.05],
      ].forEach(([i, a], c) => {
        let l = e.createOscillator();
        ((l.frequency.value = n * i), (l.detune.value = (eg() - 0.5) * 5));
        let u = e.createGain(),
          d = s / (1 + c * 0.7);
        (u.gain.setValueAtTime(1e-4, t),
          u.gain.exponentialRampToValueAtTime(r * a * 0.5, t + 0.009),
          u.gain.exponentialRampToValueAtTime(r * a * 0.17, t + 0.28),
          u.gain.exponentialRampToValueAtTime(1e-4, t + d),
          l.connect(u).connect(o),
          l.start(t),
          l.stop(t + d + 0.02));
      });
    },
    _ = (t, n, r) => {
      for (let [i, a, o] of [
        [1, 1, 2.4],
        [3.01, 0.22, 0.9],
      ]) {
        let s = e.createOscillator();
        s.frequency.value = n * i;
        let c = e.createGain();
        (c.gain.setValueAtTime(1e-4, t),
          c.gain.exponentialRampToValueAtTime(r * a, t + 0.006),
          c.gain.exponentialRampToValueAtTime(1e-4, t + o),
          s.connect(c).connect(f),
          s.start(t),
          s.stop(t + o + 0.02));
      }
    },
    v = (t, n, r, i) => {
      let a = e.createBiquadFilter();
      ((a.type = `lowpass`),
        a.frequency.setValueAtTime(380, t),
        a.frequency.linearRampToValueAtTime(820, t + r * 0.5),
        a.frequency.linearRampToValueAtTime(380, t + r + 0.8));
      let o = e.createGain();
      (o.gain.setValueAtTime(0, t),
        o.gain.linearRampToValueAtTime(i, t + 0.9),
        o.gain.setValueAtTime(i, t + r - 0.2),
        o.gain.linearRampToValueAtTime(0, t + r + 0.9),
        a.connect(o).connect(p));
      for (let i of [-7, 6]) {
        let o = e.createOscillator();
        ((o.type = `sawtooth`),
          (o.frequency.value = n),
          (o.detune.value = i),
          o.connect(a),
          o.start(t),
          o.stop(t + r + 1));
      }
    },
    y = (t, n, r, i) => {
      let a = e.createOscillator();
      ((a.type = `triangle`), (a.frequency.value = n));
      let o = e.createBiquadFilter();
      ((o.type = `lowpass`), (o.frequency.value = 260));
      let s = e.createGain();
      (s.gain.setValueAtTime(1e-4, t),
        s.gain.exponentialRampToValueAtTime(i, t + 0.03),
        s.gain.exponentialRampToValueAtTime(i * 0.45, t + r * 0.8),
        s.gain.exponentialRampToValueAtTime(1e-4, t + r + 0.1),
        a.connect(o).connect(s).connect(m),
        a.start(t),
        a.stop(t + r + 0.15));
    },
    b = (t, n, r, i) => {
      let a = e.createBufferSource();
      a.buffer = c;
      let o = e.createBiquadFilter();
      ((o.type = `bandpass`), (o.frequency.value = r), (o.Q.value = 0.7));
      let s = e.createGain();
      (s.gain.setValueAtTime(1e-4, t),
        s.gain.exponentialRampToValueAtTime(n, t + 0.012),
        s.gain.exponentialRampToValueAtTime(1e-4, t + i),
        a.connect(o).connect(s).connect(h),
        a.start(t, eg() * 3),
        a.stop(t + i + 0.02));
    },
    x = (t, n) => {
      let r = e.createOscillator();
      (r.frequency.setValueAtTime(95, t), r.frequency.exponentialRampToValueAtTime(46, t + 0.11));
      let i = e.createGain();
      (i.gain.setValueAtTime(n, t),
        i.gain.exponentialRampToValueAtTime(1e-4, t + 0.26),
        r.connect(i).connect(h),
        r.start(t),
        r.stop(t + 0.28));
    };
  return {
    out: t,
    noise: c,
    bar(e, t) {
      let n = Math.floor(e / Qh.length),
        r = e % Qh.length,
        [i, ...a] = Qh[r],
        [o, s, c] = Zh[i],
        l = () => (eg() - 0.5) * 0.014,
        u = (e) => (e % 1 == 0.5 ? 0.06 * qh : 0);
      if (
        (s.forEach((n, r) => {
          if (e < 2 && r % 2) return;
          let i = r / 2;
          g(Math.max(t, t + i * qh + u(i) + l()), Xh(n), 0.17 + (r === 0 ? 0.07 : 0) + eg() * 0.03, 0.8, d);
        }),
        c.forEach((e) => v(t, Xh(e), Jh, 0.017)),
        e >= 2 &&
          (y(t, Xh(o) * (Xh(o) < 50 ? 2 : 1), qh * 1.7, 0.26),
          y(t + qh * 2.5, Xh(o) * (Xh(o) < 50 ? 2 : 1), qh * 1.2, 0.17)),
        a.forEach(([e, i, a], o) => {
          let s = Math.max(t, t + e * qh + u(e) + l());
          (g(s, Xh(i), 0.3 + eg() * 0.05 + (o === 0 ? 0.03 : 0), a * qh, f),
            (n % 2 == 1 || r >= 8) && a >= 1 && _(s + 0.012, Xh(i) * 2, 0.03));
        }),
        e >= 4 && r < 15)
      ) {
        (x(t, 0.2), x(t + 2.5 * qh + 0.06 * qh, 0.13));
        for (let e of [1, 3]) b(t + e * qh + 0.012, 0.055, 2100, 0.2);
        for (let e = 0; e < 8; e++) b(t + (e / 2) * qh + u(e / 2), e % 2 ? 0.02 : 0.012, 8200, 0.06);
      }
    },
  };
}
