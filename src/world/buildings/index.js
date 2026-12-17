// Đặt tất cả toà nhà vào thế giới.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var My = { windmill: jy, cottage: F0, house: dv, station: Tv };
function Ny(e) {
  let t = new Group();
  t.name = `buildings`;
  let n = [],
    r = [];
  for (let i of Af) {
    let a = My[i.type](i, e);
    (t.add(a), a.userData.update && n.push(a), a.userData.hides && r.push(a));
    let { welcome: o } = i.spec;
    if (!o) continue;
    let [s, c] = qd(i, o.x, o.z),
      l = yv(s, Lf(s, c), c, i.rotation + o.turn);
    (t.add(l), n.push(l));
  }
  return {
    group: t,
    update: (e, t) => n.forEach((n) => n.userData.update(e, t)),
    hides: (e) => r.some((t) => t.userData.hides(e)),
  };
}
