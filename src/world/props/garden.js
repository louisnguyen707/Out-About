// Vườn: đường đá, ghế băng, đống củi, hàng rào, sỏi đá.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function H2({ x: e, z: t, rotation: n = 0, colour: r = `coral` }) {
  let i = new Xp({
      white: [`#fffaf0`, `#c9bfd4`],
      coral: [`#f4a08a`, `#b56a7c`],
      mint: [`#93d0bd`, `#5b93a0`],
      lilac: [`#c5b3e6`, `#8878b4`],
      foot: [`#d6cbbb`, `#978da0`],
      ink: [`#8a6d6a`, `#66505e`],
      leaf: [`#94c86e`, `#4f8d68`],
      petal: [`#fbd98a`, `#cc9c72`],
    }),
    a = (e, t, n, r, i = 0) => {
      let a = new Shape();
      return (
        a.moveTo(-e / 2, i),
        a.lineTo(e / 2, i),
        a.lineTo(e / 2, i + t),
        n ? a.absellipse(0, i + t, e / 2, e * 0.46, 0, Math.PI, !1) : a.lineTo(-e / 2, i + t),
        Y(
          new ExtrudeGeometry(a, {
            depth: r,
            bevelEnabled: !0,
            bevelSize: 0.025,
            bevelThickness: 0.025,
            bevelSegments: 3,
            curveSegments: 18,
          }).translate(0, 0, -r / 2),
        )
      );
    };
  i.add(`white`, a(0.5, 0.42, !1, 0.17, 0.1))
    .add(r, a(0.5, 0.1, !0, 0.17, 0.5))
    .add(`foot`, a(0.66, 0.12, !1, 0.32, -0.04));
  for (let e of [-1, 1]) {
    let t = (t) => Y(t.rotateY(e < 0 ? Math.PI : 0));
    for (let e = 0; e < 5; e++)
      i.add(
        r,
        t(
          new CircleGeometry(0.036, 12).translate(
            -0.1 + Math.cos(e * 1.257 + 0.3) * 0.046,
            0.34 + Math.sin(e * 1.257 + 0.3) * 0.046,
            0.113,
          ),
        ),
      );
    (i.add(`petal`, t(new CircleGeometry(0.026, 12).translate(-0.1, 0.34, 0.1145))),
      i.add(
        `ink`,
        t(new PlaneGeometry(0.13, 0.03).translate(0.08, 0.34, 0.113)),
        t(new CircleGeometry(0.052, 3).translate(0.15, 0.34, 0.113)),
      ));
  }
  for (let e = 0; e < 9; e++) {
    let t = e * 2.4;
    (i.add(`leaf`, Q(0.09, Math.cos(t) * 0.38, 0.04, Math.sin(t) * 0.24, 1.2, 0.8, 1, 8)),
      e % 2 && i.add(`petal`, Q(0.045, Math.cos(t) * 0.4, 0.13, Math.sin(t) * 0.27, 1, 0.7, 1, 8)));
  }
  let o = i.build();
  return (o.position.set(e, Lf(e, t), t), (o.rotation.y = n), o);
}
function U2({ paths: e }) {
  let t = Fu(88),
    n = { a: [`#e6dccb`, `#a79bb0`], b: [`#d9cfc6`, `#9a90a8`], c: [`#eadbc4`, `#ab98a6`] },
    r = new Map();
  for (let i of e) {
    let e = wf(i),
      a = e.getLength();
    for (let i = 0.6; i < a - 0.4; i += 0.62 + t() * 0.14) {
      let o = e.getPointAt(i / a),
        s = e.getTangentAt(i / a),
        c = t() < 0.62;
      for (let e of c ? [-1, 1] : [0]) {
        let i = c ? 0.27 + t() * 0.09 : 0.36 + t() * 0.1,
          a = e * (0.36 + t() * 0.08) + (t() - 0.5) * 0.16,
          [l, u] = [o.x - s.z * a, o.z + s.x * a];
        if (ap(l, u) > 0.3 || Vf(l, u) || op(l, u) > 0.5) continue;
        let d = 9 + Math.floor(t() * 3),
          [f, p] = [t() * 6.28, t() * 6.28],
          m = t() * 6.28,
          h = [(t() - 0.5) * 0.06, (t() - 0.5) * 0.06],
          g = (e, t) =>
            Array.from({ length: d }, (n, r) => {
              let a = (r / d) * Math.PI * 2,
                o = i * (1 + 0.12 * Math.sin(a * 2 + f) + 0.07 * Math.sin(a * 3 + p)) + e,
                [s, c] = [Math.cos(a + m) * o, Math.sin(a + m) * o];
              return [l + s, Lf(l, u) + t + s * h[0] + c * h[1], u + c];
            }),
          [_, v, y] = [g(-0.045, 0.062), g(0, 0.035), g(0.012, -0.05)],
          b = [];
        for (let e = 0; e < d; e++) {
          let t = (e + 1) % d;
          b.push(l, Lf(l, u) + 0.066, u, ..._[t], ..._[e]);
          for (let [n, r] of [
            [_, v],
            [v, y],
          ])
            b.push(...n[e], ...n[t], ...r[e], ...r[e], ...n[t], ...r[t]);
        }
        let x = new BufferGeometry();
        (x.setAttribute(`position`, new Uint8ClampedBufferAttribute(b, 3)), x.computeVertexNormals());
        let S = `${Math.floor(l / 24)},${Math.floor(u / 24)}`;
        (r.has(S) || r.set(S, new Xp(n)), r.get(S).add(`abc`[Math.floor(t() * 3)], x));
      }
    }
  }
  let i = new Group();
  for (let e of r.values()) {
    let t = e.build({ cast: !1 });
    (t.layers.set(1), i.add(t));
  }
  return i;
}
function W2({ x: e, z: t, rotation: n }) {
  let r = new $p({ wood: J(`#8c5c3e`), leg: J(`#5f4234`) });
  for (let e = 0; e < 3; e++) r.add(`wood`, X(1.7, 0.06, 0.14, 0, 0.46, -0.16 + e * 0.17));
  for (let e = 0; e < 2; e++)
    r.add(
      `wood`,
      Y(new BoxGeometry(1.7, 0.15, 0.05).rotateX(-0.2).translate(0, 0.72 + e * 0.2, -0.3 - e * 0.04)),
    );
  for (let e of [-1, 1])
    r.add(
      `leg`,
      X(0.09, 0.46, 0.46, e * 0.7, 0.22, 0),
      Y(new BoxGeometry(0.09, 0.62, 0.08).rotateX(-0.2).translate(e * 0.7, 0.74, -0.34)),
    );
  let i = r.build();
  return (i.position.set(e, Lf(e, t), t), (i.rotation.y = n), i);
}
function G2({ x: e, z: t, width: n, depth: r, height: i }) {
  let a = new $p({
      a: J(`#b98257`),
      b: J(`#a87049`),
      c: J(`#c69062`),
      log: J(`#7d5340`),
      ring: J(`#d3a877`),
    }),
    o = r / 3;
  [`a`, `c`, `b`].forEach((e, t) => {
    let r = n + [0.04, -0.05, 0.09][t];
    (a.add(e, X(r, 0.075, o - 0.018, [0.02, -0.01, 0][t], i - 0.0375, (t - 1) * o)),
      t !== 1 &&
        a.add(
          e,
          Y(
            new CylinderGeometry(0.0375, 0.0375, r, 8)
              .rotateZ(Math.PI / 2)
              .translate(0, i - 0.0375, (t - 1) * (o * 1.5 - 0.01)),
          ),
        ));
  });
  for (let e of [-1, 1]) {
    let t = e * (n / 2 - 0.42);
    a.add(
      `log`,
      Y(
        new CylinderGeometry(0.17, 0.19, r * 0.92, 12)
          .rotateX(Math.PI / 2)
          .scale(1, 1.05, 1)
          .translate(t, i - 0.25, 0),
      ),
    );
    for (let e of [-1, 1])
      a.add(
        `ring`,
        Y(
          new CylinderGeometry(0.125, 0.125, 0.012, 12)
            .rotateX(Math.PI / 2)
            .translate(t, i - 0.25, e * r * 0.463),
        ),
      );
  }
  let s = a.build();
  return (s.position.set(e, Lf(e, t), t), s);
}
function K2({ from: [e, t], to: [n, r] }) {
  let i = new $p({ wood: J(`#96684a`) }),
    a = Math.hypot(n - e, r - t),
    o = Math.round(a / 2),
    s = -Math.atan2(r - t, n - e),
    c = null;
  for (let l = 0; l <= o; l++) {
    let u = e + ((n - e) * l) / o,
      d = t + ((r - t) * l) / o,
      f = Lf(u, d);
    if ((i.add(`wood`, X(0.14, 1.1, 0.14, u, f + 0.45, d)), c))
      for (let e of [0.45, 0.8]) {
        let t = new BoxGeometry(a / o, 0.1, 0.06);
        (t
          .rotateZ(Math.atan2(f - c.y, a / o))
          .rotateY(s)
          .translate((u + c.x) / 2, (f + c.y) / 2 + e, (d + c.z) / 2),
          i.add(`wood`, Y(t)));
      }
    c = { x: u, y: f, z: d };
  }
  return i.build();
}
function q2({ clusters: e, scattered: t }) {
  let n = Fu(31),
    r = [],
    i = (e, t, i) => {
      let a = new IcosahedronGeometry(i, 2),
        o = a.attributes.position,
        s = n() * 10;
      for (let e = 0; e < o.count; e++) {
        let t = o.getX(e) / i,
          n = o.getY(e) / i,
          r = o.getZ(e) / i,
          a = 1 + 0.16 * Math.sin(t * 3.1 + s) * Math.cos(r * 2.7 + s) + 0.08 * Math.sin(n * 5 + s * 2);
        o.setXYZ(e, o.getX(e) * a * 1.25, o.getY(e) * a * 0.72, o.getZ(e) * a);
      }
      (a.computeVertexNormals(), a.rotateY(n() * 6.28).translate(e, Lf(e, t) + i * 0.16, t), r.push(Y(a)));
    },
    a = (e, t, n) => {
      (i(e, t, n), i(e + n * 1.5, t + n * 0.5, n * 0.6), i(e - n * 0.8, t + n * 1.2, n * 0.45));
    };
  e.forEach((e) => a(...e));
  for (let e = 0; e < t; e++) {
    let e = (n() - 0.5) * 170,
      t = -40 + n() * 150;
    ip(e, t) > 0.05 || ap(e, t) > 0.05 || sp(e, t) < 4 || i(e, t, 0.3 + n() * 0.6);
  }
  let o = J(`#9b96a8`).clone();
  o.onBeforeCompile = (e) => {
    ((e.vertexShader = e.vertexShader
      .replace(
        `#include <common>`,
        `#include <common>
varying vec3 vRN;`,
      )
      .replace(
        `#include <beginnormal_vertex>`,
        `#include <beginnormal_vertex>
vRN = normal;`,
      )),
      (e.fragmentShader = e.fragmentShader
        .replace(
          `#include <common>`,
          `#include <common>
varying vec3 vRN;`,
        )
        .replace(
          `#include <color_fragment>`,
          `#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.52, 0.16), smoothstep(0.62, 0.8, normalize(vRN).y) * 0.85);`,
        )));
  };
  let s = new Mesh(mergeGeometries(r), o);
  return ((s.castShadow = s.receiveShadow = !0), s);
}
