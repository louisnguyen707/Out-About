// Nhà nhỏ (cottage).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function F0(e) {
  let t = new $p({
    wall: J(`#f3e6c4`),
    roof: Vp(`#dcb56c`, `z`, 0.3, 0.14),
    trim: J(`#fffaf0`),
    glass: J(`#5f8fb0`),
    brick: J(`#b9ab9b`),
    shutter: J(`#6fa3a0`),
  });
  t.add(
    `wall`,
    Zp(
      [
        [-3, 0],
        [3, 0],
        [3, 3.2],
        [0, 5.6],
        [-3, 3.2],
      ],
      -4,
      4,
    ).rotateY(0),
  );
  for (let e of [-1, 1])
    t.add(`roof`, Y(new BoxGeometry(4.5, 0.26, 9).rotateZ(e * -0.675).translate(e * 1.62, 4.45, 0)));
  t.add(`brick`, X(0.8, 2, 0.8, -1.2, 5.6, -2));
  for (let e of [-2.2, 0, 2.2])
    for (let n of [-1, 1])
      (t.add(`trim`, X(0.1, 1.5, 1.1, n * 3, 1.8, e)),
        t.add(`glass`, X(0.14, 1.25, 0.86, n * 3, 1.8, e)),
        t.add(
          `shutter`,
          X(0.12, 1.4, 0.28, n * 3.02, 1.8, e - 0.72),
          X(0.12, 1.4, 0.28, n * 3.02, 1.8, e + 0.72),
        ));
  let n = t.build();
  return (n.position.set(e.x, Lf(e.x, e.z) - 0.1, e.z), (n.rotation.y = e.rotation), n);
}
var I0 = 0.28;
var L0 = 0.88;
var R0 = 1.7;
