// Camera: góc nhìn, khoảng cách, chuyển cảnh.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var hg = (e) => MathUtils.clamp((1.3 - e) / 0.85, 0, 1);
function gg(e, t) {
  let n = hg(t);
  return 2 * MathUtils.RAD2DEG * Math.atan(Math.tan((e * MathUtils.DEG2RAD) / 2) * (1 + 0.55 * n));
}
var _g = (e, t) => 0.5 + (e - 0.5) * (1 - 0.85 * hg(t));
function vg(e, t, { sx: n, sy: r, yaw: i, pitch: a, dist: o, fov: s }) {
  (e.fov !== s && ((e.fov = s), e.updateProjectionMatrix()),
    e.quaternion.setFromEuler(mg.set(-a * MathUtils.DEG2RAD, -i * MathUtils.DEG2RAD, 0)));
  let c = Math.tan((s * MathUtils.DEG2RAD) / 2),
    l = c * Math.min(e.aspect, 16 / 9);
  (pg
    .set((n * 2 - 1) * l, (1 - r * 2) * c, -1)
    .normalize()
    .applyQuaternion(e.quaternion),
    e.position.copy(t).addScaledVector(pg, -o));
}
