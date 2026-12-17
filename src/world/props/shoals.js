// Đàn cá bơi dưới nước.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function E2() {
  let e = [
      [0.5, 0],
      [0.44, 0.07],
      [0.3, 0.135],
      [0.1, 0.15],
      [-0.1, 0.11],
      [-0.26, 0.05],
      [-0.34, 0.03],
      [-0.42, 0.085],
      [-0.5, 0.15],
    ],
    t = [],
    n = (...e) => e.forEach(([e, n]) => t.push(n, 0, e));
  for (let t = 0; t + 1 < e.length; t++) {
    let [[r, i], [a, o]] = [e[t], e[t + 1]];
    (n([r, i], [r, -i], [a, o]), n([r, -i], [a, -o], [a, o]));
  }
  for (let e of [-1, 1]) n([0.2, e * 0.12], [0.02, e * 0.3], [0.04, e * 0.12]);
  return new BufferGeometry().setAttribute(`position`, new Uint8ClampedBufferAttribute(t, 3));
}
var D2 = -1.25;
var O2 = 7;
function k2({ water: e, fish: t }) {
  let n = Fu(77),
    r = E2(),
    i = new InstancedBufferAttribute(new Float32Array(t), 1),
    a = new InstancedBufferAttribute(new Float32Array(t), 1);
  (r.setAttribute(`aFade`, i), r.setAttribute(`aSwing`, a));
  let o = new InstancedMesh(
    r,
    Rp({
      name: `shoal`,
      transparent: !0,
      depthWrite: !1,
      side: 2,
      vertexHead: `attribute float aFade, aSwing;
varying float vFade;`,
      vertex: `
        vec3 p = position;
        float back = 0.5 - p.z;                                   // 0 at the nose, 1 at the tail
        p.x += sin(aSwing - back * 4.2) * 0.13 * back * back;
        world = (modelMatrix * instanceMatrix * vec4(p, 1.0)).xyz;
        vFade = aFade;`,
      fragmentHead: `varying float vFade;`,
      fragment: `color = vec4(0.004, 0.055, 0.085, 0.62 * vFade);`,
    }),
    t,
  );
  ((o.name = `shoal`), (o.renderOrder = 6), (o.frustumCulled = !1), o.layers.set(1));
  let s = Array.from({ length: t }, (t, r) => {
      let [i, a] = [n() * Math.PI * 2, n() * (e.r - 2)];
      return {
        x: e.x + Math.cos(i) * a,
        z: e.z + Math.sin(i) * a,
        yaw: n() * 6.28,
        speed: 0.3,
        pace: 0.22 + n() * 0.2,
        size: 0.55 + n() * 0.4,
        swing: r,
        fade: 1,
        who: null,
        gone: 0,
        hurry: 0,
        seed: n() * 50,
      };
    }),
    c = (e) => s.find((t) => t.who === e),
    l = (e) => {
      let t = c(e);
      t && Object.assign(t, { who: null, hurry: 1.2, yaw: t.yaw + Math.PI * (0.7 + Math.random() * 0.6) });
    },
    u = new Matrix4(),
    d = new Quaternion(),
    f = new Vector3(0, 1, 0),
    [p, m] = [new Vector3(), new Vector3()],
    h = null;
  return (
    (o.userData.update = (t, n = []) => {
      let r = H(t - (h ?? t), 0, 0.05);
      ((h = t),
        s.forEach((s, c) => {
          if (((s.gone -= r), (s.hurry -= r), s.gone > 0 && s.gone < r * 2)) {
            let t = Math.random() * 6.28;
            Object.assign(s, {
              x: e.x + Math.cos(t) * 2.5,
              z: e.z + Math.sin(t) * 2.5,
              size: 0.55 + Math.random() * 0.4,
            });
          }
          s.fade = Bu(s.fade, s.gone > 0 ? 0 : 1, s.gone > 0 ? 14 : 1.2, r);
          let l = s.pace,
            h = s.yaw + (Math.sin(t * 0.31 + s.seed) + Math.sin(t * 0.83 + s.seed * 2)) * 0.5 * r * 3;
          if (s.who) {
            let [e, t] = [s.spot.x - s.x, s.spot.z - s.z],
              n = Math.hypot(e, t);
            s.left -= r;
            let i = s.size * 0.5;
            ((l = n > i + 0.05 ? H((n - i) / Math.max(s.left - 0.8, 0.35), 0.12, 1.7) : 0),
              (s.dart = Math.max(0, (s.dart ?? 0) - r)),
              s.dart > 0 && (l = s.dart > 0.12 ? 0.9 : -0.6),
              (h = Vu(s.yaw, Math.atan2(e, t), 3, r)));
          } else e.distance(s.x, s.z) > D2 && (h = Vu(s.yaw, Math.atan2(e.x - s.x, e.z - s.z), 1.6, r));
          for (let e of n)
            !e.depth ||
              Math.hypot(e.x - s.x, e.z - s.z) > 1.5 ||
              ((h = Vu(h, Math.atan2(s.x - e.x, s.z - e.z), 9, r)), (s.hurry = Math.max(s.hurry, 0.3)));
          (s.hurry > 0 && (l = 2.2),
            (s.yaw = h),
            (s.speed = Bu(s.speed, l, 5, r)),
            (s.x += Math.sin(s.yaw) * s.speed * r),
            (s.z += Math.cos(s.yaw) * s.speed * r),
            (s.swing += r * (2.5 + Math.abs(s.speed) * 11)),
            (a.array[c] = s.swing),
            (i.array[c] = s.fade),
            u.compose(p.set(s.x, e.level + 0.012, s.z), d.setFromAxisAngle(f, s.yaw), m.setScalar(s.size)),
            o.setMatrixAt(c, u));
        }),
        (o.instanceMatrix.needsUpdate = i.needsUpdate = a.needsUpdate = !0));
    }),
    (o.userData.shoal = {
      call(t, n, r) {
        if (e.distance(n.x, n.z) > 0) return;
        let i = (e) => Math.hypot(e.x - n.x, e.z - n.z),
          a = c(t) ?? s.filter((e) => !e.who && e.gone <= 0).sort((e, t) => i(e) - i(t))[0];
        a && Object.assign(a, { who: t, spot: n, left: r });
      },
      nibble(e) {
        let t = c(e);
        t && (t.dart = 0.3);
      },
      take(e) {
        let t = c(e);
        t && Object.assign(t, { who: null, gone: O2 });
      },
      free: l,
    }),
    o
  );
}
