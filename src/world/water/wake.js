// Vệt nước sau người bơi, thuyền (mô phỏng bằng render target).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var P3 = 512;
var F3 = 8;
function I3() {
  let e = () =>
      new WebGLRenderTarget(P3, P3, {
        type: HalfFloatType,
        depthBuffer: !1,
        wrapS: RepeatWrapping,
        wrapT: RepeatWrapping,
        magFilter: LinearFilter,
        minFilter: LinearFilter,
      }),
    t = e(),
    n = e(),
    r = new ShaderMaterial({
      depthTest: !1,
      depthWrite: !1,
      uniforms: {
        tex: { value: null },
        dt: { value: 0 },
        centre: { value: new Vector2() },
        count: { value: 0 },
        from: { value: Array.from({ length: F3 }, () => new Vector2()) },
        to: { value: Array.from({ length: F3 }, () => new Vector2()) },
        brush: { value: Array.from({ length: F3 }, () => new Vector3()) },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      fragmentShader: `
      uniform sampler2D tex;
      uniform float dt;
      uniform vec2 centre;
      uniform int count;
      uniform vec2 from[${F3}], to[${F3}];
      uniform vec3 brush[${F3}];   // inner radius, outer radius, force
      varying vec2 vUv;
      // shove everything within reach of the segment p0-p1 out of the way
      void shove(vec2 p, vec2 p0, vec2 p1, float inner, float outer, float force, inout vec2 x, inout vec2 v){
        vec2 d = p1 - p0;
        float len = length(d);
        float h = clamp(dot(p - p0, d) / max(dot(d, d), 1e-6), 0.0, 1.0);
        vec2 away = p - (p0 + d * h);
        float r = length(away);
        // standing still only nudges the nearest blades; running sweeps wider
        float moving = smoothstep(0.004, 0.035, len);
        float w = 1.0 - smoothstep(inner, outer * mix(0.55, 1.0, moving), r);
        if (w <= 0.0) return;
        vec2 fwd = len > 1e-4 ? d / len : vec2(0.0);
        vec2 want = (away / max(r, 0.03) + fwd * moving * 0.7) * w * force * mix(0.42, 1.0, moving);
        // only ever push further out, never pull a bent blade back upright
        float k = clamp(w * 1.6, 0.0, 1.0) * step(length(x) * 0.6, length(want));
        x = mix(x, want, k);
        v = mix(v, want * moving * 0.8, k);
      }
      void main(){
        vec2 base = vUv * ${(40).toFixed(1)};
        vec2 p = base + ${(40).toFixed(1)} * floor((centre - base) / ${(40).toFixed(1)} + 0.5);
        vec4 s = texture2D(tex, vUv);
        vec2 x = s.xy, v = s.zw;
        v += (-3.0 * x - 1.35 * v) * dt;
        x += v * dt;
        for (int i = 0; i < count; i++) shove(p, from[i], to[i], brush[i].x, brush[i].y, brush[i].z, x, v);
        // texels about to wrap round to the far side start clean
        float keep = 1.0 - smoothstep(${(16).toFixed(1)}, ${(40 * 0.47).toFixed(1)}, length(p - centre));
        gl_FragColor = vec4(x, v) * keep;
      }`,
    }),
    i = new BufferGeometry();
  i.setAttribute(`position`, new Uint8ClampedBufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  let a = new Mesh(i, r);
  a.frustumCulled = !1;
  let o = new OrthographicCamera(-1, 1, 1, -1, 0, 1),
    c = r.uniforms,
    l = new WeakMap();
  return {
    update(e, r, i) {
      let s = 0;
      for (let e of i) {
        let t = l.get(e) ?? { x: e.x, z: e.z },
          n = Math.hypot(e.x - t.x, e.z - t.z) > 1.5;
        (s < F3 &&
          !Yf(e) &&
          (c.from.value[s].set(n ? e.x : t.x, n ? e.z : t.z),
          c.to.value[s].set(e.x, e.z),
          c.brush.value[s].set(e.brush.inner, e.brush.outer, e.brush.force),
          s++),
          l.set(e, { x: e.x, z: e.z }));
      }
      ((c.count.value = s),
        c.centre.value.set(i[0].x, i[0].z),
        (c.dt.value = Math.min(r, 1 / 30)),
        (c.tex.value = t.texture),
        e.setRenderTarget(n),
        e.render(a, o),
        e.setRenderTarget(null),
        ([t, n] = [n, t]),
        (q.uWake.value = t.texture));
    },
  };
}
