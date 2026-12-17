// Cảnh xa của Vách Mây: vòm đá, cột đá, thác lớn, chùa.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function b3(e, t, n) {
  let r = (e + 1) * (t + 1),
    i = new Float32Array(r * 3),
    a = new Float32Array(r * 3),
    o = [];
  for (let r = 0; r <= t; r++)
    for (let s = 0; s <= e; s++) {
      let c = r * (e + 1) + s,
        [l, u, d, f, p, m] = n(s / e, r / t);
      (i.set([l, u, d], c * 3),
        a.set([f, p, m], c * 3),
        r < t && s < e && o.push(c, c + e + 1, c + 1, c + 1, c + e + 1, c + e + 2));
    }
  let s = new BufferGeometry();
  (s.setAttribute(`position`, new BufferAttribute(i, 3)),
    s.setAttribute(`aFace`, new BufferAttribute(a, 3)),
    s.setIndex(o),
    s.computeVertexNormals());
  let c = s.getAttribute(`normal`);
  for (let n = 0; n <= t; n++) {
    let [t, r] = [n * (e + 1), n * (e + 1) + e],
      i = new Vector3(c.getX(t) + c.getX(r), c.getY(t) + c.getY(r), c.getZ(t) + c.getZ(r)).normalize();
    (c.setXYZ(t, i.x, i.y, i.z), c.setXYZ(r, i.x, i.y, i.z));
  }
  return s;
}
var x3 = (e, t, n) => {
  let r = Math.sin(e * 127.1 + t * 311.7 + n * 74.7) * 43758.5453;
  return r - Math.floor(r);
};
function S3(e, t, n, r = 1e9) {
  let i = (e) => {
      let i = ((e % r) + r) % r,
        a = t + x3(i, 1, n) * 5,
        o = Math.floor(a);
      return U(x3(i, o, n), x3(i, o + 1, n), zu(0.93, 1, a - o));
    },
    a = Math.floor(e);
  return U(i(a), i(a + 1), zu(0.84, 1, e - a));
}
function C3(e, t, n) {
  let [r, i] = [n * 13.7, n * 5.3];
  return (a, o) => {
    let s = H(o / t, 0, 1),
      c = a / (Math.PI * 2),
      [l, u] = [Math.cos(a), Math.sin(a)],
      d = S3(c * 8, o / (e * 1.5 + 90), n, 8),
      f = S3(c * 19 + 0.4, o / (e * 0.6 + 45), n + 31, 19),
      p = S3(c * 47 + 0.7, o / (e * 0.22 + 18), n + 67, 47);
    return [
      e *
        (1.04 -
          0.22 * zu(0, 0.6, s) +
          0.1 * zu(0.62, 0.95, s) +
          Uu(l * 0.9 + r, u * 0.9 + i + o / (t * 1.4)) * 0.14 +
          (d - 0.5) * 0.3 +
          (f - 0.5) * 0.13 +
          (p - 0.5) * 0.05),
      zu(0.6, 0.1, d * 0.6 + f * 0.4),
    ];
  };
}
function w3([e, t, n, r], i) {
  let a = C3(n, r, i);
  return {
    geo: b3(Math.round(H(n * 1.7, 190, 330)), Math.round(H(r / 4, 70, 220)), (o, s) => {
      let c = o * Math.PI * 2,
        [l, u] = [Math.cos(c), Math.sin(c)],
        d = zu(0.93, 1, s),
        f = U(-70, r, Math.min(1, s / 0.95)) + (d > 0 ? (Ru(l * 2 + i, u * 2, 3) - 0.3) * n * 0.3 * d : 0),
        [p, m] = a(c, f),
        h = p * Math.sqrt(1 - d * d * 0.9999);
      return [e + l * h, Q4 + f + n * 0.16 * (1 - (h / p) ** 2), t + u * h, c * n, f, m];
    }),
    size: 6 + n * 0.06,
    tree: H(11 + n * 0.07, 13, 30),
  };
}
function T3({ x: e, z: t, span: n, height: r, thick: i }, a) {
  let o = Math.hypot(e, t),
    [s, c] = [-t / o, e / o],
    [l, u] = [e / o, t / o],
    d = (e) => {
      let t = Math.PI * (1 - e),
        a = Math.sin(t) ** 0.62;
      return [Math.cos(t) * n * (1 + 0.1 * (1 - a)), -70 + (r - i * 0.9 + 70) * a];
    };
  return {
    geo: b3(170, 260, (n, o) => {
      let f = H(o, 5e-4, 0.9995),
        [p, m] = d(f - 5e-4),
        [h, g] = d(f + 5e-4),
        [_, v] = d(f),
        y = Math.hypot(h - p, g - m),
        [b, x] = [(h - p) / y, (g - m) / y],
        S = n * Math.PI * 2,
        [C, w] = [Math.cos(S), Math.sin(S)],
        T = Math.sin(Math.PI * f),
        E = w > 0 ? 0 : 40,
        [D, O] = [_ - x * C * i, v + b * C * i],
        k = S3(D / 62, O / 150, a + E),
        ee = S3(D / 27 + 0.4, O / 66, a + E + 31),
        A = S3(D / 11 + 0.7, O / 28, a + E + 67),
        j =
          i *
          (1.16 -
            0.3 * T +
            (k - 0.5) * 0.34 +
            (ee - 0.5) * 0.18 +
            (A - 0.5) * 0.08 +
            Uu(_ / 190 + C, v / 190 + w) * 0.18) *
          (1 + 0.25 * zu(0.25, 0, v / r)),
        te = C * j,
        ne = w * j * 0.82,
        re = _ - x * te,
        ie = v + b * te;
      return [e + s * re + l * ne, Q4 + ie, t + c * re + u * ne, re, ie, zu(0.6, 0.1, k * 0.6 + ee * 0.4)];
    }),
    size: 12,
    tree: 26,
  };
}
var E3 = () =>
  Rp({
    name: `giants`,
    side: 2,
    fog: !1,
    uniforms: Z4,
    vertexHead: `attribute vec3 aFace;
attribute float aSize;
varying vec3 vWorld, vNrm, vFace;
varying float vSize;`,
    vertex: `world = vWorld = position; vNrm = normal; vFace = aFace; vSize = aSize;`,
    fragmentHead: `varying vec3 vWorld, vNrm, vFace;
varying float vSize;
${$4}
${e3}`,
    fragment: `
      vec3 n = normalize(vNrm);
      if (!gl_FrontFacing) n = -n;
      vec3 c = rock(vWorld, n, vFace.xy, vSize, vFace.z, 1.0);
      // edges against the sunset catch its light
      vec3 view = normalize(vWorld - cameraPosition);
      float rim = pow(1.0 - abs(dot(n, view)), 3.0) * pow(westward(view), 3.0);
      c += uHazeWarm * rim * 0.55;
      color = vec4(throughAir(c, vWorld), 1.0);`,
  });
