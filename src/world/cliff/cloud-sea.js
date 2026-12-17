// Biển mây dưới vách.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var d3 = 512;
function f3() {
  let e = d3,
    t = Fu(88),
    n = new Float32Array(e * e);
  for (let [r, i] of [
    [4, 0.5],
    [9, 0.27],
    [20, 0.15],
    [44, 0.08],
  ]) {
    let a = Array.from({ length: r * r }, () => [t(), t(), 0.72 + t() * 0.5]),
      o = r / e;
    for (let t = 0; t < e; t++)
      for (let s = 0; s < e; s++) {
        let [c, l] = [s * o, t * o],
          [u, d] = [Math.floor(c), Math.floor(l)],
          f = 0;
        for (let e = -1; e <= 1; e++)
          for (let t = -1; t <= 1; t++) {
            let [n, i, o] = a[((d + e + r) % r) * r + ((u + t + r) % r)],
              s = ((u + t + n - c) ** 2 + (d + e + i - l) ** 2) / (o * o);
            s < 1 && (f = Math.max(f, Math.sqrt(1 - s) * o));
          }
        let p = t * e + s;
        n[p] += f * i * (r === 4 ? 1 : 0.35 + 1.1 * n[p]);
      }
  }
  let r = 0;
  for (let e of n) r = Math.max(r, e);
  let i = (t, i) => n[((i + e) % e) * e + ((t + e) % e)] / r,
    a = new Uint8Array(e * e * 4);
  for (let t = 0; t < e; t++)
    for (let n = 0; n < e; n++) {
      let r =
          (i(n - 9, t) +
            i(n + 9, t) +
            i(n, t - 9) +
            i(n, t + 9) +
            i(n - 22, t) +
            i(n + 22, t) +
            i(n, t - 22) +
            i(n, t + 22)) /
          8,
        o = (e, t) => H(0.5 + (e - t) * 6, 0, 1) * 255;
      a.set(
        [
          i(n, t) * 255,
          o(i(n + 1, t), i(n - 1, t)),
          o(i(n, t + 1), i(n, t - 1)),
          H(0.55 + (i(n, t) - r) * 2.4, 0, 1) * 255,
        ],
        (t * e + n) * 4,
      );
    }
  let o = new DataTexture(a, e, e);
  return (
    (o.wrapS = o.wrapT = RepeatWrapping),
    (o.magFilter = LinearFilter),
    (o.minFilter = LinearMipmapLinearFilter),
    (o.generateMipmaps = !0),
    (o.anisotropy = 8),
    (o.needsUpdate = !0),
    o
  );
}
var p3 = `
uniform sampler2D uBillow;
const vec2 BIG = vec2(1250.0, 74.0), MID = vec2(330.0, 30.0), FINE = vec2(88.0, 9.0);   // size, height
vec4 heap(vec2 p, vec2 scale, vec2 drift){ return texture2D(uBillow, p / scale.x + drift * uTime); }
float seaHeight(vec2 p, float detail){
  float h = heap(p, BIG, vec2(0.0011, 0.0004)).r * BIG.y;
  return ${Q4.toFixed(1)} - 46.0 + h + heap(p, MID, vec2(-0.0021, 0.0016)).r * MID.y * detail;
}`;
function m3(e) {
  let t = Fu(5150),
    n = [],
    r = (e, t, r, i, a) => n.push([e, Q4 + r, t, i, a]);
  for (let [n, i, a, o] of e.pillars) {
    let e = Math.atan2(-i, -n),
      s = 5 + Math.round(a / 45);
    for (let o = 0; o < s; o++) {
      let o = e + (t() - 0.5) * 3.2,
        s = a * (0.7 + t() * 0.6) + 45;
      r(n + Math.cos(o) * a * 1.15, i + Math.sin(o) * a * 1.15, 6 + t() * 16 + s * 0.1, s, s * 0.42);
    }
    for (let s = 0; s < 1 + Math.round(o / 320); s++) {
      let s = e + (t() - 0.5) * 2.2;
      r(
        n + Math.cos(s) * a * 1.3,
        i + Math.sin(s) * a * 1.3,
        o * (0.22 + t() * 0.42),
        a * (1.3 + t()) + 60,
        a * 0.32 + 22,
      );
    }
  }
  for (let { x: n, z: i, span: a, height: o } of e.arches) {
    let e = Math.hypot(n, i),
      [s, c] = [-i / e, n / e];
    for (let e of [-1, 1])
      for (let o = 0; o < 7; o++)
        r(
          n + s * e * (a + (t() - 0.5) * 190),
          i + c * e * (a + (t() - 0.5) * 190) + t() * 60,
          12 + t() * 30,
          130 + t() * 120,
          56 + t() * 40,
        );
    (r(n + s * a * 0.7, i + c * a * 0.7, o * 0.62, 250, 62),
      r(n - s * a * 1.2, i - c * a * 1.2, o * 0.42, 230, 60));
  }
  for (let e = 0; e < 46; e++) {
    let e = t() * Math.PI * 2,
      n = 130 + 1500 * t() ** 1.4,
      i = 60 + n * 0.14 * (0.6 + t());
    r(Math.cos(e) * n, Math.sin(e) * n, i * 0.1, i, i * 0.34);
  }
  return n.sort((e, t) => Math.hypot(t[0], t[2]) - Math.hypot(e[0], e[2]));
}
function h3(e) {
  let t = { value: f3() },
    n = [
      ...e.pillars.map(([e, t, n, r]) => new Vector4(e, t, n * 0.95, r)),
      ...e.arches.flatMap(({ x: e, z: t, span: n, height: r, thick: i }) => {
        let a = Math.hypot(e, t);
        return [-1, 1].map((o) => new Vector4(e - (t / a) * o * n, t + (e / a) * o * n, i, r * 0.8));
      }),
    ],
    r = new Float32Array(342453),
    i = [];
  for (let e = 0; e <= 210; e++) {
    let t = 26 * (8200 / 26) ** (e / 210);
    for (let n = 0; n <= 540; n++) {
      let a = (n / 540) * Math.PI * 2;
      if ((r.set([Math.cos(a) * t, 0, Math.sin(a) * t], (e * 541 + n) * 3), e < 210 && n < 540)) {
        let t = e * 541 + n;
        i.push(t, t + 1, t + 540 + 1, t + 1, t + 540 + 2, t + 540 + 1);
      }
    }
  }
  let a = new BufferGeometry();
  (a.setAttribute(`position`, new BufferAttribute(r, 3)), a.setIndex(i));
  let o = new Mesh(
    a,
    Rp({
      name: `cloudSea`,
      fog: !1,
      uniforms: { ...Z4, uBillow: t, uCasters: { value: n } },
      vertexHead: `${p3}
varying vec3 vWorld;`,
      vertex: `
        float r = length(position.xz);
        // heaps too small for the mesh out there are left to the shading
        world = vec3(position.x, seaHeight(position.xz, 1.0 - smoothstep(700.0, 2200.0, r)), position.z);
        vWorld = world;`,
      fragmentHead: `varying vec3 vWorld;
uniform vec4 uCasters[${n.length}];
${$4}
${p3}`,
      fragment: `
        vec2 p = vWorld.xz;
        vec3 view = vWorld - cameraPosition;
        float dist = length(view);
        view /= dist;
        vec4 a = heap(p, BIG, vec2(0.0011, 0.0004));
        vec4 b = heap(p, MID, vec2(-0.0021, 0.0016));
        vec4 c = heap(p, FINE, vec2(0.006, -0.004));
        float close = 1.0 - smoothstep(300.0, 1500.0, dist);
        vec2 slope = (a.gb - 0.5) * BIG.y / BIG.x * 42.0 + (b.gb - 0.5) * MID.y / MID.x * 42.0 + (c.gb - 0.5) * FINE.y / FINE.x * 30.0 * close;
        vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));

        // long shadows of the giants
        vec2 to = normalize(uSunDir.xz);
        float reach = length(uSunDir.xz) / max(uSunDir.y, 0.05);
        float open = 1.0;
        for (int i = 0; i < ${n.length}; i++) {
          vec2 q = p - uCasters[i].xy;
          float behind = -dot(q, to);
          float beside = abs(q.x * to.y - q.y * to.x);
          float far = uCasters[i].w * reach * 0.42;   // shorter than true, to leave the sea some gold
          float soft = 0.12 + behind / far * 0.35;
          open = min(open, 1.0 - smoothstep(uCasters[i].z * (1.0 + soft), uCasters[i].z * (1.0 - soft), beside) * step(0.0, behind) * smoothstep(far, far * 0.45, behind) * 0.88);
        }

        float west = westward(view);
        float light = smoothstep(-0.20, 0.50, dot(n, uSunDir)) * open;
        float hollow = a.a * 0.45 + b.a * 0.35 + c.a * 0.2;
        vec3 shade = uMistShade * (0.34 + 1.02 * hollow);
        vec3 col = mix(shade, uMistLit * (0.86 + 0.28 * hollow), light);
        // thin crests glow when the sun is behind them
        float crest = smoothstep(0.45, 0.85, a.r * 0.55 + b.r * 0.45);
        col += uHazeWarm * crest * pow(west, 7.0) * 0.30 * open;
        // a path of light across the tops, leading to the sun
        col = mix(col, uMistLit * 1.12, pow(west, 60.0) * smoothstep(0.3, 0.8, hollow * 0.6 + crest * 0.5) * 0.55);
        float air = 1.0 - exp(-max(dist - 120.0, 0.0) / (uHazeFar * 1.7));
        color = vec4(mix(col, hazeTowards(view), air), 1.0);`,
    }),
  );
  ((o.name = `cloudSea`), (o.frustumCulled = !1), (o.renderOrder = 14));
  let s = m3(e),
    c = new InstancedBufferGeometry();
  (c.setAttribute(
    `position`,
    new Uint8ClampedBufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3),
  ),
    c.setIndex([0, 1, 2, 0, 2, 3]),
    c.setAttribute(`aAt`, new InstancedBufferAttribute(new Float32Array(s.flatMap((e) => e.slice(0, 3))), 3)),
    c.setAttribute(
      `aSize`,
      new InstancedBufferAttribute(new Float32Array(s.flatMap((e, t) => [e[3], e[4], (t * 0.618) % 1])), 3),
    ));
  let l = new Mesh(
    c,
    Rp({
      name: `puffs`,
      fog: !1,
      transparent: !0,
      depthWrite: !1,
      uniforms: { ...Z4, uBillow: t },
      vertexHead: `attribute vec3 aAt, aSize;
varying vec3 vWorld;
varying vec2 vUv;
varying float vSeed;`,
      vertex: `
        vec3 at = aAt;
        at.x += sin(uTime * 0.03 + aSize.z * 40.0) * aSize.x * 0.12;
        vec3 side = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
        // lean towards the eye so it is never seen edge on
        vec3 away = normalize(at - cameraPosition);
        world = at + side * position.x * aSize.x + normalize(cross(side, away)) * position.y * aSize.y;
        vWorld = world; vUv = position.xy + 0.5; vSeed = aSize.z;`,
      fragmentHead: `varying vec3 vWorld;
varying vec2 vUv;
varying float vSeed;
uniform sampler2D uBillow;
${$4}`,
      fragment: `
        vec2 q = (vUv - 0.5) * 2.0;
        vec2 t = vUv * vec2(0.55, 0.26) + vSeed * 7.0 + vec2(uTime * 0.0035, 0.0);
        vec4 a = texture2D(uBillow, t);
        vec4 b = texture2D(uBillow, t * 2.6 + 0.3 - vec2(uTime * 0.006, 0.0));
        float lump = a.r * 0.6 + b.r * 0.4;
        // heaped on top, flatter underneath, ragged all round
        vec2 torn = q + (b.gb - 0.5) * 0.55 + (a.gb - 0.5) * 0.4;
        float body = 1.0 - length(torn * vec2(1.0, torn.y < 0.0 ? 1.7 : 1.05));
        float inside = smoothstep(0.0, 0.22, 1.0 - max(abs(q.x), abs(q.y)));
        float alpha = smoothstep(0.02, 0.62, body + (lump - 0.50) * 1.1) * inside;
        vec3 view = normalize(vWorld - cameraPosition);
        // lit from the sun's side and from above
        vec3 right = normalize(cross(view, vec3(0.0, 1.0, 0.0)));
        vec2 sunSide = normalize(vec2(dot(uSunDir, right), 0.75));
        float light = smoothstep(-0.35, 0.75, dot(q, sunSide) * 0.75 + (lump - 0.5) * 1.3 + dot((a.gb - 0.5) * 2.0, -sunSide) * 0.35);
        vec3 col = mix(uMistShade * 1.05, uMistLit, light) + uHazeWarm * pow(westward(view), 7.0) * (1.0 - alpha) * 0.4;
        float dist = distance(vWorld, cameraPosition);
        col = mix(col, hazeTowards(view), 1.0 - exp(-dist / (uHazeFar * 1.9)));
        color = vec4(col, alpha * 0.88 * smoothstep(40.0, 150.0, dist));`,
    }),
  );
  ((l.name = `puffs`), (l.frustumCulled = !1), (l.renderOrder = 2));
  let u = new Group();
  return ((u.name = `clouds`), u.add(o, l), u);
}
