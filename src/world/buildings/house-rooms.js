// Nội thất Nhà Trên Đồi: sàn, bếp, bàn, giường, cây cảnh, đèn.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var V0 = {
  floorA: [`#dcae7c`, `#97716a`],
  floorB: [`#d4a573`, `#8f6a65`],
  floorC: [`#e3b887`, `#9d776e`],
  wood: [`#c08a5e`, `#7f5a58`],
  woodDark: [`#97684b`, `#644a52`],
  woodPale: [`#e6c69a`, `#a3847c`],
  white: [`#fffaf0`, `#c9bdca`],
  iron: [`#5d6270`, `#3d4152`],
  copper: [`#e0a07a`, `#9a6465`],
  brick: [`#d9a48c`, `#956a70`],
  fire: [`#ffb64d`, `#ffb64d`, { glow: !0 }],
  ember: [`#ff8a4a`, `#ff8a4a`, { glow: !0 }],
  light: [`#ffe9b0`, `#ffe9b0`, { glow: !0 }],
  shade: [`#fff0c8`, `#e2c9a8`],
  blue: [`#9dc3da`, `#6b87a9`],
  blueDeep: [`#7aa6c6`, `#55709a`],
  rose: [`#f3b7b4`, `#ad7c91`],
  mint: [`#a9d3bd`, `#6f958f`],
  lilac: [`#cdbfe6`, `#8f82b0`],
  butter: [`#ffe3a1`, `#bf9d7f`],
  green: [`#7db35f`, `#467a5f`],
  pot: [`#d99a7c`, `#935f66`],
};
var H0 = ([e, t, n, r]) => [(e + n) / 2, (t + r) / 2, n - e, r - t];
var U0 = (e, t, n, r, i, a = `x`, o = 12) => {
  let s = new CylinderGeometry(e, e, t, o);
  return (a === `x` ? s.rotateZ(Math.PI / 2) : s.rotateX(Math.PI / 2), Y(s.translate(n, r, i)));
};
var W0 = (e, t, n, r, i, a) => {
  let o = new BoxGeometry(e, t, n, 6, 3, 6),
    s = o.getAttribute(`position`);
  for (let r = 0; r < s.count; r++) {
    let [i, a, o] = [s.getX(r) / (e / 2), s.getY(r) / (t / 2), s.getZ(r) / (n / 2)],
      c = 1 - 0.1 * (i ** 4 + o ** 4) * Math.abs(a);
    s.setXYZ(
      r,
      s.getX(r) * (1 - 0.1 * a * a * i * i),
      s.getY(r) * c * (1 - 0.35 * Math.max(Math.abs(i), Math.abs(o)) ** 6),
      s.getZ(r) * (1 - 0.1 * a * a * o * o),
    );
  }
  return (o.computeVertexNormals(), Y(o.translate(r, i, a)));
};
var G0 = (e, t, n, r, i, a, [o, s, c]) => {
  (e.add(o, Y(new CylinderGeometry(0.5, 0.5, 0.02, 36).scale(r, 1, i).translate(t, a + 0.012, n))),
    e.add(
      s,
      Y(new CylinderGeometry(0.5, 0.5, 0.02, 36).scale(r * 0.88, 1, i * 0.88).translate(t, a + 0.018, n)),
    ),
    e.add(
      c,
      Y(new CylinderGeometry(0.5, 0.5, 0.02, 36).scale(r * 0.5, 1, i * 0.5).translate(t, a + 0.023, n)),
    ));
};
var K0 = (e, [t, n, r, i, a], o, s) => {
  let [c, l, u] = H0([t, n, r, i]);
  (e.add(`woodPale`, Z(u / 2, u / 2, 0.05, c, o + a - 0.06, l, 18)),
    e.add(s, W0(u * 0.86, 0.09, u * 0.86, c, o + a, l)));
  for (let [t, n] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    e.add(`wood`, Z(0.025, 0.03, a - 0.06, c + t * u * 0.3, o + (a - 0.06) / 2, l + n * u * 0.3, 7));
};
var q0 = (e, t, n, r, i) => {
  e.add(
    `pot`,
    Z(0.2 * i, 0.15 * i, 0.34 * i, t, n + 0.17 * i, r, 14),
    Z(0.22 * i, 0.22 * i, 0.06 * i, t, n + 0.33 * i, r, 14),
  );
  for (let a = 0; a < 11; a++) {
    let o = a * 2.4,
      s = 0.5 + (a % 4) * 0.2,
      c = new SphereGeometry(0.2 * i, 8, 5)
        .scale(0.42, 0.1, 1)
        .translate(0, 0, 0.2 * i)
        .rotateX(-s)
        .rotateY(o);
    e.add(`green`, Y(c.translate(t, n + (0.38 + (a / 11) * 0.45) * i, r)));
  }
};
var J0 = (e, t, n, r) => {
  e.add(`white`, Z(0.05, 0.07, 0.17, t, n + 0.085, r, 12));
  for (let i = 0; i < 7; i++) {
    let a = i * 2.4;
    (e.add(
      [`rose`, `butter`, `lilac`][i % 3],
      Q(0.042, t + Math.cos(a) * 0.075, n + 0.25 + (i % 3) * 0.035, r + Math.sin(a) * 0.075, 1, 0.9, 1, 7),
    ),
      e.add(`green`, Z(0.007, 0.007, 0.13, t + Math.cos(a) * 0.045, n + 0.19, r + Math.sin(a) * 0.045, 4)));
  }
};
var Y0 = (e, t, n, r, i) => {
  (e.add(`copper`, Z(0.09, 0.11, 0.03, t, n + 0.015, r, 14), Z(0.014, 0.014, i, t, n + i / 2, r, 6)),
    e.add(`shade`, Y(new CylinderGeometry(0.1, 0.17, 0.19, 16, 1, !0).translate(t, n + i, r))),
    e.add(`light`, Q(0.065, t, n + i - 0.01, r, 1, 1, 1, 10)));
};
function X0(e, t, n, r) {
  for (let [i, a, o, s] of n) {
    let n = Math.max(1, Math.round((s - a) / 0.3)),
      c = (s - a) / n;
    for (let s = 0; s < n; s++) {
      let n = [i, ...[0.3, 0.68].map((e) => i + (o - i) * (e + (r() - 0.5) * 0.2)), o];
      for (let i = 0; i + 1 < n.length; i++)
        e.add(
          [`floorA`, `floorB`, `floorC`][Math.floor(r() * 3)],
          X(n[i + 1] - n[i] - 0.012, 0.05, c - 0.012, (n[i] + n[i + 1]) / 2, t - 0.025, a + (s + 0.5) * c),
        );
    }
  }
}
function Z0(e) {
  let t = rd[0],
    n = Yu;
  {
    let [r, i, a, o] = H0(t.counter),
      s = t.counter[4];
    (e.add(`white`, X(a, s - 0.06, o, r, n + (s - 0.06) / 2, i)),
      e.add(`woodPale`, X(a + 0.05, 0.07, o + 0.06, r, n + s - 0.03, i + 0.02)));
    for (let t of [0, 1])
      e.add(`mint`, X(0.5, s - 0.28, 0.03, r + 0.1 + t * 0.55, n + s / 2 - 0.04, i + o / 2 + 0.01));
    for (let t of [0, 1]) e.add(`copper`, Q(0.025, r + 0.28 + t * 0.2, n + s * 0.6, i + o / 2 + 0.04));
    (e.add(
      `iron`,
      X(0.6, s - 0.1, 0.04, r - 0.52, n + s / 2 - 0.05, i + o / 2 + 0.01),
      X(0.62, 0.03, o - 0.08, r - 0.52, n + s + 0.015, i),
    ),
      e.add(`ember`, X(0.36, 0.16, 0.03, r - 0.52, n + 0.36, i + o / 2 + 0.03)),
      e.add(
        `copper`,
        Q(0.13, r - 0.64, n + s + 0.13, i, 1, 0.85, 1, 14),
        Z(0.03, 0.045, 0.05, r - 0.64, n + s + 0.26, i, 8),
        U0(0.02, 0.16, r - 0.5, n + s + 0.16, i, `x`, 6),
      ),
      e.add(`blue`, Z(0.12, 0.1, 0.15, r - 0.33, n + s + 0.1, i + 0.02, 14)),
      e.add(
        `white`,
        Z(0.11, 0.11, 0.03, r + 0.2, n + s + 0.03, i, 16),
        Z(0.1, 0.1, 0.03, r + 0.2, n + s + 0.06, i, 16),
      ),
      e.add(
        `butter`,
        Z(0.07, 0.07, 0.2, r + 0.72, n + s + 0.1, i - 0.06, 12),
        Z(0.06, 0.06, 0.15, r + 0.55, n + s + 0.075, i - 0.1, 12),
      ));
  }
  {
    let [r, i, a] = H0(t.table),
      o = t.table[4];
    (e.add(`wood`, Z(0.07, 0.09, o - 0.06, r, n + o / 2, i, 10), Z(0.28, 0.32, 0.05, r, n + 0.03, i, 18)),
      e.add(`woodPale`, Z(a / 2, a / 2, 0.06, r, n + o - 0.03, i, 32)),
      e.add(`white`, Y(new CylinderGeometry(a * 0.36, a * 0.36, 0.012, 28).translate(r, n + o + 0.007, i))),
      J0(e, r, n + o + 0.01, i));
    for (let t of [-1, 1])
      (e.add(`blue`, Z(0.12, 0.09, 0.018, r, n + o + 0.02, i + t * 0.36, 18)),
        e.add(`copper`, Q(0.06, r - 0.03, n + o + 0.06, i + t * 0.36, 1.15, 0.6, 1, 9)),
        e.add(`white`, Z(0.045, 0.038, 0.08, r + 0.24, n + o + 0.045, i + t * 0.28, 12)));
    (K0(e, t.stoolA, n, `rose`), K0(e, t.stoolB, n, `blue`));
  }
  {
    let [r, i, a, o, s] = t.fireplace,
      c = (i + o) / 2,
      l = a - r;
    for (let t of [-1, 1])
      e.add(`brick`, X(l, s - 0.12, 0.34, (r + a) / 2, n + (s - 0.12) / 2, c + t * 0.68));
    (e.add(
      `brick`,
      X(l, 0.32, 1.1, (r + a) / 2, n + s - 0.28, c),
      X(l + 0.22, 0.06, 1.9, (r + a) / 2 + 0.1, n + 0.03, c),
    ),
      e.add(`iron`, X(0.06, s - 0.4, 1.05, r + 0.06, n + (s - 0.4) / 2, c)),
      e.add(`wood`, X(l + 0.14, 0.09, 1.9, (r + a) / 2 + 0.04, n + s - 0.05, c)),
      e.add(`brick`, X(0.3, 1.5, 1, r + 0.12, n + s + 0.7, c)));
    for (let t of [-1, 1]) e.add(`woodDark`, U0(0.06, 0.6, r + 0.27, n + 0.14, c + t * 0.1, `z`, 9));
    e.add(`woodDark`, U0(0.055, 0.5, r + 0.27, n + 0.25, c, `z`, 9));
    for (let [t, i] of [
      [-0.16, 0.8],
      [0, 1.15],
      [0.15, 0.9],
    ])
      e.add(
        `fire`,
        Y(new ConeGeometry(0.09 * i, 0.36 * i, 8).translate(r + 0.28, n + 0.32 + 0.16 * i, c + t)),
      );
    (e.add(`ember`, X(0.2, 0.05, 0.7, r + 0.28, n + 0.08, c)),
      e.add(
        `white`,
        Z(0.035, 0.035, 0.2, a - 0.2, n + s + 0.1, c - 0.7, 8),
        Z(0.035, 0.035, 0.14, a - 0.2, n + s + 0.07, c - 0.58, 8),
      ),
      e.add(
        `light`,
        Q(0.025, a - 0.2, n + s + 0.23, c - 0.7, 1, 1.6, 1, 7),
        Q(0.025, a - 0.2, n + s + 0.17, c - 0.58, 1, 1.6, 1, 7),
      ),
      e.add(`woodPale`, X(0.05, 0.3, 0.24, a - 0.22, n + s + 0.15, c + 0.05)),
      e.add(`blue`, X(0.02, 0.23, 0.17, a - 0.19, n + s + 0.15, c + 0.05)),
      q0(e, a - 0.2, n + s, c + 0.68, 0.45));
  }
  {
    let [r, i, a, o] = H0(t.sofa);
    (e.add(`woodDark`, X(a - 0.1, 0.12, o - 0.1, r, n + 0.1, i)),
      e.add(`mint`, X(a, 0.24, o, r, n + 0.26, i), W0(a, 0.55, 0.24, r, n + 0.62, i + o / 2 - 0.12)));
    for (let t of [-1, 1]) e.add(`mint`, W0(0.2, 0.42, o, r + t * (a / 2 - 0.08), n + 0.48, i));
    for (let t of [-1, 1])
      e.add(`mint`, W0(a / 2 - 0.2, 0.2, o - 0.22, r + t * (a / 4 - 0.07), n + 0.46, i - 0.07));
    (e.add(`butter`, W0(0.36, 0.32, 0.14, r - a / 2 + 0.36, n + 0.68, i + 0.1)),
      e.add(`rose`, W0(0.34, 0.3, 0.14, r + a / 2 - 0.38, n + 0.67, i + 0.1)));
  }
  q0(e, (t.plant[0] + t.plant[2]) / 2, n, (t.plant[1] + t.plant[3]) / 2, 1);
  {
    let [r, i, a] = H0(t.basket);
    (e.add(
      `woodPale`,
      Y(
        new TorusGeometry(a / 2 - 0.08, 0.09, 8, 26)
          .rotateX(Math.PI / 2)
          .scale(1, 1.3, 1)
          .translate(r, n + 0.12, i),
      ),
    ),
      e.add(`rose`, Y(new SphereGeometry(a / 2 - 0.1, 18, 8).scale(1, 0.22, 1).translate(r, n + 0.1, i))));
  }
  (G0(e, -2.3, 0.75, 2.5, 1.9, n, [`blueDeep`, `blue`, `white`]),
    Y0(e, -3.95, n, 2.75, 1.5),
    e.add(`woodPale`, X(0.9, 0.02, 0.55, 1.6, n + 0.012, Ku - Ju - 0.4)));
}
function Q0(e) {
  let t = rd[1],
    n = Xu;
  {
    let [r, i, a, o] = t.bed,
      [s, c, l, u] = H0([r, i, a, o]);
    e.add(
      `wood`,
      X(l, 0.2, u, s, n + 0.22, c),
      X(0.08, 0.95, u + 0.06, r + 0.04, n + 0.5, c),
      X(0.07, 0.5, u + 0.06, a - 0.03, n + 0.29, c),
    );
    for (let t of [-1, 1])
      e.add(
        `woodPale`,
        Q(0.07, r + 0.04, n + 1.02, c + (u / 2) * t),
        Q(0.06, a - 0.03, n + 0.58, c + (u / 2) * t),
      );
    (e.add(`white`, W0(l - 0.14, 0.24, u - 0.06, s, n + 0.42, c)),
      e.add(`lilac`, W0(l * 0.66, 0.2, u + 0.04, s + l * 0.16, n + 0.5, c)),
      e.add(`white`, W0(0.2, 0.21, u + 0.05, s - l * 0.15, n + 0.505, c)));
    for (let t = 0; t < 3; t++)
      for (let r = 0; r < 4; r++)
        (t + r) % 2 &&
          e.add(
            [`rose`, `butter`, `blue`][(t + r) % 3],
            X(0.27, 0.012, 0.27, s - 0.02 + t * 0.36, n + 0.595, c - 0.54 + r * 0.36),
          );
    (e.add(`white`, W0(0.42, 0.18, 0.6, r + 0.34, n + 0.62, c - 0.36)),
      e.add(`butter`, W0(0.4, 0.17, 0.56, r + 0.34, n + 0.62, c + 0.36)));
  }
  {
    let [r, i, a, o] = H0(t.drawers),
      s = t.drawers[4];
    (e.add(`white`, X(a, s, o, r, n + s / 2, i)),
      e.add(`woodPale`, X(a + 0.05, 0.05, o + 0.05, r, n + s, i)));
    for (let t = 0; t < 3; t++) {
      e.add(`blue`, X(0.03, s * 0.25, o - 0.12, r + a / 2 + 0.005, n + 0.16 + t * s * 0.3, i));
      for (let c of [-1, 1])
        e.add(`copper`, Q(0.022, r + a / 2 + 0.035, n + 0.16 + t * s * 0.3, i + c * o * 0.22));
    }
    (Y0(e, r, n + s + 0.02, i - 0.28, 0.36),
      e.add(`woodPale`, X(0.04, 0.26, 0.2, r, n + s + 0.15, i + 0.15)),
      e.add(`green`, X(0.02, 0.2, 0.14, r + 0.02, n + s + 0.15, i + 0.15)));
  }
  {
    let [r, i, a, o] = H0(t.wardrobe),
      s = t.wardrobe[4];
    e.add(`woodPale`, X(a, s - 0.08, o, r, n + s / 2 + 0.04, i), X(a + 0.1, 0.08, o + 0.08, r, n + s, i));
    for (let t of [-1, 1]) {
      (e.add(`mint`, X(a / 2 - 0.1, s - 0.34, 0.03, r + t * a * 0.24, n + s / 2 + 0.02, i + o / 2 + 0.01)),
        e.add(`copper`, Q(0.028, r + t * 0.07, n + s * 0.5, i + o / 2 + 0.05)));
      for (let s of [-1, 1])
        e.add(`wood`, Z(0.04, 0.03, 0.1, r + t * (a / 2 - 0.08), n + 0.04, i + s * (o / 2 - 0.08), 8));
    }
    (e.add(`butter`, X(0.44, 0.2, 0.34, r - 0.3, n + s + 0.14, i)),
      e.add(`rose`, Z(0.18, 0.18, 0.17, r + 0.32, n + s + 0.13, i, 18)));
  }
  {
    let [r, i, a, o] = H0(t.desk),
      s = t.desk[4];
    e.add(`wood`, X(a, 0.06, o, r, n + s - 0.03, i));
    for (let [t, c] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      e.add(
        `wood`,
        X(0.06, s - 0.06, 0.06, r + t * (a / 2 - 0.06), n + (s - 0.06) / 2, i + c * (o / 2 - 0.06)),
      );
    (e.add(`woodPale`, X(0.5, 0.18, o - 0.1, r + 0.5, n + s - 0.16, i)),
      e.add(
        `white`,
        X(0.34, 0.012, 0.25, r - 0.1, n + s + 0.006, i + 0.08),
        X(0.3, 0.012, 0.22, r + 0.22, n + s + 0.006, i + 0.1),
      ),
      e.add(`rose`, X(0.24, 0.05, 0.17, r - 0.55, n + s + 0.025, i - 0.1)),
      e.add(`blueDeep`, X(0.22, 0.045, 0.16, r - 0.54, n + s + 0.072, i - 0.1)),
      e.add(`copper`, Z(0.045, 0.04, 0.1, r + 0.5, n + s + 0.05, i - 0.16, 10)));
    for (let [t, a] of [`butter`, `mint`, `rose`].entries())
      e.add(
        a,
        Y(
          new CylinderGeometry(0.009, 0.009, 0.2, 5)
            .rotateZ((t - 1) * 0.22)
            .translate(r + 0.5 + (t - 1) * 0.02, n + s + 0.16, i - 0.16),
        ),
      );
    (Y0(e, r + 0.68, n + s, i + 0.02, 0.34), K0(e, t.stool, n, `lilac`));
  }
  {
    let [r, i, a, o] = H0(t.chest),
      s = t.chest[4];
    (e.add(`wood`, X(a, s - 0.12, o, r, n + (s - 0.12) / 2, i)),
      e.add(`woodDark`, X(a + 0.05, 0.12, o + 0.05, r, n + s - 0.06, i)));
    for (let t of [-1, 1]) e.add(`copper`, X(a + 0.07, s + 0.01, 0.06, r, n + s / 2, i + t * o * 0.3));
    (e.add(`rose`, Q(0.15, r, n + s + 0.15, i - 0.32, 1, 1, 1, 14)),
      e.add(`butter`, Q(0.085, r + 0.02, n + s + 0.08, i + 0.02, 1, 1, 1, 12)),
      e.add(`blue`, X(0.2, 0.2, 0.2, r - 0.02, n + s + 0.1, i + 0.32)));
  }
  G0(e, 0.3, 0.75, 2.9, 2.2, n, [`rose`, `white`, `rose`]);
  {
    let [r, i, a] = H0(t.teaTable),
      o = t.teaTable[4];
    (e.add(
      `white`,
      Z(a / 2, a / 2, 0.05, r, n + o - 0.02, i, 22),
      Z(0.04, 0.05, o, r, n + o / 2, i, 8),
      Z(0.2, 0.22, 0.04, r, n + 0.02, i, 14),
    ),
      e.add(`blue`, Q(0.1, r - 0.05, n + o + 0.1, i, 1.1, 0.9, 1.1, 12)),
      e.add(
        `white`,
        Z(0.04, 0.034, 0.07, r + 0.16, n + o + 0.04, i + 0.1, 10),
        Z(0.04, 0.034, 0.07, r + 0.1, n + o + 0.04, i - 0.16, 10),
      ));
  }
  {
    let [r, i] = H0(t.telescope);
    for (let t = 0; t < 3; t++) {
      let a = (t / 3) * Math.PI * 2 + 0.5;
      e.add(
        `wood`,
        Y(
          new CylinderGeometry(0.02, 0.026, 1.06, 6)
            .rotateX(0.24)
            .rotateY(-a + Math.PI / 2)
            .translate(r + Math.cos(a) * 0.13, n + 0.5, i + Math.sin(a) * 0.13),
        ),
      );
    }
    let a = (t, a, o, s, c) =>
      e.add(
        c,
        Y(
          new CylinderGeometry(t, a, o, 14)
            .rotateX(Math.PI / 2)
            .translate(0, 0, s)
            .rotateX(-0.32)
            .translate(r, n + 1.08, i),
        ),
      );
    (a(0.075, 0.065, 0.5, 0.16, `copper`),
      a(0.055, 0.05, 0.36, -0.22, `white`),
      a(0.085, 0.085, 0.05, 0.42, `woodDark`));
  }
  q0(e, Gu - 0.4, n, Ku + 0.4, 0.9);
}
var $0 = (e, t) => [Z0, Q0][t](e);
