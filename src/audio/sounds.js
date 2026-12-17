// Hiệu ứng âm thanh: bước chân, nước, dây cung, tàu…
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function ng(e, t) {
  let n = (n, r, i, a) => {
      let o = e.createBufferSource();
      ((o.buffer = t.noise), (o.loop = !0));
      let s = e.createBiquadFilter();
      ((s.type = n), (s.frequency.value = r), (s.Q.value = i));
      let c = e.createGain();
      return ((c.gain.value = a), o.connect(s).connect(c).connect(t.out), o.start(), { f: s, g: c });
    },
    r = n(`bandpass`, 420, 0.6, 0.02),
    i = n(`highpass`, 3800, 0.3, 0.003),
    a = n(`bandpass`, 900, 0.9, 0),
    o = (n) => {
      let r = e.createStereoPanner();
      ((r.pan.value = Math.random() * 1.6 - 0.8), r.connect(t.out));
      let i = 2500 + Math.random() * 1500,
        a = 2 + Math.floor(Math.random() * 4);
      for (let t = 0; t < a; t++) {
        let a = n + t * (0.11 + Math.random() * 0.05),
          o = e.createOscillator();
        (o.frequency.setValueAtTime(i * (1 + Math.random() * 0.12), a),
          o.frequency.exponentialRampToValueAtTime(i * (1.22 - Math.random() * 0.4), a + 0.08));
        let s = e.createGain();
        (s.gain.setValueAtTime(1e-4, a),
          s.gain.exponentialRampToValueAtTime(0.011, a + 0.015),
          s.gain.exponentialRampToValueAtTime(1e-4, a + 0.1),
          o.connect(s).connect(r),
          o.start(a),
          o.stop(a + 0.12));
      }
    },
    s = (n) => {
      let r = e.currentTime + 0.01,
        i = e.createBufferSource();
      i.buffer = t.noise;
      let a = e.createBiquadFilter();
      ((a.type = `bandpass`),
        a.frequency.setValueAtTime(900, r),
        a.frequency.exponentialRampToValueAtTime(260, r + 0.2),
        (a.Q.value = 0.8));
      let o = e.createGain();
      (o.gain.setValueAtTime(1e-4, r),
        o.gain.exponentialRampToValueAtTime(0.075 * n, r + 0.02),
        o.gain.exponentialRampToValueAtTime(1e-4, r + 0.24),
        i.connect(a).connect(o).connect(t.out),
        i.start(r, Math.random()),
        i.stop(r + 0.3));
    },
    c = (n) => {
      for (let [r, i] of [
        [0.02, 0.26],
        [0.4, 0.75],
      ])
        for (let [a, o] of [
          [587, 1],
          [740, 0.7],
          [880, 0.5],
        ]) {
          let s = e.currentTime + r,
            c = e.createOscillator();
          ((c.type = `triangle`),
            c.frequency.setValueAtTime(a * 0.96, s),
            c.frequency.exponentialRampToValueAtTime(a, s + 0.07),
            c.frequency.setValueAtTime(a, s + i - 0.08),
            c.frequency.exponentialRampToValueAtTime(a * 0.97, s + i));
          let l = e.createGain();
          (l.gain.setValueAtTime(1e-4, s),
            l.gain.exponentialRampToValueAtTime(0.02 * o * n, s + 0.05),
            l.gain.setValueAtTime(0.02 * o * n, s + i - 0.1),
            l.gain.exponentialRampToValueAtTime(1e-4, s + i + 0.12),
            c.connect(l).connect(t.out),
            c.start(s),
            c.stop(s + i + 0.15));
        }
    },
    l = (n) => {
      let r = e.currentTime + 0.01;
      for (let [i, a, o, s] of [
        [0, 340, 820, 1],
        [0.07, 620, 1180, 0.55],
      ]) {
        let c = e.createOscillator();
        (c.frequency.setValueAtTime(a, r + i), c.frequency.exponentialRampToValueAtTime(o, r + i + 0.07));
        let l = e.createGain();
        (l.gain.setValueAtTime(1e-4, r + i),
          l.gain.exponentialRampToValueAtTime(0.16 * s * n, r + i + 0.012),
          l.gain.exponentialRampToValueAtTime(1e-4, r + i + 0.13),
          c.connect(l).connect(t.out),
          c.start(r + i),
          c.stop(r + i + 0.15));
      }
    },
    u = e.currentTime + 2,
    d = (t) => {
      let n = e.currentTime,
        s = 0.5 + 0.5 * Math.sin(n * 0.37) * Math.sin(n * 0.23 + 1);
      (r.g.gain.setTargetAtTime(0.012 + 0.022 * s, n, 0.8),
        r.f.frequency.setTargetAtTime(300 + 320 * s, n, 0.8),
        i.g.gain.setTargetAtTime(0.0015 + 0.004 * s, n, 0.8),
        a.g.gain.setTargetAtTime(t * (0.012 + 0.012 * (0.5 + 0.5 * Math.sin(n * 1.4))), n, 0.4),
        n > u && (o(n + 0.05), (u = n + 2.5 + Math.random() * 6)));
    },
    f = (n, r, i, a, o, s = 0) => {
      let c = e.currentTime + 0.01 + s,
        l = e.createOscillator();
      ((l.type = n),
        l.frequency.setValueAtTime(r, c),
        l.frequency.exponentialRampToValueAtTime(i, c + o * 0.7));
      let u = e.createGain();
      (u.gain.setValueAtTime(1e-4, c),
        u.gain.exponentialRampToValueAtTime(a, c + 0.006),
        u.gain.exponentialRampToValueAtTime(1e-4, c + o),
        l.connect(u).connect(t.out),
        l.start(c),
        l.stop(c + o + 0.02));
    };
  return {
    play: d,
    chuff: s,
    whistle: c,
    pop: l,
    sound: (e, t) => {
      if (e === `twang`) (f(`triangle`, 330, 150, 0.14 * t, 0.2), s(0.5 * t));
      else if (e === `thunk`) (f(`triangle`, 240, 95, 0.2 * t, 0.12), f(`square`, 900, 500, 0.018 * t, 0.05));
      else if (e === `ouch`) (f(`sine`, 520, 900, 0.13 * t, 0.13), f(`sine`, 900, 480, 0.11 * t, 0.2, 0.1));
      else if (e === `cast`) (s(0.6 * t), f(`sine`, 420, 760, 0.03 * t, 0.22));
      else if (e === `plunge`) {
        s(2.4 * t);
        for (let [e, n] of [
          [420, 0],
          [300, 0.05],
          [520, 0.14],
          [640, 0.24],
        ])
          f(`sine`, e, e * 0.4, 0.12 * t, 0.24, n);
      } else if (e === `stroke`)
        (s(0.42 * t), f(`sine`, 360 + Math.random() * 160, 240, 0.022 * t, 0.16, 0.06));
      else if (e === `wade`) s(0.3 * t);
      else if (e === `dip`) f(`sine`, 620, 330, 0.07 * t, 0.12);
      else if (e === `bite`) {
        f(`sine`, 560, 170, 0.18 * t, 0.24);
        for (let e of [0.05, 0.19]) f(`triangle`, 1050, 1400, 0.07 * t, 0.1, e);
      } else if (e === `splash`) {
        s(1.6 * t);
        for (let [e, n] of [
          [620, 0],
          [820, 0.07],
          [520, 0.15],
        ])
          f(`sine`, e, e * 0.35, 0.09 * t, 0.18, n);
      } else if (e === `catch`) {
        for (let [e, n] of [523, 659, 784, 1047].entries())
          f(`triangle`, n, n * 1.001, 0.1 * t, 0.42, e * 0.085);
        f(`sine`, 2093, 2100, 0.03 * t, 0.7, 0.36);
      } else f(`sine`, 700, 190, 0.12 * t, 0.22);
    },
  };
}
