// Sen ở Đầm Sen: lá, hoa, nụ.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var F2 = (e) => new Color(e).toArray();
function I2(e) {
  let t = [],
    n = [],
    r = [],
    i = [];
  e((e, a, o, s = 0) => {
    for (let [c, l, u, d, f] of [e, a, o]) (t.push(c, l, u), n.push(...d), r.push(...f), i.push(s));
  });
  let a = new BufferGeometry();
  return (
    a.setAttribute(`position`, new Uint8ClampedBufferAttribute(t, 3)),
    a.setAttribute(`aLit`, new Uint8ClampedBufferAttribute(n, 3)),
    a.setAttribute(`aShade`, new Uint8ClampedBufferAttribute(r, 3)),
    a.setAttribute(`aStalk`, new Uint8ClampedBufferAttribute(i, 1)),
    a.computeVertexNormals(),
    a
  );
}
function L2(e, t, n, r) {
  let [i, a] = [F2(n), F2(r)];
  for (let n = 0; n < 3; n++) {
    let [r, o] = [(n / 3) * Math.PI * 2, ((n + 1) / 3) * Math.PI * 2],
      s = (e, n) => [Math.cos(e) * t, n, Math.sin(e) * t, i, a];
    (e(s(r, 0), s(r, 1), s(o, 1), 1), e(s(r, 0), s(o, 1), s(o, 0), 1));
  }
}
var R2 = () =>
  I2((e) => {
    let t = [
        [0, -0.16, `#c9e39a`, `#4b8d63`],
        [0.14, -0.14, `#a7d27c`, `#3c7f5c`],
        [0.62, -0.03, `#86c266`, `#2f7354`],
        [1, 0.05, `#9dd077`, `#39805a`],
      ],
      n = (e, n) => {
        let [r, i, a, o] = t[e],
          s = (n / 18) * Math.PI * 2,
          c = e === 3 ? Math.sin(s * 5) * 0.055 + Math.sin(s * 3 + 1) * 0.04 : 0,
          l = e && n % 2 ? 0.9 : 1.04;
        return [Math.cos(s) * r, i + c, Math.sin(s) * r, F2(a).map((e) => e * l), F2(o).map((e) => e * l)];
      };
    for (let t = 0; t < 18; t++) {
      e(n(0, t), n(1, t + 1), n(1, t));
      for (let r = 1; r < 3; r++)
        (e(n(r, t), n(r, t + 1), n(r + 1, t + 1)), e(n(r, t), n(r + 1, t + 1), n(r + 1, t)));
    }
    L2(e, 0.02, `#8fbf6a`, `#3c7a52`);
  });
var z2 = (e) =>
  I2((t) => {
    for (let [n, r, i, a, o] of e)
      for (let e = 0; e < n; e++) {
        let s = ((e + o) / n) * Math.PI * 2,
          [c, l] = [Math.cos(s), Math.sin(s)],
          u = (e, t) => {
            let n = a * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.14)) ** 0.8 * e,
              o = r * 1.25 * t ** 0.8,
              s = 0.06 + Math.sin(o) * i * t + (1 - e * e) * 0.05 - t * t * 0.1 * (1 - r),
              u = Math.cos(o) * i * t,
              d = F2(t > 0.7 ? `#ffb3cd` : t > 0.3 ? `#ffdbe6` : `#fff6f0`),
              f = F2(t > 0.7 ? `#e08fb2` : `#dcabc8`);
            return [c * s - l * n, u, l * s + c * n, d, f];
          };
        for (let [e, n] of [
          [0, 0.35],
          [0.35, 0.72],
          [0.72, 1],
        ])
          for (let [r, i] of [
            [-1, 0],
            [0, 1],
          ])
            (t(u(r, e), u(r, n), u(i, n)), t(u(r, e), u(i, n), u(i, e)));
      }
    let [n, r] = [F2(`#ffd76a`), F2(`#b98a45`)];
    for (let e = 0; e < 8; e++) {
      let i = (e, t, i) => [Math.cos((e / 8) * 6.283) * t, i, Math.sin((e / 8) * 6.283) * t, n, r];
      (t([0, 0.27, 0, n, r], i(e + 1, 0.15, 0.25), i(e, 0.15, 0.25)),
        t(i(e, 0.15, 0.25), i(e + 1, 0.15, 0.25), i(e, 0.07, 0.02)));
    }
    L2(t, 0.016, `#93c26c`, `#3c7a52`);
  });
