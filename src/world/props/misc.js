// Đồ vật: cột cờ, lửa trại, xô câu cá, cột mốc chỉ đường…
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function y2(e, t) {
  let n = Fu(404);
  for (let [n, r, i, a] of t.trees) e.add(n, { x: r, z: i, scale: a });
  for (let r of t.scatter) b2(e, r, n);
}
function b2(e, t, n) {
  if (t.fixed) {
    for (let [n, r, i] of t.fixed) e.add(t.species, { x: n, z: r, scale: i });
    return;
  }
  let r = (n, r) => !t.gap || e.stems.every((e) => Math.hypot(e.x - n, e.z - r) > t.gap);
  for (let i = 0, a = 0; i < t.tries && a < t.count; i++) {
    let [i, o] = t.at(n);
    if (!t.ok(i, o, mf) || !r(i, o) || fp(i, o) < 5) continue;
    // không cho cây ngẫu nhiên mọc đè lên đồ vật có treeGap (xem props/farm.js)
    if (K.props.some((e) => e.treeGap && Math.hypot(e.x - i, e.z - o) < e.treeGap)) continue;
    let s = t.skip?.(i, o) ?? 0;
    if (s && n() < s) continue;
    let [c, l] = typeof t.scale == `function` ? t.scale(i, o) : t.scale,
      u = c + n() * l;
    if (Xg(i, o) < v2(t.species) * u + 1) continue;
    let d = x2(t.species, n);
    (_p(i, o) || e.add(d, { x: i, z: o, scale: u, lowDetail: t.detail === `low` }), a++);
  }
}
function x2(e, t) {
  if (typeof e == `string`) return e;
  let n = 1;
  for (let [r, i] of e.slice(0, -1)) {
    if (t() < i / n) return r;
    n -= i;
  }
  return e.at(-1)[0];
}
function S2({ x: e, z: t, rotation: n }) {
  let r = (e) => J(e, { side: 2 }),
    i = new $p({
      canvas: r(`#f3e3bd`),
      band: r(`#e6a98a`),
      inside: r(`#7b5a5c`),
      pole: J(`#9a6b47`),
      rope: J(`#e9d9b4`),
      roll: J(`#8fb3d9`),
      pillow: J(`#fff6e4`),
    }),
    [a, o, s] = [1.15, 1.55, 1.35],
    c = (e, t, n, r = 0) => {
      let i = (t) => [e * a * t, o * (1 - t) - 0.1 * Math.sin(Math.PI * t) + r],
        s = [];
      for (let e = 0; e < 6; e++) {
        let [r, a] = i(e / 6),
          [o, c] = i((e + 1) / 6);
        s.push(r, a, t, o, c, t, r, a, n, o, c, t, o, c, n, r, a, n);
      }
      let c = new BufferGeometry();
      return (
        c.setAttribute(`position`, new Uint8ClampedBufferAttribute(e > 0 ? s.slice() : s, 3)),
        c.computeVertexNormals(),
        c
      );
    };
  for (let e of [-1, 1]) {
    (i.add(`canvas`, c(e, -s, s)),
      i.add(`band`, c(e, s - 0.3, s + 0.02, 0.012), c(e, -s - 0.02, -s + 0.3, 0.012)),
      i.add(
        `canvas`,
        Y(
          new ShapeGeometry(
            new Shape([
              new Vector2(e * a, 0),
              new Vector2(e * 0.62, 0),
              new Vector2(e * 0.5, 0.42),
              new Vector2(e * 0.02, o - 0.03),
            ]),
          ).translate(0, 0, s),
        ),
      ),
      i.add(`pole`, Qp([e * -0.07, o + 0.14], [e * a * 0.98, 0.02], 0.055, 0.055, s + 0.05)));
    for (let t of [-1, 1])
      i.add(
        `rope`,
        Y(
          new CylinderGeometry(0.011, 0.011, 1.25, 4)
            .rotateZ(e * 1.08)
            .translate(e * (a + 0.42), 0.26, t * (s - 0.25)),
        ),
      );
  }
  (i.add(
    `inside`,
    Zp(
      [
        [-a, 0],
        [a, 0],
        [0, o - 0.04],
      ],
      -s,
      -s + 0.03,
    ),
    X(a * 1.9, 0.02, s * 1.95, 0, 0.02, 0),
  ),
    i.add(
      `roll`,
      Y(
        new CapsuleGeometry(0.28, 1.5, 4, 12)
          .rotateX(Math.PI / 2)
          .scale(1, 0.34, 1)
          .translate(-0.25, 0.12, -0.1),
      ),
    ),
    i.add(`pillow`, Q(0.24, -0.25, 0.18, 0.82, 1.1, 0.42, 0.75)));
  let l = i.build();
  return (l.position.set(e, Lf(e, t) - 0.03, t), (l.rotation.y = n), l);
}
function C2({ x: e, z: t }) {
  let n = new $p({
    stone: J(`#a79aa6`),
    log: J(`#7c5340`),
    ember: new MeshBasicMaterial({ color: `#ff9a4d` }),
  });
  for (let e = 0; e < 9; e++) {
    let t = (e / 9) * Math.PI * 2,
      r = 0.13 + (e % 3) * 0.018;
    n.add(`stone`, Q(r, Math.cos(t) * 0.52, 0.06, Math.sin(t) * 0.52, 1.15, 0.8, 1, 8));
  }
  for (let e = 0; e < 4; e++)
    n.add(
      `log`,
      Y(
        new CylinderGeometry(0.055, 0.065, 0.8, 7)
          .rotateX(1.02)
          .translate(0, 0.16, 0.2)
          .rotateY((e / 4) * Math.PI * 2 + 0.4),
      ),
    );
  n.add(`ember`, Q(0.2, 0, 0.05, 0, 1, 0.35, 1, 10));
  let r = n.build(),
    i = new Mesh(
      ((e, t) => new PlaneGeometry(e, t).translate(0, t / 2, 0))(0.95, 1.25),
      new ShaderMaterial({
        transparent: !0,
        depthWrite: !1,
        side: 2,
        uniforms: { uTime: q.uTime },
        vertexShader: `
        varying vec2 vUv;
        void main(){
          vUv = uv;
          vec3 c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          vec3 side = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
          gl_Position = projectionMatrix * viewMatrix * vec4(c + side * position.x + vec3(0.0, position.y + 0.06, 0.0), 1.0);
        }`,
        fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        ${Op}
        void main(){
          vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
          p.x += (gNoise(vec2(p.y * 3.0 - uTime * 2.6, 1.0)) - 0.5) * 0.55 * p.y;
          float body = 1.25 * sqrt(p.y + 0.02) * pow(max(1.0 - p.y, 0.0), 1.15);
          float lick = (gNoise(vec2(p.x * 3.4, p.y * 3.0 - uTime * 3.6)) - 0.5) * 0.5;
          float d = body - abs(p.x) + lick * p.y;
          // three flat tongues of colour
          vec3 c = vec3(1.0, 0.36, 0.14);
          c = mix(c, vec3(1.0, 0.66, 0.22), step(0.13, d));
          c = mix(c, vec3(1.0, 0.93, 0.62), step(0.29, d - p.y * 0.2));
          gl_FragColor = vec4(c * 1.15, smoothstep(0.0, 0.035, d));
        }`,
      }),
    ),
    a = new Mesh(
      new PlaneGeometry(7.5, 7.5).rotateX(-Math.PI / 2).translate(0, 0.42, 0),
      new ShaderMaterial({
        transparent: !0,
        depthWrite: !1,
        blending: 2,
        uniforms: { uTime: q.uTime },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main(){
          float d = length(vUv - 0.5) * 2.0;
          float flicker = 0.86 + 0.09 * sin(uTime * 9.0) + 0.05 * sin(uTime * 23.0);
          gl_FragColor = vec4(vec3(1.0, 0.52, 0.2) * pow(max(1.0 - d, 0.0), 2.2) * 0.5 * flicker, 1.0);
        }`,
      }),
    );
  return ((i.renderOrder = 3), (a.renderOrder = 2), r.add(i, a), r.position.set(e, Lf(e, t), t), r);
}
function w2({ y: e, pail: [t, n], stool: r }) {
  let i = new Xp({
    tin: [`#a9cfdb`, `#6a8eaa`],
    band: [`#f3a98f`, `#b56d7c`],
    water: [`#8fd3cf`, `#4f9aa3`],
    handle: [`#f6ecd8`, `#b9a9b4`],
    fish: [`#f5a35f`, `#bb6a52`],
    fin: [`#ffd08a`, `#cd8c62`],
    seat: [`#e6bd84`, `#a97f68`],
    leg: [`#b98460`, `#7c5856`],
    rope: [`#f0ddb5`, `#b39b86`],
  });
  (i.add(
    `tin`,
    Y(new CylinderGeometry(0.2, 0.15, 0.3, 18, 1, !0).translate(0, 0.15, 0)),
    Z(0.15, 0.15, 0.02, 0, 0.01, 0, 18),
  ),
    i.add(
      `band`,
      Y(new TorusGeometry(0.2, 0.014, 6, 20).rotateX(Math.PI / 2).translate(0, 0.3, 0)),
      Z(0.181, 0.176, 0.035, 0, 0.17, 0, 18),
    ),
    i.add(`water`, Z(0.185, 0.185, 0.01, 0, 0.24, 0, 18)),
    i.add(`handle`, Y(new TorusGeometry(0.2, 0.011, 6, 18, Math.PI).rotateX(1.15).translate(0, 0.3, 0))));
  for (let [e, t, n] of [
    [0.4, 0.25, 1],
    [2.7, -0.35, 0.8],
  ]) {
    let r = (r) =>
      Y(
        r
          .scale(n, n, n)
          .rotateZ(t)
          .rotateY(e)
          .translate(Math.cos(e) * 0.06, 0.22, Math.sin(e) * 0.06),
      );
    i.add(`fish`, r(new SphereGeometry(0.06, 12, 9).scale(1, 2.2, 0.6).translate(0, 0.06, 0)));
    for (let e of [-1, 1])
      i.add(
        `fin`,
        r(
          new SphereGeometry(0.055, 10, 7)
            .scale(0.55, 1.2, 0.22)
            .rotateZ(e * -0.55)
            .translate(e * 0.035, 0.24, 0),
        ),
      );
  }
  let [a, o] = [r[0] - t, r[1] - n];
  (i.add(`seat`, Z(0.2, 0.19, 0.055, a, 0.31, o, 18)),
    i.add(`rope`, Y(new TorusGeometry(0.197, 0.014, 6, 20).rotateX(Math.PI / 2).translate(a, 0.31, o))));
  for (let e = 0; e < 3; e++) {
    let t = e * 2.094 + 0.5;
    i.add(
      `leg`,
      Y(
        new CylinderGeometry(0.024, 0.02, 0.32, 8)
          .rotateZ(Math.cos(t) * 0.2)
          .rotateX(-Math.sin(t) * 0.2)
          .translate(a + Math.cos(t) * 0.14, 0.15, o + Math.sin(t) * 0.14),
      ),
    );
  }
  let s = i.build();
  return (
    s.position.set(t, e, n),
    (s.userData.solids = [
      { x: t, z: n, r: 0.2 },
      { x: r[0], z: r[1], r: 0.2 },
    ]),
    s
  );
}
function T2({ id: e, x: t, z: n, rotation: r = 0 }) {
  let i = { w: 1.5, h: 0.72 },
    a = hv(i, () => r_.boards[e]).board;
  for (let e of a.children) e.position.y = 0.98;
  let o = new Xp({
    post: [`#a5785a`, `#6d4f58`],
    cap: [`#ffd277`, `#b5874f`],
    leaf: [`#94c86e`, `#4f8d68`],
    petal: [`#fff3da`, `#cdbcc4`],
    heart: [`#fbd98a`, `#cc9c72`],
    float: [`#f08f7c`, `#b35f72`],
    white: [`#fffaf0`, `#c9bfd4`],
  });
  for (let e of [-1, 1]) {
    (o.add(`post`, Z(0.05, 0.06, 1.75, e * (i.w / 2 + 0.1), 0.6, 0, 9)),
      o.add(`cap`, Q(0.075, e * (i.w / 2 + 0.1), 1.5, 0, 1, 1, 1, 12)));
    for (let t = 0; t < 5; t++) {
      let n = t * 1.9 + e;
      (o.add(
        `leaf`,
        Q(0.085, e * (i.w / 2 + 0.1) + Math.cos(n) * 0.13, 0.05, Math.sin(n) * 0.13, 1.2, 0.8, 1, 8),
      ),
        t % 2 &&
          o.add(
            `petal`,
            Q(0.045, e * (i.w / 2 + 0.1) + Math.cos(n) * 0.16, 0.14, Math.sin(n) * 0.16, 1, 0.7, 1, 8),
          ));
    }
  }
  let s = i.w / 2 + 0.1;
  return (
    o.add(`post`, X(0.012, 0.2, 0.012, s + 0.11, 1.28, 0), X(0.14, 0.03, 0.03, s + 0.06, 1.39, 0)),
    o.add(
      `float`,
      Y(new SphereGeometry(0.06, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2).translate(s + 0.11, 1.13, 0)),
    ),
    o.add(
      `white`,
      Y(
        new SphereGeometry(0.06, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).translate(
          s + 0.11,
          1.13,
          0,
        ),
      ),
    ),
    a.add(o.build()),
    a.position.set(t, Lf(t, n), n),
    (a.rotation.y = r),
    (a.userData.solids = [-1, -0.5, 0, 0.5, 1].map((e) => ({
      x: t + Math.cos(r) * e * 0.7,
      z: n - Math.sin(r) * e * 0.7,
      r: 0.14,
    }))),
    a
  );
}
