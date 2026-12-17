// Hoa trên đồng cỏ: hoạ tiết, vị trí, shader.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function Py(e, t, n) {
  let r = new Map();
  for (let i of e) {
    let [e, a] = n(i),
      o = `${Math.floor(e / t)},${Math.floor(a / t)}`;
    (r.has(o) || r.set(o, []), r.get(o).push(i));
  }
  return [...r.values()];
}
function Fy(e) {
  let { width: t, height: n } = e,
    r = document.createElement(`canvas`);
  ((r.width = t), (r.height = n));
  let i = r.getContext(`2d`, { willReadFrequently: !0 });
  for (let t of [40, 16, 6, 2]) {
    i.filter = `blur(${t}px)`;
    for (let t = 0; t < 4; t++) i.drawImage(e, 0, 0);
  }
  let a = i.getImageData(0, 0, t, n).data,
    { data: o } = e.getContext(`2d`).getImageData(0, 0, t, n);
  for (let e = 0; e < o.length; e += 4)
    if (!(o[e + 3] > 200)) for (let t = 0; t < 3; t++) o[e + t] = a[e + t];
  let s = new DataTexture(new Uint8Array(o.buffer), t, n);
  return (
    (s.colorSpace = SRGBColorSpace),
    (s.magFilter = LinearFilter),
    (s.minFilter = LinearMipmapLinearFilter),
    (s.generateMipmaps = !0),
    (s.anisotropy = 4),
    (s.needsUpdate = !0),
    s
  );
}
var Iy = {
  daisy: { tile: 0, size: 1, petal: `#ffffff` },
  butter: { tile: 1, size: 0.9, petal: `#ffd92e` },
  poppy: { tile: 2, size: 1.25, petal: `#f6aa98` },
  blue: { tile: 3, size: 0.9, petal: `#7aa0ff` },
  violet: { tile: 4, size: 0.9, petal: `#c3a9ff` },
  pink: { tile: 5, size: 0.9, petal: `#ffb0d6` },
  cream: { tile: 6, size: 0.9, petal: `#fff6d8` },
};
var Ly = Object.values(Iy);
var Ry = 7;
var zy = 128;
var By = 32;
function Vy(e, t, n, r, i, a, o, s, c = 0) {
  e.fillStyle = s;
  for (let s = 0; s < r; s++) {
    let l = c + (s / r) * Math.PI * 2;
    (e.save(),
      e.translate(t + Math.cos(l) * i, n + Math.sin(l) * i),
      e.rotate(l),
      e.beginPath(),
      e.ellipse(0, 0, a, o, 0, 0, Math.PI * 2),
      e.fill(),
      e.restore());
  }
}
function Hy(e, t, n, r, i) {
  ((e.fillStyle = i), e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fill());
}
function Uy() {
  let e = document.createElement(`canvas`);
  ((e.width = 512), (e.height = 256));
  let t = e.getContext(`2d`),
    n = (e) => [(e % 4) * zy + zy / 2, Math.floor(e / 4) * zy + zy / 2],
    [r, i] = n(Iy.daisy.tile);
  return (
    Vy(t, r, i, 11, 30, 22, 9.5, `#ffffff`),
    Vy(t, r, i, 11, 24, 16, 8, `#f3f7ff`, 0.28),
    Hy(t, r, i, 13, `#ffd23f`),
    Hy(t, r - 3, i - 3, 6, `#ffe680`),
    ([r, i] = n(Iy.butter.tile)),
    Vy(t, r, i, 5, 24, 23, 19, `#ffd92e`),
    Vy(t, r, i, 5, 16, 12, 10, `#ffe86a`, 0.3),
    Hy(t, r, i, 10, `#f79a1c`),
    ([r, i] = n(Iy.poppy.tile)),
    Vy(t, r, i, 4, 22, 27, 25, `#f09c8a`),
    Vy(t, r, i, 4, 16, 20, 18, `#f8bcaa`, 0.78),
    Hy(t, r, i, 9, `#8a5a52`),
    Hy(t, r, i, 4, `#f2c14a`),
    ([r, i] = n(Iy.blue.tile)),
    Vy(t, r, i, 5, 24, 22, 18, `#5f8dff`),
    Vy(t, r, i, 5, 16, 12, 9, `#8fb4ff`, 0.2),
    Hy(t, r, i, 9, `#fff3b0`),
    ([r, i] = n(Iy.violet.tile)),
    Vy(t, r, i, 6, 25, 22, 14, `#b99cff`),
    Vy(t, r, i, 6, 16, 12, 8, `#d8c6ff`, 0.5),
    Hy(t, r, i, 8, `#fff0a8`),
    ([r, i] = n(Iy.pink.tile)),
    Vy(t, r, i, 8, 28, 22, 11, `#ff9fcc`),
    Vy(t, r, i, 8, 20, 13, 8, `#ffc4e0`, 0.39),
    Hy(t, r, i, 10, `#ffd84a`),
    ([r, i] = n(Iy.cream.tile)),
    Vy(t, r, i, 5, 22, 21, 17, `#fffbe6`),
    Hy(t, r, i, 9, `#ffcf5a`),
    (t.fillStyle = `#4c9a42`),
    t.fillRect(384, zy, zy, zy),
    Fy(e)
  );
}
function Wy(e) {
  let t = Fu(2026),
    n = [],
    r = (e, r, i) => {
      if (ip(e, r) > 0.22 || ap(e, r) > 0.1 || op(e, r) > 0.45) return;
      let a = Lf(e, r);
      a < Cf + 0.15 ||
        n.push({
          x: e,
          y: a,
          z: r,
          kind: i,
          size: (0.18 + t() * 0.08) * i.size,
          height: 0.4 + t() * 0.2,
          random: t(),
        });
    };
  for (let [n, i, a, o, s] of e.flowers) {
    let e = s.split(` `).map((e) => Iy[e]);
    for (let s = 0; s < o; s++) {
      let o = t() * Math.PI * 2,
        s = a * t() ** 0.7,
        c = n + Math.cos(o) * s,
        l = i + Math.sin(o) * s;
      Ru(c / 4.5 + n, l / 4.5 + i, 2) < 0.4 || r(c, l, e[Math.floor(t() * e.length)]);
    }
  }
  for (let n = 0; n < e.wildClumps; n++) {
    let e = t() * Math.PI * 2,
      n = 12 + 125 * Math.sqrt(t()),
      i = Math.cos(e) * n,
      a = Math.sin(e) * n + 10,
      o = Ly[Math.floor(t() * Ly.length)],
      s = 14 + Math.floor(t() * 40),
      c = 1.5 + t() * 3.5;
    for (let e = 0; e < s; e++) {
      let e = t() * Math.PI * 2,
        n = c * Math.sqrt(t());
      r(i + Math.cos(e) * n, a + Math.sin(e) * n, o);
    }
  }
  return n;
}
function Gy() {
  let e = new BufferGeometry();
  return (
    e.setAttribute(
      `position`,
      new Uint8ClampedBufferAttribute(
        [
          -0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0, -0.5, 0, 1, 0.5, 0, 1, 0.5, 1, 1, -0.5, 1,
          1,
        ],
        3,
      ),
    ),
    e.setIndex([4, 5, 6, 4, 6, 7, 0, 1, 2, 0, 2, 3]),
    e
  );
}
function Ky(e) {
  let t = Wy(e),
    n = Rp({
      name: `flowers`,
      side: 2,
      alphaToCoverage: !0,
      uniforms: { uAtlas: { value: Uy() } },
      vertexHead: `
      attribute vec3 aRoot;
      attribute vec4 aInfo;   // tile, size, height, random
      varying vec2 vUv;
      varying float vSun;
      ${jp}
      ${Mp}
      ${Fp}`,
      vertex: `
      vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
      vec3 toCam = cameraPosition - aRoot;
      float dist = length(toCam);
      toCam /= dist;
      // far flowers swell so fields stay visible as bands of colour
      float swell = 1.0 + smoothstep(18.0, 90.0, dist) * 2.0;
      vec2 sway = uWindDir * uWindPower * (0.04 + 0.2 * gustAt(aRoot.xz) + 0.03 * sin(uTime * 2.2 + aInfo.w * 6.2831)) * aInfo.z;
      // stems are springier than grass: they bow further and nod on the way back
      sway += wakeAt(aRoot.xz) * (0.85 + 0.4 * aInfo.w) * aInfo.z * 0.85;
      float bow = length(sway) / aInfo.z;
      sway /= sqrt(1.0 + bow * bow * 0.6);
      vec3 head = aRoot + vec3(sway.x, aInfo.z / sqrt(1.0 + bow * bow * 0.9), sway.y);
      float tile = aInfo.x;
      vec2 uv = vec2(0.5);
      if (position.z < 0.5) {
        vec3 n = normalize(vec3(sway.x * 1.5, 0.75, sway.y * 1.5) + toCam * 0.55);
        vec3 r = normalize(camRight - n * dot(camRight, n));
        world = head + (r * position.x + cross(n, r) * position.y) * aInfo.y * swell;
        uv = vec2(position.x + 0.5, 0.5 - position.y);
      } else {
        float t = position.y;
        world = mix(aRoot, head, t) + camRight * position.x * max(0.022 * swell, pixelAt(aRoot) * 1.4);
        world.xz -= sway * (t - t * t) * 0.5;
        tile = ${Ry.toFixed(1)};
      }
      vUv = (uv + vec2(mod(tile, 4.0), floor(tile / 4.0))) * vec2(0.25, 0.5);
      vSun = sunlight(aRoot + vec3(0.0, aInfo.z * 0.7, 0.0));`,
      fragmentHead:
        `varying vec2 vUv;
varying float vSun;
uniform sampler2D uAtlas;
uniform vec3 uSoftShadow;
` + Pp,
      fragment: `
      vec4 tx = texture2D(uAtlas, vUv);
      float a = cutout(tx.a * 1.2, vUv * vec2(${(512).toFixed(1)}, ${(256).toFixed(1)}));
      if (a < 0.01) discard;
      color = vec4(paint(tx.rgb, tx.rgb * uSoftShadow, vSun), a);`,
    }),
    r = Gy(),
    i = new Group();
  i.name = `flowers`;
  for (let e of Py(t, By, (e) => [e.x, e.z])) {
    let t = new InstancedBufferGeometry();
    (t.setIndex(r.index),
      t.setAttribute(`position`, r.getAttribute(`position`)),
      t.setAttribute(
        `aRoot`,
        new InstancedBufferAttribute(new Float32Array(e.flatMap((e) => [e.x, e.y, e.z])), 3),
      ),
      t.setAttribute(
        `aInfo`,
        new InstancedBufferAttribute(
          new Float32Array(e.flatMap((e) => [e.kind.tile, e.size, e.height, e.random])),
          4,
        ),
      ),
      (t.instanceCount = e.length),
      (t.boundingSphere = new Box3()
        .setFromPoints(e.map((e) => new Vector3(e.x, e.y, e.z)))
        .expandByScalar(1)
        .getBoundingSphere(new Sphere())));
    let a = new Mesh(t, n);
    (a.layers.set(1), (a.matrixAutoUpdate = !1), i.add(a));
  }
  return { group: i, all: t };
}
