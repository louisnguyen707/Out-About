// Mưa.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var N4 = 2600;
function P4() {
  let e = Fu(3),
    t = new InstancedBufferGeometry();
  (t.setAttribute(
    `position`,
    new Uint8ClampedBufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3),
  ),
    t.setIndex([0, 1, 2, 0, 2, 3]),
    t.setAttribute(`aSeed`, new InstancedBufferAttribute(Float32Array.from({ length: N4 * 4 }, e), 4)),
    (t.instanceCount = 0));
  let n = new Mesh(
    t,
    new ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      side: 2,
      uniforms: { uTime: q.uTime, uWindDir: q.uWindDir, uWindPower: q.uWindPower },
      vertexShader: `
        attribute vec4 aSeed;
        uniform float uTime, uWindPower;
        uniform vec2 uWindDir;
        varying float vA;
        void main(){
          const vec3 box = vec3(30.0, 18.0, 30.0);
          vec3 fall = normalize(vec3(uWindDir.x * 0.16 * uWindPower, -1.0, uWindDir.y * 0.16 * uWindPower));
          vec3 p = aSeed.xyz * box + fall * uTime * (15.0 + 5.0 * aSeed.w);
          p = cameraPosition + mod(p - cameraPosition + box * 0.5, box) - box * 0.5;
          vec3 side = normalize(cross(fall, p - cameraPosition));
          p += side * position.x * 0.012 - fall * position.y * (0.35 + 0.3 * aSeed.w);
          vA = (1.0 - position.y) * smoothstep(1.0, 4.0, distance(p, cameraPosition));
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(0.85, 0.93, 1.0, vA * 0.4); }`,
    }),
  );
  return (
    (n.frustumCulled = !1),
    (n.name = `rain`),
    {
      mesh: n,
      apply({ rain: e }) {
        ((n.visible = e > 0), (t.instanceCount = Math.round(N4 * e)));
      },
    }
  );
}
