// Ánh nắng và bóng đổ.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var $y = new Vector3(0, 1, 0);
function e2(e, t) {
  let n = new DirectionalLight();
  ((n.castShadow = !0),
    n.shadow.mapSize.set(t, t),
    Object.assign(n.shadow.camera, { left: -52, right: Qy, top: Qy, bottom: -52, near: 10, far: 240 }),
    (n.shadow.bias = -6e-4),
    (n.shadow.normalBias = 0.05));
  let r = new HemisphereLight();
  (e.add(n, n.target, r),
    (e.fog = new Fog(`#ffffff`)),
    (q.uShadowMatrix.value = n.shadow.matrix),
    (q.uShadowTexel.value = 1 / t));
  let i = q.uSunDir.value,
    a = new Vector3(),
    o = new Vector3(),
    s = 104 / t,
    c = new Vector3();
  return {
    sun: n,
    apply(t) {
      (i.set(...t.sun.direction).normalize(),
        a.crossVectors($y, i).normalize(),
        o.crossVectors(i, a),
        n.color.set(t.sun.color),
        (n.intensity = t.sun.intensity),
        r.color.set(t.ambient.sky),
        r.groundColor.set(t.ambient.ground),
        (r.intensity = t.ambient.intensity),
        e.fog.color.set(t.fog.color ?? t.sky.haze),
        q.uDiscDir.value.set(...(t.sky.disc.direction ?? t.sun.direction)).normalize(),
        q.uHazeCool.value.set(t.sky.haze),
        q.uHazeWarm.value.set(t.sky.warm),
        (q.uHazeFar.value = t.vista.far),
        q.uMistLit.value.set(t.vista.mistLit),
        q.uMistShade.value.set(t.vista.mistShade),
        (e.fog.near = t.fog.near),
        (e.fog.far = t.fog.far),
        q.uSunTint.value.set(t.tint.sun),
        q.uShadeTint.value.set(t.tint.shade),
        (q.uWindPower.value = t.wind));
    },
    update(e, t) {
      c.set(e, 0, t);
      let r = Math.round(c.dot(a) / s) * s,
        l = Math.round(c.dot(o) / s) * s,
        u = c.dot(i);
      (n.target.position.set(0, 0, 0).addScaledVector(a, r).addScaledVector(o, l).addScaledVector(i, u),
        n.position.copy(n.target.position).addScaledVector(i, 120),
        n.target.updateMatrixWorld());
    },
    wide(e, t, r) {
      let i = (e) => {
        (Object.assign(n.shadow.camera, { left: -e, right: e, top: e, bottom: -e }),
          n.shadow.camera.updateProjectionMatrix());
      };
      return (i(r * 1.42), this.update(e, t), () => i(Qy));
    },
    link() {
      q.uShadowMap.value = n.shadow.map?.texture ?? null;
    },
  };
}
