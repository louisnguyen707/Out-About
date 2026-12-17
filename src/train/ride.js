// Đi tàu: lên toa cuối, ngồi, xuống tàu.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var k1 = 0.46;
var A1 = 0.62;
var j1 = 4.1;
var M1 = 1.1;
var N1 = 1.65;
var P1 = 7;
function F1(e) {
  let { car: t } = e,
    n = (e, n) => {
      let [r, i] = [Math.cos(t.heading), Math.sin(t.heading)],
        [a, o] = [e - t.x, n - t.z];
      return [a * r - o * i, a * i + o * r];
    },
    r = (e, n) => {
      let [r, i] = [Math.cos(t.heading), Math.sin(t.heading)];
      return [t.x + e * r + n * i, t.z - e * i + n * r];
    },
    i = (e, t) => Math.abs(e) < M1 && Math.abs(t) < 4.3,
    a = (e, n, r) => {
      ((e.aboard = !0), (e.berth = [n, r, t.heading]));
    },
    o = {
      local: n,
      world: r,
      get heading() {
        return t.heading;
      },
      get floor() {
        return t.floor;
      },
      surface(r, a) {
        if (Math.hypot(r - t.x, a - t.z) > 6) return null;
        let [o, s] = n(r, a);
        return i(o, s) || (e.halted && o > 0 && o < N1 && Math.abs(s) < 0.72) ? t.floor : null;
      },
      allows(r, i, a) {
        if (Math.hypot(r - t.x, i - t.z) > 6 || a === void 0) return;
        let [o, s] = n(r, i),
          c = o > 0 && Math.abs(s) < A1;
        return Math.abs(a - t.floor) < 0.2
          ? (Math.abs(o) < k1 && Math.abs(s) < j1) || (c && o < 1)
            ? !0
            : o < 1.8499999999999999 && Math.abs(s) < 4.699999999999999 && o > -2
              ? c && e.halted
              : void 0
          : e.halted && c && o < 1.8499999999999999 && a > t.floor - 0.5 && a < t.floor
            ? !0
            : void 0;
      },
      carry(e) {
        if (!e.aboard) return;
        let n = t.heading - e.berth[2];
        (([e.x, e.z] = r(e.berth[0], e.berth[1])),
          (e.yaw += n),
          (e.root.rotation.y += n),
          (e.ground = t.floor),
          (e.trail = []),
          (e.berth[2] = t.heading));
      },
      settle(e) {
        let [r, o] = n(e.x, e.z);
        i(r, o) && (e.aboard || (e.ground ?? -99) > t.floor - 0.5) ? a(e, r, o) : (e.aboard = !1);
      },
      escort(i, o, s) {
        if (!o.aboard && !i.aboard) return !1;
        let c = (e, t, n) => {
          let [r, a] = [e - i.x, t - i.z],
            o = Math.hypot(r, a);
          i.speed = Bu(i.speed, o > 0.12 ? n : 0, 10, s);
          let c = Math.min(o, i.speed * s);
          return (
            o > 0.05 &&
              ((i.x += (r / o) * c), (i.z += (a / o) * c), (i.yaw = Vu(i.yaw, Math.atan2(r, a), 10, s))),
            o
          );
        };
        if (!i.aboard) {
          let s = Math.hypot(i.x - o.x, i.z - o.z);
          return s > P1 || !e.halted
            ? (([i.x, i.z] = r(0, H(o.berth[1] - 1, -3.6, 3.6))),
              (i.ground = t.floor),
              a(i, ...n(i.x, i.z)),
              !0)
            : (s < 2.6 && (i.ground = Math.max(i.ground, t.floor - 0.4)),
              c(...r(0.2, 0), 4.2) < 0.3 && a(i, 0.2, 0),
              !0);
        }
        let [l, u] = i.berth;
        if (o.aboard) {
          let e = o.berth[1] > 0 ? -1 : 1;
          c(...r(H(o.berth[0] * 0.5, -0.3, 0.3), H(o.berth[1] + e * 0.95, -3.7, 3.7)), 2.4);
        } else if (c(...r(Math.abs(u) > 0.35 ? 0 : 1.95, 0), 3) < 0.2 && l > M1) return ((i.aboard = !1), !0);
        let d = n(i.x, i.z);
        return (d[0] > 1.3 ? (i.aboard = !1) : a(i, ...d), !0);
      },
      update(t, n) {
        let { canopy: r } = e;
        ((r.gone.value = H(r.gone.value + (t.aboard ? n : -n) / 0.35, 0, 1)),
          (r.mesh.castShadow = r.gone.value < 0.5),
          (r.mesh.visible = r.gone.value < 1));
      },
    };
  return (Gf.push(o), o);
}
