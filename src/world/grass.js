// Cỏ: trồng theo ô lưới, gió thổi, mờ dần theo khoảng cách.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function qy({
  cell: e,
  reach: t,
  density: n,
  template: r,
  simple: i = r,
  simpleFrom: a = 1 / 0,
  sow: o,
  material: s,
  layer: c = 1,
  name: l,
}) {
  let u = Math.ceil((t * 2) / e + 1),
    d = u * e,
    f = o(Math.round(n * d * d), d),
    { aOffset: p } = f,
    m = p[1].length / 2,
    h = Array.from({ length: u * u }, () => []);
  for (let t = 0; t < m; t++) {
    let n = Math.min(u - 1, Math.floor(p[1][t * 2] / e));
    h[Math.min(u - 1, Math.floor(p[1][t * 2 + 1] / e)) * u + n].push(t);
  }
  let g = new Group();
  g.name = l;
  let _ = e * Math.SQRT1_2,
    v = h.map((t, n) => {
      let a = [((n % u) + 0.5) * e, (Math.floor(n / u) + 0.5) * e],
        o = {};
      for (let [e, [n, r]] of Object.entries(f)) {
        let i = new Float32Array(t.length * n);
        (t.forEach((t, o) => {
          for (let s = 0; s < n; s++) i[o * n + s] = r[t * n + s] - (e === `aOffset` ? a[s] : 0);
        }),
          (o[e] = new InstancedBufferAttribute(i, n)));
      }
      let l = (e) => {
          let n = new InstancedBufferGeometry();
          n.setIndex(e.index);
          for (let [t, r] of Object.entries({ ...e.attributes, ...o })) n.setAttribute(t, r);
          return (
            (n.instanceCount = t.length),
            (n.boundingSphere = new Sphere(new Vector3(0, 0.5, 0), _ + 2)),
            n
          );
        },
        d = l(r),
        p = i === r ? d : l(i),
        m = new Mesh(d, s);
      return (m.layers.set(c), (m.matrixAutoUpdate = !1), g.add(m), { mesh: m, home: a, full: d, light: p });
    });
  return {
    group: g,
    update([e, n], r) {
      for (let { mesh: i, home: o, full: s, light: c } of v) {
        let l = o[0] + d * Math.round((e - o[0]) / d),
          u = o[1] + d * Math.round((n - o[1]) / d);
        ((i.visible = Math.hypot(l - e, u - n) < t + _),
          i.visible &&
            ((i.position.x !== l || i.position.z !== u) &&
              (i.position.set(l, Lf(l, u), u), i.updateMatrix(), (i.matrixWorldNeedsUpdate = !0)),
            (i.geometry = r.distanceTo(i.position) - _ > a ? c : s)));
      }
      s.uniforms.uCenter.value.set(e, n);
    },
  };
}
var Jy = `
attribute vec2 aOffset;
uniform vec2 uCenter, uFade;
vec2 rootPosition(){ return modelMatrix[3].xz + aOffset; }
float edgeFade(vec2 wp){ return 1.0 - smoothstep(uFade.x, uFade.y, length(wp - uCenter)); }
`;
function Yy(e) {
  let t = [],
    n = [],
    r = (e) => 0.5 * (0.62 + 0.38 * Math.sin(Math.min(1, e / 0.34) * Math.PI * 0.5)) * (1 - e ** 2.1);
  for (let i = 0; i < e; i++) {
    let a = (i / e) ** 0.92;
    (t.push(-r(a), a, 0, r(a), a, 0), i && n.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1));
  }
  (t.push(0, 1, 0), n.push(e * 2 - 2, e * 2 - 1, e * 2));
  let i = new BufferGeometry();
  return (i.setAttribute(`position`, new Uint8ClampedBufferAttribute(t, 3)), i.setIndex(n), i);
}
function Xy(e, t, n, r) {
  let i = Math.round(t / n),
    a = t / i,
    o = Array.from({ length: i * i }, (e, t) => [
      ((t % i) + 0.1 + 0.8 * r()) * a,
      (Math.floor(t / i) + 0.1 + 0.8 * r()) * a,
      r(),
      r(),
    ]),
    s = Math.ceil(Math.sqrt(e)),
    c = t / s,
    l = new Float32Array(s * s * 2),
    u = new Float32Array(s * s * 4),
    d = new Float32Array(s * s * 4);
  for (let e = 0; e < s * s; e++) {
    let n = ((e % s) + r()) * c,
      f = (Math.floor(e / s) + r()) * c,
      p = Math.floor(n / a),
      m = Math.floor(f / a),
      h = 1 / 0;
    for (let r = -1; r <= 1; r++)
      for (let s = -1; s <= 1; s++) {
        let c = o[((m + r + i) % i) * i + ((p + s + i) % i)],
          l = n - c[0],
          u = f - c[1];
        ((l -= Math.round(l / t) * t), (u -= Math.round(u / t) * t));
        let g = l * l + u * u;
        g < h &&
          ((h = g), (d[e * 4] = l / a), (d[e * 4 + 1] = u / a), (d[e * 4 + 2] = c[2]), (d[e * 4 + 3] = c[3]));
      }
    ((l[e * 2] = n), (l[e * 2 + 1] = f));
    for (let t = 0; t < 4; t++) u[e * 4 + t] = r();
  }
  return { aOffset: [2, l], aRand: [4, u], aTuft: [4, d] };
}
function Zy({ name: e, density: t, fade: n, cell: r, bladeW: i, bladeH: a, tuft: o, levels: s, seed: c }) {
  let l = Rp({
      name: e,
      side: 2,
      uniforms: {
        uCenter: { value: new Vector2() },
        uFade: { value: new Vector2(...n) },
        uBlade: { value: new Vector2(i, a) },
      },
      vertexHead: `
      ${Jy}
      attribute vec4 aRand;
      attribute vec4 aTuft;   // offset from the tuft's centre, species, variation
      uniform vec2 uBlade;
      varying vec3 vCol;
      varying vec2 vFoldSun;
      ${Ap}
      ${jp}
      ${Mp}
      ${Np}
      ${Ip}
      ${Fp}`,
      vertex: `
        vec2 wp = rootPosition();
        vec4 mk = groundMask(wp);
        float open = 1.0 - smoothstep(0.1, 0.5, mk.g);
        float keep = (1.0 - smoothstep(0.25, 0.85, mk.r + (aRand.w - 0.5) * 0.3)) * open;
        keep = max(keep, step(0.9, aRand.w) * 0.4 * open);     // a few tufts on the path
        keep *= 1.0 - 0.75 * smoothstep(0.25, 0.8, mk.b);       // thin out over sand

        float patchN = gNoise(wp * 0.045 + 3.1);
        float patchN2 = gNoise(wp * 0.15 + 7.7);

        // species, picked per tuft; a few strays mix into every one
        float sp = fract(aTuft.z + step(0.86, aRand.w) * aRand.z);
        float fine  = step(0.46, sp) * step(sp, 0.70);          // tall, thin, nodding
        float broad = step(0.70, sp) * step(sp, 0.88);          // short, wide, lush
        float dry   = step(0.88, sp);                           // straw-coloured, wiry
        float wMul = 1.0 - 0.52 * fine + 0.75 * broad - 0.45 * dry;
        float hMul = 1.0 + 0.42 * fine - 0.30 * broad + 0.22 * dry;

        float rim = length(aTuft.xy);
        float dome = 1.12 - 0.5 * smoothstep(0.15, 0.75, rim);  // tufts are tallest in the middle
        float hgt = uBlade.y * hMul * dome * mix(0.5, 1.12, aRand.x * 0.6 + aTuft.w * 0.4) * (0.72 + 0.56 * patchN2) * edgeFade(wp) * keep;
        if (hgt < 0.02) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }   // nothing grows here

        float t = position.y;
        float ang = aRand.y * 6.2831853;
        vec2 bdir = vec2(cos(ang), sin(ang));
        vec2 outward = aTuft.xy / max(rim, 0.05);
        float gust = gustAt(wp);
        float flutter = sin(uTime * (2.2 + 1.2 * aRand.x) + aRand.z * 6.2831 + wp.x * 0.8 + wp.y * 0.6);
        vec2 lean = bdir * (0.08 + 0.30 * aRand.w * aRand.w)
                  + outward * smoothstep(0.1, 0.8, rim) * (0.30 + 0.28 * fine)
                  + uWindDir * uWindPower * (0.06 + (0.42 + 0.22 * fine) * gust + 0.06 * flutter * (1.0 + fine));

        // whoever runs through brushes the blades aside (see wake.js)
        vec2 wk = wakeAt(wp) * (0.65 + 0.7 * aRand.z) * (1.0 - 0.35 * dry);
        lean += wk;

        // bend along an arc: the blade curls over but never gets longer
        float amount = length(lean);
        vec2 ldir = lean / max(amount, 1e-4);
        float bend = min(amount * 1.15, 1.75) + 0.02;
        vec2 arc = bendArc(hgt, t, bend);
        arc.x += hgt * t * t * 0.10 * fine;                     // thin blades nod at the tip
        vec2 face = normalize(vec2(-bdir.y, bdir.x) + vec2(-ldir.y, ldir.x) * 0.6);
        // never thinner than a pixel or so: thinner blades flicker in and out
        float px = pixelAt(vec3(wp.x, groundHeight(wp), wp.y));
        float width = max(uBlade.x * wMul * (0.7 + 0.6 * aRand.z), px * 1.6);
        world.xz = wp + face * position.x * width + ldir * arc.x;
        world.y = groundHeight(wp) + arc.y - 0.02;

        vec3 cBase, cTip;
        grassColours(wp, patchN, patchN2, (aRand.x - 0.5) * 0.3, cBase, cTip);
        // every tuft leans a little yellow, a little blue, a little dark
        float hue = aTuft.w - 0.5;
        cTip *= vec3(1.0 + 0.34 * hue, 1.0 + 0.06 * hue, 1.0 - 0.30 * hue) * (0.90 + 0.22 * fract(aTuft.z * 7.3));
        cBase *= vec3(1.0 + 0.22 * hue, 1.0, 1.0 - 0.18 * hue);
        cTip = mix(cTip, cTip * vec3(0.74, 0.93, 0.92), broad);
        cTip = mix(cTip, cTip * 1.08 + vec3(0.03, 0.04, 0.02), fine);
        cTip = mix(cTip, vec3(0.62, 0.56, 0.22), dry * 0.55);
        cBase = mix(cBase, vec3(0.22, 0.27, 0.07), dry * 0.4);
        cTip = mix(cTip, uGrassTipB * 1.08, gust * gust * 0.3);
        vCol = mix(cBase, cTip, pow(t, 1.15 - 0.3 * fine)) * (0.92 + 0.16 * aRand.z);
        vCol *= 1.0 + min(length(wk), 1.0) * (aRand.x - 0.45) * 0.22 * t;
        // from afar single blades blend into a wash, as paint would
        float blend = smoothstep(0.006, 0.016, px) * 0.55;
        vCol = mix(vCol, mix(cBase, cTip, 0.3 + 0.4 * t) * 0.99, blend);
        vFoldSun = vec2(position.x * (aRand.w > 0.5 ? 1.0 : -1.0) * (1.0 + broad), sunlight(world));`,
      fragmentHead: `varying vec3 vCol;
varying vec2 vFoldSun;
uniform vec3 uGrassShadow;`,
      fragment: `
        vec3 lit = vCol * (1.0 + clamp(vFoldSun.x * 14.0, -1.0, 1.0) * 0.045);   // one side of the midrib catches the light
        color = vec4(paint(lit, lit * uGrassShadow + vec3(0.0, 0.012, 0.04), vFoldSun.y), 1.0);`,
    }),
    u = Fu(c);
  return qy({
    name: e,
    cell: r,
    reach: n[1],
    density: t,
    material: l,
    template: Yy(s),
    simple: Yy(3),
    simpleFrom: 9,
    sow: (e, t) => Xy(e, t, o, u),
  });
}
var Qy = 52;
