// Suối và thác nước.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var g3 = 56;
var _3 = (e) =>
  Rp({
    side: 2,
    transparent: !0,
    depthWrite: !1,
    fog: !1,
    uniforms: Z4,
    vertexHead: `attribute vec2 aFlow;
varying vec2 vFlow;
varying vec3 vWorld;`,
    vertex: `world = vWorld = position; vFlow = aFlow;`,
    fragmentHead: `varying vec2 vFlow;
varying vec3 vWorld;
${$4}`,
    ...e,
  });
function v3(e) {
  let t = [],
    n = [],
    r = [],
    i = e[0].points.length - 1;
  e.forEach(({ points: e, along: a }, o) => {
    e.forEach((e, s) => {
      if ((t.push(...e), n.push(s / i, a), o && s)) {
        let e = o * (i + 1) + s;
        r.push(e, e - 1, e - i - 1, e - 1, e - i - 2, e - i - 1);
      }
    });
  });
  let a = new BufferGeometry();
  return (
    a.setAttribute(`position`, new Uint8ClampedBufferAttribute(t, 3)),
    a.setAttribute(`aFlow`, new Uint8ClampedBufferAttribute(n, 2)),
    a.setIndex(r),
    a
  );
}
function y3({ width: e, points: t }) {
  let n = wf(t),
    r = n.getLength(),
    i = Math.ceil(r / 0.8),
    a = Array.from({ length: i + 1 }, (t, a) => {
      let o = n.getPointAt(a / i),
        s = n.getTangentAt(a / i),
        c = Math.hypot(s.x, s.z),
        l = [-s.z / c, s.x / c],
        u = Lf(o.x, o.z) + 0.05;
      return {
        along: (a / i) * r,
        points: [-0.5, 0, 0.5].map((t) => [o.x + l[0] * t * e, u, o.z + l[1] * t * e]),
      };
    }),
    o = n.getPointAt(1),
    s = n.getTangentAt(1),
    c = Math.hypot(s.x, s.z),
    [l, u] = [s.x / c, s.z / c],
    d = Lf(o.x, o.z) + 0.05,
    f = Array.from({ length: 41 }, (t, n) => {
      let r = n / 40,
        i = 1.2 * Math.min(1, r * 14) + 6.6 * Math.sqrt(r),
        a = (e / 2) * (1 + r * 1.7);
      return {
        along: r * g3,
        points: [-1, -0.5, 0, 0.5, 1].map((e) => [
          o.x + l * (i + (1 - e * e) * 0.7) - u * e * a,
          d - g3 * r ** 1.15,
          o.z + u * (i + (1 - e * e) * 0.7) + l * e * a,
        ]),
      };
    }),
    p = new Group();
  p.name = `falls`;
  let m = new Mesh(
      v3(a),
      _3({
        name: `stream`,
        fragment: `
        vec3 view = normalize(vWorld - cameraPosition);
        float r = gNoise(vec2(vFlow.x * 4.0, vFlow.y * 0.9 - uTime * 1.5)) * 0.6 + gNoise(vec2(vFlow.x * 9.0, vFlow.y * 2.1 - uTime * 2.2)) * 0.4;
        vec3 c = mix(vec3(0.10, 0.30, 0.36) * uShadeTint, hazeTowards(view), 0.45);
        c = mix(c, uMistLit, smoothstep(0.56, 0.68, r) * 0.75);
        float edge = min(vFlow.x, 1.0 - vFlow.x);
        c = mix(uMistLit, c, smoothstep(0.02, 0.12, edge + (r - 0.5) * 0.06));
        color = vec4(c, smoothstep(0.0, 0.05, edge + (r - 0.5) * 0.08) * 0.94);`,
      }),
    ),
    h = new Mesh(
      v3(f),
      _3({
        name: `fall`,
        fragment: `
        float speed = 9.0 + vFlow.y * 0.12;
        float a = gNoise(vec2(vFlow.x * 11.0, vFlow.y * 0.16 - uTime * speed * 0.16));
        float b = gNoise(vec2(vFlow.x * 26.0 + 4.0, vFlow.y * 0.36 - uTime * speed * 0.36));
        float streak = a * 0.6 + b * 0.4;
        float depth = vFlow.y / ${g3.toFixed(1)};
        vec3 c = mix(uMistShade, uMistLit * 1.06, smoothstep(0.34, 0.62, streak));
        float edge = min(vFlow.x, 1.0 - vFlow.x) * 2.0;
        float alpha = smoothstep(0.0, 0.35, edge + (streak - 0.5) * 0.7) * mix(0.96, 0.5 + streak * 0.5, depth);
        color = vec4(c, alpha * (1.0 - smoothstep(0.82, 1.0, depth + (a - 0.5) * 0.2)));`,
      }),
    ),
    g = new InstancedBufferGeometry();
  (g.setAttribute(
    `position`,
    new Uint8ClampedBufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3),
  ),
    g.setIndex([0, 1, 2, 0, 2, 3]));
  let _ = Float32Array.from({ length: 42 }, (e, t) => Math.abs(Math.sin(t * 12.9898) * 43758.5453) % 1);
  g.setAttribute(`aSeed`, new InstancedBufferAttribute(_, 3));
  let v = new Mesh(
    g,
    _3({
      name: `spray`,
      uniforms: { ...Z4, uFoot: { value: new Vector3(o.x + l * 8, d - g3 * 0.9, o.z + u * 8) } },
      vertexHead: `attribute vec3 aSeed;
uniform vec3 uFoot;
varying vec2 vFlow;
varying float vA;`,
      vertex: `
        float life = fract(aSeed.x + uTime * (0.05 + 0.04 * aSeed.y));
        mat3 toWorld = transpose(mat3(viewMatrix));
        world = uFoot + vec3((aSeed.y - 0.5) * 13.0, life * 17.0, (aSeed.z - 0.5) * 9.0) + toWorld * vec3(position.xy * (7.0 + life * 15.0), 0.0);
        vFlow = position.xy + 0.5;
        vA = sin(life * 3.1416);`,
      fragmentHead: `varying vec2 vFlow;
varying float vA;
${$4}`,
      fragment: `
        float d = length(vFlow - 0.5) * 2.0;
        color = vec4(uMistLit, smoothstep(1.0, 0.15, d + gNoise(vFlow * 5.0) * 0.3) * vA * 0.34);`,
    }),
  );
  for (let e of [m, h, v]) e.renderOrder = 1;
  return ((v.frustumCulled = !1), p.add(m, h, v), p);
}
