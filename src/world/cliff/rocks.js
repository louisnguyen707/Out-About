// Vách đá và cỏ mép vách.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var t3 = 64;
var n3 = 92;
var r3 = 90;
var i3 = [
  [-1.1, -0.14],
  [-0.45, 0.02],
  [0.15, 0.04],
  [0.65, -0.04],
  [0.98, -0.3],
  [1.12, -0.85],
];
var a3 = (e, t) => {
  let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
function o3(e, t) {
  let n = t / 6.4 + Uu(e * 0.03, 3.1) * 1.1 + Uu(e * 0.16, 8.2) * 0.16,
    r = Math.floor(n),
    i = 3.6 + 6 * a3(r, 7),
    a = e / i + a3(r, 2) * 9 + Uu(e * 0.18, t * 0.16) * 0.3,
    o = Math.floor(a),
    s = a3(o, r),
    c = Math.min(n - r, 1 - n + r) * 6.4,
    l = Math.min(a - o, 1 - a + o) * i,
    u = 1 - zu(0.1, 0.95, Math.min(c, l)),
    d = 5 * zu(0.2, 0.9, Wu(e * 0.024, t * 0.005, 3));
  return [s * 2.5 + d - u * 1.1 + Ru(e * 0.45, t * 0.45, 2) * 0.7, u];
}
function s3(e) {
  let t = e.line.length + 1,
    n = [...e.line, e.line[0]],
    r = (t) => e.line[(t + e.line.length) % e.line.length],
    i = i3.length + n3,
    a = new Float32Array(t * i * 3),
    o = new Float32Array(t * i * 3),
    s = 0;
  n.forEach(([t, c], l) => {
    let [u, d] = r(l - 2),
      [f, p] = r(l + 2),
      m = Math.hypot(f - u, p - d) || 1,
      [h, g] = [(p - d) / m, -(f - u) / m];
    l && (s += Math.hypot(t - n[l - 1][0], c - n[l - 1][1]));
    let _ = e.top(t, c);
    for (let e = 0; e < i; e++) {
      let n,
        r,
        u = 0;
      if (e < i3.length) (([n, r] = i3[e]), e > 1 && (n += (Ru(s * 0.6, 1.5, 2) - 0.5) * 0.7));
      else {
        let t = 0.85 + t3 * ((e - i3.length + 1) / n3) ** 1.25,
          i = zu(0.8, 5, t),
          [a, o] = o3(s, t);
        ((u = o * i),
          (n = 1.12 + t * 0.06 + a * U(0.1, 1, i) + (Ru(s * 0.6, 1.5, 2) - 0.5) * 0.7 * (1 - i)),
          (r = -t));
      }
      let d = (l * i + e) * 3;
      (a.set([t + h * n, _ + r, c + g * n], d), o.set([-r, u, s], l * i * 3 + e * 3));
    }
  });
  let c = [];
  for (let e = 0; e < t - 1; e++)
    for (let t = 0; t < i - 1; t++) {
      let n = e * i + t,
        r = n + i;
      c.push(n, r, n + 1, r, r + 1, n + 1);
    }
  let l = new BufferGeometry();
  (l.setAttribute(`position`, new BufferAttribute(a, 3)),
    l.setAttribute(`aRock`, new BufferAttribute(o, 3)),
    l.setIndex(c),
    l.computeVertexNormals());
  let u = Rp({
      name: `cliff`,
      side: 2,
      fog: !1,
      uniforms: Z4,
      vertexHead: `attribute vec3 aRock;
varying vec3 vWorld, vNrm, vRock;`,
      vertex: `world = vWorld = position; vNrm = normal; vRock = aRock;`,
      fragmentHead: `varying vec3 vWorld, vNrm, vRock;
uniform vec3 uGrassShadow;
${Ip}
${$4}
${e3}`,
      fragment: `
      float down = vRock.x;
      vec3 n = normalize(vNrm);
      float sun = sunlightSoft(vWorld, n);
      vec3 c = rock(vWorld, n, vec2(vRock.z, -down), 3.4, smoothstep(0.3, 1.0, vRock.y), sun);
      // turf spills over the lip
      float grain = gNoise(vec2(vRock.z * 1.9, down * 2.6)) * 0.6 + gNoise(vec2(vRock.z * 5.0, down * 6.0)) * 0.4;
      float turf = 1.0 - smoothstep(0.15, 1.5, down + (grain - 0.5) * 2.2);
      vec3 gBase, gTip;
      grassColours(vWorld.xz, gNoise(vWorld.xz * 0.045 + 3.1), gNoise(vWorld.xz * 0.15 + 7.7), 0.0, gBase, gTip);
      vec3 green = mix(gBase, gTip, 0.05 + 0.45 * gNoise(vWorld.xz * 7.0 + vWorld.y * 5.0)) * 0.82;
      c = mix(c, paint(green, green * uGrassShadow + vec3(0.0, 0.012, 0.04), smoothstep(0.0, 0.3, dot(n, uSunDir)) * sun), turf);
      color = vec4(throughAir(c, vWorld), 1.0);`,
    }),
    d = new Group();
  d.name = `cliff`;
  let f = (i - 1) * 6;
  for (let e = 0; e < t - 1; e += r3) {
    let t = new BufferGeometry();
    for (let [e, n] of Object.entries(l.attributes)) t.setAttribute(e, n);
    t.setIndex(c.slice(e * f, (e + r3) * f));
    let r = n.slice(e, e + r3 + 1).map(([e, t]) => new Vector3(e, -32, t));
    ((t.boundingSphere = new Sphere().setFromPoints(r)), (t.boundingSphere.radius += t3 * 0.7));
    let i = new Mesh(t, u);
    ((i.matrixAutoUpdate = !1), d.add(i));
  }
  return (d.add(...u3(e)), d);
}
var c3 = 150;
var l3 = 90;
function u3(e) {
  let t = Fu(606),
    { line: n } = e,
    r = Rp({
      name: `rimGrass`,
      side: 2,
      vertexHead: `
      attribute vec3 aRoot;
      attribute vec2 aOut;    // away from the land
      attribute vec4 aRand;
      varying vec3 vCol;
      varying float vSun;
      ${jp}
      ${Np}
      ${Ip}
      ${Fp}`,
      vertex: `
      float t = position.y;
      float h = 0.34 + 0.34 * aRand.x;
      vec2 along = vec2(-aOut.y, aOut.x);
      vec2 lean = aOut * (0.35 + 1.15 * aRand.y) + along * (aRand.z - 0.5) * 0.9
                + uWindDir * uWindPower * (0.05 + 0.4 * gustAt(aRoot.xz) + 0.07 * sin(uTime * 2.6 + aRand.w * 6.28));
      float amount = length(lean);
      vec2 arc = bendArc(h, t, min(amount * 1.2, 2.1) + 0.02);
      float width = max(0.030 + 0.030 * aRand.w, pixelAt(aRoot) * 1.6);
      vec2 face = normalize(along + aOut * (aRand.x - 0.5));
      world = aRoot + vec3(lean.x / amount * arc.x, arc.y, lean.y / amount * arc.x);
      world.xz += face * position.x * width;
      vec3 base, tip;
      grassColours(aRoot.xz, gNoise(aRoot.xz * 0.045 + 3.1), gNoise(aRoot.xz * 0.15 + 7.7), (aRand.x - 0.5) * 0.3, base, tip);
      vCol = mix(base, tip, pow(t, 1.15)) * (0.88 + 0.24 * aRand.z);
      vSun = sunlight(world);`,
      fragmentHead: `varying vec3 vCol;
varying float vSun;
uniform vec3 uGrassShadow;`,
      fragment: `color = vec4(paint(vCol, vCol * uGrassShadow + vec3(0.0, 0.012, 0.04), vSun), 1.0);`,
    }),
    i = Yy(4),
    a = [];
  for (let o = 0; o < n.length; o += 24) {
    let s = [],
      c = [],
      l = [];
    for (let r = o; r < Math.min(n.length, o + 24); r++) {
      let [i, a] = n[r],
        [o, u] = n[(r + 1) % n.length];
      if (Math.hypot(i, a) > l3) continue;
      let d = Math.hypot(o - i, u - a),
        [f, p] = [(u - a) / d, -(o - i) / d];
      for (let n = 0; n < c3 * d; n++) {
        let n = t(),
          r = -0.5 + 1.55 * t(),
          d = i3.findIndex(([e]) => e > r),
          [m, h] = [i3[Math.max(0, d - 1)], i3[d < 0 ? i3.length - 1 : d]],
          g = U(m[1], h[1], Math.min(1, (r - m[0]) / (h[0] - m[0] || 1))),
          [_, v] = [i + (o - i) * n, a + (u - a) * n];
        (s.push(_ + f * r, e.top(_, v) + g - 0.05, v + p * r), c.push(f, p), l.push(t(), t(), t(), t()));
      }
    }
    if (!s.length) continue;
    let u = new InstancedBufferGeometry();
    (u.setIndex(i.index),
      u.setAttribute(`position`, i.getAttribute(`position`)),
      u.setAttribute(`aRoot`, new InstancedBufferAttribute(new Float32Array(s), 3)),
      u.setAttribute(`aOut`, new InstancedBufferAttribute(new Float32Array(c), 2)),
      u.setAttribute(`aRand`, new InstancedBufferAttribute(new Float32Array(l), 4)),
      (u.boundingSphere = new Sphere().setFromPoints(
        Array.from({ length: s.length / 3 }, (e, t) => new Vector3().fromArray(s, t * 3)),
      )),
      (u.boundingSphere.radius += 1));
    let d = new Mesh(u, r);
    ((d.matrixAutoUpdate = !1), a.push(d));
  }
  return a;
}