function B2(e, t, n, r) {
  let i = new InstancedBufferGeometry();
  for (let [e, n] of Object.entries(t.attributes)) i.setAttribute(e, n);
  (i.setAttribute(
    `aAt`,
    new InstancedBufferAttribute(new Float32Array(n.flatMap((e) => [e.x, e.z, e.height])), 3),
  ),
    i.setAttribute(
      `aLook`,
      new InstancedBufferAttribute(new Float32Array(n.flatMap((e) => [e.size, e.turn, e.tilt, e.tone])), 4),
    ));
  let a = new Vector3();
  for (let e of n) a.add(new Vector3(e.x, r, e.z));
  (a.divideScalar(n.length || 1),
    (i.boundingSphere = new Sphere(a, Math.max(0, ...n.map((e) => Math.hypot(e.x - a.x, e.z - a.z))) + 2)));
  let o = new Mesh(
    i,
    Rp({
      name: e,
      side: 2,
      uniforms: { uLevel: { value: r } },
      vertexHead: `
        uniform float uLevel;
        attribute vec3 aLit, aShade, aAt;   // aAt: x, z, height of the head over the water
        attribute vec4 aLook;               // size, turn, tilt, tone
        attribute float aStalk;
        varying vec3 vLit, vShade, vNrm, vWorld;
        ${jp}
        ${Mp}`,
      vertex: `
        float c = cos(aLook.y), s = sin(aLook.y);
        mat2 turn = mat2(c, s, -s, c);
        vec2 at = aAt.xy;
        // the taller it stands, the more the wind has of it
        vec2 sway = uWindDir * uWindPower * (gustAt(at) * 0.26 + 0.035 * sin(uTime * 1.5 + aLook.w * 40.0)) * max(aAt.z - 0.05, 0.0) + wakeAt(at) * aAt.z * 0.5;
        float ride = sin(uTime * 1.1 + at.x * 0.9 + at.y * 1.3) * 0.012;
        vec3 foot = vec3(at.x, uLevel + ride, at.y);
        vec3 n = normal;
        if (aStalk > 0.5) {
          float t = position.y;
          world = foot + vec3(position.x, t * aAt.z - 0.25 * (1.0 - t), position.z) + vec3(sway.x, 0.0, sway.y) * t * t;
        } else {
          vec3 p = position * aLook.x;
          p.y *= mix(0.12, 1.0, smoothstep(0.02, 0.35, aAt.z)); // afloat, it lies flat: a dip would fill with water
          p.xz = turn * p.xz; n.xz = turn * n.xz;
          // lean the whole head over, along with the gust
          vec2 lean = vec2(cos(aLook.y * 3.0), sin(aLook.y * 3.0)) * aLook.z + sway * 1.1;
          p.y -= dot(p.xz, lean); n.xz += lean * n.y;
          world = foot + vec3(sway.x, aAt.z + 0.02, sway.y) + p;
        }
        vNrm = n; vWorld = world;
        vLit = aLit * (0.88 + 0.24 * aLook.w); vShade = aShade * (0.88 + 0.24 * aLook.w);`,
      fragmentHead: `varying vec3 vLit, vShade, vNrm, vWorld;
uniform vec3 uSunDir;`,
      fragment: `
        vec3 n = normalize(vNrm);
        float facing = dot(n, uSunDir) * (dot(n, cameraPosition - vWorld) > 0.0 ? 1.0 : -0.35);   // undersides glow a little
        float sun = smoothstep(0.02, 0.42, facing) * sunlight(vWorld);
        color = vec4(paint(vLit, vShade, sun), 1.0);`,
    }),
  );
  return (o.layers.set(1), (o.matrixAutoUpdate = !1), o);
}
function V2({ water: e = K.lake, afloat: t = !1, beds: n, clear: r = [] }) {
  let i = Fu(1203),
    a = [],
    o = [],
    s = [];
  for (let [c, l, u, d] of n)
    for (let n = 0; n < d; n++) {
      let n = i() * Math.PI * 2,
        d = u * Math.sqrt(i()),
        [f, p] = [c + Math.cos(n) * d, l + Math.sin(n) * d],
        m = i(),
        h = 0.34 + i() * 0.38,
        g = e.level - Lf(f, p);
      if (
        e.distance(f, p) > -0.5 ||
        g < 0.12 ||
        Ru(f / 3.4 + 5, p / 3.4 + 2, 2) < 0.4 ||
        [0, 1, 2, 3, 4, 5, 6, 7].some((e) =>
          Vf(f + Math.cos(e * 0.785) * (h + 0.12), p + Math.sin(e * 0.785) * (h + 0.12)),
        ) ||
        r.some(([e, t, n]) => Math.hypot(f - e, p - t) < n) ||
        a.some((e) => Math.hypot(e.x - f, e.z - p) < (e.size + h) * 0.62 && Math.abs(e.height - 0.4) < 0.6)
      )
        continue;
      let _ = { x: f, z: p, turn: i() * Math.PI * 2, tone: i() };
      t
        ? (m < 0.16 && o.push({ ..._, size: 0.2 + i() * 0.07, height: 0.05, tilt: 0 }),
          a.push({ ..._, size: h * 0.8, height: 0.015, tilt: 0 }))
        : (m < 0.1
            ? o.push({ ..._, size: 0.34 + i() * 0.12, height: 0.62 + i() * 0.5, tilt: (i() - 0.5) * 0.3 })
            : m < 0.15 &&
              s.push({ ..._, size: 0.3 + i() * 0.08, height: 0.5 + i() * 0.6, tilt: (i() - 0.5) * 0.4 }),
          a.push({
            ..._,
            size: h,
            height: m > 0.7 ? 0.015 : 0.2 + i() * 0.56,
            tilt: m > 0.7 ? 0 : (i() - 0.5) * 0.36,
          }));
    }
  let c = new Group();
  return (
    c.add(
      B2(`lotusLeaves`, R2(), a, e.level),
      B2(
        `lotusFlowers`,
        z2([
          [8, 0.86, 1.02, 0.3, 0],
          [8, 0.56, 0.95, 0.28, 0.5],
          [6, 0.26, 0.8, 0.22, 0.2],
        ]),
        o,
        e.level,
      ),
      B2(
        `lotusBuds`,
        z2([
          [6, 0.1, 0.9, 0.27, 0],
          [5, 0.05, 0.85, 0.2, 0.4],
        ]),
        s,
        e.level,
      ),
    ),
    c
  );
}
