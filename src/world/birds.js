// Chim bay, bướm, bông bồ công anh trôi.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function A0(e) {
  let t = Fu(9),
    n = new Float32Array(510),
    r = new Float32Array(340);
  for (let e = 0; e < 170; e++) (n.set([t() * 44, t() * 7, t() * 44], e * 3), r.set([t(), t()], e * 2));
  let i = new BufferGeometry();
  (i.setAttribute(`position`, new BufferAttribute(n, 3)), i.setAttribute(`aRnd`, new BufferAttribute(r, 2)));
  let a = new Points(
    i,
    new ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      uniforms: {
        uTime: q.uTime,
        uFocus: { value: new Vector3() },
        uPx: { value: 1 },
        uAmount: { value: 1 },
        uColor: { value: new Color(e) },
      },
      vertexShader: `
      attribute vec2 aRnd;
      uniform float uTime, uPx, uAmount;
      uniform vec3 uFocus;
      varying float vA;
      void main(){
        vec3 p = position + vec3(uTime * (0.5 + aRnd.x * 0.5), sin(uTime * 0.6 + aRnd.y * 6.28) * 0.5, uTime * 0.25 + sin(uTime * 0.8 + aRnd.x * 6.28) * 0.4);
        p.xz = uFocus.xz + mod(p.xz - uFocus.xz + 22.0, 44.0) - 22.0;
        p.y += uFocus.y + 0.1;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uPx * (0.055 + 0.06 * aRnd.x) / -mv.z, 1.5, 16.0);
        vA = (0.55 + 0.45 * sin(uTime * 1.3 + aRnd.y * 6.28)) * smoothstep(1.2, 4.0, -mv.z) * uAmount;
      }`,
      fragmentShader: `
      varying float vA;
      uniform vec3 uColor;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(uColor, smoothstep(0.5, 0.12, d) * vA * 0.9);
      }`,
    }),
  );
  return ((a.frustumCulled = !1), a);
}
var j0 = (e) => new MeshBasicMaterial({ color: e, side: 2 });
function M0(e, t, n, r) {
  let i = new Group(),
    a = [1, -1].map((a) => {
      let o = new BufferGeometry();
      (o.setAttribute(
        `position`,
        new Uint8ClampedBufferAttribute(
          [0, 0, t / 2, 0, 0, -t / 2, a * e, 0, -t * r, a * e * 0.85, 0, t * (0.6 - r)],
          3,
        ),
      ),
        o.setIndex([0, 1, 2, 0, 2, 3]));
      let s = new Mesh(o, n);
      return (i.add(s), s);
    });
  return (
    (i.userData.flap = (e) => {
      ((a[0].rotation.z = e), (a[1].rotation.z = -e));
    }),
    i
  );
}
function N0(e) {
  let t = new Group(),
    n = [1, -1].map((n) => {
      let r = new CircleGeometry(0.058, 12)
          .scale(1, 0.78, 1)
          .rotateZ(0.5 * n)
          .translate(0.058 * n, 0.03, 0),
        i = new CircleGeometry(0.042, 10).scale(0.9, 1, 1).translate(0.042 * n, -0.034, 0),
        a = new Group();
      for (let t of [r, i]) a.add(new Mesh(t.rotateX(Math.PI / 2), e));
      return (t.add(a), a);
    });
  return (
    (t.userData.flap = (e) => {
      ((n[0].rotation.z = e), (n[1].rotation.z = -e));
    }),
    t
  );
}
function P0(e) {
  let t = e.birds ?? { x: 30, z: 10, radius: 74, height: 24 },
    n = new Group(),
    r = A0(e.fluff ?? `#fffff8`);
  n.add(r);
  let i = Fu(17),
    a = [j0(`#ffffff`), j0(`#fff3b8`), j0(`#cfe0ff`)],
    o = Array.from({ length: 12 }, (e, t) => {
      let r = N0(a[t % 3]);
      return (
        (r.userData.k = [i() * 6.28, 2 + i() * 5.5, 0.25 + i() * 0.3, i() * 6.28, 0.5 + i() * 1.1]),
        n.add(r),
        r
      );
    }),
    s = j0(`#ffffff`),
    c = Array.from({ length: 7 }, (e, r) => {
      let a = M0(1.5, 0.6, s, 0.55);
      return (
        (a.userData.k = [r * 0.055 + i() * 0.03, t.radius + i() * 8, t.height + i() * 5, i() * 6.28]),
        n.add(a),
        a
      );
    }),
    l = new Vector3(),
    u = !0;
  return {
    group: n,
    apply({ fluff: e, fauna: t }) {
      ((r.visible = e > 0), (r.material.uniforms.uAmount.value = e));
      for (let e of c) e.visible = t.birds;
      for (let e of o) e.visible = t.butterflies;
    },
    update(e, n, i, a) {
      (r.material.uniforms.uFocus.value.copy(i),
        (r.material.uniforms.uPx.value = a),
        (u || l.distanceTo(i) > 30) && l.copy(i),
        (u = !1),
        l.lerp(i, 1 - Math.exp(-0.9 * e)));
      for (let e of o) {
        let [t, r, i, a, o] = e.userData.k,
          s = t + n * i,
          c = l.x + Math.cos(s) * r + Math.sin(n * 1.3 + a) * 0.8,
          u = l.z + Math.sin(s * 1.3) * r + Math.cos(n * 1.1 + a) * 0.8,
          d = Math.max(Jf(c, u), -0.6) + o + Math.sin(n * 2.3 + a) * 0.25;
        ((e.rotation.y = Math.atan2(c - e.position.x, u - e.position.z)),
          e.position.set(c, d, u),
          e.userData.flap(0.2 + Math.sin(n * 17 + a) * 1));
      }
      for (let e of c) {
        let [r, i, a, o] = e.userData.k,
          s = r + n * 0.045;
        (e.position.set(t.x + Math.cos(s) * i, a + Math.sin(n * 0.7 + o), t.z + Math.sin(s) * i),
          (e.rotation.y = -s),
          e.userData.flap(0.15 + Math.sin(n * 5 + o) * 0.4));
      }
    },
  };
}
