// Cây: tán lá, thân, lá đung đưa, trồng theo cụm.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var t2 = [`#b9dc62`, `#8fca58`, `#d8e884`];
function n2(e) {
  let t = new CircleGeometry(0.5, 6);
  t.scale(0.62, 1, 1);
  let n = new InstancedMesh(t, new MeshBasicMaterial({ side: 2 }), 260);
  ((n.frustumCulled = !1), n.instanceMatrix.setUsage(DynamicDrawUsage));
  let r = new Color();
  for (let e = 0; e < 260; e++) n.setColorAt(e, r.set(`#fff`));
  let i = (e, t) => `${Math.floor(e)},${Math.floor(t)}`,
    a = new Map();
  for (let t of e) {
    let e = i(t.x, t.z);
    (a.has(e) || a.set(e, []), a.get(e).push(t.kind.petal));
  }
  let o = Array.from({ length: 260 }, () => ({
      life: 0,
      max: 1,
      size: 0,
      p: new Vector3(),
      v: new Vector3(),
      r: new Euler(),
      w: new Vector3(),
    })),
    s = new Object3D(),
    c = 0,
    l = (e, t, i, a, s, l, u) => {
      let d = o[c];
      (r.set(l), n.setColorAt(c, r), (n.instanceColor.needsUpdate = !0), (c = (c + 1) % 260));
      let f = Math.random() < 0.5 ? -1 : 1,
        p = Math.hypot(a, s) || 1;
      ((d.gone = !1),
        (d.max = d.life = 1.3 + Math.random() * 1.5),
        (d.size = u),
        d.p.set(
          e + (Math.random() - 0.5) * 0.4,
          t + 0.22 + Math.random() * 0.25,
          i + (Math.random() - 0.5) * 0.4,
        ),
        d.v.set(
          a * 0.35 - (s / p) * f * (0.5 + Math.random() * 0.9),
          1.1 + Math.random() * 1.5,
          s * 0.35 + (a / p) * f * (0.5 + Math.random() * 0.9),
        ),
        d.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6),
        d.w.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9));
    },
    u = new WeakMap(),
    d = (e, t) => {
      let { x: n, z: r, petals: o } = e,
        s = u.get(e) ?? { x: n, z: r, walked: 0 };
      u.set(e, s);
      let c = n - s.x,
        d = r - s.z,
        f = Math.hypot(c, d);
      if (((s.x = n), (s.z = r), !(f > 1.5 || t <= 0)))
        for (s.walked += f; s.walked > o.every; s.walked -= o.every) {
          if (Yf(e) || f / t < 0.8) continue;
          let s = a.get(i(n, r)),
            u = Lf(n, r),
            [p, m] = [c / t, d / t];
          if (s && Math.random() < Math.min(1, s.length / 7) * o.amount) {
            let e = Math.random() < 0.5 ? 2 : 1;
            for (let t = 0; t < e; t++)
              l(n, u, r, p, m, s[Math.floor(Math.random() * s.length)], 0.05 + Math.random() * 0.04);
          }
          ip(n, r) < 0.3 &&
            Math.random() < 0.3 * o.amount &&
            l(n, u - 0.1, r, p, m, t2[Math.floor(Math.random() * 3)], 0.035 + Math.random() * 0.03);
        }
    };
  return {
    mesh: n,
    update(e, t, r) {
      for (let t of r) d(t, e);
      for (let r = 0; r < 260; r++) {
        let i = o[r];
        if (i.life <= 0 && i.gone) continue;
        if (i.life > 0) {
          i.life -= e;
          let n = Math.exp(-2.4 * e);
          ((i.v.x = i.v.x * n + (0.55 + Math.sin(t * 2 + r) * 0.5) * e * 1.6),
            (i.v.z = i.v.z * n + (0.25 + Math.cos(t * 1.7 + r * 2) * 0.5) * e * 1.6),
            (i.v.y = i.v.y * n - 1.9 * e),
            i.p.addScaledVector(i.v, e));
          let a = Jf(i.p.x, i.p.z) + 0.04;
          i.p.y < a ? (i.p.y = a) : ((i.r.x += i.w.x * e), (i.r.y += i.w.y * e), (i.r.z += i.w.z * e));
        }
        let a = Math.max(0, i.life / i.max);
        (s.position.copy(i.p),
          s.rotation.copy(i.r),
          s.scale.setScalar(i.life > 0 ? i.size * Math.min(1, a * 3) : 0),
          s.updateMatrix(),
          n.setMatrixAt(r, s.matrix),
          (i.gone = i.life <= 0));
      }
      n.instanceMatrix.needsUpdate = !0;
    },
  };
}
var r2 = {
  sunny: { form: `broadleaf`, palette: [`#237059`, `#55a447`, `#b6d65e`] },
  green: { form: `broadleaf`, palette: [`#1e6759`, `#3f9550`, `#9acb58`] },
  deep: { form: `broadleaf`, palette: [`#1a5a59`, `#2c805c`, `#6db35c`] },
  conifer: { form: `conifer`, palette: [`#1b5753`, `#28765a`, `#4c9c5c`] },
  bush: { form: `bush`, palette: [`#23705a`, `#489b4c`, `#a6cf5c`] },
  blossom: { form: `broadleaf`, florets: !0, fine: !0, palette: [`#d79bb6`, `#f5bccb`, `#ffecee`] },
  poplar: { form: `poplar`, palette: [`#22695a`, `#4c9a52`, `#a9ce5f`] },
  willow: { form: `willow`, palette: [`#357257`, `#79b356`, `#cbdc7c`] },
  bamboo: { form: `bamboo`, palette: [`#2c7356`, `#69ab4e`, `#c2d867`] },
};
var i2 = Object.fromEntries(Object.keys(r2).map((e, t) => [e, t]));
var a2 = 40;
function o2() {
  let e = document.createElement(`canvas`);
  ((e.width = 512), (e.height = 256));
  let t = e.getContext(`2d`),
    n = Fu(11),
    r = (e) => `rgb(${e},${e},${e})`,
    i = [];
  for (let e = 0; e < 16; e++)
    i.push({
      a: (e / 16) * Math.PI * 2 + (n() - 0.5) * 0.5,
      d: 20 + n() * 44,
      len: 58 + n() * 30,
      w: 24 + n() * 12,
      v: 120 + Math.floor(n() * 135),
    });
  ((t.fillStyle = r(150)),
    t.beginPath(),
    t.arc(128, 128, 46, 0, Math.PI * 2),
    t.fill(),
    i
      .sort((e, t) => e.v - t.v)
      .forEach((e) => {
        (t.save(),
          t.translate(128 + Math.cos(e.a) * e.d, 128 + Math.sin(e.a) * e.d),
          t.rotate(e.a + (n() - 0.5) * 0.7),
          (t.fillStyle = r(e.v)),
          t.beginPath(),
          t.moveTo(-e.len * 0.45, 0),
          t.quadraticCurveTo(0, -e.w, e.len * 0.55, 0),
          t.quadraticCurveTo(0, e.w, -e.len * 0.45, 0),
          t.fill(),
          t.restore());
      }));
  for (let e = 0; e < 46; e++) {
    let e = n() * Math.PI * 2,
      i = 96 * Math.sqrt(n()),
      a = 384 + Math.cos(e) * i,
      o = 128 + Math.sin(e) * i;
    t.fillStyle = r(130 + Math.floor(n() * 125));
    let s = n() * Math.PI;
    for (let e = 0; e < 4; e++)
      (t.beginPath(),
        t.arc(
          a + Math.cos(s + (e * Math.PI) / 2) * 9,
          o + Math.sin(s + (e * Math.PI) / 2) * 9,
          10.5,
          0,
          Math.PI * 2,
        ),
        t.fill());
  }
  let a = new CanvasTexture(e);
  return ((a.flipY = !1), (a.colorSpace = ``), a);
}
var s2 = `
attribute vec4 aRnd;     // rotation, size, phase, tone
attribute vec2 aCorner;
attribute float aSpecies;
uniform float uWindPower, uLift;
uniform vec4 uLifted;
float cardSway(vec3 c){ return sin(uTime * 1.1 + aRnd.z * 6.2831 + c.x * 0.21 + c.z * 0.17) * uWindPower; }
vec3 cardCentre(vec3 c){
  float sw = cardSway(c);
  float sw2 = sin(uTime * 2.3 + aRnd.z * 10.68) * uWindPower;
  return c + vec3(sw * 0.07 + sw2 * 0.02, sw2 * 0.015, sw * 0.035);
}
vec2 cardCorner(vec3 c){
  float a = aRnd.x * 6.2831 + cardSway(c) * 0.1;
  vec2 q = (aCorner - 0.5) * aRnd.y;
  q *= 1.0 - uLift * step(distance(c.xz, uLifted.xy), uLifted.z) * smoothstep(uLifted.w - 0.2, uLifted.w + 0.1, c.y);
  return vec2(cos(a) * q.x - sin(a) * q.y, sin(a) * q.x + cos(a) * q.y);
}`;
var c2 = 22;
var l2 = { brown: `#7a5244`, green: `#a3b262` };
var u2 = Object.keys(r2).length;
var d2 = `
uniform vec3 uPalette[${u2 * 3}];
uniform float uFlorets[${u2}];
uniform vec3 uSunDir;
/** Five painted steps from deep shade to sunlit. */
vec3 foliage(float species, float l){
  int i = int(species + 0.5) * 3;
  vec3 dark = uPalette[i], leaf = uPalette[i + 1], bright = uPalette[i + 2];
  vec3 col = mix(dark, mix(dark, leaf, 0.5), smoothstep(0.34, 0.39, l));
  col = mix(col, leaf, smoothstep(0.49, 0.54, l));
  col = mix(col, mix(leaf, bright, 0.45), smoothstep(0.66, 0.71, l));
  col = mix(col, bright, smoothstep(0.87, 0.92, l));
  return paint(col, col, smoothstep(0.4, 0.7, l));
}`;
var f2 = (e) => mergeVertices(new IcosahedronGeometry(1, e).deleteAttribute(`uv`).deleteAttribute(`normal`));
var p2 = { high: f2(2), low: f2(1) };
var m2 = class {
  constructor() {
    ((this.rng = Fu(77)),
      (this.cards = []),
      (this.lumps = []),
      (this.trunks = []),
      (this.stems = []),
      (this.leafy = []));
  }
  shade(e, t) {
    for (let n of this.leafy) {
      let { center: r, radius: i } = n.geometry.boundingSphere;
      n.castShadow = Math.hypot(r.x - e, r.z - t) < c2 + i;
    }
  }
  add(e, t) {
    Nv[r2[e].form](this, { species: e, ...t });
  }
  addCard(e, t, n, r, i, a, o, s) {
    let { rng: c } = this,
      l = c(),
      u = c();
    this.cards.push({ x: e, y: t, z: n, normal: [r, i, a], random: [l, o, u, c()], species: i2[s] });
  }
  addBlob(e, t, n, r, i, a, { density: o = 1, lowDetail: s = !1, cardSize: c = 0, bottom: l = -0.8 } = {}) {
    let { rng: u } = this;
    this.lumps.push({ x: e, y: t, z: n, r, crown: i, lowDetail: s, seed: u() * 20, species: i2[a] });
    let { fine: d } = r2[a],
      f = Math.round((s ? 12 + 5 * r : 34 + 20 * r) * o * (d ? 2.9 : 1));
    for (let o = 0; o < f; o++) {
      let p = 1 - ((o + 0.5) / f) * (1 - l),
        m = Math.sqrt(Math.max(0, 1 - p * p)),
        h = o * 2.39996 + u() * 0.8,
        g = Math.cos(h) * m,
        _ = Math.sin(h) * m,
        v = r * (0.8 + 0.24 * u()),
        y = e + g * v,
        b = t + p * v * 0.92,
        x = n + _ * v,
        S = (c || r * (s ? 1.45 : 0.9)) * (d ? 0.68 : 1) * (0.75 + 0.55 * u());
      this.addCard(y, b, x, ..._2(g, p, _, y, b, x, i), S, a);
    }
  }
  addWood(e, t, n, r = `brown`) {
    this.trunks.push({ x: e, z: t, geometry: n, bark: r });
  }
  build() {
    let e = {
        uPalette: { value: Object.values(r2).flatMap((e) => e.palette.map((e) => new Color(e))) },
        uFlorets: { value: Object.values(r2).map((e) => +!!e.florets) },
        uLeafTex: { value: o2() },
      },
      t = Rp({
        name: `leafCards`,
        uniforms: e,
        side: 2,
        alphaToCoverage: !0,
        vertexHead: `${s2}
attribute vec3 aNrm;
varying vec2 vUv;
varying vec3 vN;
varying vec2 vKind;`,
        vertex: `
        // camera-facing, nudged towards the viewer
        vec2 q = cardCorner(position);
        mat3 toWorld = transpose(mat3(viewMatrix));
        world = cardCentre(position) + toWorld * vec3(q, aRnd.y * 0.12);
        vUv = aCorner; vN = aNrm; vKind = vec2(aSpecies, aRnd.w);`,
        fragmentHead: `uniform sampler2D uLeafTex;
varying vec2 vUv;
varying vec3 vN;
varying vec2 vKind;
${d2}`,
        fragment: `
        vec4 tx = texture2D(uLeafTex, vec2((vUv.x + uFlorets[int(vKind.x + 0.5)]) * 0.5, vUv.y));
        float a = clamp((tx.a - 0.45) / max(fwidth(tx.a), 1e-4) + 0.5, 0.0, 1.0);
        if (a <= 0.01) discard;
        float l = dot(normalize(vN), uSunDir) * 0.5 + 0.5 + (vKind.y - 0.5) * 0.36 + (tx.r - 0.72) * 0.42;
        color = vec4(foliage(vKind.x, l), a);`,
      }),
      n = Rp({
        name: `leafCores`,
        uniforms: e,
        vertexHead: `attribute vec3 aNrm;
attribute float aSpecies;
varying vec3 vN, vP;
varying float vSpecies;`,
        vertex: `world = vP = position; vN = aNrm; vSpecies = aSpecies;`,
        fragmentHead: `varying vec3 vN, vP;
varying float vSpecies;
${d2}`,
        fragment: `
        float l = dot(normalize(vN), uSunDir) * 0.5 + 0.5 - 0.14 + (gNoise(vP.xy * 2.6 + vP.z * 1.9) - 0.5) * 0.16;
        color = vec4(foliage(vSpecies, l), 1.0);`,
      }),
      r = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, side: 2 });
    r.onBeforeCompile = (t) => {
      (Object.assign(t.uniforms, e, {
        uTime: q.uTime,
        uWindPower: q.uWindPower,
        uLifted: q.uLifted,
        uLift: q.uLift,
      }),
        (t.vertexShader = t.vertexShader
          .replace(
            `#include <common>`,
            `#include <common>
uniform float uTime;
${s2}
varying vec3 vCard;`,
          )
          .replace(
            `#include <begin_vertex>`,
            `vec3 transformed = cardCentre(position);
vCard = vec3(aCorner, aSpecies);`,
          )
          .replace(
            `#include <project_vertex>`,
            `vec4 mvPosition = viewMatrix * vec4(transformed, 1.0);
mvPosition.xy += cardCorner(position);
gl_Position = projectionMatrix * mvPosition;`,
          )),
        (t.fragmentShader = t.fragmentShader
          .replace(
            `#include <common>`,
            `#include <common>
uniform sampler2D uLeafTex;
uniform float uFlorets[${u2}];
varying vec3 vCard;`,
          )
          .replace(
            `#include <alphatest_fragment>`,
            `if (texture2D(uLeafTex, vec2((vCard.x + uFlorets[int(vCard.z + 0.5)]) * 0.5, vCard.y)).a < 0.5) discard;`,
          )));
    };
    let i = new Group();
    i.name = `foliage`;
    let a = (e, t, n, r, a, o = a2) => {
      let s = new Map();
      for (let e of t) {
        let t = `${Math.floor(e.x / o)},${Math.floor(e.z / o)}`;
        (s.has(t) || s.set(t, []), s.get(t).push(e));
      }
      for (let t of s.values()) {
        let o = new Mesh(n(t), r);
        ((o.name = e),
          (o.castShadow = !0),
          (o.receiveShadow = e === `trunks`),
          (o.matrixAutoUpdate = !1),
          a && (o.customDepthMaterial = a),
          e === `leafCards` && this.leafy.push(o),
          i.add(o));
      }
    };
    for (let [e, t] of Object.entries(l2))
      a(
        `trunks`,
        this.trunks.filter((t) => t.bark === e),
        (e) => mergeGeometries(e.map((e) => e.geometry)),
        J(t),
      );
    return (a(`leafCores`, this.lumps, g2, n), a(`leafCards`, this.cards, h2, t, r, a2 / 2), i);
  }
};
function h2(e) {
  let t = e.length,
    n = new Float32Array(t * 12),
    r = new Float32Array(t * 12),
    i = new Float32Array(t * 16),
    a = new Float32Array(t * 8),
    o = new Float32Array(t * 4),
    s = new Uint32Array(t * 6),
    c = 0;
  e.forEach((e, t) => {
    for (let a = 0; a < 4; a++)
      (n.set([e.x, e.y, e.z], (t * 4 + a) * 3),
        r.set(e.normal, (t * 4 + a) * 3),
        i.set(e.random, (t * 4 + a) * 4));
    (a.set([0, 0, 1, 0, 1, 1, 0, 1], t * 8), o.fill(e.species, t * 4, t * 4 + 4));
    let l = t * 4;
    (s.set([l, l + 1, l + 2, l, l + 2, l + 3], t * 6), (c = Math.max(c, e.random[1])));
  });
  let l = new BufferGeometry();
  return (
    l.setAttribute(`position`, new BufferAttribute(n, 3)),
    l.setAttribute(`aNrm`, new BufferAttribute(r, 3)),
    l.setAttribute(`aRnd`, new BufferAttribute(i, 4)),
    l.setAttribute(`aCorner`, new BufferAttribute(a, 2)),
    l.setAttribute(`aSpecies`, new BufferAttribute(o, 1)),
    l.setIndex(new BufferAttribute(s, 1)),
    l.computeBoundingSphere(),
    (l.boundingSphere.radius += c),
    l
  );
}
function g2(e) {
  let t = [],
    n = [],
    r = [],
    i = [];
  for (let a of e) {
    let e = a.lowDetail ? p2.low : p2.high,
      o = e.getAttribute(`position`),
      s = t.length / 3;
    for (let e = 0; e < o.count; e++) {
      let [i, s, c] = [o.getX(e), o.getY(e), o.getZ(e)],
        l =
          0.86 +
          0.13 * Math.sin(i * 5 + a.seed) * Math.sin(s * 4.3 + a.seed * 1.7) +
          0.06 * Math.sin(c * 7 + a.seed * 0.6),
        u = a.x + i * a.r * l,
        d = a.y + s * a.r * l * 0.92,
        f = a.z + c * a.r * l;
      (t.push(u, d, f), n.push(..._2(i, s, c, u, d, f, a.crown)), r.push(a.species));
    }
    for (let t = 0; t < e.index.count; t++) i.push(s + e.index.getX(t));
  }
  let a = new BufferGeometry();
  return (
    a.setAttribute(`position`, new Uint8ClampedBufferAttribute(t, 3)),
    a.setAttribute(`aNrm`, new Uint8ClampedBufferAttribute(n, 3)),
    a.setAttribute(`aSpecies`, new Uint8ClampedBufferAttribute(r, 1)),
    a.setIndex(i),
    a
  );
}
function _2(e, t, n, r, i, a, o) {
  let s = e * 0.55 + (r - o.x) * 0.18,
    c = t * 0.55 + (i - o.y) * 0.18,
    l = n * 0.55 + (a - o.z) * 0.18,
    u = Math.hypot(s, c, l) || 1;
  return [s / u, c / u, l / u];
}
var v2 = (e) => (e === `bush` ? 1.5 : 3.6);
