// Mặt hồ: phản chiếu, sóng, bờ.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var R3 = 0;
function z3(e, t) {
  let n = R3++ % 2,
    r = {
      name: `LakeShader`,
      uniforms: {
        color: { value: null },
        tDiffuse: { value: null },
        textureMatrix: { value: null },
        uTime: { value: 0 },
        uHeightTex: { value: null },
        uSunDir: { value: new Vector3() },
        uSunTint: { value: new Color() },
        uShallow: { value: new Color(e.colours[0]) },
        uMid: { value: new Color(e.colours[1]) },
        uDeep: { value: new Color(e.colours[2]) },
        uBathers: { value: null },
        uLevel: { value: e.level },
        ...UniformsUtils.clone(UniformsLib.fog),
      },
      vertexShader: `
      uniform mat4 textureMatrix;
      attribute float aShore;
      varying vec4 vRefl;
      varying vec3 vW;
      varying float vShore;
      #include <common>
      #include <fog_pars_vertex>
      void main(){
        vRefl = textureMatrix * vec4(position, 1.0);
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vShore = aShore;
        vec4 mvPosition = viewMatrix * w;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
      fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform sampler2D uHeightTex;
      uniform float uTime, uLevel;
      uniform vec3 uBathers[6];
      uniform vec3 uSunDir, uSunTint, uShallow, uMid, uDeep;
      varying vec4 vRefl;
      varying vec3 vW;
      varying float vShore;   // metres outside the lake
      ${Op}
      #include <common>
      #include <fog_pars_fragment>
      float waves(vec2 p){
        float t = uTime;
        return gNoise(p * 0.55 + vec2(t * 0.22, t * 0.1)) * 0.6
             + gNoise(p * 1.5 - vec2(t * 0.3, -t * 0.16)) * 0.28
             + gNoise(p * 3.6 + vec2(-t * 0.35, t * 0.42)) * 0.12;
      }
      void main(){
        vec2 p = vW.xz;
        float bed = texture2D(uHeightTex, (p + ${Sf.toFixed(1)} + 0.5) / 401.0).r;
        float depth = uLevel - bed;
        if (depth < -0.02 || vShore > 5.0) discard;   // a hollow elsewhere is no pond

        vec2 q = p * vec2(0.7, 1.5);            // ripples stretched along x
        float e = 0.12;
        float w0 = waves(q);
        vec2 slope = vec2(waves(q + vec2(e, 0.0)) - w0, waves(q + vec2(0.0, e)) - w0) / e;
        // whoever is in it: foam round them, and rings going out
        float stir = 0.0;
        for (int i = 0; i < 6; i++) {
          vec2 d = p - uBathers[i].xy;
          float r = length(d);
          if (uBathers[i].z <= 0.0 || r > 2.6) continue;
          float ring = sin(r * 8.5 - uTime * 4.6);
          slope += d / max(r, 0.05) * ring * exp(-r * 1.4) * 1.1 * uBathers[i].z;
          float lace = gNoise(d * 5.0 + uTime * 0.9);
          float near = (1.0 - smoothstep(0.018, 0.055, abs(r - 0.27 - 0.16 * lace))) * smoothstep(0.2, 0.5, gNoise(d * 3.4 - uTime * 0.5 + 7.0));
          float far = smoothstep(0.86, 1.0, ring + (lace - 0.5) * 0.4) * (1.0 - smoothstep(0.5, 1.9, r)) * 0.36;
          stir = max(stir, max(near, far) * uBathers[i].z);
        }
        vec3 V = cameraPosition - vW;
        float dist = length(V);
        V /= dist;
        vec3 N = normalize(vec3(-slope.x * 0.22, 1.0, -slope.y * 0.22));
        float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
        fres = clamp(0.05 + 0.75 * fres, 0.0, 0.8);

        vec2 ruv = vRefl.xy / vRefl.w + slope * vec2(0.02, 0.045);
        vec3 refl = texture2D(tDiffuse, clamp(ruv, 0.001, 0.999)).rgb;

        // sand -> turquoise -> teal -> blue
        vec3 body = mix(uShallow, uMid, smoothstep(0.05, 0.75, depth));
        body = mix(body, uDeep, smoothstep(0.6, 2.6, depth));
        body *= 0.86 + 0.3 * w0;

        // web of light over the shallows
        float ca = abs(gNoise(p * 1.7 + slope * 0.5 + uTime * 0.16) - 0.5) + abs(gNoise(p * 2.3 - uTime * 0.13 + 9.0) - 0.5);
        float caustic = smoothstep(0.16, 0.03, ca) * smoothstep(1.9, 0.1, depth);
        body += vec3(0.35, 0.5, 0.36) * caustic * 0.55;

        vec3 col = mix(body * uSunTint, refl, fres);

        // flat painted glints
        vec2 gp = p + slope * 0.35;
        float g1 = gNoise(vec2(gp.x * 0.8 + uTime * 0.14, gp.y * 4.6 - uTime * 0.3));
        float g2 = gNoise(vec2(gp.x * 1.7 - uTime * 0.18, gp.y * 8.5 + uTime * 0.35) + 13.0);
        float band = gNoise(p * 0.10 + vec2(uTime * 0.02, 4.0));
        float glint = smoothstep(0.70, 0.92, g1 * 0.72 + g2 * 0.36) * smoothstep(0.35, 0.72, band);
        float swell = smoothstep(0.52, 0.75, g1) * 0.16 + smoothstep(0.55, 0.8, g2) * 0.10;
        col = mix(col, col * 1.25 + vec3(0.05, 0.13, 0.14), swell * 1.6);
        col = mix(col, vec3(0.80, 0.95, 0.93), glint * 0.62);
        vec3 H = normalize(V + uSunDir);
        col += vec3(1.0, 0.95, 0.8) * pow(max(dot(N, H), 0.0), 420.0) * 0.8;

        // lapping foam line
        float n = gNoise(p * 2.2 + uTime * 0.2);
        float lap = 0.07 + 0.05 * sin(uTime * 0.9 + gNoise(p * 0.4) * 9.0);
        float foam = 1.0 - smoothstep(lap, lap + 0.05, depth + (n - 0.5) * 0.09);
        foam = max(foam, 0.55 * (1.0 - smoothstep(0.02, 0.05, abs(depth - lap - 0.2 - (n - 0.5) * 0.14))));
        foam = max(foam, stir);
        col = mix(col, vec3(0.97, 1.0, 0.96), foam * 0.85);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
    },
    i = e.r * 2.6 + 5,
    a = new PlaneGeometry(i, i, 60, 60),
    o = a.getAttribute(`position`);
  a.setAttribute(
    `aShore`,
    new BufferAttribute(
      Float32Array.from({ length: o.count }, (t, n) => e.distance(e.x + o.getX(n), e.z - o.getY(n))),
      1,
    ),
  );
  let s = new Reflector(a, {
    textureWidth: t,
    textureHeight: Math.round(t * 0.5625),
    multisample: 2,
    shader: r,
  });
  ((s.rotation.x = -Math.PI / 2), s.position.set(e.x, e.level, e.z));
  let c = s.material.uniforms;
  ((c.uTime = q.uTime),
    (c.uBathers = q.uBathers),
    (c.uHeightTex = q.uHeightTex),
    (c.uSunDir = q.uSunDir),
    (c.uSunTint = q.uSunTint),
    (s.material.fog = !0),
    (s.name = `water`),
    (s.renderOrder = 5));
  let l = s.onBeforeRender;
  return (
    (s.onBeforeRender = (t, r, i) => {
      let a = e.distance(i.position.x, i.position.z),
        o = a > e.r * 2 ? 8 : a > e.r ? 4 : 2;
      Dp.index % o === n && l.call(s, t, r, i);
    }),
    s
  );
}