var D3 = 256;
function O3() {
  let e = document.createElement(`canvas`);
  ((e.width = D3 * 4), (e.height = D3));
  let t = e.getContext(`2d`),
    n = Fu(23);
  return (
    [
      [104, 104, 66, 30],
      [112, 96, 50, 34],
      [92, 112, 78, 28],
      [116, 108, 58, 38],
    ].forEach(([e, r, i, a], o) => {
      let s = D3 * (o + 0.5);
      ((t.strokeStyle = `rgb(58,58,58)`), (t.lineCap = `round`));
      for (let n of [-0.42, 0.05, 0.46])
        ((t.lineWidth = n > 0 && n < 0.1 ? 15 : 9),
          t.beginPath(),
          t.moveTo(s, D3),
          t.quadraticCurveTo(s + n * 12, 204, s + n * e, r + 24),
          t.stroke());
      let c = Array.from({ length: a }, () => {
        let e = n() * Math.PI * 2,
          t = Math.sqrt(n());
        return [Math.cos(e) * t, Math.sin(e) * t, 0.75 + n() * 0.5];
      }).sort((e, t) => t[1] - e[1] + (e[0] - t[0]) * 0.3);
      for (let [a, o, l] of c) {
        let [c, u] = [s + a * e * 0.8, r + o * i * 0.78],
          d = 25 * l,
          f = H(0.5 - o * 0.42 - a * 0.2, 0, 1);
        for (let e = 0; e < 4; e++) {
          let r = Math.round(U(44, 235, H(f * (0.45 + e * 0.24), 0, 1)));
          ((t.fillStyle = `rgb(${r},${r},${r})`), t.beginPath());
          for (let r = 0; r <= 26; r++) {
            let i = (r / 26) * Math.PI * 2,
              a = d * (1 - e * 0.2) * (r % 2 ? 0.86 : 1.06) * (0.94 + n() * 0.12);
            t.lineTo(c - e * d * 0.13 + Math.cos(i) * a, u - e * d * 0.17 + Math.sin(i) * a * 0.86);
          }
          t.fill();
        }
      }
    }),
    Fy(e)
  );
}
function k3(e) {
  let t = Fu(404),
    n = [],
    r = [];
  for (let { geo: i, share: a, tree: o } of e) {
    let e = i.getAttribute(`position`),
      s = i.getAttribute(`normal`);
    for (let i = 0; i < e.count; i++) {
      let [c, l, u] = [e.getX(i), e.getY(i), e.getZ(i)],
        d = zu(0.4, 0.58, Ru(c / (o * 5) + 3, u / (o * 5) + l / 300, 2)),
        f = zu(0.5, 0.8, s.getY(i));
      if (l < Q4 + 16 || t() > a * d * f) continue;
      let p = o * (0.65 + t() * 0.7);
      (n.push(c + (t() - 0.5) * o * 0.6, l - p * 0.14, u + (t() - 0.5) * o * 0.6),
        r.push(p, Math.floor(t() * 4), t()));
    }
  }
  let i = new InstancedBufferGeometry();
  (i.setAttribute(
    `position`,
    new Uint8ClampedBufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3),
  ),
    i.setIndex([0, 1, 2, 0, 2, 3]),
    i.setAttribute(`aAt`, new InstancedBufferAttribute(new Float32Array(n), 3)),
    i.setAttribute(`aLook`, new InstancedBufferAttribute(new Float32Array(r), 3)));
  let a = new Mesh(
    i,
    Rp({
      name: `groves`,
      side: 2,
      alphaToCoverage: !0,
      fog: !1,
      uniforms: { ...Z4, uAtlas: { value: O3() } },
      vertexHead: `attribute vec3 aAt, aLook;
varying vec3 vWorld;
varying vec2 vUv;
varying float vTone;`,
      vertex: `
        vec3 side = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
        float flip = fract(aLook.z * 7.0) > 0.8 ? -1.0 : 1.0;   // a few the other way round, for variety
        world = aAt + side * position.x * aLook.x * 1.12 + vec3(0.0, position.y * aLook.x, 0.0);
        vWorld = world; vTone = aLook.z;
        vUv = vec2((position.x * flip + 0.5 + aLook.y) * 0.25, 1.0 - position.y);`,
      fragmentHead: `varying vec3 vWorld;
varying vec2 vUv;
varying float vTone;
uniform sampler2D uAtlas;
${Pp}
${$4}`,
      fragment: `
        vec4 t = texture2D(uAtlas, vUv);
        float a = cutout(t.a, vUv * vec2(${(D3 * 4).toFixed(1)}, ${D3.toFixed(1)}));
        if (a < 0.01) discard;
        vec3 lit = mix(vec3(0.20, 0.27, 0.085), vec3(0.45, 0.40, 0.14), vTone);
        vec3 shade = mix(vec3(0.022, 0.066, 0.072), vec3(0.050, 0.115, 0.105), vTone);
        vec3 c = paint(lit, shade, smoothstep(0.10, 0.62, t.r)) * (0.82 + 0.3 * t.r);
        color = vec4(throughAir(c, vWorld), a);`,
    }),
  );
  return ((a.name = `groves`), (a.frustumCulled = !1), a);
}
function A3(e, t) {
  let n = [],
    r = [],
    i = [];
  for (let [a, o, s] of e) {
    let [e, c, l, u] = t[a],
      d = C3(l, u, a + 1),
      f = (o * Math.PI) / 180,
      [p, m] = [Math.cos(f), Math.sin(f)],
      h = u * 0.93,
      g = Math.max(...[-1, 0, 1].map((e) => d(f + (e * s) / l / 2, h)[0])),
      _ = h + 26,
      v = 0;
    for (let e = 0; e <= h; e += 6)
      for (let t of [-1, 0, 1]) v = Math.max(v, d(f + (t * s) / l / 2, e)[0] + 5);
    let [y, b] = [6, 70],
      x = n.length / 3;
    for (let t = 0; t <= b; t++) {
      let a = t / b,
        o = h - _ * a,
        l = U(g * 0.985, v, zu(0, 1, Math.sqrt(Math.min(1, a * 9)))) + 12 * a,
        u = (s / 2) * (0.8 + 0.75 * a);
      for (let d = 0; d <= y; d++) {
        let f = (d / y) * 2 - 1,
          h = l + (1 - f * f) * s * 0.16;
        if (
          (n.push(e + p * h - m * f * u, Q4 + o, c + m * h + p * f * u), r.push(d / y, _ * a, _, s), d && t)
        ) {
          let e = x + t * (y + 1) + d;
          i.push(e, e - 1, e - y - 1, e - 1, e - y - 2, e - y - 1);
        }
      }
    }
  }
  let a = new BufferGeometry();
  (a.setAttribute(`position`, new Uint8ClampedBufferAttribute(n, 3)),
    a.setAttribute(`aFlow`, new Uint8ClampedBufferAttribute(r, 4)),
    a.setIndex(i));
  let o = new Mesh(
    a,
    Rp({
      name: `greatFalls`,
      side: 2,
      transparent: !0,
      depthWrite: !1,
      fog: !1,
      uniforms: Z4,
      vertexHead: `attribute vec4 aFlow;
varying vec4 vFlow;
varying vec3 vWorld;`,
      vertex: `world = vWorld = position; vFlow = aFlow;`,
      fragmentHead: `varying vec4 vFlow;
varying vec3 vWorld;
${$4}`,
      fragment: `
        // real water takes ten seconds to fall this far: the slowness is the size
        float w = vFlow.w, y = vFlow.y, v = y / vFlow.z;
        float t = uTime * 23.0;
        float x = vFlow.x * w;
        float a = gNoise(vec2(x * 0.42, (y - t) * 0.020));
        float b = gNoise(vec2(x * 1.10 + 9.0, (y - t * 1.15) * 0.048));
        float c = gNoise(vec2(x * 0.16 + 3.0, (y - t * 0.8) * 0.011));
        float body = a * 0.45 + b * 0.25 + c * 0.30;
        float edge = min(vFlow.x, 1.0 - vFlow.x) * 2.0;
        float alpha = smoothstep(0.05, 0.50, edge * 1.3 + (body - 0.5) * 1.2) * mix(1.0, smoothstep(0.30, 0.62, body), 0.25 + v * 0.55);
        alpha *= smoothstep(0.0, 0.012, v) * (1.0 - smoothstep(0.90, 1.0, v));
        vec3 view = normalize(vWorld - cameraPosition);
        vec3 col = mix(uMistShade * 1.12, uMistLit * 1.12, smoothstep(0.32, 0.66, body));
        col += uHazeWarm * pow(westward(view), 5.0) * 0.3;
        color = vec4(throughAir(col, vWorld), alpha * 0.96);`,
    }),
  );
  return ((o.name = `greatFalls`), (o.frustumCulled = !1), (o.renderOrder = 1), o);
}
function j3() {
  let e = { roof: [], wall: [], light: [] },
    t = (e, t, n, r, i) => e.push(...t, ...n, ...r, ...t, ...r, ...i),
    n = (e, n, r, i) => {
      let a = [
        [-n, -n],
        [n, -n],
        [n, n],
        [-n, n],
      ];
      for (let n = 0; n < 4; n++) {
        let [o, s] = [a[n], a[(n + 1) % 4]];
        t(e, [o[0], r, o[1]], [o[0], i, o[1]], [s[0], i, s[1]], [s[0], r, s[1]]);
      }
    },
    r = 0;
  (n(e.wall, 0.3, 0, 0.05), (r = 0.05));
  for (let i = 0; i < 5; i++) {
    let a = 0.2 - i * 0.03,
      o = 0.125 - i * 0.008;
    n(e.wall, a, r, r + o);
    for (let n = 0; n < 4; n++)
      for (let i of [-0.6, 0, 0.6]) {
        let [s, c] = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1],
          ][n],
          l = (e, t) => [s * (a + 0.003) - c * e * a, r + t * o, c * (a + 0.003) + s * e * a];
        t(e.light, l(i - 0.2, 0.16), l(i - 0.2, 0.78), l(i + 0.2, 0.78), l(i + 0.2, 0.16));
      }
    r += o;
    let [s, c, l] = [a * 0.62, a * 1.75, 0.062],
      u = (e, t) => {
        let n = U(c, s, t),
          i = Math.abs(e) ** 3;
        return [
          e * n * (1 + 0.1 * i * (1 - t)),
          r - 0.012 + l * t ** 0.6 + 0.05 * i * (1 - t) ** 2,
          n * (1 + 0.1 * i * (1 - t)),
        ];
      };
    for (let n = 0; n < 4; n++) {
      let [r, i] = [
          [1, 0],
          [0, 1],
          [-1, 0],
          [0, -1],
        ][n],
        a = ([e, t, n]) => [e * r - n * i, t, e * i + n * r];
      for (let n = 0; n < 8; n++)
        for (let r = 0; r < 3; r++) {
          let [i, o] = [(n / 8) * 2 - 1, ((n + 1) / 8) * 2 - 1];
          t(e.roof, a(u(i, r / 3)), a(u(i, (r + 1) / 3)), a(u(o, (r + 1) / 3)), a(u(o, r / 3)));
        }
    }
    r += l * 0.8;
  }
  n(e.roof, 0.012, r, r + 0.11);
  let i = (e, t, n, r) => {
    let i = new BufferGeometry();
    (i.setAttribute(`position`, new Uint8ClampedBufferAttribute(e, 3)), i.computeVertexNormals());
    let a = e.length / 3,
      o = (e) =>
        new Uint8ClampedBufferAttribute(Array.from({ length: a }, () => new Color(e).toArray()).flat(), 3);
    return (
      i.setAttribute(`aLit`, o(t)),
      i.setAttribute(`aShade`, o(n)),
      i.setAttribute(`aGlow`, new Uint8ClampedBufferAttribute(new Float32Array(a).fill(r), 1)),
      i
    );
  };
  return mergeGeometries([
    i(e.roof, `#9fb0b8`, `#26354f`, 0),
    i(e.wall, `#d9805c`, `#5c3440`, 0),
    i(e.light, `#ffd58a`, `#ffc66e`, 1),
  ]);
}
function M3(e, t) {
  let n = j3(),
    r = new Mesh(
      mergeGeometries(
        e.map(([e, r], i) => {
          let a = t[e].geo.getAttribute(`position`),
            o = new Vector3(0, -1 / 0, 0);
          for (let e = 0; e < a.count; e++) a.getY(e) > o.y && o.fromBufferAttribute(a, e);
          return n
            .clone()
            .scale(r, r, r)
            .rotateY(0.5 + i * 0.7)
            .translate(o.x, o.y - r * 0.035, o.z);
        }),
      ),
      Rp({
        name: `pagodas`,
        side: 2,
        fog: !1,
        uniforms: Z4,
        vertexHead: `attribute vec3 aLit, aShade;
attribute float aGlow;
varying vec3 vWorld, vNrm, vLit, vShade;
varying float vGlow;`,
        vertex: `world = vWorld = position; vNrm = normal; vLit = aLit; vShade = aShade; vGlow = aGlow;`,
        fragmentHead: `varying vec3 vWorld, vNrm, vLit, vShade;
varying float vGlow;
${$4}`,
        fragment: `
        vec3 n = normalize(vNrm);
        if (dot(n, vWorld - cameraPosition) > 0.0) n = -n;
        vec3 c = paint(vLit, vShade, smoothstep(0.0, 0.25, dot(n, uSunDir)));
        vec3 far = throughAir(c, vWorld);
        color = vec4(mix(far, mix(far, vec3(1.0, 0.74, 0.36) * 1.25, 0.82), vGlow), 1.0);`,
      }),
    );
  return ((r.name = `pagodas`), (r.frustumCulled = !1), r);
}
function N3({ arches: e, pillars: t, falls: n, pagodas: r }) {
  let i = new Group();
  i.name = `giants`;
  let a = E3(),
    o = [
      ...t.map((e, t) => ({ ...w3(e, t + 1), share: e[2] > 100 ? 0.3 : 0.5 })),
      ...e.map((e, t) => ({ ...T3(e, 50 + t), share: 0.34 })),
    ];
  for (let { geo: e, size: t } of o) {
    e.setAttribute(
      `aSize`,
      new Uint8ClampedBufferAttribute(new Float32Array(e.getAttribute(`position`).count).fill(t), 1),
    );
    let n = new Mesh(e, a);
    ((n.matrixAutoUpdate = !1), (n.renderOrder = 12), i.add(n));
  }
  return (i.add(k3(o), A3(n, t), M3(r, o)), i);
}
