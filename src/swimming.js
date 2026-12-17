// Bơi: xuống nước, sải tay, gợn sóng, nước bắn.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var I1 = 2.2;
function L1({ ripples: e, sound: t }) {
  let n = new WeakMap(),
    r = new Vector3(),
    i = new Vector3();
  return {
    update(a, o) {
      let s = 0;
      for (let c of o) {
        n.has(c) || n.set(c, { way: 0, drip: 0 });
        let o = n.get(c),
          l = c.root.position.y;
        if ((r.set(c.x, l + c.depth, c.z), c.plunge)) {
          e.splash(r, 1.1 + c.plunge * 0.2, 1.75);
          for (let [t, n] of [
            [0.9, 0],
            [1.4, 0.1],
            [1.9, 0.26],
          ])
            e.ring(r, t, n);
          (t(`plunge`, r), (c.plunge = 0));
        }
        if (c.depth > 0.04) {
          if (
            (s < 6 && q.uBathers.value[s++].set(c.x, c.z, zu(0.04, 0.3, c.depth)),
            (o.drip = I1),
            (o.way += c.speed * a),
            o.way < (c.swimming ? 0.62 : 0.5))
          )
            continue;
          o.way = 0;
          let n = c.swimming ? 0.55 : 0,
            [i, l] = [Math.sin(c.yaw), Math.cos(c.yaw)];
          ((r.x -= i * n), (r.z -= l * n), e.ring(r, c.swimming ? 0.75 : 0.5, 0, 0.6));
          let u = c.speed > (c.swimming ? 2.4 : 3) ? 4 : c.swimming ? 2 : 1;
          for (let t = 0; t < u; t++)
            e.drop(
              r,
              (Math.random() - 0.5) * 0.9 - i * 0.4,
              0.9 + Math.random() * 0.8,
              (Math.random() - 0.5) * 0.9 - l * 0.4,
            );
          t(c.swimming ? `stroke` : `wade`, r);
        } else
          o.drip > 0 &&
            c.fall === null &&
            ((o.drip -= a),
            Math.random() < a * 14 * (o.drip / I1) &&
              e.drop(
                i.set(
                  c.x + (Math.random() - 0.5) * 0.36,
                  l + 0.25 + Math.random() * 0.5,
                  c.z + (Math.random() - 0.5) * 0.36,
                ),
                0,
                0,
                0,
                l,
              ));
      }
      for (; s < 6; s++) q.uBathers.value[s].z = 0;
    },
  };
}
var R1 = 0.8;
var z1 = 320;
var B1 = 0.3;
