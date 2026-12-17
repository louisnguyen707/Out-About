// Nội thất Nhà Cối Xay Gió: lò bánh, bột, bánh mì, bánh răng cối xay.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Pv = {
  ...V0,
  lining: [`#fff1d8`, `#cdbdb8`],
  liningMill: [`#f6e6cc`, `#bfaeb0`],
  beam: [`#b07f5a`, `#735256`],
  plankA: [`#dfb88a`, `#9c7672`],
  plankB: [`#d5ab7c`, `#936d6b`],
  sky: [`#dcf0fb`, `#dcf0fb`, { glow: !0 }],
  grey: [`#c9c2ba`, `#8d8792`],
  greyDark: [`#aaa39f`, `#777180`],
  linen: [`#f3e4c6`, `#b7a39c`],
  flour: [`#fffdf6`, `#d8cfd4`],
  crust: [`#dc9f5c`, `#9c6653`],
  crustDark: [`#c98645`, `#8c5848`],
  wheat: [`#efcb78`, `#b48f62`],
};
var Fv = (e) => new Xp(Pv, { material: qp(e) });
var Iv = (e) => e.build({ receive: !0 });
var Lv = W - kd;
function Rv(e, t, n, r, i = `lining`) {
  e(i, X(n - t, r - G - 0.82, 0.08, (t + n) / 2, (r + G + 0.78) / 2, 0.04));
  let a = Math.max(1, Math.round((n - t) / 0.24)),
    o = (n - t) / a;
  for (let n = 0; n < a; n++)
    e(n % 2 ? `plankA` : `plankB`, X(o - 0.012, 0.8, 0.1, t + (n + 0.5) * o, G + 0.4, 0.05));
  e(`beam`, X(n - t, 0.07, 0.15, (t + n) / 2, G + 0.83, 0.07));
}
function zv(e, t, n, r, i) {
  e(`sky`, X(r, i, 0.03, t, n, 0.1));
  for (let a of [-1, 1])
    e(
      `white`,
      X(0.09, i + 0.16, 0.1, t + a * (r / 2 + 0.03), n, 0.12),
      X(r + 0.1, 0.09, 0.1, t, n + a * (i / 2 + 0.03), 0.12),
    );
  (e(`white`, X(0.04, i, 0.05, t, n, 0.13), X(r, 0.04, 0.05, t, n + i * 0.1, 0.13)),
    e(`beam`, X(r + 0.36, 0.06, 0.26, t, n - i / 2 - 0.09, 0.16)));
}
var Bv = (e, t, n, r, i = 0, a = 1) => {
  e.add(
    `crust`,
    Y(
      new SphereGeometry(0.11, 12, 8)
        .scale(1.5 * a, 0.75, 0.95)
        .rotateY(i)
        .translate(t, n + 0.07, r),
    ),
  );
  for (let o of [-1, 0, 1])
    e.add(
      `flour`,
      Y(
        new BoxGeometry(0.018, 0.012, 0.13)
          .rotateY(0.5)
          .translate(o * 0.075 * a, 0.085 - Math.abs(o) * 0.008, 0)
          .rotateY(i)
          .translate(t, n + 0.07, r),
      ),
    );
};
var Vv = (e, t, n, r, i = 1, a = 0) => {
  let o = (e) => Y(e.rotateZ(a).scale(i, i, i).translate(t, n, r));
  (e.add(
    `linen`,
    o(new SphereGeometry(0.28, 14, 10).scale(1, 1.15, 0.9).translate(0, 0.29, 0)),
    o(new CylinderGeometry(0.12, 0.07, 0.12, 10).translate(0, 0.66, 0)),
  ),
    e.add(`crustDark`, o(new TorusGeometry(0.075, 0.018, 6, 14).rotateX(Math.PI / 2).translate(0, 0.6, 0))));
};
function Hv(e) {
  let [t, n, r, i] = Nd.oven,
    [a, o, s, c] = H0([t, n, r, i]),
    l = G + 0.78;
  (e.add(`brick`, X(s, 0.72, c, a, G + 0.36, o)),
    e.add(`grey`, X(s + 0.1, 0.08, c + 0.12, a, l, o)),
    e.add(
      `lining`,
      Y(
        new SphereGeometry(0.78, 26, 12, 0, Math.PI * 2, 0, Math.PI / 2)
          .scale(1.04, 1.05, 0.9)
          .translate(a, l + 0.03, o - 0.02),
      ),
    ),
    e.add(`brick`, X(0.62, Dd - l - 0.5, 0.62, a + 0.05, (Dd + l + 0.5) / 2, o - 0.12)));
  let u = i - 0.06;
  for (let t = 0; t <= 8; t++) {
    let n = (t / 8) * Math.PI;
    e.add(
      t % 2 ? `brick` : `crustDark`,
      Y(
        new BoxGeometry(0.14, 0.15, 0.22)
          .translate(0.4, 0, 0)
          .rotateZ(n)
          .translate(a, l + 0.12, u - 0.08),
      ),
    );
  }
  let d = new Shape();
  (d.moveTo(-0.34, 0),
    d.lineTo(0.34, 0),
    d.lineTo(0.34, 0.08),
    d.absarc(0, 0.08, 0.34, 0, Math.PI, !1),
    e.add(
      `iron`,
      Y(new ExtrudeGeometry(d, { depth: 0.1, bevelEnabled: !1 }).translate(a, l + 0.04, u - 0.12)),
    ),
    e.add(`ember`, X(0.5, 0.05, 0.05, a, l + 0.09, u)));
  for (let [t, n] of [
    [-0.14, 0.75],
    [0.02, 1.05],
    [0.16, 0.8],
  ])
    e.add(`fire`, Y(new ConeGeometry(0.075 * n, 0.28 * n, 7).translate(a + t, l + 0.1 + 0.14 * n, u + 0.01)));
  e.add(`iron`, X(0.8, 0.42, 0.04, a, G + 0.3, i + 0.005));
  for (let [t, n] of [
    [-0.24, 0],
    [0, 0],
    [0.24, 0],
    [-0.12, 0.15],
    [0.12, 0.15],
  ])
    e.add(`woodDark`, U0(0.075, 0.12, a + t, G + 0.2 + n, i + 0.03, `z`, 9));
  e.add(
    `wood`,
    Y(new CylinderGeometry(0.018, 0.018, 1.7, 6).rotateX(-0.12).translate(t - 0.12, G + 0.85, n + 0.35)),
    Y(new BoxGeometry(0.28, 0.36, 0.03).rotateX(-0.12).translate(t - 0.12, G + 1.78, n + 0.24)),
  );
}
function Uv(e) {
  let t = Fu(21);
  (X0(e, G, [[Td + 0.1, -W + 0.1, Ed - 0.1, W - 0.1]], t), Hv(e));
  {
    let [t, n, r, i] = H0(Nd.table),
      a = G + Nd.table[4];
    for (let o = 0; o < 4; o++)
      e.add(
        o % 2 ? `woodPale` : `plankA`,
        X(r, 0.07, i / 4 - 0.01, t, a - 0.035, n - i / 2 + (o + 0.5) * (i / 4)),
      );
    for (let [a, o] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      e.add(`wood`, X(0.1, 0.7, 0.1, t + a * (r / 2 - 0.12), G + 0.35, n + o * (i / 2 - 0.1)));
    (e.add(`wood`, X(r - 0.3, 0.07, 0.07, t, G + 0.2, n)),
      e.add(
        `flour`,
        Y(
          new CylinderGeometry(0.34, 0.34, 0.008, 20)
            .scale(1.2, 1, 0.8)
            .translate(t + 0.05, a + 0.005, n + 0.04),
        ),
        Y(new SphereGeometry(0.16, 14, 8).scale(1.25, 0.6, 1).translate(t + 0.02, a + 0.07, n)),
      ),
      e.add(
        `plankB`,
        U0(0.04, 0.42, t + 0.4, a + 0.05, n + 0.2, `x`, 12),
        U0(0.018, 0.62, t + 0.4, a + 0.05, n + 0.2, `x`, 8),
      ),
      e.add(`blue`, Z(0.17, 0.11, 0.14, t + 0.72, a + 0.07, n - 0.14, 18)),
      e.add(`flour`, Z(0.15, 0.15, 0.02, t + 0.72, a + 0.14, n - 0.14, 18)),
      Bv(e, t - 0.84, a, n + 0.08, 0.4),
      Bv(e, t - 0.62, a, n - 0.2, -0.3),
      Bv(e, t - 0.52, a, n + 0.2, 0.9, 0.8));
    for (let r = 0; r < 9; r++)
      e.add(
        `wheat`,
        Y(
          new CylinderGeometry(0.008, 0.005, 0.44, 4)
            .rotateZ(Math.PI / 2 + (r - 4) * 0.03)
            .translate(t - 0.05 + (r % 3) * 0.01, a + 0.02 + (r % 2) * 0.012, n - 0.3 + r * 0.008),
        ),
      );
    (K0(e, Nd.stoolA, G, `mint`), K0(e, Nd.stoolB, G, `butter`));
  }
  {
    let [t, n, r, i] = H0(Nd.shelves);
    e.add(`wood`, X(r, 0.7, i, t, G + 0.35, n));
    for (let a of [-1, 1])
      (e.add(`plankA`, X(r / 2 - 0.08, 0.52, 0.03, t + a * r * 0.24, G + 0.36, n + i / 2 + 0.01)),
        e.add(`copper`, Q(0.024, t + a * 0.07, G + 0.42, n + i / 2 + 0.04)));
    for (let a of [0.72, 1.16, 1.6]) e.add(`woodPale`, X(r + 0.04, 0.05, i - 0.02, t, G + a, n));
    for (let a of [-1, 1]) e.add(`wood`, X(0.06, 1.05, i - 0.04, t + a * (r / 2 - 0.03), G + 1.2, n));
    for (let r = 0; r < 4; r++) Bv(e, t - 0.5 + r * 0.33, G + 0.745, n + 0.02, 1.2 + r * 0.2, 0.85);
    for (let [r, i] of [`rose`, `butter`, `mint`, `blue`, `lilac`].entries())
      (e.add(i, Z(0.075, 0.075, 0.19, t - 0.54 + r * 0.27, G + 1.28, n, 12)),
        e.add(`white`, Z(0.065, 0.08, 0.035, t - 0.54 + r * 0.27, G + 1.39, n, 12)));
    (q0(e, t + 0.4, G + 1.62, n, 0.5), e.add(`copper`, Z(0.14, 0.1, 0.2, t - 0.3, G + 1.73, n, 16)));
  }
  {
    let [t, n, r, i] = H0(Nd.seat);
    e.add(`wood`, X(r, 0.36, i, t, G + 0.18, n));
    for (let a of [-1, 0, 1])
      e.add(`plankA`, X(r / 3 - 0.08, 0.24, 0.03, t + (a * r) / 3, G + 0.18, n - i / 2 - 0.01));
    (e.add(`mint`, W0(r, 0.16, i, t, G + 0.42, n)),
      e.add(`rose`, W0(0.36, 0.32, 0.13, t - r / 2 + 0.26, G + 0.64, n + 0.14)));
    let [a, o, s] = [t + 0.42, G + 0.5, n - 0.02];
    (e.add(
      `crust`,
      Y(new SphereGeometry(0.2, 18, 12).scale(1.3, 0.72, 0.95).translate(a, o + 0.12, s)),
      Q(0.115, a - 0.2, o + 0.15, s - 0.1, 1.08, 0.92, 1, 14),
    ),
      e.add(`flour`, Q(0.05, a - 0.28, o + 0.12, s - 0.15, 1, 0.7, 1, 9)));
    for (let t of [-1, 1])
      e.add(
        `crust`,
        Y(new ConeGeometry(0.042, 0.08, 5).translate(a - 0.2 + t * 0.06, o + 0.27, s - 0.1 + t * 0.02)),
      );
    e.add(
      `crustDark`,
      Y(
        new TorusGeometry(0.2, 0.036, 8, 18, 2.6)
          .rotateX(Math.PI / 2)
          .rotateY(0.5)
          .translate(a + 0.03, o + 0.05, s),
      ),
    );
    for (let t of [-0.06, 0.04, 0.13])
      e.add(
        `crustDark`,
        Y(
          new TorusGeometry(0.15, 0.014, 5, 12, 1.5)
            .rotateZ(0.85)
            .rotateY(Math.PI / 2)
            .translate(a + t, o + 0.1, s),
        ),
      );
  }
  {
    let [t, n] = H0(Nd.sacks);
    (Vv(e, t - 0.14, G, n + 0.12, 1.05),
      Vv(e, t + 0.26, G, n + 0.16, 0.85, -0.1),
      Vv(e, t + 0.06, G, n - 0.22, 0.8, 0.12));
  }
  {
    let [t, n, r] = H0(Nd.baskets);
    e.add(
      `plankB`,
      Y(new CylinderGeometry(r * 0.42, r * 0.34, 0.5, 18, 1, !0).translate(t, G + 0.25, n)),
      Z(r * 0.35, r * 0.34, 0.04, t, G + 0.03, n, 18),
    );
    for (let i of [0.12, 0.3, 0.48])
      e.add(
        `woodPale`,
        Y(new TorusGeometry(r * (0.35 + i * 0.15), 0.022, 6, 24).rotateX(Math.PI / 2).translate(t, G + i, n)),
      );
    for (let r = 0; r < 7; r++) {
      let i = r * 2.4,
        a = 0.07 + (r % 3) * 0.06;
      e.add(
        r % 2 ? `crust` : `crustDark`,
        Y(
          new CapsuleGeometry(0.048, 0.56, 4, 9)
            .rotateX(Math.sin(i) * 0.2)
            .rotateZ(-Math.cos(i) * 0.2)
            .translate(t + Math.cos(i) * a, G + 0.55, n + Math.sin(i) * a),
        ),
      );
    }
  }
  (G0(e, 3.5, 0.85, 2.6, 1.5, G, [`mint`, `white`, `butter`]),
    e.add(`plankB`, X(0.95, 0.02, 0.5, Ad.at, G + 0.012, W - 0.55)));
}
var Wv = Sd.x;
function Gv(e) {
  for (let t = 0; t < 18; t++) {
    let n = -2.4 + (t + 0.5) * (4.8 / 18),
      r = Math.min(Math.sqrt(2.62 ** 2 - n * n), 2.5),
      [i, a] = [Wv - r, Math.min(Wv + r, Td + 0.1)];
    e.add(
      [`floorA`, `floorB`, `floorC`][(t * 2) % 3],
      X(a - i, 0.05, 4.8 / 18 - 0.012, (i + a) / 2, G - 0.025, n),
    );
  }
  e.add(`floorB`, Z(2.7, 2.7, 0.05, Wv, G - 0.08, 0, 32), X(1.2, 0.05, 4.9, Td - 0.45, G - 0.08, 0));
  let { r: t } = Pd.stones;
  for (let n = 0; n < 20; n++) {
    let r = (n / 20) * Math.PI * 2;
    e.add(
      n % 2 ? `plankA` : `plankB`,
      Y(
        new BoxGeometry((t * Math.PI * 2) / 20 - 0.012, 0.62, 0.07)
          .translate(0, 0, t - 0.035)
          .rotateY(r)
          .translate(Wv, G + 0.31, 0),
      ),
    );
  }
  for (let n of [0.12, 0.5])
    e.add(`iron`, Y(new CylinderGeometry(t + 0.012, t + 0.012, 0.05, 30, 1, !0).translate(Wv, G + n, 0)));
  e.add(`grey`, Z(t - 0.1, t - 0.1, 0.1, Wv, G + 0.55, 0, 30));
  for (let [t, n] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    e.add(`beam`, X(0.07, 1.2, 0.07, Wv + t * 0.55, G + 1.15, n * 0.55 + 0.02));
  for (let t of [-1, 1])
    e.add(`beam`, X(1.2, 0.07, 0.07, Wv, G + 1.5, t * 0.55), X(0.07, 0.07, 1.2, Wv + t * 0.55, G + 1.5, 0));
  (e.add(
    `plankA`,
    Y(new CylinderGeometry(0.52, 0.16, 0.5, 4, 1, !0).rotateY(Math.PI / 4).translate(Wv, G + 1.62, 0)),
  ),
    e.add(
      `wheat`,
      Y(new CylinderGeometry(0.44, 0.42, 0.04, 4).rotateY(Math.PI / 4).translate(Wv, G + 1.76, 0)),
    ));
  let { x: n, z: r, r: i } = Pd.bin,
    [a, o] = [(Wv + n) / 2 - 0.1, (0 + r) / 2 + 0.16];
  (e.add(
    `beam`,
    Y(
      new BoxGeometry(0.26, 0.05, 0.95)
        .rotateX(0.32)
        .rotateY(Math.atan2(n - Wv, r))
        .translate(a - 0.1, G + 0.58, o + 0.12),
    ),
  ),
    e.add(
      `flour`,
      Y(
        new BoxGeometry(0.17, 0.03, 0.9)
          .rotateX(0.32)
          .rotateY(Math.atan2(n - Wv, r))
          .translate(a - 0.1, G + 0.615, o + 0.12),
      ),
    ),
    e.add(`plankB`, Y(new CylinderGeometry(i, i * 0.88, 0.48, 16, 1, !0).translate(n, G + 0.24, r))),
    e.add(
      `iron`,
      Y(
        new CylinderGeometry(i * 0.97, i * 0.95, 0.045, 18, 1, !0)
          .scale(1.02, 1, 1.02)
          .translate(n, G + 0.36, r),
      ),
    ),
    e.add(
      `flour`,
      Y(
        new SphereGeometry(i * 0.93, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2)
          .scale(1, 0.55, 1)
          .translate(n, G + 0.4, r),
      ),
    ));
  for (let [t, i, a] of [
    [-0.75, 0.15, 0.5],
    [0.35, 0.42, 0.3],
  ])
    e.add(
      `flour`,
      Y(
        new CylinderGeometry(a, a, 0.008, 18)
          .scale(1.2, 1, 0.8)
          .translate(n + t * 0.4, G + 0.006, r - 0.35 + i),
      ),
    );
  let s = Pd.flour;
  for (let [t, n, r, i, a] of [
    [-0.2, 0.22, 0, 1.05, 0.06],
    [0.16, -0.28, 0, 1, -0.08],
    [-0.02, -0.02, 0.5, 0.85, 0.3],
  ])
    Vv(e, s.x + t, G + r, s.z + n, i, a);
}
function Kv(e) {
  let t = Fv(e);
  (t.add(`grey`, Z(0.8, 0.8, 0.2, 0, G + 0.71, 0, 34)),
    t.add(`greyDark`, Z(0.2, 0.2, 0.03, 0, G + 0.82, 0, 18)));
  for (let e = 0; e < 10; e++)
    t.add(
      `greyDark`,
      Y(new BoxGeometry(0.48, 0.012, 0.035).translate(0.5, G + 0.815, 0).rotateY((e / 10) * Math.PI * 2)),
    );
  t.add(`beam`, Z(0.075, 0.075, wd - G - 0.85, 0, (wd + G + 0.75) / 2, 0, 8));
  let n = wd - 0.42;
  t.add(
    `wood`,
    Y(
      new TorusGeometry(0.72, 0.07, 8, 34)
        .rotateX(Math.PI / 2)
        .scale(1, 1.3, 1)
        .translate(0, n, 0),
    ),
  );
  for (let e = 0; e < 4; e++)
    t.add(`wood`, Y(new BoxGeometry(1.4, 0.08, 0.1).rotateY((e / 4) * Math.PI).translate(0, n, 0)));
  for (let e = 0; e < 22; e++)
    t.add(
      `woodPale`,
      Y(new BoxGeometry(0.13, 0.1, 0.075).translate(0.84, n, 0).rotateY((e / 22) * Math.PI * 2)),
    );
  let r = Iv(t);
  return ((r.position.x = Wv), r);
}
var qv = Math.PI / 4;
var Jv = (e) => (t) => {
  let n = Fv(t);
  for (let t of e) {
    let e = (t + 0.5) * qv + Math.PI,
      r = (t, ...r) => n.add(t, ...r.map((t) => Y(t.translate(0, 0, -2.52).rotateY(e).translate(Wv, 0, 0)))),
      [i, a] = [t === 0 ? -1.45 : -1.04, t === 3 ? 1.45 : 1.04];
    (Rv(r, i, a, wd, `liningMill`),
      (t === 4 || t === 6) && zv(r, 0, G + 1.6, 0.62, 0.8),
      r(`beam`, X(a - i, 0.1, 0.16, (i + a) / 2, wd - 0.065, 0.06)));
  }
  return Iv(n);
};
function Yv(e) {
  let t = Fv(e),
    n = (e, ...n) => t.add(e, ...n.map((e) => Y(e.rotateY(Math.PI).translate(0, 0, Lv)))),
    [r, i] = [Ad.at - Ad.w / 2 - 0.14, Ad.at + Ad.w / 2 + 0.14];
  (Rv(n, -r, -(Td + kd), Dd), Rv(n, -(Ed - kd), -i, Dd));
  let a = Ad.sill + Ad.h + 0.08;
  n(`lining`, X(i - r, Dd - a, 0.08, -(r + i) / 2, (Dd + a) / 2, 0.04));
  for (let e of [r, i]) n(`beam`, X(0.12, a - G, 0.16, -e, (a + G) / 2, 0.06));
  n(
    `beam`,
    X(i - r + 0.12, 0.13, 0.16, -(r + i) / 2, a, 0.06),
    X(Ed - Td - kd * 2, 0.12, 0.16, -(Td + Ed) / 2, Dd - 0.075, 0.06),
  );
  let o = (e, t, n) => new CylinderGeometry(e, e, t, 30).rotateX(Math.PI / 2).translate(-Md.at, Md.y, n);
  (n(`beam`, o(Md.r + 0.13, 0.12, 0.08)),
    n(`sky`, o(Md.r, 0.1, 0.11)),
    n(`white`, X(Md.r * 2, 0.05, 0.05, -Md.at, Md.y, 0.17), X(0.05, Md.r * 2, 0.05, -Md.at, Md.y, 0.17)),
    n(`wood`, X(0.7, 0.08, 0.05, -6.2, G + 1.55, 0.1)));
  for (let [e, t] of [
    [-6.42, `mint`],
    [-6, `rose`],
  ])
    n(t, new CylinderGeometry(0.09, 0.2, 0.62, 10).scale(1, 1, 0.45).translate(e, G + 1.2, 0.17));
  return Iv(t);
}
function Xv(e) {
  let t = Fv(e),
    n = (e, ...n) => t.add(e, ...n.map((e) => Y(e.translate(0, 0, -Lv))));
  (Rv(n, Td + kd, Ed - kd, Dd),
    n(`beam`, X(Ed - Td - kd * 2, 0.12, 0.16, (Td + Ed) / 2, Dd - 0.075, 0.06)),
    zv(n, 3, G + 1.5, 1.1, 0.95),
    n(`iron`, U0(0.014, 0.9, 4.45, G + 1.75, 0.16, `x`, 6)));
  for (let [e, t] of [
    [4.15, 0.13],
    [4.45, 0.105],
    [4.74, 0.085],
  ])
    (n(`copper`, new CylinderGeometry(t, t, 0.05, 18).rotateX(Math.PI / 2).translate(e, G + 1.45, 0.15)),
      n(`iron`, X(0.02, 0.22, 0.02, e, G + 1.65, 0.15)));
  return Iv(t);
}
function Zv(e) {
  let t = Fv(e),
    n = (e, ...n) => t.add(e, ...n.map((e) => Y(e.rotateY(-Math.PI / 2).translate(Ed - kd, 0, 0))));
  return (
    Rv(n, -Lv, Lv, Dd),
    n(`beam`, X(Lv * 2, 0.12, 0.16, 0, Dd - 0.075, 0.06)),
    zv(n, 0.2, G + 1.42, 1, 1.05),
    Iv(t)
  );
}
function Qv(e) {
  let t = Fv(e),
    n = Td + kd / 2,
    r = G + jd.h;
  for (let e of [-1, 1]) {
    let i = (r, ...i) =>
        t.add(r, ...i.map((t) => Y(t.rotateY((e * Math.PI) / 2).translate(n + e * 0.02, 0, 0)))),
      a = e > 0 ? `lining` : `liningMill`;
    for (let e of [-1, 1]) {
      let [t, n] = e < 0 ? [-Lv, -jd.w / 2] : [jd.w / 2, Lv];
      Rv(i, t, n, Dd, a);
    }
    i(a, X(jd.w, Dd - r, 0.08, 0, (Dd + r) / 2, 0.04));
  }
  for (let e of [-1, 1])
    t.add(
      `beam`,
      X(0.32, jd.h, 0.12, n, G + jd.h / 2, e * (jd.w / 2 - 0.02)),
      Zp(
        [
          [0, 0],
          [0.4, 0],
          [0, 0.4],
        ],
        -0.06,
        0.06,
      )
        .rotateY(e > 0 ? Math.PI / 2 : -Math.PI / 2)
        .rotateX(Math.PI)
        .translate(n, r, e * (jd.w / 2 - 0.06)),
    );
  (t.add(`beam`, X(0.34, 0.16, jd.w + 0.2, n, r + 0.06, 0)),
    t.add(
      `wheat`,
      Y(new TorusGeometry(0.19, 0.05, 7, 20).rotateY(Math.PI / 2).translate(n + 0.2, r + 0.34, 0)),
    ));
  for (let e = 0; e < 5; e++)
    t.add(
      [`rose`, `butter`, `white`][e % 3],
      Q(0.045, n + 0.25, r + 0.34 + Math.sin(e * 1.26) * 0.19, Math.cos(e * 1.26) * 0.19, 1, 1, 1, 7),
    );
  return Iv(t);
}
function $v() {
  let e = null;
  return {
    floor(t) {
      let n = Fv(t);
      (Uv(n), Gv(n));
      let [r, i] = [Ad.at - Ad.w / 2, Ad.at + Ad.w / 2];
      for (let [e, t] of [
        [Td, r],
        [i, Ed],
      ])
        n.add(`beam`, X(t - e, 0.16, kd, (e + t) / 2, G + 0.08, W - kd / 2));
      n.add(
        `beam`,
        X(Ed - Td, 0.16, kd, (Td + Ed) / 2, G + 0.08, -W + kd / 2),
        X(kd, 0.16, W * 2, Ed - kd / 2, G + 0.08, 0),
      );
      for (let e of [-1, 1])
        n.add(`beam`, X(kd, 0.16, W - jd.w / 2, Td + kd / 2, G + 0.08, (e * (W + jd.w / 2)) / 2));
      return ((e = Kv(t)), [Iv(n), e]);
    },
    tower0: Jv([0]),
    tower3: Jv([3]),
    tower45: Jv([4, 5]),
    tower67: Jv([6, 7]),
    front: Yv,
    back: Xv,
    end: Zv,
    between: Qv,
    turn: (t) => (e.rotation.y = t * 1.8),
  };
}
var ey = { y: 7.75, z: 3.15 };
