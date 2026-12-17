// Nhánh cỏ, chồi non mọc thưa.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var B4 = [
  { tile: 0, height: 0.74, sway: 1, share: 1 },
  { tile: 1, height: 0.74, sway: 1, share: 2 },
  { tile: 2, height: 0.46, sway: 0.4, share: 2 },
  { tile: 3, height: 0.46, sway: 0.4, share: 3 },
];
var V4 = 4;
var H4 = 256;
var U4 = 512;
function W4() {
  let e = document.createElement(`canvas`);
  ((e.width = H4 * V4), (e.height = U4));
  let t = e.getContext(`2d`),
    n = Fu(61);
  t.lineCap = `round`;
  let r = (e, n, r, i, a, o, s) => {
      ((t.strokeStyle = s),
        (t.lineWidth = o),
        t.beginPath(),
        t.moveTo(e, n),
        t.quadraticCurveTo((e + r) / 2 + a, (n + i) / 2, r, i),
        t.stroke());
    },
    i = (e, n, r, i, a, o, s) => {
      (t.save(),
        t.translate(e, n),
        t.rotate(r),
        (t.fillStyle = o),
        t.beginPath(),
        t.moveTo(0, 0),
        t.bezierCurveTo(i * 0.25, -a, i * 0.7, -a * 0.8, i, 0),
        t.bezierCurveTo(i * 0.7, a * 0.8, i * 0.25, a, 0, 0),
        t.fill(),
        s &&
          ((t.strokeStyle = s),
          (t.lineWidth = 2),
          t.beginPath(),
          t.moveTo(2, 0),
          t.lineTo(i * 0.85, 0),
          t.stroke()),
        t.restore());
    },
    a = (e, n) => {
      (t.save(),
        t.beginPath(),
        t.rect(e * H4, 0, H4, U4),
        t.clip(),
        t.translate(e * H4, 0),
        t.scale(H4 / 128, U4 / 256),
        n(),
        t.restore());
    };
  return (
    a(0, () => {
      for (let [e, i, a, o] of [
        [40, 74, -12, 0.7],
        [76, 34, 12, 0.85],
      ]) {
        r(64, 254, e, i + 40, a, 4.2, `#a5bb62`);
        for (let r = 0; r < 260; r++) {
          let a = r / 260,
            s = i + 62 * o - a * 62 * o,
            c = 8.5 * o * Math.sin(Math.PI * (0.12 + 0.8 * a)) ** 0.8,
            l = (n() - 0.5) * 1.7 - Math.PI / 2;
          ((t.strokeStyle = [`#dccf8c`, `#c9b86f`, `#eee3ae`, `#b9b765`][r % 4]),
            (t.lineWidth = 1.5),
            t.beginPath(),
            t.moveTo(e + (n() - 0.5) * c, s),
            t.lineTo(e + Math.cos(l) * c * 1.5, s + Math.sin(l) * c * 1.5),
            t.stroke());
        }
      }
      (i(64, 236, -2.1, 86, 6, `#7db053`), i(64, 240, -1, 74, 6, `#94c25e`));
    }),
    a(1, () => {
      r(62, 254, 70, 26, 14, 4.2, `#a9bd6a`);
      for (let e = 0; e < 11; e++) {
        let t = 34 + e * 11,
          n = e % 2 ? 1 : -1,
          a = 68 + Math.sin(e) * 2,
          o = a + n * (12 + e * 2.1),
          s = t + 10;
        (r(a, t, o, s, 0, 2.8, `#b9bd72`),
          i(o, s - 2, Math.PI / 2 - n * 0.25, 21, 6.5, e % 3 ? `#ead79a` : `#d9bf7a`));
      }
      (i(62, 246, -2, 96, 5.5, `#8dba58`), i(62, 250, -0.95, 80, 5, `#a2c866`));
    }),
    a(2, () => {
      let e = [`#3f8f55`, `#56a457`, `#6fb75c`, `#4b9a58`];
      for (let t = 0; t < 9; t++) {
        let r = -Math.PI / 2 + (t - 4) * 0.3 + (n() - 0.5) * 0.12;
        i(64, 250, r, 108 - Math.abs(t - 4) * 9 + n() * 14, 15, e[t % 4], `#8ecb74`);
      }
    }),
    a(3, () => {
      let e = [`#57a65a`, `#6cb862`, `#489653`];
      for (let i = 0; i < 10; i++) {
        let a = 16 + n() * 96,
          o = 150 + n() * 64;
        r(64 + (a - 64) * 0.35, 254, a, o, (a - 64) * 0.1, 2.6, `#5b9c50`);
        for (let r = 0; r < 3; r++) {
          let s = (r / 3) * Math.PI * 2 - Math.PI / 2 + (n() - 0.5) * 0.3;
          ((t.fillStyle = e[(i + r) % 3]),
            t.beginPath(),
            t.ellipse(a + Math.cos(s) * 10, o + Math.sin(s) * 8, 10.5, 9, s, 0, Math.PI * 2),
            t.fill(),
            (t.fillStyle = `rgba(214,240,180,.55)`),
            t.beginPath(),
            t.ellipse(a + Math.cos(s) * 10, o + Math.sin(s) * 8, 4.6, 2, s + 1.57, 0, Math.PI * 2),
            t.fill());
        }
      }
    }),
    Fy(e)
  );
}
function G4(e, t, n) {
  let r = B4.flatMap((e) => Array(e.share).fill(e)),
    i = new Float32Array(e * 2),
    a = new Float32Array(e * 3),
    o = new Float32Array(e * 3),
    s,
    c,
    l;
  for (let u = 0, d = 0; u < e; u++, d--) {
    d <= 0 &&
      ((s = n() * t), (c = n() * t), (l = r[Math.floor(n() * r.length)]), (d = 4 + Math.floor(n() * 12)));
    let e = n() * Math.PI * 2,
      f = 1.5 * Math.sqrt(n());
    (i.set([(s + Math.cos(e) * f + t) % t, (c + Math.sin(e) * f + t) % t], u * 2),
      a.set([n(), n(), n()], u * 3),
      o.set([l.tile, l.height, l.sway], u * 3));
  }
  return { aOffset: [2, i], aRand: [3, a], aKind: [3, o] };
}
function K4() {
  let e = [],
    t = [];
  for (let n = 0; n <= 3; n++)
    (e.push(-0.5, n / 3, 0, 0.5, n / 3, 0),
      n && t.push(n * 2 - 2, n * 2 - 1, n * 2, n * 2, n * 2 - 1, n * 2 + 1));
  let n = new BufferGeometry();
  return (n.setAttribute(`position`, new Uint8ClampedBufferAttribute(e, 3)), n.setIndex(t), n);
}
function q4({ density: e, fade: t, cell: n, seed: r = 5 }) {
  let i = Rp({
      name: `sprigs`,
      side: 2,
      alphaToCoverage: !0,
      uniforms: {
        uCenter: { value: new Vector2() },
        uFade: { value: new Vector2(...t) },
        uAtlas: { value: W4() },
      },
      vertexHead: `
      ${Jy}
      attribute vec3 aRand;   // size, phase, tint
      attribute vec3 aKind;   // tile, height, sway
      varying vec2 vUv;
      varying vec4 vTintSun;
      ${Ap}
      ${jp}
      ${Mp}
      ${Np}`,
      vertex: `
      vec2 wp = rootPosition();
      vec4 mk = groundMask(wp);
      float grow = (1.0 - smoothstep(0.15, 0.5, mk.r)) * (1.0 - smoothstep(0.05, 0.3, mk.g)) * (1.0 - smoothstep(0.2, 0.6, mk.b)) * edgeFade(wp);
      float h = aKind.y * (0.72 + 0.5 * aRand.x) * grow;
      if (h < 0.05) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
      vec2 lean = uWindDir * uWindPower * (0.05 + 0.4 * gustAt(wp) + 0.05 * sin(uTime * 2.1 + aRand.y * 6.28)) * aKind.z + wakeAt(wp) * 0.9;
      float amount = length(lean) + 1e-4;
      vec2 arc = bendArc(h, position.y, min(amount, 1.5) + 0.02);
      vec3 camR = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
      world = vec3(wp.x, groundHeight(wp) - 0.02 + arc.y, wp.y) + camR * position.x * h * 0.5 * (aRand.y > 0.5 ? 1.0 : -1.0);
      world.xz += lean / amount * arc.x;
      vUv = vec2((position.x + 0.5 + aKind.x) / ${V4.toFixed(1)}, 1.0 - position.y);
      vTintSun = vec4(mix(vec3(0.9, 1.0, 0.9), vec3(1.1, 1.03, 0.9), aRand.z), sunlight(world));`,
      fragmentHead:
        `varying vec2 vUv;
varying vec4 vTintSun;
uniform sampler2D uAtlas;
uniform vec3 uGrassShadow;
` + Pp,
      fragment: `
      vec4 tx = texture2D(uAtlas, vUv);
      float a = cutout(tx.a, vUv * vec2(${(H4 * V4).toFixed(1)}, ${U4.toFixed(1)}));
      if (a < 0.01) discard;
      vec3 lit = tx.rgb * vTintSun.rgb;
      color = vec4(paint(lit, lit * (uGrassShadow + 0.08), vTintSun.w), a);`,
    }),
    a = Fu(r);
  return qy({
    name: `sprigs`,
    cell: n,
    reach: t[1],
    density: e,
    material: i,
    template: K4(),
    sow: (e, t) => G4(e, t, a),
  });
}
