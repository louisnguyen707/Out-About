// Đo thời gian GPU, trình kết xuất WebGL và hậu kỳ (post-processing).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function ag(e) {
  let t = e.getExtension(`EXT_disjoint_timer_query_webgl2`);
  if (!t) return null;
  let n = null,
    r = !1;
  return {
    measure(i) {
      if (r) return i();
      ((n ??= e.createQuery()),
        e.beginQuery(t.TIME_ELAPSED_EXT, n),
        i(),
        e.endQuery(t.TIME_ELAPSED_EXT),
        (r = !0));
    },
    read() {
      return !r || !e.getQueryParameter(n, e.QUERY_RESULT_AVAILABLE)
        ? null
        : ((r = !1),
          e.getParameter(t.GPU_DISJOINT_EXT) ? null : e.getQueryParameter(n, e.QUERY_RESULT) / 1e6);
    },
  };
}
var og = `varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
function sg(e) {
  let t = e.getDrawingBufferSize(new Vector2()),
    n = new WebGLRenderTarget(t.x, t.y, { type: HalfFloatType, samples: 4 });
  n.depthTexture = new DepthTexture(t.x, t.y, UnsignedIntType);
  let r = () => new WebGLRenderTarget(t.x >> 2, t.y >> 2, { type: HalfFloatType, depthBuffer: !1 }),
    i = r(),
    a = () => [Math.ceil(t.x / 8), Math.ceil(t.y / 8)],
    o = new WebGLRenderTarget(...a(), { type: HalfFloatType, depthBuffer: !1 }),
    s = r(),
    c = new OrthographicCamera(-1, 1, 1, -1, 0, 1),
    l = new BufferGeometry();
  l.setAttribute(`position`, new Uint8ClampedBufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  let u = new Mesh(l);
  u.frustumCulled = !1;
  let d = (e, t) =>
      new ShaderMaterial({ uniforms: e, vertexShader: og, fragmentShader: t, depthTest: !1, depthWrite: !1 }),
    f = d(
      { tex: { value: n.texture }, px: { value: new Vector2() } },
      `uniform sampler2D tex; uniform vec2 px; varying vec2 vUv;
    void main(){
      vec3 c = vec3(0.0);
      for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++)
        c += min(texture2D(tex, vUv + (vec2(x, y) * 2.0 - 1.0) * px).rgb, vec3(1.6));
      c *= 0.25;
      if (!(dot(c, c) < 100.0)) c = vec3(0.0);   // one bad pixel must not spread through the glow
      float l = dot(c, vec3(0.3, 0.59, 0.11));
      gl_FragColor = vec4(c * smoothstep(0.5, 1.0, l), 1.0);
    }`,
    ),
    p = d(
      { tex: { value: null }, dir: { value: new Vector2() } },
      `uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv;
    void main(){
      vec3 c = vec3(0.0); float w = 0.0;
      for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) / 14.0); c += texture2D(tex, vUv + dir * float(i)).rgb * k; w += k; }
      gl_FragColor = vec4(c / w, 1.0);
    }`,
    ),
    m = {
      depth: { value: n.depthTexture },
      px: { value: new Vector2() },
      near: { value: 0.1 },
      far: { value: 1e3 },
      focus: { value: 15 },
      range: { value: 10 },
      maxBlur: { value: 5 },
      tilt: { value: 0 },
    },
    h = `
    uniform sampler2D depth;
    uniform vec2 px;
    uniform float near, far, focus, range, maxBlur, tilt;
    varying vec2 vUv;
    float viewZ(vec2 uv){ float d = texture2D(depth, uv).x; return near * far / (far - d * (far - near)); }
    float coc(float z){ return clamp((abs(z - focus) / (z + 4.0) * 24.0 - range * 0.16) / 6.0, 0.0, 1.0); }
    // miniature look: the top and bottom of high shots melt away
    float edgeBlur(vec2 uv){ return tilt * smoothstep(0.17, 0.5, abs(uv.y - 0.45)); }`,
    g = d(
      m,
      `${h}
    void main(){
      float m = edgeBlur(vUv);
      for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) m = max(m, coc(viewZ(vUv + vec2(x, y) * px * (2.0 + maxBlur * 0.34))));
      gl_FragColor = vec4(m, 0.0, 0.0, 1.0);
    }`,
    ),
    _ = { a: r(), b: r() },
    v = d(
      {
        tex: { value: n.texture },
        depth: m.depth,
        sun: { value: new Vector2(0.5, 0.5) },
        first: { value: 1 },
        aspect: { value: 1 },
      },
      `uniform sampler2D tex, depth; uniform vec2 sun; uniform float first, aspect; varying vec2 vUv;
    void main(){
      vec2 to = (sun - vUv) * (first > 0.5 ? 0.9 : 0.16) / 20.0;
      vec2 uv = vUv;
      vec3 c = vec3(0.0); float w = 0.0;
      for (int i = 0; i < 20; i++) {
        float k = 1.0 - float(i) / 24.0;
        vec3 s = texture2D(tex, uv).rgb;
        if (first > 0.5) {
          vec2 d = (uv - sun) * vec2(aspect, 1.0);
          // nothing is known of the sky beyond the picture's edge
          float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
          s = min(s, vec3(1.4)) * step(0.999999, texture2D(depth, uv).x) * (1.0 - smoothstep(0.0, 0.62, length(d))) * inside;
        }
        c += s * k; w += k;
        uv += to;
      }
      gl_FragColor = vec4(c / w, 1.0);
    }`,
    ),
    y = d(
      {
        ...m,
        rays: { value: _.b.texture },
        shafts: { value: 0 },
        tiles: { value: o.texture },
        tex: { value: n.texture },
        bloom: { value: i.texture },
        spin: { value: 0 },
      },
      `
    ${h}
    uniform sampler2D tex, bloom, tiles, rays;
    uniform float shafts, spin;   // spin turns the blur's pattern, for averaging several
    void main(){
      // a whisper of softness over everything: less grain, more paint
      vec3 col = texture2D(tex, vUv).rgb * 0.4
        + (texture2D(tex, vUv + px * vec2(0.75, 0.25)).rgb + texture2D(tex, vUv + px * vec2(-0.25, 0.75)).rgb
         + texture2D(tex, vUv + px * vec2(-0.75, -0.25)).rgb + texture2D(tex, vUv + px * vec2(0.25, -0.75)).rgb) * 0.15;
      if (texture2D(tiles, vUv).r > 0.02) {
        float z0 = viewZ(vUv);
        float edge = edgeBlur(vUv);
        float c0 = max(coc(z0), edge);
        float w = 1.0;
        for (int i = 0; i < 22; i++) {
          float f = (float(i) + 0.5) / 22.0;
          float r = sqrt(f);
          float ang = float(i) * 2.39996 + spin;
          vec2 uv = vUv + vec2(cos(ang), sin(ang)) * r * maxBlur * px;
          float z = viewZ(uv);
          float c = max(coc(z), edge);
          // things behind must not smear over something sharp in front
          if (z > z0) c = min(c, c0);
          float k = smoothstep(r - 0.22, r + 0.08, c);
          col += min(texture2D(tex, uv).rgb, vec3(1.5)) * k;
          w += k;
        }
        col /= w;
      }
      col += texture2D(bloom, vUv).rgb * 0.2;
      if (shafts > 0.0) col += texture2D(rays, vUv).rgb * shafts * (1.0 - col * 0.5);
      col = col / (1.0 + max(max(col.r, max(col.g, col.b)) - 0.9, 0.0) * 0.5);
      // warm highlights, a touch of saturation
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, 1.06);
      col *= mix(vec3(0.97, 1.0, 1.03), vec3(1.03, 1.01, 0.95), smoothstep(0.1, 0.8, l));
      vec2 v = vUv - 0.5;
      col *= 1.0 - dot(v, v) * 0.34;
      gl_FragColor = vec4(max(col, 0.0), 1.0);
      #include <colorspace_fragment>
    }`,
    ),
    b = (t, n) => {
      ((u.material = t), e.setRenderTarget(n), e.render(u, c));
    };
  return {
    uniforms: y.uniforms,
    scene: n,
    target: null,
    setSun(e, t, n) {
      (v.uniforms.sun.value.set(e, t), (y.uniforms.shafts.value = n));
    },
    setSize() {
      (e.getDrawingBufferSize(t),
        n.setSize(t.x, t.y),
        i.setSize(t.x >> 2, t.y >> 2),
        s.setSize(t.x >> 2, t.y >> 2),
        o.setSize(...a()));
      for (let e of [_.a, _.b]) e.setSize(t.x >> 2, t.y >> 2);
    },
    render(r, a) {
      (e.setRenderTarget(n), e.render(r, a), f.uniforms.px.value.set(1 / t.x, 1 / t.y), b(f, i));
      for (let e of [1, 2.2])
        ((p.uniforms.tex.value = i.texture),
          p.uniforms.dir.value.set((4 * e) / t.x, 0),
          b(p, s),
          (p.uniforms.tex.value = s.texture),
          p.uniforms.dir.value.set(0, (4 * e) / t.y),
          b(p, i));
      if (y.uniforms.shafts.value > 0) {
        let e = v.uniforms;
        ((e.aspect.value = t.x / t.y),
          (e.tex.value = n.texture),
          (e.first.value = 1),
          b(v, _.a),
          (e.tex.value = _.a.texture),
          (e.first.value = 0),
          b(v, _.b));
      }
      let c = m;
      (c.px.value.set(1 / t.x, 1 / t.y),
        (c.near.value = a.near),
        (c.far.value = a.far),
        b(g, o),
        b(y, this.target));
    },
  };
}
var cg = 15;
var lg = 0.85;
var ug = 0.2;
var dg = 21;
function fg(e, t, n = 1800) {
  let r = new WebGLRenderer({ canvas: e, antialias: !1, powerPreference: `high-performance` }),
    i = Math.min(devicePixelRatio, t.pixelRatio);
  (r.setPixelRatio(i),
    r.setSize(innerWidth, innerHeight),
    (r.shadowMap.enabled = !0),
    (r.shadowMap.type = 2));
  let a = new Scene(),
    o = new PerspectiveCamera(32, innerWidth / innerHeight, 0.3, n);
  o.layers.enable(1);
  let s = sg(r),
    c = () => {
      ((q.uPixel.value = 2 / r.domElement.height), s.setSize());
    };
  c();
  let l = !1;
  addEventListener(`resize`, () => (l = !0));
  let u = () => {
      ((l = !1),
        (o.aspect = innerWidth / innerHeight),
        o.updateProjectionMatrix(),
        r.setPixelRatio(i),
        r.setSize(innerWidth, innerHeight),
        c());
    },
    d = ag(r.getContext()),
    f = { last: 0, sum: 0, n: -90, trial: null, over: !1 },
    p = (e) => {
      let t = performance.now(),
        n = t - f.last;
      if (((f.last = t), f.over || !e.adaptive || n > 250 || f.n++ < 0 || ((f.sum += n), f.n < 100))) return;
      let r = f.sum / f.n;
      (Object.assign(f, { sum: 0, n: -20 }),
        f.trial && r > f.trial.mean * 0.93
          ? (e.setRatio(f.trial.ratio), (f.over = !0))
          : ((f.trial = null),
            r < dg || i <= lg || ((f.trial = { mean: r, ratio: i }), e.setRatio(Math.max(lg, i - ug)))));
    },
    m = null,
    h = -60;
  return {
    renderer: r,
    scene: a,
    camera: o,
    post: s,
    adaptive: !0,
    get stats() {
      return { ratio: i, gpu: m && +m.toFixed(1), height: r.domElement.height };
    },
    setRatio(e) {
      ((i = e), (l = !0));
    },
    draw(e) {
      if ((l && u(), !d)) return (e(), p(this));
      d.measure(e);
      let t = d.read();
      t === null ||
        h++ < 0 ||
        ((m = m === null ? t : U(m, t, 0.04)),
        !this.adaptive ||
          h < 120 ||
          m < cg ||
          i <= lg ||
          (this.setRatio(Math.max(lg, i - ug)), (h = 0), (m = null)));
    },
  };
}
var pg = new Vector3();
var mg = new Euler(0, 0, 0, `YXZ`);
