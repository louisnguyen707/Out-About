// Diều trên Đồi Thả Diều.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var A2 = 26;
function j2(e, t) {
  let n = new Group();
  return (
    e.forEach((e, r) => {
      let i = new ShapeGeometry(new Shape(e.map(([e, t]) => new Vector2(e, t))), 10),
        a = i.getAttribute(`position`);
      for (let e = 0; e < a.count; e++) a.setZ(e, 0.1 * a.getX(e) ** 2 - r * 0.02);
      (i.computeVertexNormals(),
        n.add(new Mesh(i, J(t[r], { side: 2, emissive: t[r], emissiveIntensity: 0.32 }))));
    }),
    n
  );
}
var M2 = (e, t, n, r, i, a = 18) =>
  Array.from({ length: a + 1 }, (o, s) => [
    e + Math.cos(r + ((i - r) * s) / a) * n,
    t + Math.sin(r + ((i - r) * s) / a) * n,
  ]);
var N2 = {
  sao: ([e, t, n]) =>
    j2(
      [
        [...M2(0, -0.9, 1.75, 0.35, Math.PI - 0.35), ...M2(0, -1.55, 1.95, Math.PI - 0.55, 0.55)],
        [
          [0, 1.2],
          [0.2, 0.5],
          [0.16, -0.2],
          [0, -0.75],
          [-0.16, -0.2],
          [-0.2, 0.5],
        ],
        M2(0, -0.95, 0.28, 0, Math.PI * 2),
      ],
      [e, t, n],
    ),
  diamond: ([e, t, n]) =>
    j2(
      [
        [
          [0, 1.1],
          [0.8, 0.25],
          [0, -1.2],
          [-0.8, 0.25],
        ],
        [
          [0, 1.1],
          [0.8, 0.25],
          [0, 0.25],
        ],
        [
          [0, 0.25],
          [0, -1.2],
          [-0.8, 0.25],
        ],
      ],
      [e, t, n],
    ),
};
function P2({ kites: e }) {
  let t = new Group(),
    n = new LineBasicMaterial({ color: `#fff8ea`, transparent: !0, opacity: 0.4 }),
    r = e.map(({ at: e, height: r, from: i, shape: a, colours: o, size: s = 1 }, c) => {
      let l = N2[a](o);
      l.scale.setScalar(s);
      let u = (a === `sao` ? [-1, 1] : [0]).map((e) => {
          let n = new BufferGeometry();
          (n.setAttribute(`position`, new BufferAttribute(new Float32Array(156), 3)),
            n.setAttribute(
              `normal`,
              new BufferAttribute(
                new Float32Array(156).map((e, t) => +(t % 3 == 1)),
                3,
              ),
            ),
            n.setIndex(
              Array.from({ length: 25 }, (e, t) => [
                t * 2,
                t * 2 + 1,
                t * 2 + 2,
                t * 2 + 2,
                t * 2 + 1,
                t * 2 + 3,
              ]).flat(),
            ));
          let r = new Mesh(
            n,
            J(o[e > 0 ? 2 : 1], { side: 2, emissive: o[e > 0 ? 2 : 1], emissiveIntensity: 0.4 }),
          );
          return ((r.frustumCulled = !1), t.add(r), { side: e, mesh: r });
        }),
        d = new Line(
          new BufferGeometry().setAttribute(`position`, new BufferAttribute(new Float32Array(51), 3)),
          n,
        );
      return (
        (d.frustumCulled = !1),
        t.add(l, d),
        {
          kite: l,
          tails: u,
          line: d,
          at: e,
          height: r,
          from: new Vector3(i[0], Lf(...i) + 0.5, i[1]),
          size: s,
          seed: c * 2.4,
        }
      );
    }),
    i = new Vector3();
  return (
    (t.userData.update = (e) => {
      for (let { kite: t, tails: n, line: a, at: o, height: s, from: c, size: l, seed: u } of r) {
        let r = e * 0.32 + u;
        t.position.set(
          o[0] + Math.sin(r) * 3.4,
          s + Math.sin(r * 2) * 1.1 + Math.sin(e * 1.1 + u) * 0.25,
          o[1] + Math.cos(r * 0.7) * 1.6,
        );
        let d = Math.cos(r) * 0.3,
          f = Math.atan2(c.x - t.position.x, c.z - t.position.z);
        (t.rotation.set(-0.5 + Math.sin(e * 2.3 + u) * 0.05, f, -d, `YXZ`), t.updateMatrixWorld());
        for (let { side: r, mesh: a } of n) {
          let n = a.geometry.getAttribute(`position`);
          i.set(r * 0.62, r ? -0.3 : -1.15, 0).applyMatrix4(t.matrixWorld);
          for (let t = 0; t < A2; t++) {
            let a = t / 25,
              o = i.x + (1.4 * a + Math.sin(e * 3 - a * 7 + u + r) * 0.42 * a) * l,
              s = i.y - (4.6 * a - Math.sin(e * 2.2 - a * 6 + u) * 0.35 * a) * l,
              c = i.z - (1.6 * a + Math.cos(e * 2.6 - a * 6 + r) * 0.3 * a) * l,
              d = 0.085 * l * (1 - a * 0.7);
            (n.setXYZ(t * 2, o - d, s, c), n.setXYZ(t * 2 + 1, o + d, s + d * 0.4, c));
          }
          n.needsUpdate = !0;
        }
        let p = a.geometry.getAttribute(`position`);
        for (let e = 0; e <= 16; e++) {
          let n = e / 16;
          p.setXYZ(
            e,
            MathUtils.lerp(c.x, t.position.x, n),
            MathUtils.lerp(c.y, t.position.y, n) - Math.sin(n * Math.PI) * 2.2,
            MathUtils.lerp(c.z, t.position.z, n),
          );
        }
        p.needsUpdate = !0;
      }
    }),
    t
  );
}
