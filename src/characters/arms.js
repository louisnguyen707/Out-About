// Tay nhân vật: điều khiển khuỷu tay, cổ tay để cầm cần câu, cầm cung.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var dm = { L: [0.029, -0.102, 0.052], R: [-0.029, -0.102, 0.052] };
var fm = 0.998;
var pm = new Quaternion();
var mm = new Quaternion();
var hm = new Vector3();
var gm = new Vector3();
var _m = new Vector3();
var vm = new Vector3();
var ym = class {
  body = new Matrix4();
  back = new Matrix4();
  constructor(e) {
    ((this.joints = e),
      (this.sides = Object.fromEntries(
        [`L`, `R`].map((t) => {
          let [n, r] = [e[`Elbow${t}`].userData.rest.clone(), new Vector3(...dm[t])];
          return [
            t,
            {
              arm: e[`Arm${t}`],
              elbow: e[`Elbow${t}`],
              shoulder: e[`Arm${t}`].userData.rest,
              upper: n,
              fist: r,
              a: n.length(),
              b: r.length(),
            },
          ];
        }),
      )));
  }
  settle() {
    this.body.identity();
    for (let e of [this.joints.Hips.parent, this.joints.Hips, this.joints.Torso])
      (e.updateMatrix(), this.body.multiply(e.matrix));
    this.back.copy(this.body).invert();
  }
  chest(e) {
    let { L: t, R: n } = this.sides;
    return e.addVectors(t.shoulder, n.shoulder).multiplyScalar(0.5).applyMatrix4(this.body);
  }
  reach(e, t, [n, r, i], a = 1) {
    let { arm: o, elbow: s, shoulder: c, upper: l, fist: u, a: d, b: f } = this.sides[e];
    hm.copy(t).applyMatrix4(this.back).sub(c);
    let p = H(hm.length(), Math.abs(d - f) + 0.01, (d + f) * fm);
    (gm.copy(hm).normalize(), hm.copy(gm).multiplyScalar(p));
    let m = (d * d - f * f + p * p) / (2 * p);
    (_m.set(n, r, i).transformDirection(this.back),
      _m.addScaledVector(gm, -_m.dot(gm)).normalize(),
      vm
        .copy(gm)
        .multiplyScalar(m)
        .addScaledVector(_m, Math.sqrt(Math.max(0, d * d - m * m))),
      pm.setFromUnitVectors(_m.copy(l).normalize(), gm.copy(vm).normalize()),
      hm.sub(vm).applyQuaternion(mm.copy(pm).invert()).normalize(),
      o.quaternion.slerp(pm, a),
      s.quaternion.slerp(mm.setFromUnitVectors(_m.copy(u).normalize(), hm), a));
  }
  fist(e, t) {
    let { arm: n, elbow: r, fist: i } = this.sides[e];
    return t
      .copy(i)
      .applyQuaternion(r.quaternion)
      .add(r.position)
      .applyQuaternion(n.quaternion)
      .add(n.position)
      .applyMatrix4(this.body);
  }
};
