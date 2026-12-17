// Bầu trời: mặt trời, mây, sương.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var F4 = 40;
var I4 = 90;
function L4(e) {
  let t = new RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2),
    n = Array.from({ length: F4 }, () => {
      let n = new Mesh(t, new MeshBasicMaterial({ color: `#effff8`, transparent: !0, depthWrite: !1 }));
      return (
        (n.renderOrder = 7),
        (n.visible = !1),
        n.layers.set(1),
        e.add(n),
        { mesh: n, age: 9, wait: 0, size: 1, strong: 1 }
      );
    }),
    r = new InstancedMesh(new SphereGeometry(0.028, 7, 5), new MeshBasicMaterial({ color: `#e6fbf6` }), I4);
  ((r.frustumCulled = !1), r.layers.set(1), e.add(r));
  let i = Array.from({ length: I4 }, () => ({
      age: 9,
      level: 0,
      big: 1,
      p: new Vector3(),
      v: new Vector3(),
    })),
    a = new Matrix4(),
    o = new Vector3(),
    [s, c] = [0, 0],
    l = (e, t, n, r, a = e.y, o = 1) => {
      let s = i[(c = (c + 1) % I4)];
      (Object.assign(s, { age: 0, level: a, big: o }), s.p.copy(e), s.v.set(t, n, r));
    };
  return {
    drop: l,
    ring(e, t = 0.5, r = 0, i = 1) {
      let a = n[(s = (s + 1) % F4)];
      (Object.assign(a, { age: 0, size: t, wait: r, strong: i }), (a.mesh.position.copy(e).y += 0.018));
    },
    splash(e, t, n = 1) {
      for (let r = 0; r < t * 12; r++) {
        let [r, i] = [Math.random() * 6.28, (0.3 + Math.random() * 0.7) * n];
        l(
          o.set(e.x + Math.cos(r) * 0.3 * (n - 1), e.y, e.z + Math.sin(r) * 0.3 * (n - 1)),
          Math.cos(r) * i,
          1.2 + Math.random() * 1.7 * t,
          Math.sin(r) * i,
          e.y,
          n * (0.6 + Math.random() * 0.6),
        );
      }
    },
    update(e) {
      for (let t of n) {
        if ((t.wait -= e) > 0) continue;
        t.age += e;
        let n = t.age / 1.1;
        ((t.mesh.visible = n < 1),
          n >= 1 ||
            (t.mesh.scale.setScalar(t.size * (0.15 + 0.85 * Math.sqrt(n))),
            (t.mesh.material.opacity = 0.75 * t.strong * (1 - n) ** 1.5)));
      }
      (i.forEach((t, n) => {
        ((t.age += e), (t.v.y -= 7.5 * e), t.p.addScaledVector(t.v, e));
        let i = t.age < 2 && t.p.y > t.level ? (1 - t.age * 0.5) * t.big : 0;
        r.setMatrixAt(n, a.makeScale(i, i, i).setPosition(t.p));
      }),
        (r.instanceMatrix.needsUpdate = !0));
    },
  };
}
function R4(e, t) {
  let n = 1024,
    r = Fu(e),
    i = new Float32Array(n * 640).fill(-1),
    a = [];
  for (let i = 0; i < 150; i++) {
    let i = r() * 2 - 1,
      o = (1 - Math.abs(i) ** 1.7) ** 0.9 * (0.45 + 0.55 * Ru(i * 2.4 + e, e * 0.7, 3)) * (t ? 1.25 : 0.72),
      s = r() ** 0.8,
      c = (20 + 62 * r()) * (1 - s * 0.55) * (0.55 + o * 0.6);
    for (let [e, t] of [
      [0.9, 0.9],
      [0.78, 1.05],
      [0.64, 1.15],
      [0.48, 1.25],
      [0.3, 1.35],
    ])
      a.push([n / 2 + i * n * 0.37 * (1 - (1 - e) * 0.1), 512 - s * e * o * 640 * 0.6, c * t]);
  }
  for (let [e, t, r] of a) {
    let a = Math.max(0, Math.floor(e - r)),
      o = Math.min(1023, Math.ceil(e + r)),
      s = Math.max(0, Math.floor(t - r)),
      c = Math.min(639, Math.ceil(t + r));
    for (let l = s; l <= c; l++)
      for (let s = a; s <= o; s++) {
        let a = r * r - (s - e) ** 2 - (l - t) ** 2;
        if (a <= 0) continue;
        let o = Math.sqrt(a) + r * 0.25,
          c = l * n + s;
        o > i[c] && (i[c] = o);
      }
  }
  let o = new Float32Array(n * 640),
    s = (e, t, r, i) => {
      for (let a = i; a < 640 - i; a++)
        for (let o = i; o < n - i; o++) {
          let s = a * n + o;
          if (e[s] < 0) {
            t[s] = -1;
            continue;
          }
          let c = 0;
          for (let t = -i; t <= i; t++) c += Math.max(0, e[s + t * r]);
          t[s] = c / (2 * i + 1);
        }
    };
  for (let e of [6, 4]) (s(i, o, 1, e), s(o, i, n, e));
  let c = document.createElement(`canvas`);
  ((c.width = n), (c.height = 640));
  let l = c.getContext(`2d`),
    u = l.createImageData(n, 640),
    d = [186, 213, 233],
    f = [228, 241, 248],
    p = [255, 255, 252];
  for (let e = 1; e < 639; e++)
    for (let t = 1; t < 1023; t++) {
      let r = e * n + t,
        a = i[r];
      if (a < 0) continue;
      let o = Math.max(i[r + 1], 0) - Math.max(i[r - 1], 0),
        s = Math.max(i[r + n], 0) - Math.max(i[r - n], 0),
        c = Math.hypot(o, s, 2),
        l = (-o * 0.55 - s * -0.68 + 0.96) / c;
      l = l * 0.5 + 0.5 + (Ru(t / 46, e / 46, 3) - 0.5) * 0.3 + ((512 - e) / 640) * 0.28;
      let m = zu(0.42, 0.66, l),
        h = zu(0.62, 0.84, l),
        g = H(a / 12, 0, 1) * (1 - zu(466, 538, e + (Ru(t / 60, 3.3, 3) - 0.5) * 60)),
        _ = r * 4;
      for (let e = 0; e < 3; e++) u.data[_ + e] = U(U(d[e], f[e], m), p[e], h);
      u.data[_ + 3] = g * 255;
    }
  let m = document.createElement(`canvas`);
  ((m.width = n),
    (m.height = 640),
    m.getContext(`2d`).putImageData(u, 0, 0),
    (l.filter = `blur(1.6px)`),
    l.drawImage(m, 0, 0));
  let h = new CanvasTexture(c);
  return ((h.colorSpace = SRGBColorSpace), h);
}
function z4() {
  let e = new Group();
  e.name = `sky`;
  let t = {
      uTop: { value: new Color() },
      uMid: { value: new Color() },
      uLow: { value: new Color() },
      uGlow: { value: new Color() },
      uDiscColor: { value: new Color() },
      uDiscSize: { value: 0 },
      uStreaks: { value: 0 },
      uStreakShade: { value: new Color() },
      uStars: { value: 0 },
    },
    n = { uLit: { value: new Color() }, uShade: { value: new Color() } },
    r = new Mesh(
      new SphereGeometry(1700, 48, 24),
      new ShaderMaterial({
        side: 1,
        depthWrite: !1,
        fog: !1,
        uniforms: { ...t, uSunDir: q.uSunDir, uDiscDir: q.uDiscDir, uWarm: q.uHazeWarm, uTime: q.uTime },
        vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `
        uniform vec3 uTop, uMid, uLow, uGlow, uSunDir, uDiscDir, uWarm, uDiscColor, uStreakShade;
        uniform float uTime, uDiscSize, uStreaks, uStars;
        varying vec3 vD;
        ${Op}
        void main(){
          vec3 d = normalize(vD);
          float h = max(d.y, 0.0);
          // the horizon warms towards the sun
          float west = max(dot(normalize(d.xz + 1e-5), normalize(uDiscDir.xz)), 0.0);
          west *= west * west;
          vec3 c = mix(mix(uLow, uWarm, west), uMid, smoothstep(0.0, 0.2 + 0.08 * west * step(1e-5, uDiscSize), h));
          c = mix(c, uTop, smoothstep(0.15, 0.75, h));
          c += uGlow * pow(max(dot(d, uSunDir), 0.0), 12.0) * 0.35;
          // thin wisps high up
          vec2 p = d.xz / (h + 0.25);
          float w = gNoise(p * vec2(1.6, 5.0) + uTime * 0.004) * 0.6 + gNoise(p * vec2(4.0, 11.0)) * 0.4;
          c = mix(c, vec3(1.0), smoothstep(0.62, 0.85, w) * smoothstep(0.12, 0.4, h) * 0.16);
          if (uDiscSize > 0.0) {
            float away = acos(clamp(dot(d, uDiscDir), -1.0, 1.0));
            c += uDiscColor * (exp(-away * 5.5) * 0.34 + exp(-away * 19.0) * 0.5);
            c = mix(c, uDiscColor * 1.3, smoothstep(uDiscSize, uDiscSize * 0.82, away));
          }
          if (uStreaks > 0.0) {
            // long flat clouds, lit from underneath
            float az = atan(d.x, -d.z);
            vec2 q = vec2(az * 2.1 + uTime * 0.0016, h * 17.0);
            float f = gNoise(q) * 0.5 + gNoise(q * vec2(2.3, 2.0) + 7.0) * 0.3 + gNoise(q * vec2(5.5, 3.7) + 3.0) * 0.2;
            float under = gNoise(q + vec2(0.0, 0.42)) * 0.5 + gNoise(q * vec2(2.3, 2.0) + vec2(7.0, 7.84)) * 0.3 + 0.1;
            float body = smoothstep(0.53, 0.68, f) * smoothstep(0.025, 0.09, h) * (1.0 - smoothstep(0.34, 0.62, h));
            float lit = clamp(0.45 + (f - under) * 4.0 + west * 0.5, 0.0, 1.0);
            c = mix(c, mix(uStreakShade, uWarm * 1.1, lit), body * uStreaks);
          }
          if (uStars > 0.0) {
            vec2 s = vec2(atan(d.x, -d.z) * 46.0, h * 62.0);
            vec2 id = floor(s);
            float on = step(0.955, gHash(id));
            float tw = 0.6 + 0.4 * sin(uTime * 1.7 + gHash(id + 3.0) * 40.0);
            vec2 at = fract(s) - 0.5 - (vec2(gHash(id + 7.0), gHash(id + 11.0)) - 0.5) * 0.6;
            c += vec3(1.0, 0.97, 0.9) * on * tw * smoothstep(0.13, 0.02, length(at)) * smoothstep(0.3, 0.62, h) * uStars;
          }
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      }),
    );
  ((r.renderOrder = 20), (r.frustumCulled = !1), e.add(r));
  let i = [R4(3, !0), R4(8, !1), R4(21, !0), R4(34, !1)],
    a = new Group(),
    o = i.map(
      (e) =>
        new ShaderMaterial({
          transparent: !0,
          depthWrite: !1,
          side: 2,
          uniforms: { map: { value: e }, ...n },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: `
          uniform sampler2D map;
          uniform vec3 uLit, uShade;
          varying vec2 vUv;
          void main(){
            vec4 t = texture2D(map, vUv);
            float k = clamp((t.r - 0.491) / (1.0 - 0.491), 0.0, 1.0);   // 0.491: the texture's darkest blue, linear
            gl_FragColor = vec4(mix(uShade, uLit, k), t.a);
          }`,
        }),
    );
  ([
    [5.03, 0.045, 430, 0, 1],
    [4.45, 0.085, 190, 1, 1],
    [5.86, 0.02, 400, 2, 1],
    [0.27, 0.05, 290, 1, -1],
    [1, 0.03, 420, 0, -1],
    [1.8, 0.04, 360, 3, 1],
    [2.56, 0.05, 250, 3, -1],
    [3.1, 0.035, 420, 2, -1],
    [3.75, 0.05, 300, 1, 1],
  ].forEach(([e, t, n, r, i]) => {
    let s = new Mesh(new PlaneGeometry(n * i, n * 0.625), o[r]);
    (s.position.set(Math.cos(e) * 720, 720 * t + n * 0.2, Math.sin(e) * 720),
      s.lookAt(0, s.position.y * 0.6, 0),
      (s.renderOrder = -1),
      a.add(s));
  }),
    (a.visible = !K.clouds),
    e.add(a));
  let s = (e, t, n, r, i) => {
      let a = [],
        o = [];
      for (let i = 0; i <= 220; i++) {
        let s = (i / 220) * Math.PI * 2,
          c = Math.cos(s),
          l = Math.sin(s),
          u = t + (n - t) * Ru(c * 2.6 + r, l * 2.6 + r, 4) + 5 * Ru(c * 30 + r, l * 30, 2);
        (a.push(c * e, -40, l * e, c * e, u, l * e),
          i < 220 && o.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2));
      }
      let s = new BufferGeometry();
      (s.setAttribute(`position`, new Uint8ClampedBufferAttribute(a, 3)), s.setIndex(o));
      let c = new Mesh(s, new MeshBasicMaterial({ fog: !1, side: 2, depthWrite: !1 }));
      return ((c.renderOrder = i), c);
    },
    c = [s(640, 34, 118, 2.2, 21), s(520, 18, 78, 7.9, 22)];
  return (
    e.add(...c),
    e.scale.setScalar((K.far ?? 1800) / 1800),
    {
      group: e,
      apply(e) {
        (t.uTop.value.set(e.top),
          t.uMid.value.set(e.middle),
          t.uLow.value.set(e.haze),
          t.uGlow.value.set(e.glow),
          t.uDiscColor.value.set(e.disc.color),
          (t.uDiscSize.value = e.disc.size),
          (t.uStreaks.value = e.streaks),
          t.uStreakShade.value.set(e.cloudShade),
          (t.uStars.value = e.stars),
          n.uLit.value.set(e.clouds),
          n.uShade.value.set(e.cloudShade),
          c.forEach((t, n) => {
            (t.material.color.set(e.ridges[n]), (t.visible = !K.land));
          }));
      },
      update(t, n) {
        (e.position.set(n.position.x, 0, n.position.z), (a.rotation.y += t * 0.0022));
      },
    }
  );
}
