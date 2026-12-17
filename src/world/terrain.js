// Mặt đất: lưới địa hình và shader.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var J4 = 40;
function Y4(e, t) {
  let n = xf + 1,
    r = (e, t) => Nf[Math.min(n - 1, Math.max(0, t)) * n + Math.min(n - 1, Math.max(0, e))],
    i = new Float32Array(5043),
    a = new Float32Array(5043),
    o = new Vector3();
  for (let n = 0; n < 41; n++)
    for (let s = 0; s < 41; s++) {
      let c = e + s,
        l = t + n,
        u = (n * 41 + s) * 3;
      (i.set([c - Sf, r(c, l), l - Sf], u),
        o
          .set(r(c - 1, l) - r(c + 1, l), 2, r(c, l - 1) - r(c, l + 1))
          .normalize()
          .toArray(a, u));
    }
  let s = new Uint16Array(9600),
    c = 0;
  for (let e = 0; e < J4; e++)
    for (let t = 0; t < J4; t++) {
      let n = e * 41 + t;
      (s.set([n, n + 41, n + 1, n + 1, n + 41, n + 41 + 1], c), (c += 6));
    }
  let l = new BufferGeometry();
  return (
    l.setAttribute(`position`, new BufferAttribute(i, 3)),
    l.setAttribute(`normal`, new BufferAttribute(a, 3)),
    l.setIndex(new BufferAttribute(s, 1)),
    l
  );
}
function X4() {
  let e = Rp({
      name: `terrain`,
      vertexHead: `varying vec3 vWorld, vNrm;`,
      vertex: `world = vWorld = position; vNrm = normal;`,
      fragmentHead: `
      varying vec3 vWorld, vNrm;
      uniform vec3 uFarCenter, uDirtA, uDirtB, uSandA, uSandB, uGrassShadow, uSoftShadow;
      ${Ap}
      ${Ip}`,
      fragment: `
      vec2 wp = vWorld.xz;
      vec4 mk = groundMask(wp + (vec2(gNoise(wp * 0.8), gNoise(wp * 0.8 + 17.3)) - 0.5) * 0.9);
      vec3 gBase, gTip;
      grassColours(wp, gNoise(wp * 0.045 + 3.1), gNoise(wp * 0.15 + 7.7), 0.0, gBase, gTip);
      // under the blades the soil is dark; past them it stands in for the whole field
      float farK = smoothstep(44.0, 64.0, distance(wp, uFarCenter.xz));
      float grain = gNoise(wp * 5.0) * 0.6 + gNoise(wp * 17.0) * 0.4;
      vec3 grass = mix(gBase, gTip, mix(0.28, 0.6, farK)) * (0.93 + 0.14 * grain);
      vec3 dirt = mix(uDirtA, uDirtB, gNoise(wp * 0.6) * 0.55 + grain * 0.45);
      float pathK = smoothstep(0.16, 0.78, mk.r + (grain - 0.5) * 0.3) * 0.92;
      float sandK = smoothstep(0.15, 0.6, mk.b);
      vec3 lit = mix(mix(grass, dirt, pathK), mix(uSandA, uSandB, grain), sandK);
      vec3 shade = mix(lit * uGrassShadow + vec3(0.0, 0.012, 0.04), lit * uSoftShadow, max(pathK, sandK));
      color = vec4(paint(lit, shade, sunlightSoft(vWorld, normalize(vNrm))), 1.0);`,
    }),
    t = new Group();
  t.name = `terrain`;
  for (let n = 0; n < xf; n += J4)
    for (let r = 0; r < xf; r += J4) {
      let i = new Mesh(Y4(r, n), e);
      ((i.renderOrder = 10), (i.matrixAutoUpdate = !1), t.add(i));
    }
  return t;
}
